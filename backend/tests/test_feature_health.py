import os
import unittest
from unittest.mock import patch

import psycopg

from fastapi.testclient import TestClient

from uuid import uuid4

from lab import data
from lab.accounts import User
from lab.api import app
from lab.auth_api import current_user
from lab.config import StrategyParameters
from lab.strategies import Strategy, StrategyContext


class FeatureContracts(unittest.TestCase):
    def setUp(self):
        app.dependency_overrides[current_user] = lambda: User(uuid4(), "contract@example.test")
        self.addCleanup(app.dependency_overrides.clear)
        self.client = TestClient(app)

    def test_events_reject_invalid_range_and_kind_before_reading_storage(self):
        endpoint = "/api/v1/datasets/unavailable/events"
        for params in ({"start": 20, "end": 10}, {"kind": "other"}, {"offset": -1}, {"symbol": "bad symbol"}):
            response = self.client.get(endpoint, params={"symbol": "DEMO", "start": 0, "end": 20} | params)
            self.assertEqual(response.status_code, 422, response.text)

    def test_dataset_catalog_reports_database_unavailable(self):
        with patch("lab.data.connect", side_effect=psycopg.OperationalError("test outage")):
            response = self.client.get("/api/v1/datasets")
        self.assertEqual(response.status_code, 503)
        self.assertIn("PostgreSQL unavailable", response.json()["detail"])

    def test_import_timeout_returns_gateway_timeout(self):
        with patch("lab.provider.ingest", side_effect=TimeoutError):
            response = self.client.post("/api/v1/datasets/import", json={
                "symbols": ["DEMO"], "start": "2025-01-01T00:00:00Z", "end": "2025-01-02T00:00:00Z",
            })
        self.assertEqual(response.status_code, 504)

    def test_catalog_matches_parameter_model(self):
        response = self.client.get("/api/v1/strategies")
        self.assertEqual(response.status_code, 200)
        entries = {entry["id"]: entry for entry in response.json()}
        self.assertEqual(set(entries), {"moving_average", "momentum", "mean_reversion", "ml_signal"})
        for entry in entries.values():
            expected = StrategyParameters().model_dump() | ({"threshold_bps": 500} if entry["requires_model"] else {})
            self.assertEqual(entry["defaults"], expected)
            self.assertEqual(entry["limits"]["quantity"], {"min": 1, "max": 100_000})
        self.assertEqual(entries["ml_signal"]["limits"]["threshold_bps"], {"min": 0, "max": 4999})

    def test_momentum_warmup_and_symbol_isolation(self):
        strategy = Strategy("momentum", 2, 3, 100)
        event = lambda price: {"kind": "bar", "close": price}
        for time, price in enumerate([100, 101]):
            self.assertIsNone(strategy.on_market_event(event(price), StrategyContext(time, "A", 0, False)))
        self.assertIsNone(strategy.on_market_event(event(150), StrategyContext(2, "B", 0, False)))
        self.assertEqual(strategy.on_market_event(event(102), StrategyContext(3, "A", 0, False)), "buy")


@unittest.skipUnless(os.environ.get("MARKET_REPLAY_TEST_DB"), "Requires isolated PostgreSQL")
class MarketReadIntegration(unittest.TestCase):
    def test_filtered_pagination_reads_real_parquet(self):
        from tests.support import delete_user, make_user, signed_in_client, synthetic_dataset_for
        data.migrate()
        user = make_user()
        self.addCleanup(delete_user, user)
        dataset = synthetic_dataset_for(user)
        client = signed_in_client(user)
        path = f"/api/v1/datasets/{dataset['id']}/events"
        params = {"start": dataset["start_ms"], "end": dataset["end_ms"], "symbol": "DEMO", "kind": "bar", "limit": 2}
        first = client.get(path, params=params)
        second = client.get(path, params=params | {"offset": 2})
        self.assertEqual((first.status_code, second.status_code), (200, 200))
        rows = first.json() + second.json()
        self.assertEqual([row["kind"] for row in rows], ["bar"] * 4)
        self.assertEqual([row["time_ms"] - dataset["start_ms"] for row in rows], [0, 60_000, 120_000, 180_000])
        self.assertEqual(client.get(path, params=params | {"symbol": "ABSENT"}).status_code, 404)
