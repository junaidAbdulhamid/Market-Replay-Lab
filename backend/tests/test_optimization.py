import os
import unittest

from lab.backtest import run
from lab.config import BacktestConfig
from lab.optimization import StudyConfig, grid, windows


def config(**updates):
    base = BacktestConfig(dataset_id="a" * 64, symbols=["SIM"], start_ms=0,
                          end_ms=600_000, short=2, long=3)
    return StudyConfig(**({"base": base, "space": {"quantity": [5, 10]}, "trials": 2, "folds": 2} | updates))


class OptimizationTests(unittest.TestCase):
    def test_grid_and_chronological_holdout(self):
        self.assertEqual(grid(config().space), [{"quantity": 5}, {"quantity": 10}])
        events = [{"kind": "bar", "time_ms": minute * 10_000} for minute in range(60)]
        split = windows(config(), events)
        self.assertEqual(split["initial_train"], [0, 149_999])
        self.assertEqual(split["validation"], [[150_000, 299_999], [300_000, 449_999]])
        self.assertEqual(split["holdout"], [450_000, 600_000])

    def test_rejects_invalid_candidates_and_insufficient_history(self):
        with self.assertRaisesRegex(ValueError, "candidate short"):
            config(space={"short": [2, 8]})
        with self.assertRaisesRegex(ValueError, "unique bar timestamps"):
            windows(config(), [])
        with self.assertRaisesRegex(ValueError, "before|precede"):
            run(config().base, [{"kind": "bar", "time_ms": 0}], lambda _: None,
                warmup=[{"kind": "bar", "time_ms": 0}])


class OptimizationPersistenceTests(unittest.TestCase):
    @unittest.skipUnless(os.environ.get("MARKET_REPLAY_TEST_DB"), "Requires PostgreSQL")
    def test_trial_commit_is_idempotent_and_failed_write_can_retry(self):
        from uuid import uuid4
        from lab import data, optimization

        from tests.support import delete_user, make_user, synthetic_dataset_for
        data.migrate()
        user = make_user()
        self.addCleanup(delete_user, user)
        dataset = synthetic_dataset_for(user)
        base = BacktestConfig(dataset_id=dataset["id"], symbols=["SIM"], start_ms=dataset["start_ms"],
                              end_ms=dataset["end_ms"], short=2, long=3)
        identifier = optimization.create(config(base=base), user, str(uuid4()))["id"]
        try:
            optimization.transition(identifier, "running")
            with self.assertRaises(TypeError):
                optimization.persist_trial(identifier, 0, {"quantity": 5}, {"bad": object()})
            self.assertEqual(optimization.read(identifier)["trials"], [])
            optimization.persist_trial(identifier, 0, {"quantity": 5}, {"score": .1})
            optimization.persist_trial(identifier, 0, {"quantity": 5}, {"score": .2})
            optimization.transition(identifier, "cancelled")
            optimization.persist_trial(identifier, 1, {"quantity": 10}, {"score": .3})
            trials = optimization.read(identifier)["trials"]
            self.assertEqual([(trial["number"], trial["result"]["score"]) for trial in trials], [(0, .1)])
        finally:
            with data.connect() as db:
                db.execute("DELETE FROM optimization_trials WHERE study_id=%s", (identifier,))
                db.execute("DELETE FROM optimization_studies WHERE id=%s", (identifier,))
