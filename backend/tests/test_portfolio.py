import unittest

from lab.exchange import Fill
from lab.portfolio import Portfolio


class PortfolioTests(unittest.TestCase):
    def test_partial_fills_reservations_and_cost_basis_reconcile(self):
        portfolio = Portfolio(10_000)
        portfolio.reserve("buy", "SIM", "buy", 3, 1_010)
        self.assertEqual(portfolio.buying_power, 6_970)
        fill = Fill("buy", 0, 2, 1_000, 5)
        portfolio.apply(fill, 1)
        portfolio.apply(fill, 1)
        self.assertEqual(portfolio.buying_power, 6_985)
        portfolio.release("buy")
        portfolio.reserve("sell", "SIM", "sell", 1, 1_100)
        portfolio.apply(Fill("sell", 10, 1, 1_100, 2), 1)
        summary = portfolio.snapshot({"SIM": 1_100})
        self.assertEqual(summary["realized_cents"], 96)
        self.assertEqual(summary["unrealized_cents"], 97)
        self.assertEqual(summary["equity_cents"], 10_193)

    def test_pending_reservations_prevent_overcommitment(self):
        portfolio = Portfolio(1_000)
        portfolio.reserve("a", "SIM", "buy", 1, 600)
        with self.assertRaisesRegex(ValueError, "buying power"):
            portfolio.reserve("b", "SIM", "buy", 1, 600)
        with self.assertRaisesRegex(ValueError, "available shares"):
            portfolio.reserve("c", "SIM", "sell", 1, 1)
