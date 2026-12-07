"""Pre-trade limits and emergency stop for bounded paper orders."""

from dataclasses import dataclass

from .orders import ACTIVE, Intent, Order, OrderBook
from .portfolio import Portfolio, Position


@dataclass(frozen=True)
class Limits:
    order_quantity: int
    order_value_cents: int
    position_quantity: int


class RiskGate:
    def __init__(self, book: OrderBook, portfolio: Portfolio, limits: Limits) -> None:
        self.book = book
        self.portfolio = portfolio
        self.limits = limits
        self.stopped = False
        self.rejections: list[tuple[int, str, str]] = []

    def submit(self, intent: Intent, latency_ms: int) -> Order | None:
        try:
            self._reserve(intent)
        except ValueError as error:
            self.rejections.append((self.book.replay.time, intent.order_id, str(error)))
            return None
        try:
            return self.book.submit(intent, latency_ms)
        except ValueError as error:
            self.portfolio.release(intent.order_id)
            self.rejections.append((self.book.replay.time, intent.order_id, str(error)))
            return None

    def _reserve(self, intent: Intent) -> None:
        if self.stopped:
            raise ValueError("Emergency stop is active")
        if intent.order_id in self.book.orders:
            raise ValueError("Duplicate order ID")
        if intent.limit_cents is None:
            raise ValueError("Risk-managed orders require an explicit limit price")
        if intent.quantity > self.limits.order_quantity:
            raise ValueError("Order quantity limit exceeded")
        if intent.quantity * intent.limit_cents > self.limits.order_value_cents:
            raise ValueError("Order value limit exceeded")
        if intent.side == "buy":
            position = self.portfolio.positions.get(intent.symbol, Position())
            pending = sum(
                item.remaining for item in self.portfolio.reservations.values()
                if item.symbol == intent.symbol and item.side == "buy"
            )
            if position.quantity + pending + intent.quantity > self.limits.position_quantity:
                raise ValueError("Position quantity limit exceeded")
        fee = self.book.exchange.fee_per_share
        if intent.side == "sell" and intent.limit_cents < fee:
            raise ValueError("Limit price does not cover fees")
        self.portfolio.reserve(
            intent.order_id, intent.symbol, intent.side, intent.quantity, intent.limit_cents + fee,
        )

    def settle(self, order: Order) -> None:
        if order.intent.order_id not in self.portfolio.reservations:
            return
        for index, fill in enumerate(order.fills):
            self.portfolio.apply(fill, index)
        if order.status not in ACTIVE:
            self.portfolio.release(order.intent.order_id)

    def stop(self) -> None:
        self.stopped = True
        for order in self.book.orders.values():
            if order.status in ACTIVE:
                self.book.close(order.intent.order_id)
                self.settle(order)
