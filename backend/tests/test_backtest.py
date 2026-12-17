import os
import unittest
from tempfile import TemporaryDirectory
from unittest.mock import patch

from lab import run_log
from lab.backtest import run
from lab.comparison import compare
from lab.config import BacktestConfig
from lab.fixture import compare_fixture


def events():
    result = []
    for minute in range(8):
        now = minute * 60_000
        for symbol in ("SIM", "DEMO"):
            price = 1000 + minute * 10
            result.extend([
                {"sequence": len(result), "time_ms": now, "symbol": symbol, "kind": "quote",
                 "bid": price - 1, "ask": price + 1, "bid_size": 20, "ask_size": 20, "close": 0},
                {"sequence": len(result) + 1, "time_ms": now, "symbol": symbol, "kind": "bar",
                 "bid": 0, "ask": 0, "bid_size": 0, "ask_size": 0, "close": price},
            ])
    return result


class BacktestTests(unittest.TestCase):
    def setUp(self):
        self.config = BacktestConfig(dataset_id="a" * 64, symbols=["SIM", "DEMO"], start_ms=0,
                                     end_ms=420_000, short=2, long=3, benchmark="SIM")

    def test_replay_is_reproducible_and_uses_only_prior_bars(self):
        full = run(self.config, events(), lambda _: None)
        repeat = run(self.config, events(), lambda _: None)
        self.assertEqual(full, repeat)
        self.assertEqual({order["symbol"] for order in full["orders"]}, {"SIM", "DEMO"})
        self.assertTrue(all(order["submitted_ms"] == 120_000 for order in full["orders"]))
        prefix = run(self.config.model_copy(update={"end_ms": 120_000}),
                     [event for event in events() if event["time_ms"] <= 120_000], lambda _: None)
        self.assertEqual(prefix["orders"], full["orders"])
        self.assertIsNone(full["metrics"]["sharpe"])

    def test_comparison_and_risk_rejection(self):
        a = run(self.config, events(), lambda _: None)
        variant = self.config.model_copy(update={"max_order_quantity": 1})
        b = run(variant, events(), lambda _: None)
        self.assertEqual(b["metrics"]["rejection_rate"], 1)
        with TemporaryDirectory() as folder, patch.dict(os.environ, {"MARKET_REPLAY_RUNS": folder}):
            run_log.write("a" * 64, a.pop("events"))
            run_log.write("b" * 64, b.pop("events"))
            result = compare({"id": "a" * 64, "config": self.config.model_dump(), "result": a},
                             {"id": "b" * 64, "config": variant.model_dump(), "result": b})
        self.assertIsNone(result["first_decision"])
        self.assertTrue(result["first_order"]["evidence_a"])
        self.assertEqual(result["first_order"]["b"]["status"], "rejected")

    def test_emergency_stop_cancels_in_transit_orders(self):
        variant = self.config.model_copy(update={"latency_ms": 15_000, "stop_at_ms": 125_000})
        results = run(variant, events(), lambda _: None)
        self.assertTrue(results["orders"])
        self.assertTrue(all(order["status"] == "cancelled" for order in results["orders"]))
        self.assertTrue(any(event["kind"] == "kill_switch" for event in results["events"]))
        self.assertEqual(results["curve"][-1]["reserved_cents"], 0)

    def test_flagship_comparison_points_to_quote(self):
        result = compare_fixture(100, 0, 250)
        self.assertEqual([run["filled"] for run in result["runs"]], [100, 40])
        self.assertEqual(result["arrival_quotes"][1]["time_ms"], 100)
        self.assertEqual(result["arrival_quotes"][1]["size"], 40)

    def test_loss_limit_rechecks_after_fill_before_another_same_time_arrival(self):
        config = self.config.model_copy(update={"engine_version": "2", "capital_cents": 100_000,
                                                "fee_cents": 100, "daily_loss_bps": 50})
        result = run(config, events(), lambda _: None)
        fills = [event for event in result["events"] if event["kind"] == "fill"]
        stops = [event for event in result["events"] if event["kind"] == "kill_switch"]
        self.assertEqual([(fill["time_ms"], fill["quantity"], fill["price_cents"], fill["fee_cents"])
                          for fill in fills], [(120_000, 10, 1021, 1000)])
        self.assertEqual(stops[0]["time_ms"], 120_000)
        self.assertEqual(result["curve"][-1]["cash_cents"], 88_790)
        self.assertEqual(result["curve"][-1]["reserved_cents"], 0)
        legacy = run(config.model_copy(update={"engine_version": "1"}), events(), lambda _: None)
        self.assertEqual(sum(event["kind"] == "fill" for event in legacy["events"]), 2)

    def test_scheduled_stop_precedes_matching_timestamp_decisions(self):
        config = self.config.model_copy(update={"stop_at_ms": 120_000})
        result = run(config, events(), lambda _: None)
        self.assertFalse(any(event["kind"] == "fill" for event in result["events"]))
        self.assertTrue(all(order["status"] == "rejected" for order in result["orders"]))
