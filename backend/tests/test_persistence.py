import os
import time
import unittest
from uuid import uuid4

from lab import data, jobs
from lab.config import BacktestConfig
from tests.support import delete_user, make_user, synthetic_dataset_for


@unittest.skipUnless(os.environ.get("MARKET_REPLAY_TEST_DB"), "Requires local PostgreSQL")
class PersistenceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data.migrate()
        cls.user = make_user()
        cls.dataset = synthetic_dataset_for(cls.user)

    @classmethod
    def tearDownClass(cls):
        delete_user(cls.user)

    def setUp(self):
        dataset = self.dataset
        self.config = BacktestConfig(dataset_id=dataset["id"], symbols=dataset["symbols"],
                                     start_ms=dataset["start_ms"], end_ms=dataset["end_ms"])
        self.run_ids = []

    def submit(self):
        key = "integration-test-" + str(uuid4())
        row = jobs.submit(self.config, self.user, key)
        self.run_ids.append(row["id"])
        self.assertEqual(jobs.submit(self.config, self.user, key)["id"], row["id"])
        with self.assertRaisesRegex(ValueError, "Idempotency"):
            jobs.submit(self.config.model_copy(update={"latency_ms": 5}), self.user, key)
        return row

    def tearDown(self):
        with data.connect() as db:
            db.execute("DELETE FROM runs WHERE id = ANY(%s)", (self.run_ids,))

    def test_cancel_queued_run(self):
        row = self.submit()
        self.assertEqual(jobs.cancel(row["id"], self.user)["status"], "cancelled")
        self.assertIsNone(jobs.read(row["id"], self.user)["result"])

    def test_worker_persists_completed_run(self):
        from threading import Event
        row = self.submit()
        shutdown = Event()
        worker = jobs.start(shutdown)
        try:
            for _ in range(100):
                persisted = jobs.read(row["id"], self.user)
                if persisted["status"] not in ("queued", "running"):
                    break
                time.sleep(0.05)
            self.assertEqual(persisted["status"], "completed")
            self.assertTrue(persisted["result"]["orders"])
            self.assertEqual(persisted["progress"], 100)
        finally:
            shutdown.set()
            worker.join(6)

    def test_cancelled_retry_obeys_queue_capacity(self):
        from unittest.mock import patch

        config = self.config.model_copy(update={"capital_cents": 123_456})
        first = jobs.submit(config, self.user)
        self.run_ids.append(first["id"])
        jobs.cancel(first["id"], self.user)
        filler = self.submit()
        with patch.object(jobs, "MAX_QUEUED", 1):
            with self.assertRaisesRegex(ValueError, "queue is full"):
                jobs.submit(config, self.user)
            self.assertEqual(jobs.read(first["id"], self.user)["status"], "cancelled")
            jobs.cancel(filler["id"], self.user)
            self.assertEqual(jobs.submit(config, self.user)["status"], "queued")

    def test_cancelling_a_running_job_prevents_result_commit(self):
        from threading import Event
        from unittest.mock import patch

        row = self.submit()
        reached = Event()
        resume = Event()
        checkpoint = Event()
        shutdown = Event()

        def blocked_run(config, events, progress, **_):
            reached.set()
            if not resume.wait(5):
                raise RuntimeError("test run did not resume")
            try:
                progress(100)
            finally:
                checkpoint.set()
            return {"should_not_persist": True}

        with patch.object(jobs, "run", blocked_run):
            worker = jobs.start(shutdown)
            try:
                self.assertTrue(reached.wait(5))
                cancelled = jobs.cancel(row["id"], self.user)
                self.assertEqual(cancelled["status"], "cancelled")
                resume.set()
                self.assertTrue(checkpoint.wait(5))
            finally:
                resume.set()
                shutdown.set()
                worker.join(6)
            persisted = jobs.read(row["id"], self.user)
            self.assertEqual(persisted["status"], "cancelled")
            self.assertIsNone(persisted["result"])
