"""Trusted, versioned strategies with per-symbol trailing indicators."""

import inspect
from collections import defaultdict, deque
from dataclasses import dataclass

from .config import StrategyParameters
from .exchange import Fill
from .orders import Order

NAMES = {"moving_average": "Moving-average crossover", "momentum": "Momentum",
         "mean_reversion": "Mean reversion"}


@dataclass(frozen=True)
class StrategyContext:
    time_ms: int
    symbol: str
    shares: int
    pending: bool


class Strategy:
    def __init__(self, name: str, short: int, long: int, threshold_bps: int) -> None:
        self.name = name
        self.short = short
        self.long = long
        self.threshold = threshold_bps
        self.history = defaultdict(lambda: deque(maxlen=long))
        self.prior = {}

    def on_market_event(self, event: dict, context: StrategyContext) -> str | None:
        if event["kind"] != "bar":
            return None
        values = self.history[context.symbol]
        values.append(event["close"])
        if len(values) < self.long:
            return None
        signal = self.signal(list(values))
        previous = self.prior.get(context.symbol)
        self.prior[context.symbol] = signal
        if context.pending:
            return None
        if signal > 0 and context.shares == 0 and (self.name != "moving_average" or previous is None or previous <= 0):
            return "buy"
        if signal < 0 and context.shares > 0:
            return "sell"
        return None

    def on_order_update(self, order: Order) -> None:
        pass

    def on_fill(self, fill: Fill) -> None:
        pass

    def signal(self, values: list[int]) -> int:
        last, first = values[-1], values[0]
        if self.name == "momentum":
            change = (last - first) * 10_000
            return int(change > first * self.threshold) - int(change < -first * self.threshold)
        long_sum = sum(values)
        if self.name == "mean_reversion":
            delta = (long_sum - last * self.long) * 10_000
            return int(delta > long_sum * self.threshold) - int(delta < 0)
        delta = sum(values[-self.short:]) * self.long - long_sum * self.short
        return int(delta > 0) - int(delta < 0)


def catalog() -> list[dict]:
    schema = StrategyParameters.model_json_schema()["properties"]
    limits = {key: {"min": value["minimum"], "max": value["maximum"]} for key, value in schema.items()}
    defaults = StrategyParameters().model_dump()
    return [{"id": name, "name": title, "version": "1", "source": inspect.getsource(Strategy),
             "defaults": defaults, "limits": limits}
            for name, title in NAMES.items()]
