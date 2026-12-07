"""Historical event replay through the shared strategy, risk, exchange, and ledger."""

from dataclasses import asdict

from .analytics import summarize
from .config import BacktestConfig
from .exchange import Exchange, Quote
from .orders import ACTIVE, Intent, OrderBook, Status
from .portfolio import Portfolio, Position
from .replay import Priority, Replay
from .risk import Limits, RiskGate
from .strategies import Strategy, StrategyContext


def run(config: BacktestConfig, events: list[dict], progress) -> dict:
    if not events or len(events) > 100_000:
        raise ValueError("A run requires between 1 and 100,000 market events")
    clock = Replay()
    book = OrderBook(clock, Exchange(config.fee_cents, config.slippage_cents))
    portfolio = Portfolio(config.capital_cents)
    gate = RiskGate(book, portfolio, Limits(config.max_order_quantity, config.max_order_value_cents,
                                            config.max_position_quantity))
    strategy = Strategy(config.strategy, config.short, config.long, config.threshold_bps)
    for event in events:
        clock.schedule(event["time_ms"], Priority.MARKET if event["kind"] == "quote" else Priority.CONTROL,
                       "market", event)
    if config.stop_at_ms is not None:
        clock.schedule(config.stop_at_ms, Priority.CONTROL, "stop", None)

    marks = {}
    quotes_at = {}
    curve = []
    history = []
    records = {}
    peak = day_open = config.capital_cents
    day = None
    benchmark_open = None
    processed = 0
    snapshot = portfolio.snapshot(marks)

    def audit(order):
        key = order.intent.order_id
        record = records[key]
        old_count = len(record["fills"])
        before = portfolio.realized_cents
        gate.settle(order)
        if record["status"] != order.status.value:
            strategy.on_order_update(order)
        for fill in order.fills[old_count:]:
            details = asdict(fill) | {"latency_ms": fill.time_ms - record["submitted_ms"],
                                      "slippage_cents": config.slippage_cents * fill.quantity}
            record["fills"].append(details)
            history.append({"time_ms": clock.time, "kind": "fill", **details})
            strategy.on_fill(fill)
        if order.intent.side == "sell" and len(order.fills) > old_count:
            record["realized_cents"] = (record["realized_cents"] or 0) + portfolio.realized_cents - before
        record["status"] = order.status.value
        record["history"] = order.history
        record["had_partial"] = any(status == Status.PARTIAL.value for _, status in order.history)

    for event in clock:
        if event.time > config.end_ms:
            break
        now = event.time
        if day != now // 86_400_000:
            day = now // 86_400_000
            day_open = portfolio.snapshot(marks)["equity_cents"]
        if event.kind == "stop":
            gate.stop()
            history.append({"kind": "kill_switch", "time_ms": now, "reason": "Scheduled emergency stop"})
            for order in book.orders.values():
                audit(order)
        elif event.kind == "order_arrival":
            order = book.orders[event.data]
            if order.status != Status.IN_TRANSIT:
                continue
            history.append({"kind": "arrival", "time_ms": now, "order_id": event.data})
            last_quote = quotes_at.get(order.intent.symbol)
            if last_quote is None or now - last_quote > config.stale_ms:
                book.close(event.data)
                history.append({"kind": "risk", "time_ms": now, "order_id": event.data, "reason": "Stale quote at arrival"})
            else:
                book.arrive(event.data)
            audit(order)
        else:
            market = event.data
            symbol = market["symbol"]
            processed += 1
            history.append({"kind": market["kind"], "time_ms": now, "symbol": symbol,
                            **{key: market[key] for key in ("bid", "ask", "bid_size", "ask_size", "close")}})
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
            if not gate.stopped and ((day_open - equity) * 10_000 >= day_open * config.daily_loss_bps
                                     or (peak - equity) * 10_000 >= peak * config.drawdown_bps):
                gate.stop()
                history.append({"kind": "kill_switch", "time_ms": now, "reason": "Loss or drawdown limit"})
                for order in book.orders.values():
                    audit(order)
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
                                     "limit_cents": limit, "status": "rejected", "fills": [], "history": [],
                                     "realized_cents": None, "submitted_ms": now, "had_partial": False}
                history.append({"kind": "decision", "time_ms": now, "order_id": order_id,
                                "symbol": symbol, "side": side, "quantity": shares})
                order = None if reason else gate.submit(Intent(order_id, symbol, side, shares, limit, "ioc"),
                                                       config.latency_ms)
                if order:
                    audit(order)
                else:
                    reason = reason or gate.rejections[-1][2]
                    records[order_id]["reason"] = reason
                    history.append({"kind": "risk", "time_ms": now, "order_id": order_id, "reason": reason})
            if processed % 100 == 0:
                progress(processed * 100 // len(events))

        if marks:
            snapshot = portfolio.snapshot(marks)
            peak = max(peak, snapshot["equity_cents"])
            point = {"time_ms": now, **snapshot, "drawdown": 1 - snapshot["equity_cents"] / peak,
                     "benchmark_return": marks[config.benchmark] / benchmark_open - 1 if benchmark_open else None}
            if curve and curve[-1]["time_ms"] == now:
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
    return {"orders": orders, "events": history, "curve": curve,
            "positions": {symbol: asdict(position) | {"mark_cents": marks[symbol]}
                          for symbol, position in portfolio.positions.items()},
            "metrics": summarize(curve, orders, config.capital_cents, turnover)}
