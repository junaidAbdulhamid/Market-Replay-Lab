"""XGBoost models: leakage-safe splits, evaluation evidence, ownership and model-backed backtests."""

import os
import time
import unittest
from threading import Event

import random

import numpy as np

from lab import accounts, data, jobs, ml
from lab.config import BacktestConfig
from tests.support import delete_user, make_user, signed_in_client, synthetic_dataset_for


def random_walk_dataset(user) -> dict:
    """1,500 one-minute bars per instrument with quotes, from a seeded random walk."""
    generator = random.Random(11)
    events = []
    for symbol, price in (("WALK", 5000), ("STEP", 8000)):
        previous = price
        for minute in range(1500):
            price = max(100, price + generator.choice((-6, -3, -1, 1, 3, 6)) + (2 if minute % 90 < 45 else -2))
            time_ms = 1_735_754_400_000 + minute * 60_000
            size = 20 + generator.randrange(40)
            events += [data.MarketEvent(time_ms, symbol, "quote", bid=price - 1, ask=price + 1, bid_size=size, ask_size=size),
                       data.MarketEvent(time_ms, symbol, "bar", previous, max(previous, price) + 1,
                                        min(previous, price) - 1, price, size)]
            previous = price
    dataset = data.store(events, {"provider": "Market Replay Lab tests", "mode": "synthetic", "generator": "ml-walk"})
    accounts.grant_dataset(dataset["id"], user)
    return dataset


def bar(minute: int, close: int) -> dict:
    return {"time_ms": minute * 60_000, "high": close + 2, "low": close - 2, "close": close, "size": 10 + minute % 7}


class FeatureTests(unittest.TestCase):
    def test_features_need_full_lookback(self):
        bars = [bar(minute, 1000 + minute) for minute in range(ml.LOOKBACK)]
        self.assertIsNone(ml.features(bars[:-1]))
        vector = ml.features(bars)
        self.assertEqual(len(vector), len(ml.FEATURES))
        self.assertAlmostEqual(vector[0], 1020 / 1019 - 1)
        self.assertEqual(ml.features(bars), ml.features([bar(-5, 1)] + bars))

    def test_chronological_split_purges_labels_that_cross_a_boundary(self):
        times = np.arange(100, dtype=np.int64) * 60_000
        label_times = times + 5 * 60_000
        train, validation, test = ml.chronological_split(times, label_times)
        self.assertFalse((train & validation).any() or (train & test).any() or (validation & test).any())
        self.assertLess(times[train].max(), times[validation].min())
        self.assertLess(times[validation].max(), times[test].min())
        self.assertLess(label_times[train].max(), times[validation].min())
        self.assertLess(label_times[validation].max(), times[test].min())
        self.assertEqual(int((~(train | validation | test)).sum()), 10)


class LeakageTests(unittest.TestCase):
    def test_unpredictable_series_scores_near_chance(self):
        """A pure random walk has nothing to learn; a test AUC far from 0.5 would mean labels leak into features."""
        from unittest.mock import patch

        generator = random.Random(3)
        price, bars = 10_000, []
        for minute in range(6000):
            price += generator.choice((-5, 5))
            bars.append({"time_ms": minute * 60_000, "high": price + 3, "low": price - 3, "close": price,
                         "size": 20 + generator.randrange(30)})
        config = ml.ModelConfig(name="noise", dataset_id="a" * 64, symbols=["NOISE"], start_ms=0, end_ms=6000 * 60_000,
                                horizon=3, n_estimators=80)
        with patch.object(ml, "_bars", lambda _: {"NOISE": bars}):
            _, evaluation = ml.train(config)
        self.assertLess(abs(evaluation["metrics"]["test"]["auc"] - 0.5), 0.06)


