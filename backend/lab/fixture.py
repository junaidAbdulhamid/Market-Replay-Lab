"""The original single-order demo, reconstructed from the project specification."""

from .exchange import Exchange, Quote
from .orders import Intent, OrderBook
from .replay import Priority, Replay

LIMIT_CENTS = 5_000
QUOTES = ((0, 5_000, 100), (100, 5_000, 40), (400, 5_100, 100))


def run_fixture(quantity: int, latency_ms: int) -> dict:
    if quantity <= 0 or latency_ms < 0:
        raise ValueError("Quantity must be positive and latency must be nonnegative")
    replay = Replay()
    for time, price, size in QUOTES:
        replay.schedule(time, Priority.MARKET, "quote", {"price_cents": price, "size": size})
    book = OrderBook(replay, Exchange())
    order = book.submit(Intent("fixture-1", "SIM", "buy", quantity, LIMIT_CENTS, "ioc"), latency_ms)
    history = [{"time_ms": 0, "kind": "submission", "quantity": quantity}]
    for event in replay:
        if event.kind == "quote":
            price, size = event.data["price_cents"], event.data["size"]
            book.update_quote("SIM", Quote(price, price, 0, size))
            history.append({"time_ms": event.time, "kind": "quote", **event.data})
        else:
            history.append({"time_ms": event.time, "kind": "arrival", "quantity": quantity})
            book.arrive(event.data)
            for fill in order.fills:
                history.append({
                    "time_ms": fill.time_ms, "kind": "fill",
                    "quantity": fill.quantity, "price_cents": fill.price_cents,
                })
    filled = quantity - order.remaining
    cost = sum(fill.quantity * fill.price_cents for fill in order.fills)
    return {
        "quantity": quantity, "latency_ms": latency_ms, "filled": filled,
        "unfilled": quantity - filled, "cost_cents": cost, "history": history,
    }


def compare_fixture(quantity: int, a_ms: int, b_ms: int) -> dict:
    runs = [run_fixture(quantity, latency) for latency in (a_ms, b_ms)]
    evidence = []
    for run in runs:
        quote = next(event for event in reversed(run["history"])
                     if event["kind"] == "quote" and event["time_ms"] <= run["latency_ms"])
        evidence.append(quote)
    return {"runs": runs, "first_order": "fixture-1" if a_ms != b_ms else None,
            "arrival_quotes": evidence}
