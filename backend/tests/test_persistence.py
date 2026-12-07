import os
import time
import unittest
from uuid import uuid4

from lab import data, jobs
from lab.config import BacktestConfig


@unittest.skipUnless(os.environ.get("MARKET_REPLAY_TEST_DB"), "Requires local PostgreSQL")
class PersistenceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data.migrate()
        cls.dataset = data.synthetic()

    def setUp(self):
        dataset = self.dataset
        self.config = BacktestConfig(dataset_id=dataset["id"], symbols=dataset["symbols"],
                                     start_ms=dataset["start_ms"], end_ms=dataset["end_ms"])
        self.run_ids = []

    def submit(self):
        key = "integration-test-" + str(uuid4())
        row = jobs.submit(self.config, key)
        self.run_ids.append(row["id"])
        self.assertEqual(jobs.submit(self.config, key)["id"], row["id"])
        with self.assertRaisesRegex(ValueError, "Idempotency"):
            jobs.submit(self.config.model_copy(update={"latency_ms": 5}), key)
        return row

    def tearDown(self):
        with data.connect() as db:
            db.execute("DELETE FROM runs WHERE id = ANY(%s)", (self.run_ids,))

    def test_cancel_queued_run(self):
        row = self.submit()
        self.assertEqual(jobs.cancel(row["id"])["status"], "cancelled")
        self.assertIsNone(jobs.read(row["id"])["result"])

    def test_worker_persists_completed_run(self):
        from threading import Event
        row = self.submit()
        shutdown = Event()
        worker = jobs.start(shutdown)
        try:
            for _ in range(100):
                persisted = jobs.read(row["id"])
                if persisted["status"] not in ("queued", "running"):
                    break
                time.sleep(0.05)
            self.assertEqual(persisted["status"], "completed")
            self.assertTrue(persisted["result"]["orders"])
            self.assertEqual(persisted["progress"], 100)
        finally:
            shutdown.set()
            worker.join(6)
