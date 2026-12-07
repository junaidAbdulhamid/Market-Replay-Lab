# Project log

## Module 1

- Tested the replay baseline against all eight regression scenarios reconstructed from the master specification.
- Implemented the FastAPI fixture endpoint and the Next.js paper-mode shell.
- Planned the exchange, order management, portfolio, risk, market data, strategy, backtesting, and comparison checkpoints in the [roadmap](roadmap.md).

### Exchange and order lifecycle

- Implemented and tested shared quote liquidity, arrival scheduling, price limits, slippage, fees, partial fills, immediate-or-cancel, cancellation, and expiration. The original fixture now uses the shared exchange and order book.
- Added a browser-facing fixture comparison with synchronized stepping and an API proxy. Verified the Next.js production build. The full price ladder, order blotter, and browser acceptance checks remain pending.

### Portfolio and risk foundation

- Tested integer-cent portfolio accounting, partial reservation release, duplicate fill handling, cost basis, P&L, pending position limits, and the emergency stop.
- The current risk gateway accepts price-bounded orders and enforces quantity, value, position, and buying-power limits. Backtest integration, exposure/loss/drawdown and stale-data policies, and the portfolio and risk screens remain pending.
