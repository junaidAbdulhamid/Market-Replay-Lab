import json
import os
import unittest
from unittest.mock import patch

from lab import data, ingestions
from tests.support import delete_user, make_user


@unittest.skipUnless(os.getenv("MARKET_REPLAY_TEST_DB"), "requires test database")
class HistoricalImportTests(unittest.TestCase):
    @patch.dict(os.environ, {"ALPACA_KEY_ID": "test", "ALPACA_SECRET_KEY": "test"})
    def test_restart_reuses_pages_and_registers_dataset_once(self):
        data.migrate()
        user = make_user()
        self.addCleanup(delete_user, user)
        request = {"symbols": ["SIM"], "feed": "iex", "kinds": ["quotes"],
                   "start": "2026-01-02T15:00:00Z", "end": "2026-01-02T15:01:00Z"}
        job = ingestions.submit(request, user)
        first = {"quotes": {"SIM": [{"t": "2026-01-02T15:00:00.123456789Z", "ap": 10, "bp": 9,
                                      "as": 7, "bs": 5, "ax": "V", "bx": "V"}]}, "next_page_token": "second"}
        with data.connect() as db:
            db.autocommit = True
            db.execute("DELETE FROM market_ingestion_pages WHERE job_id=%s", (job["id"],))
            db.execute("UPDATE market_ingestions SET status='running',pages=0,records=0 WHERE id=%s", (job["id"],))
            with patch("lab.provider.fetch_bytes", side_effect=[json.dumps(first).encode(), TimeoutError()]):
                ingestions.process(db, job)
            self.assertEqual(ingestions.status(job["id"])["status"], "failed")
            ingestions.submit(request, user)
            db.execute("UPDATE market_ingestions SET status='running' WHERE id=%s", (job["id"],))
            with patch("lab.provider.fetch_bytes", return_value=b'{"quotes":{},"next_page_token":null}') as fetch:
                ingestions.process(db, job)
                fetch.assert_called_once()
        done = ingestions.submit(request, user)
        self.assertEqual((done["status"], done["pages"], done["records"]), ("completed", 2, 1))
        dataset = data.dataset(done["dataset_id"], user)
        row, = data.query(dataset["id"], ["SIM"], dataset["start_ms"], dataset["end_ms"])
        self.assertEqual((row["ask_size"], row["ask_venue"], row["exchange_timestamp"]),
                         (7, "V", "2026-01-02T15:00:00.123456789Z"))
