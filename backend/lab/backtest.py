"""Historical event replay through the shared strategy, risk, exchange, and ledger."""

from dataclasses import asdict
from typing import Callable, Iterable

from .analytics import summarize
from .config import BacktestConfig
from .exchange import Exchange, Quote
from .orders import ACTIVE, Intent, OrderBook, Status
from .portfolio import Portfolio, Position
from .replay import Priority, Replay
from .risk import Limits, RiskGate
from .strategies import Strategy, StrategyContext


MAX_CURVE_POINTS = 20_000


def run(config: BacktestConfig, events: Iterable[dict], progress, *, warmup: list[dict] | None = None,
        total: int | None = None, sink: Callable[[dict], None] | None = None) -> dict:
    """Replay time-ordered market events through strategy, risk, exchange, and ledger.

    events may be a list or a lazy iterator (pass total for progress reporting). With a sink, the
    event log is streamed to it and omitted from the returned result; otherwise it is returned.
    The equity curve keeps at most one point per bucket of (end - start) / MAX_CURVE_POINTS ms,
    retaining the last snapshot and the deepest drawdown in each bucket; buckets never span a UTC day.
    """
    if total is None and hasattr(events, "__len__"):
        total = len(events)
    if total == 0:
        raise ValueError("No market events in the run interval")
    bucket_ms = max(1, -(-(config.end_ms - config.start_ms) // MAX_CURVE_POINTS))
    clock = Replay()
    book = OrderBook(clock, Exchange(config.fee_cents, config.slippage_cents))
    portfolio = Portfolio(config.capital_cents)
    gate = RiskGate(book, portfolio, Limits(config.max_order_quantity, config.max_order_value_cents,
                                            config.max_position_quantity))
    strategy = Strategy(config.strategy, config.short, config.long, config.threshold_bps)
    for event in warmup or []:
        if event["time_ms"] >= config.start_ms:
            raise ValueError("Warmup data must precede the scoring window")
        strategy.on_market_event(event, StrategyContext(event["time_ms"], event["symbol"], 0, True))
    # The strategy starts the scored interval flat. Its first eligible bar can
    # enter an already established trend, as in a regular standalone backtest.
    strategy.prior.clear()
    clock.feed(events, lambda event: (event["time_ms"], Priority.MARKET if event["kind"] == "quote" else Priority.CONTROL,
                                      "market"))
    clock.schedule(config.end_ms, Priority.FINAL, "finish", None)
    revised = config.engine_version == "2"
    if config.stop_at_ms is not None:
        clock.schedule(config.stop_at_ms, Priority.STOP if revised else Priority.CONTROL, "stop", None)

    marks = {}
    quotes_at = {}
    curve = []
    history: list[dict] = []
    record_event = sink or history.append
    records = {}
    peak = day_open = config.capital_cents
    day = None
    benchmark_open = None
    processed = 0
    peak_observed = {"exposure_bps": 0, "daily_loss_bps": 0, "max_position_quantity": 0, "quote_age_ms": 0}

    def audit(order):
        key = order.intent.order_id
        record = records[key]
        old_count = len(record["fills"])
        before = portfolio.realized_cents
        gate.settle(order)
        if record["status"] != order.status.value:
            strategy.on_order_update(order)
            if revised and order.status in (Status.CANCELLED, Status.EXPIRED) and not order.fills:
                record_event({"time_ms": clock.time, "kind": order.status.value, "symbol": order.intent.symbol,
                                "order_id": key, "quantity": order.remaining})
        for fill in order.fills[old_count:]:
            quote = book.exchange.quotes[order.intent.symbol]
            details = asdict(fill) | {"symbol": order.intent.symbol, "side": order.intent.side,
                                      "bid_remaining": quote.bid_size, "ask_remaining": quote.ask_size,
                                      "latency_ms": fill.time_ms - record["submitted_ms"],
                                      "slippage_cents": config.slippage_cents * fill.quantity}
            record["fills"].append(details)
            record_event({"time_ms": clock.time, "kind": "fill", **details})
            strategy.on_fill(fill)
        if order.intent.side == "sell" and len(order.fills) > old_count:
            record["realized_cents"] = (record["realized_cents"] or 0) + portfolio.realized_cents - before
        record["status"] = order.status.value
        record["history"] = order.history
        record["had_partial"] = any(status == Status.PARTIAL.value for _, status in order.history)

    def stop(reason: str) -> None:
        gate.stop()
        record_event({"kind": "kill_switch", "time_ms": clock.time, "reason": reason})
        for order in book.orders.values():
            audit(order)

    def enforce_loss_limit(equity: int) -> None:
        if gate.stopped:
            return
        if ((day_open - equity) * 10_000 >= day_open * config.daily_loss_bps
                or (peak - equity) * 10_000 >= peak * config.drawdown_bps):
            stop("Loss or drawdown limit")

    for event in clock:
        if event.kind == "finish":
            break
        now = event.time
        if day != now // 86_400_000:
            day = now // 86_400_000
            day_open = portfolio.snapshot(marks)["equity_cents"]
        if event.kind == "stop":
            stop("Scheduled emergency stop")
        elif event.kind == "order_arrival":
            order = book.orders[event.data]
            if order.status != Status.IN_TRANSIT:
                continue
            record_event({"kind": "arrival", "time_ms": now, "order_id": event.data})
            last_quote = quotes_at.get(order.intent.symbol)
            if last_quote is None or now - last_quote > config.stale_ms:
                book.close(event.data)
                record_event({"kind": "risk", "time_ms": now, "order_id": event.data, "reason": "Stale quote at arrival"})
            else:
                book.arrive(event.data)
            audit(order)
            if revised:
                enforce_loss_limit(portfolio.snapshot(marks)["equity_cents"])
        else:
            market = event.data
            symbol = market["symbol"]
            processed += 1
            record_event({"kind": market["kind"], "time_ms": now, "symbol": symbol,
                            **{key: market[key] for key in ("bid", "ask", "bid_size", "ask_size", "close")},
                            **({"size": market["size"]} if market["kind"] == "trade" and "size" in market else {})})
            if market["kind"] == "quote":
                marks[symbol] = (market["ask"] + market["bid"]) // 2
                quotes_at[symbol] = now
                working = list(book.working.get(symbol, {}).values())
                book.update_quote(symbol, Quote(market["bid"], market["ask"], market["bid_size"], market["ask_size"]))
                for order in working:
                    audit(order)
            else:
                marks[symbol] = market["close"]
            if symbol == config.benchmark and benchmark_open is None:
                benchmark_open = marks[symbol]

            snapshot = portfolio.snapshot(marks)
            equity = snapshot["equity_cents"]
            peak = max(peak, equity)
            enforce_loss_limit(equity)
            quantity = portfolio.positions.get(symbol, Position()).quantity
            pending = any(item.symbol == symbol for item in portfolio.reservations.values())
            side = strategy.on_market_event(market, StrategyContext(now, symbol, quantity, pending))
            if side:
                quote = book.exchange.quotes.get(symbol)
                shares = config.quantity if side == "buy" else quantity
                order_id = f"{symbol}:{market['sequence']}"
                limit = ((quote.ask + config.slippage_cents if side == "buy" else quote.bid - config.slippage_cents)
                         if quote else 0)
                reason = None
                if limit <= 0 or now - quotes_at.get(symbol, -config.stale_ms - 1) > config.stale_ms:
                    reason = "No fresh quote"
                elif side == "buy":
                    exposure = equity - portfolio.cash_cents + snapshot["reserved_cents"]
                    if (exposure + shares * (limit + config.fee_cents)) * 10_000 > equity * config.max_exposure_bps:
                        reason = "Portfolio exposure limit exceeded"
                records[order_id] = {"id": order_id, "symbol": symbol, "side": side, "quantity": shares,
                                     "limit_cents": limit, "status": "rejected", "fills": [],
                                     "history": [(now, "created"), (now, "risk_pending"), (now, "rejected")],
                                     "realized_cents": None, "submitted_ms": now, "had_partial": False}
                record_event({"kind": "decision", "time_ms": now, "order_id": order_id,
                                "symbol": symbol, "side": side, "quantity": shares})
                order = None if reason else gate.submit(Intent(order_id, symbol, side, shares, limit, "ioc"),
                                                       config.latency_ms)
                if order:
                    audit(order)
                else:
                    reason = reason or gate.rejections[-1][2]
                    records[order_id]["reason"] = reason
                    record_event({"kind": "risk", "time_ms": now, "order_id": order_id, "reason": reason})
            if processed % 1000 == 0 and total:
                progress(min(99, processed * 100 // total))

        if marks:
            snapshot = portfolio.snapshot(marks)
            peak = max(peak, snapshot["equity_cents"])
            equity = snapshot["equity_cents"]
            exposure = equity - portfolio.cash_cents + snapshot["reserved_cents"]
            point = {"time_ms": now, **snapshot, "drawdown": 1 - equity / peak,
                     "exposure_bps": exposure * 10_000 // equity if equity else 0,
                     "daily_loss_bps": max(0, (day_open - equity) * 10_000 // day_open) if day_open else 0,
                     "max_position_quantity": max((position.quantity for position in portfolio.positions.values()), default=0),
                     "quote_age_ms": max((now - quote_at for quote_at in quotes_at.values()), default=0),
                     "benchmark_return": marks[config.benchmark] / benchmark_open - 1 if benchmark_open else None}
            for key in peak_observed:
                peak_observed[key] = max(peak_observed[key], point[key])
            # Points merge only within one bucket and one UTC day, so daily and monthly closes stay exact.
            if curve and curve[-1]["time_ms"] // bucket_ms == now // bucket_ms and \
                    curve[-1]["time_ms"] // 86_400_000 == now // 86_400_000:
                point["drawdown"] = max(curve[-1]["drawdown"], point["drawdown"])
                curve[-1] = point
            else:
                curve.append(point)

    for order in book.orders.values():
        if order.status in ACTIVE:
            book.close(order.intent.order_id, Status.EXPIRED)
            audit(order)
    if not curve:
        raise ValueError("No market events in the run interval")
    curve[-1].update(portfolio.snapshot(marks))
    orders = list(records.values())
    turnover = sum(fill["quantity"] * fill["price_cents"] for order in orders for fill in order["fills"])
    progress(100)
    risk = {
        "max_order_quantity": max((order["quantity"] for order in orders), default=0),
        "max_order_value_cents": max((order["quantity"] * order["limit_cents"] for order in orders), default=0),
        "max_position_quantity": peak_observed["max_position_quantity"],
        "max_exposure_bps": peak_observed["exposure_bps"],
        "daily_loss_bps": peak_observed["daily_loss_bps"],
        "drawdown_bps": round(max(point["drawdown"] for point in curve) * 10_000),
        "stale_ms": peak_observed["quote_age_ms"],
    }
    result = {"orders": orders, "curve": curve, "risk": risk, "market_events": processed,
              "positions": {symbol: asdict(position) | {"mark_cents": marks[symbol]}
                            for symbol, position in portfolio.positions.items()},
              "metrics": summarize(curve, orders, config.capital_cents, turnover)}
    if sink is None:
        result["events"] = history
    return result
