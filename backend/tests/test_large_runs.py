"""Windows larger than one batch replay identically, and their event logs are served in pages."""

import json
import os
import time
import unittest
from threading import Event
from unittest.mock import patch

from psycopg.types.json import Jsonb

from lab import data, jobs, run_log
from lab.backtest import run
from lab.config import BacktestConfig
from tests.support import delete_user, make_user, signed_in_client, synthetic_dataset_for

READ_IN_BATCHES = data.iter_events


class StreamingEngineTests(unittest.TestCase):
    def test_lazy_feed_matches_upfront_list(self):
        from test_backtest import events

        config = BacktestConfig(dataset_id="a" * 64, symbols=["SIM", "DEMO"], start_ms=0, end_ms=480_000,
                                short=2, long=3, latency_ms=15_000)
        listed = run(config, events(), lambda _: None)
        logged = []
        streamed = run(config, iter(events()), lambda _: None, total=len(events()), sink=logged.append)
        self.assertNotIn("events", streamed)
        self.assertEqual(logged, listed.pop("events"))
        self.assertEqual(streamed.pop("market_events"), listed.pop("market_events"))
        self.assertEqual(streamed, listed)

    def test_curve_is_bounded_by_bucket(self):
        from lab import backtest
        from test_backtest import events

        config = BacktestConfig(dataset_id="a" * 64, symbols=["SIM", "DEMO"], start_ms=0, end_ms=480_000)
        full = run(config, events(), lambda _: None)
        with patch.object(backtest, "MAX_CURVE_POINTS", 2):
            result = run(config, events(), lambda _: None)
        self.assertLessEqual(len(result["curve"]), 3)
        self.assertEqual(result["curve"][-1], full["curve"][-1])
        self.assertEqual(max(point["drawdown"] for point in result["curve"]),
                         max(point["drawdown"] for point in full["curve"]))


@unittest.skipUnless(os.environ.get("MARKET_REPLAY_TEST_DB"), "Requires local PostgreSQL")
class LargeRunTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data.migrate()
        cls.user, cls.other = make_user(), make_user()
        cls.dataset = synthetic_dataset_for(cls.user)
        cls.config = BacktestConfig(dataset_id=cls.dataset["id"], symbols=cls.dataset["symbols"],
                                    start_ms=cls.dataset["start_ms"], end_ms=cls.dataset["end_ms"])

    @classmethod
    def tearDownClass(cls):
        delete_user(cls.user)
        delete_user(cls.other)

    def complete(self, config) -> dict:
        row = jobs.submit(config, self.user)
        shutdown = Event()
        worker = jobs.start(shutdown)
        try:
            for _ in range(200):
                row = jobs.read(row["id"], self.user)
                if row["status"] not in ("queued", "running"):
                    break
                time.sleep(0.05)
        finally:
            shutdown.set()
            worker.join(6)
        self.assertEqual(row["status"], "completed", row.get("error"))
        return row

    def test_window_count_and_limit_are_known_before_submission(self):
        client = signed_in_client(self.user)
        params = {"symbols": ",".join(self.dataset["symbols"]), "start": self.dataset["start_ms"],
                  "end": self.dataset["end_ms"]}
        response = client.get(f"/api/v1/datasets/{self.dataset['id']}/count", params=params)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["events"], self.dataset["quality"]["events"])
        self.assertEqual(signed_in_client(self.other).get(f"/api/v1/datasets/{self.dataset['id']}/count",
                                                          params=params).status_code, 404)
        with patch.dict(os.environ, {"MARKET_MAX_RUN_EVENTS": "100"}):
            self.assertEqual(client.get(f"/api/v1/datasets/{self.dataset['id']}/count", params=params).json()["limit"], 100)
            with self.assertRaisesRegex(ValueError, "at most 100"):
                jobs.submit(self.config.model_copy(update={"capital_cents": 777_777}), self.user)

    def test_run_streams_in_batches_and_serves_its_log_in_pages(self):
        config = self.config.model_copy(update={"capital_cents": 2_000_000})
        with patch.object(data, "iter_events", lambda *args: READ_IN_BATCHES(*args, batch=7)):
            row = self.complete(config)
        expected = run(config, data.query(config.dataset_id, config.symbols, config.start_ms, config.end_ms,
                                          limit=1_000_000), lambda _: None)
        result = row["result"]
        self.assertNotIn("events", result)
        self.assertEqual(result["orders"], json.loads(json.dumps(expected["orders"])))
        self.assertEqual(result["event_count"], len(expected["events"]))

        client = signed_in_client(self.user)
        base = f"/api/v1/backtests/{row['id']}"
        first = client.get(base + "/events", params={"limit": 50}).json()
        self.assertEqual(first["total"], len(expected["events"]))
        self.assertEqual([event["index"] for event in first["events"]], list(range(50)))
        self.assertEqual({key: value for key, value in first["events"][3].items() if key != "index"},
                         expected["events"][3])
        fills = client.get(base + "/events", params={"kinds": "fill", "latest": "true", "limit": 2}).json()
        expected_fills = [event for event in expected["events"] if event["kind"] == "fill"]
        self.assertEqual(fills["total"], len(expected_fills))
        self.assertEqual([event["time_ms"] for event in fills["events"]],
                         [event["time_ms"] for event in expected_fills[-2:]])

        summary = client.get(base + "/events/summary").json()
        self.assertEqual(summary["symbols"], sorted(config.symbols))
        decision = next(event for event in expected["events"] if event["kind"] == "decision")
        located = client.get(base + "/events/locate", params={"time_ms": decision["time_ms"], "kind": "decision",
                                                               "order_id": decision["order_id"]}).json()
        self.assertEqual(expected["events"][located["index"]], decision)
        frame = client.get(base + "/frame", params={"index": located["index"], "symbol": decision["order_id"].split(":")[0]})
        self.assertEqual(frame.status_code, 200)
        self.assertEqual(frame.json()["quote"]["kind"], "quote")
        ticket = client.post("/api/v1/paper-ticket", json={"run_id": row["id"], "event_index": located["index"],
                                                           "symbol": decision["order_id"].split(":")[0]})
        self.assertEqual(ticket.status_code, 200, ticket.text)

        intruder = signed_in_client(self.other)
        for path in ("/events", "/events/summary", "/frame?index=0&symbol=SIM"):
            self.assertEqual(intruder.get(base + path).status_code, 404, path)

    def test_legacy_run_with_inline_events_migrates_on_read(self):
        row = self.complete(self.config.model_copy(update={"capital_cents": 3_000_000}))
        logged = run_log.page(row["id"], limit=run_log.MAX_PAGE)["events"]
        legacy = row["result"] | {"events": [{k: v for k, v in event.items() if k != "index"} for event in logged]}
        legacy.pop("event_count")
        run_log.remove(row["id"])
        with data.connect() as db:
            db.execute("UPDATE runs SET result=%s WHERE id=%s", (Jsonb(legacy), row["id"]))
        migrated = jobs.read(row["id"], self.user)
        self.assertNotIn("events", migrated["result"])
        self.assertEqual(migrated["result"]["event_count"], len(logged))
        self.assertEqual(run_log.page(row["id"], limit=run_log.MAX_PAGE)["events"], logged)

