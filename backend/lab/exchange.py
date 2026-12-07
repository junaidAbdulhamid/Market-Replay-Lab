"""Price and liquidity rules for the simulated top-of-book exchange."""

from dataclasses import dataclass
from typing import Literal

Side = Literal["buy", "sell"]
TimeInForce = Literal["gtc", "ioc"]


@dataclass
class Quote:
    bid: int
    ask: int
    bid_size: int
    ask_size: int

    def __post_init__(self) -> None:
        if not 0 < self.bid <= self.ask or min(self.bid_size, self.ask_size) < 0:
            raise ValueError("Invalid quote")


@dataclass(frozen=True)
class Fill:
    order_id: str
    time_ms: int
    quantity: int
    price_cents: int
    fee_cents: int


class Exchange:
    def __init__(self, fee_per_share: int = 0, slippage_cents: int = 0) -> None:
        if min(fee_per_share, slippage_cents) < 0:
            raise ValueError("Fees and slippage must be nonnegative")
        self.fee_per_share = fee_per_share
        self.slippage_cents = slippage_cents
        self.quotes: dict[str, Quote] = {}

    def update_quote(self, symbol: str, quote: Quote) -> None:
        self.quotes[symbol] = Quote(quote.bid, quote.ask, quote.bid_size, quote.ask_size)

    def match(
        self, order_id: str, time_ms: int, symbol: str, side: Side,
        remaining: int, limit_cents: int | None,
    ) -> Fill | None:
        quote = self.quotes.get(symbol)
        if quote is None:
            return None
        buying = side == "buy"
        price = quote.ask + self.slippage_cents if buying else quote.bid - self.slippage_cents
        if price <= 0 or (
            limit_cents is not None and (price > limit_cents if buying else price < limit_cents)
        ):
            return None
        quantity = min(remaining, quote.ask_size if buying else quote.bid_size)
        if quantity <= 0:
            return None
        if buying:
            quote.ask_size -= quantity
        else:
            quote.bid_size -= quantity
        return Fill(order_id, time_ms, quantity, price, quantity * self.fee_per_share)
