import unittest

from lab.exchange import Exchange, Quote
from lab.orders import Intent, OrderBook, Status
from lab.replay import Priority, Replay


class OrdersTests(unittest.TestCase):
    def setUp(self):
        self.replay = Replay()
        self.book = OrderBook(self.replay, Exchange(fee_per_share=2, slippage_cents=1))

    def process(self):
        for event in self.replay:
            if event.kind == "quote":
                self.book.update_quote("SIM", event.data)
            elif event.kind == "order_arrival":
                self.book.arrive(event.data)
            elif event.kind == "order_expiry":
                self.book.close(event.data, Status.EXPIRED)

    def test_orders_share_liquidity_and_refresh_on_next_quote(self):
        self.replay.schedule(10, Priority.MARKET, "quote", Quote(4990, 5000, 20, 10))
        self.replay.schedule(20, Priority.MARKET, "quote", Quote(4990, 5000, 20, 3))
        first = self.book.submit(Intent("a", "SIM", "buy", 7, 5001), 10)
        second = self.book.submit(Intent("b", "SIM", "buy", 8, 5001), 10)
        self.process()
        self.assertEqual(first.status, Status.FILLED)
        self.assertEqual([(f.time_ms, f.quantity, f.fee_cents) for f in second.fills],
                         [(10, 3, 6), (20, 3, 6)])
        self.assertEqual(second.remaining, 2)
        self.book.close("b")
        self.assertEqual(second.status, Status.CANCELLED)

    def test_expiry_precedes_tied_arrival(self):
        self.replay.schedule(10, Priority.MARKET, "quote", Quote(4990, 5000, 20, 10))
        order = self.book.submit(Intent("a", "SIM", "buy", 1, 5001), 10, expires_ms=10)
        self.process()
        self.assertEqual(order.status, Status.EXPIRED)
        self.assertEqual(order.fills, [])

    def test_slippage_respects_limit_and_ioc(self):
        self.replay.schedule(10, Priority.MARKET, "quote", Quote(4990, 5000, 20, 10))
        order = self.book.submit(Intent("a", "SIM", "buy", 1, 5000, "ioc"), 10)
        self.process()
        self.assertEqual(order.status, Status.CANCELLED)
        self.assertEqual(order.fills, [])
        with self.assertRaisesRegex(ValueError, "Duplicate"):
            self.book.submit(order.intent, 0)
