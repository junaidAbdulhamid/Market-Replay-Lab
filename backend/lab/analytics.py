"""Performance metrics calculated from marked portfolio snapshots and execution records."""

from datetime import datetime, timezone
from math import sqrt
from statistics import mean, stdev


def summarize(curve: list[dict], orders: list[dict], initial: int, turnover: int) -> dict:
    final = curve[-1]
    daily = {}
    for point in curve:
        daily[point["time_ms"] // 86_400_000] = point["equity_cents"]
    monthly = {}
    for point in curve:
        month = datetime.fromtimestamp(point["time_ms"] / 1000, timezone.utc).strftime("%Y-%m")
        monthly[month] = point["equity_cents"]
    period_open = initial
    monthly_returns = []
    for month, equity in monthly.items():
        if period_open:
            monthly_returns.append({"month": month, "return": equity / period_open - 1})
        period_open = equity
    values = list(daily.values())
    returns = [b / a - 1 for a, b in zip(values, values[1:]) if a > 0]
    vol = stdev(returns) if len(returns) >= 2 else 0
    downside = sqrt(mean([min(0, value) ** 2 for value in returns])) if returns else 0
    total = final["equity_cents"] / initial - 1
    benchmark = final.get("benchmark_return")
    sells = [order["realized_cents"] for order in orders if order.get("realized_cents") is not None]
    gains = sum(value for value in sells if value > 0)
    losses = -sum(value for value in sells if value < 0)
    accepted = [order for order in orders if order["status"] != "rejected"]
    fills = [fill for order in accepted for fill in order["fills"]]
    requested = sum(order["quantity"] for order in accepted)
    filled = sum(fill["quantity"] for fill in fills)
    return {
        "total_return": total,
        "annualized_return": (1 + total) ** (252 / len(returns)) - 1 if len(returns) >= 20 else None,
        "sharpe": sqrt(252) * mean(returns) / vol if vol else None,
        "sortino": sqrt(252) * mean(returns) / downside if downside else None,
        "max_drawdown": max(point["drawdown"] for point in curve),
        "realized_cents": final["realized_cents"], "unrealized_cents": final["unrealized_cents"],
        "win_rate": sum(value > 0 for value in sells) / len(sells) if sells else None,
        "profit_factor": gains / losses if losses else None,
        "turnover": turnover / mean(point["equity_cents"] for point in curve) if initial else None,
        "benchmark_return": benchmark, "relative_return": total - benchmark if benchmark is not None else None,
        "fill_rate": filled / requested if requested else None,
        "completion_rate": sum(order["status"] == "filled" for order in accepted) / len(accepted) if accepted else None,
        "mean_execution_latency_ms": mean(fill["latency_ms"] for fill in fills) if fills else None,
        "fees_cents": sum(fill["fee_cents"] for fill in fills),
        "slippage_cents": sum(fill["slippage_cents"] for fill in fills),
        "rejection_rate": (len(orders) - len(accepted)) / len(orders) if orders else None,
        "partial_fill_frequency": sum(order["had_partial"] for order in accepted) / len(accepted) if accepted else None,
        "daily_returns": returns, "monthly_returns": monthly_returns,
    }
