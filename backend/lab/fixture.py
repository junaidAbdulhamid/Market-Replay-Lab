"""The original single-order demo, reconstructed from the project specification."""

from .replay import Priority, Replay

LIMIT_CENTS = 5_000
QUOTES = ((0, 5_000, 100), (100, 5_000, 40), (400, 5_100, 100))


def run_fixture(quantity: int, latency_ms: int) -> dict:
    if quantity <= 0 or latency_ms < 0:
        raise ValueError("Quantity must be positive and latency must be nonnegative")
    replay = Replay()
    for time, price, size in QUOTES:
        replay.schedule(time, Priority.MARKET, "quote", {"price_cents": price, "size": size})
    replay.schedule(latency_ms, Priority.ARRIVAL, "arrival", {"quantity": quantity})
    history = [{"time_ms": 0, "kind": "submission", "quantity": quantity}]
    price = size = filled = cost = 0
    for event in replay:
        history.append({"time_ms": event.time, "kind": event.kind, **event.data})
        if event.kind == "quote":
            price, size = event.data["price_cents"], event.data["size"]
        elif price <= LIMIT_CENTS:
            filled = min(size, quantity)
            cost = filled * price
            history.append({
                "time_ms": event.time, "kind": "fill",
                "quantity": filled, "price_cents": price,
            })
    return {
        "quantity": quantity, "latency_ms": latency_ms, "filled": filled,
        "unfilled": quantity - filled, "cost_cents": cost, "history": history,
    }
