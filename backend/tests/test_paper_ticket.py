import os
import unittest

from fastapi.testclient import TestClient

from lab import data
from lab.api import app


@unittest.skipUnless(os.environ.get("MARKET_REPLAY_TEST_DB"), "Requires isolated PostgreSQL")
class PaperTicketTests(unittest.TestCase):
    def test_dataset_ticket_uses_recorded_liquidity_and_is_repeatable(self):
        from tests.support import delete_user, make_user, signed_in_client, synthetic_dataset_for
        data.migrate()
        user = make_user()
        self.addCleanup(delete_user, user)
        dataset = synthetic_dataset_for(user)
        client = signed_in_client(user)
        source = {"dataset_id": dataset["id"], "symbol": "DEMO", "start_ms": dataset["start_ms"],
                  "end_ms": dataset["start_ms"]}
        snapshot = client.post("/api/v1/paper-ticket", json=source)
        self.assertEqual(snapshot.status_code, 200, snapshot.text)
        quote = snapshot.json()
        self.assertEqual((quote["ask"], quote["ask_size"]), (6201, 30))
        full = source | {"quantity": 50, "limit_cents": 6201}
        response = client.post("/api/v1/paper-ticket", json=full).json()
        self.assertEqual((response["requested"], response["filled"], response["price_cents"]), (50, 30, 6201))
        self.assertEqual(client.post("/api/v1/paper-ticket", json=full).json(), response)
        missed = client.post("/api/v1/paper-ticket", json=full | {"limit_cents": 6200}).json()
        self.assertEqual(missed["filled"], 0)