@unittest.skipUnless(os.environ.get("MARKET_REPLAY_TEST_DB"), "Requires local PostgreSQL")
class ModelRegistryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data.migrate()
        cls.user, cls.other = make_user(), make_user()
        cls.dataset = random_walk_dataset(cls.user)
        config = ml.ModelConfig(name="Synthetic trend", dataset_id=cls.dataset["id"], symbols=cls.dataset["symbols"],
                                start_ms=cls.dataset["start_ms"], end_ms=cls.dataset["end_ms"], horizon=5,
                                n_estimators=60)
        cls.model = signed_in_client(cls.user).post("/api/v1/models", json=config.model_dump()).json()
        shutdown = Event()
        trainer = ml.start(shutdown)
        try:
            for _ in range(300):
                cls.model = ml.read(cls.model["id"], cls.user)
                if cls.model["status"] not in ("queued", "training"):
                    break
                time.sleep(0.05)
        finally:
            shutdown.set()
            trainer.join(5)

    @classmethod
    def tearDownClass(cls):
        ml.artifact(cls.model["id"]).unlink(missing_ok=True)
        delete_user(cls.user)
        delete_user(cls.other)

    def test_training_records_evaluation_evidence(self):
        self.assertEqual(self.model["status"], "completed", self.model.get("error"))
        evaluation = self.model["evaluation"]
        self.assertEqual(set(evaluation["metrics"]), {"train", "validation", "test"})
        test = evaluation["metrics"]["test"]
        self.assertTrue(0 <= test["accuracy"] <= 1 and 0 <= test["brier"] <= 1)
        self.assertEqual(sum(evaluation["predictions"]["counts"]), evaluation["splits"]["test"]["rows"])
        self.assertEqual(sum(item["count"] for item in evaluation["calibration"]), evaluation["splits"]["test"]["rows"])
        self.assertAlmostEqual(sum(item["gain"] for item in evaluation["importance"]), 1)
        self.assertEqual([item["feature"] for item in evaluation["drift"]], list(ml.FEATURES))
        self.assertLess(evaluation["splits"]["train"]["end_ms"], evaluation["splits"]["validation"]["start_ms"])
        self.assertTrue(ml.artifact(self.model["id"]).exists())
        listed = signed_in_client(self.user).get("/api/v1/models").json()
        self.assertEqual(listed[0]["id"], self.model["id"])
        self.assertIn("auc", listed[0]["test"])

    def test_models_are_private_to_their_owner(self):
        intruder = signed_in_client(self.other)
        self.assertEqual(intruder.get("/api/v1/models").json(), [])
        self.assertEqual(intruder.get(f"/api/v1/models/{self.model['id']}").status_code, 404)
        self.assertEqual(intruder.post(f"/api/v1/models/{self.model['id']}/cancel").status_code, 404)
        own = synthetic_dataset_for(self.other)
        config = BacktestConfig(dataset_id=own["id"], symbols=own["symbols"], start_ms=own["start_ms"],
                                end_ms=own["end_ms"], strategy="ml_signal", model_id=self.model["id"], threshold_bps=300)
        response = intruder.post("/api/v1/backtests", json=config.model_dump())
        self.assertEqual(response.status_code, 404)

    def test_model_drives_a_backtest(self):
        config = BacktestConfig(dataset_id=self.dataset["id"], symbols=self.dataset["symbols"],
                                start_ms=self.dataset["start_ms"], end_ms=self.dataset["end_ms"],
                                strategy="ml_signal", model_id=self.model["id"], threshold_bps=300)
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
        self.assertTrue(row["result"]["orders"])
        catalog = {item["id"]: item for item in signed_in_client(self.user).get("/api/v1/strategies").json()}
        self.assertTrue(catalog["ml_signal"]["requires_model"])

    def test_strategy_and_model_must_agree(self):
        base = dict(dataset_id=self.dataset["id"], symbols=self.dataset["symbols"],
                    start_ms=self.dataset["start_ms"], end_ms=self.dataset["end_ms"])
        with self.assertRaises(ValueError):
            BacktestConfig(**base, strategy="ml_signal")
        with self.assertRaises(ValueError):
            BacktestConfig(**base, model_id=self.model["id"])
