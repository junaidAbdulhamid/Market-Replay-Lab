"""Long-only whole-share accounting with integer-cent cost basis."""

from dataclasses import dataclass

from .exchange import Fill, Side


@dataclass(frozen=True)
class Position:
    quantity: int = 0
    basis_cents: int = 0


@dataclass
class Reservation:
    symbol: str
    side: Side
    remaining: int
    cents_per_share: int


class Portfolio:
    def __init__(self, cash_cents: int) -> None:
        if cash_cents < 0:
            raise ValueError("Starting cash must be nonnegative")
        self.cash_cents = cash_cents
        self.realized_cents = 0
        self.positions: dict[str, Position] = {}
        self.reservations: dict[str, Reservation] = {}
        self.transactions: dict[tuple[str, int], Fill] = {}

    @property
    def buying_power(self) -> int:
        return self.cash_cents - sum(
            item.remaining * item.cents_per_share
            for item in self.reservations.values() if item.side == "buy"
        )

    def available_shares(self, symbol: str) -> int:
        return self.positions.get(symbol, Position()).quantity - sum(
            item.remaining for item in self.reservations.values()
            if item.symbol == symbol and item.side == "sell"
        )

    def reserve(self, order_id: str, symbol: str, side: Side, shares: int, unit_cost: int) -> None:
        if order_id in self.reservations or shares <= 0 or unit_cost <= 0:
            raise ValueError("Invalid or duplicate reservation")
        if side == "buy" and shares * unit_cost > self.buying_power:
            raise ValueError("Insufficient buying power")
        if side == "sell" and shares > self.available_shares(symbol):
            raise ValueError("Insufficient available shares")
        self.reservations[order_id] = Reservation(symbol, side, shares, unit_cost)

    def apply(self, fill: Fill, sequence: int) -> None:
        key = (fill.order_id, sequence)
        if key in self.transactions:
            if self.transactions[key] != fill:
                raise ValueError("Conflicting duplicate fill")
            return
        reservation = self.reservations[fill.order_id]
        shares = fill.quantity
        if not 0 < shares <= reservation.remaining or fill.price_cents <= 0 or fill.fee_cents < 0:
            raise ValueError("Invalid fill")
        position = self.positions.get(reservation.symbol, Position())
        value = shares * fill.price_cents
        gross_cost = value + fill.fee_cents
        if reservation.side == "buy":
            if gross_cost > shares * reservation.cents_per_share:
                raise ValueError("Fill exceeds reserved capital")
            self.cash_cents -= gross_cost
            position = Position(position.quantity + shares, position.basis_cents + gross_cost)
        else:
            proceeds = value - fill.fee_cents
            if proceeds < 0 or shares > position.quantity:
                raise ValueError("Invalid sale proceeds or quantity")
            basis = position.basis_cents * shares // position.quantity
            self.cash_cents += proceeds
            self.realized_cents += proceeds - basis
            position = Position(position.quantity - shares, position.basis_cents - basis)
        self.positions[reservation.symbol] = position
        self.transactions[key] = fill
        reservation.remaining -= shares
        if reservation.remaining == 0:
            self.release(fill.order_id)

    def release(self, order_id: str) -> None:
        self.reservations.pop(order_id, None)

    def snapshot(self, marks: dict[str, int]) -> dict:
        value = unrealized = 0
        for symbol, position in self.positions.items():
            if position.quantity:
                market_value = marks[symbol] * position.quantity
                value += market_value
                unrealized += market_value - position.basis_cents
        return {
            "cash_cents": self.cash_cents,
            "buying_power_cents": self.buying_power,
            "reserved_cents": self.cash_cents - self.buying_power,
            "equity_cents": self.cash_cents + value,
            "realized_cents": self.realized_cents,
            "unrealized_cents": unrealized,
        }
