import unittest

from lab.fixture import run_fixture
from lab.replay import Priority, Replay


class ReplayTests(unittest.TestCase):
    def test_legacy_regression(self):
        scenarios = [
            (100, 0, 100), (100, 99, 100), (100, 100, 40), (100, 250, 40),
            (100, 400, 0), (20, 250, 20), (150, 250, 40), (40, 250, 40),
        ]
        for quantity, latency, expected in scenarios:
            with self.subTest(quantity=quantity, latency=latency):
                result = run_fixture(quantity, latency)
                self.assertEqual(result["filled"], expected)
                self.assertEqual(result["unfilled"], quantity - expected)
                self.assertEqual(result["cost_cents"], expected * 5000)
                self.assertEqual(result, run_fixture(quantity, latency))

    def test_ties_follow_priority_then_sequence(self):
        replay = Replay()
        replay.schedule(5, Priority.ARRIVAL, "arrive", None)
        replay.schedule(5, Priority.MARKET, "quote 1", None)
        replay.schedule(5, Priority.MARKET, "quote 2", None)
        self.assertEqual([event.kind for event in replay], ["quote 1", "quote 2", "arrive"])

    def test_order_can_schedule_future_events(self):
        replay = Replay()
        replay.schedule(5, Priority.MARKET, "quote", None)
        events = iter(replay)
        self.assertEqual(next(events).time, 5)
        replay.schedule(10, Priority.ARRIVAL, "arrive", None)
        self.assertEqual(next(events).time, 10)
        with self.assertRaises(ValueError):
            replay.schedule(9, Priority.MARKET, "past", None)
