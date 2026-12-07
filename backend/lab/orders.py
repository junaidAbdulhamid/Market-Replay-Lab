"""Order lifecycle and deterministic execution against shared quotes."""

from dataclasses import dataclass, field
from enum import Enum

from .exchange import Exchange, Fill, Quote, Side, TimeInForce
from .replay import Priority, Replay


class Status(str, Enum):
    CREATED = "created"
    RISK_PENDING = "risk_pending"
    ACCEPTED = "accepted"
    IN_TRANSIT = "in_transit"
    WORKING = "working"
    PARTIAL = "partially_filled"
    FILLED = "filled"
    CANCELLED = "cancelled"
    EXPIRED = "expired"
    REJECTED = "rejected"


ACTIVE = {Status.IN_TRANSIT, Status.WORKING, Status.PARTIAL}
MATCHABLE = {Status.WORKING, Status.PARTIAL}
TERMINAL_ACTIONS = {Status.CANCELLED, Status.EXPIRED}
TRANSITIONS = {
    Status.CREATED: {Status.RISK_PENDING},
    Status.RISK_PENDING: {Status.ACCEPTED, Status.REJECTED},
    Status.ACCEPTED: {Status.IN_TRANSIT},
    Status.IN_TRANSIT: {Status.WORKING} | TERMINAL_ACTIONS,
    Status.WORKING: {Status.PARTIAL, Status.FILLED} | TERMINAL_ACTIONS,
    Status.PARTIAL: {Status.PARTIAL, Status.FILLED} | TERMINAL_ACTIONS,
}


@dataclass(frozen=True)
class Intent:
    order_id: str
    symbol: str
    side: Side
    quantity: int
    limit_cents: int | None = None
    tif: TimeInForce = "gtc"

    def __post_init__(self) -> None:
        if not self.order_id or not self.symbol or self.quantity <= 0:
            raise ValueError("Order requires an ID, symbol, and positive quantity")
        if self.side not in ("buy", "sell") or self.tif not in ("gtc", "ioc"):
            raise ValueError("Invalid side or time in force")
        if self.limit_cents is not None and self.limit_cents <= 0:
            raise ValueError("Limit price must be positive")


@dataclass
class Order:
    intent: Intent
    arrival_ms: int
    status: Status = Status.CREATED
    fills: list[Fill] = field(default_factory=list)
    history: list[tuple[int, str]] = field(default_factory=list)

    @property
    def remaining(self) -> int:
        return self.intent.quantity - sum(fill.quantity for fill in self.fills)

    def record(self, now: int, status: Status) -> None:
        if status not in TRANSITIONS.get(self.status, set()):
            raise ValueError(f"Invalid order transition: {self.status.value} to {status.value}")
        self.status = status
        self.history.append((now, status.value))


class OrderBook:
    def __init__(self, replay: Replay, exchange: Exchange) -> None:
        self.replay = replay
        self.exchange = exchange
        self.orders: dict[str, Order] = {}
        self.working: dict[str, dict[str, Order]] = {}

    def submit(self, intent: Intent, latency_ms: int, expires_ms: int | None = None) -> Order:
        now = self.replay.time
        if intent.order_id in self.orders:
            raise ValueError("Duplicate order ID")
        if latency_ms < 0 or (expires_ms is not None and expires_ms <= now):
            raise ValueError("Invalid arrival latency or expiry")
        order = Order(intent, now + latency_ms)
        order.history.append((now, Status.CREATED.value))
        for status in (Status.RISK_PENDING, Status.ACCEPTED, Status.IN_TRANSIT):
            order.record(now, status)
        self.orders[intent.order_id] = order
        self.replay.schedule(order.arrival_ms, Priority.ARRIVAL, "order_arrival", intent.order_id)
        if expires_ms is not None:
            self.replay.schedule(expires_ms, Priority.CONTROL, "order_expiry", intent.order_id)
        return order

    def arrive(self, order_id: str) -> None:
        order = self.orders[order_id]
        if order.status != Status.IN_TRANSIT:
            return
        if self.replay.time != order.arrival_ms:
            raise ValueError("Arrival must occur at the scheduled time")
        order.record(self.replay.time, Status.WORKING)
        self.working.setdefault(order.intent.symbol, {})[order_id] = order
        self._match(order)
        if order.status in MATCHABLE and (order.intent.tif == "ioc" or order.intent.limit_cents is None):
            self.close(order_id, Status.CANCELLED)

    def update_quote(self, symbol: str, quote: Quote) -> None:
        self.exchange.update_quote(symbol, quote)
        for order in list(self.working.get(symbol, {}).values()):
            self._match(order)

    def close(self, order_id: str, status: Status = Status.CANCELLED) -> None:
        if status not in TERMINAL_ACTIONS:
            raise ValueError("Invalid terminal action")
        order = self.orders[order_id]
        if order.status in ACTIVE:
            order.record(self.replay.time, status)
            self.working.get(order.intent.symbol, {}).pop(order_id, None)

    def _match(self, order: Order) -> None:
        intent = order.intent
        fill = self.exchange.match(
            intent.order_id, self.replay.time, intent.symbol, intent.side,
            order.remaining, intent.limit_cents,
        )
        if fill is not None:
            order.fills.append(fill)
            order.record(self.replay.time, Status.PARTIAL if order.remaining else Status.FILLED)
            if not order.remaining:
                self.working[intent.symbol].pop(intent.order_id)
