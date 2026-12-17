import os
import unittest
from tempfile import TemporaryDirectory
from unittest.mock import patch

from lab.analytics import summarize
from lab.comparison import compare
from lab.config import BacktestConfig
from lab.backtest import run
from lab import run_log
from test_backtest import events


class CrossWorkspaceTests(unittest.TestCase):
    def test_first_divergence_uses_numeric_sequence_and_evidence_order(self):
        def side(run_id, status):
            orders = [{"id": f"SIM:{sequence}", "submitted_ms": 100, "symbol": "SIM", "quantity": 1,
                       "side": "buy", "status": status} for sequence in (2, 10)]
            history = [{"kind": "quote", "time_ms": 90, "symbol": "SIM", "ask": 1000},
                       {"kind": "decision", "time_ms": 100, "order_id": "SIM:2"},
                       {"kind": "decision", "time_ms": 100, "order_id": "SIM:10"},
                       {"kind": "quote", "time_ms": 115, "symbol": "SIM", "ask": 1005},
                       {"kind": "arrival", "time_ms": 120, "order_id": "SIM:2"}]
            run_log.write(run_id, history)
            return {"id": run_id, "config": {"dataset_id": "same"}, "result": {"orders": orders, "metrics": {}}}

        with TemporaryDirectory() as folder, patch.dict(os.environ, {"MARKET_REPLAY_RUNS": folder}):
            diff = compare(side("a" * 64, "filled"), side("b" * 64, "cancelled"))
        self.assertEqual(diff["first_order"]["id"], "SIM:2")
        self.assertEqual([event["time_ms"] for event in diff["first_order"]["evidence_a"]], [90, 100, 115, 120])

    def test_analytics_reconciles_execution_metrics_with_independent_fixture(self):
        curve = [{"time_ms": 0, "equity_cents": 10_000, "drawdown": 0},
                 {"time_ms": 86_400_000, "equity_cents": 9_000, "drawdown": .1, "realized_cents": -1_000,
                  "unrealized_cents": 0, "benchmark_return": .05}]
        fill = {"quantity": 3, "latency_ms": 20, "fee_cents": 30, "slippage_cents": 6}
        orders = [{"status": "cancelled", "quantity": 5, "fills": [fill], "had_partial": True},
                  {"status": "rejected", "quantity": 100, "fills": [], "had_partial": False}]
        metrics = summarize(curve, orders, 10_000, 3_000)
        self.assertAlmostEqual(metrics["total_return"], -.1)
        self.assertAlmostEqual(metrics["relative_return"], -.15)
        self.assertEqual(metrics["max_drawdown"], .1)
        self.assertEqual(metrics["fill_rate"], .6)
        self.assertEqual(metrics["rejection_rate"], .5)
        self.assertEqual(metrics["fees_cents"], 30)
        self.assertEqual(metrics["mean_execution_latency_ms"], 20)
        self.assertIsNone(metrics["sharpe"])

    def test_risk_retains_intrastamp_reservation_peak_after_orders_settle(self):
        config = BacktestConfig(dataset_id="a" * 64, symbols=["SIM", "DEMO"], start_ms=0, end_ms=120_000,
                                short=2, long=3, capital_cents=100_000, fee_cents=10)
        result = run(config, [event for event in events() if event["time_ms"] <= config.end_ms], lambda _: None)
        self.assertEqual(result["risk"]["max_exposure_bps"], 2062)
        self.assertEqual(result["curve"][-1]["reserved_cents"], 0)
        debits = sum(fill["quantity"] * fill["price_cents"] + fill["fee_cents"]
                     for order in result["orders"] for fill in order["fills"])
        self.assertEqual(result["curve"][-1]["cash_cents"], config.capital_cents - debits)
