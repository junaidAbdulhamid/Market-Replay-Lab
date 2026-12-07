import unittest

from lab.exchange import Exchange, Quote
from lab.orders import Intent, OrderBook, Status
from lab.portfolio import Portfolio
from lab.replay import Replay
from lab.risk import Limits, RiskGate


class RiskTests(unittest.TestCase):
    def test_pending_exposure_fill_settlement_and_stop(self):
        replay = Replay()
        book = OrderBook(replay, Exchange(fee_per_share=1))
        portfolio = Portfolio(10_000)
        gate = RiskGate(book, portfolio, Limits(10, 15_000, 5))
        order = gate.submit(Intent("a", "SIM", "buy", 4, 1_000), 0)
        self.assertIsNotNone(order)
        self.assertIsNone(gate.submit(Intent("b", "SIM", "buy", 2, 1_000), 0))
        self.assertEqual(gate.rejections[-1][2], "Position quantity limit exceeded")
        book.update_quote("SIM", Quote(990, 1_000, 10, 2))
        for event in replay:
            book.arrive(event.data)
            gate.settle(order)
        self.assertEqual(portfolio.cash_cents, 7_998)
        self.assertEqual(portfolio.buying_power, 5_996)
        gate.stop()
        self.assertEqual(order.status, Status.CANCELLED)
        self.assertEqual(portfolio.buying_power, 7_998)
        self.assertIsNone(gate.submit(Intent("c", "SIM", "buy", 1, 1_000), 0))
