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

    def test_generated_orders_respect_liquidity_arrival_and_limit_invariants(self):
        import random

        randomizer = random.Random(41)
        for _ in range(100):
            clock = Replay()
            book = OrderBook(clock, Exchange(slippage_cents=randomizer.randint(0, 3)))
            size = randomizer.randint(0, 40)
            clock.schedule(0, Priority.MARKET, "quote", Quote(4990, 5000, size, size))
            for index in range(12):
                shares = randomizer.randint(1, 20)
                limit = randomizer.randint(4998, 5004)
                book.submit(Intent(str(index), "SIM", "buy", shares, limit), randomizer.randint(0, 12))
            for event in clock:
                if event.kind == "quote":
                    book.update_quote("SIM", event.data)
                else:
                    book.arrive(event.data)
            for order in book.orders.values():
                self.assertGreaterEqual(order.remaining, 0)
                for fill in order.fills:
                    self.assertGreaterEqual(fill.time_ms, order.arrival_ms)
                    self.assertLessEqual(fill.price_cents, order.intent.limit_cents)
            consumed = sum(fill.quantity for order in book.orders.values() for fill in order.fills)
            self.assertEqual(book.exchange.quotes["SIM"].ask_size + consumed, size)
            self.assertLessEqual(consumed, size)
