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

### Historical research implementation

- Implemented the versioned DuckDB/Parquet dataset store and PostgreSQL catalog and migrations. Verified the synthetic dataset round-trip with 1,080 events across two instruments. Tested Alpaca normalization and pagination with mocked responses. A real import requires Alpaca credentials and market data entitlement.
- Registered moving-average crossover, momentum, and mean-reversion strategies. Connected the local worker to persisted submissions, progress, cancellation, and results. Verified multi-asset strategy execution through risk, exchange, ledger, analytics, and comparison.
- Implemented the market explorer, Strategy Studio, backtesting, analytics, experiments, replay, exchange, order blotter, portfolio, and risk workspaces using the shared dark palette and UI reference patterns.
- Added backend regressions, generated execution invariant checks, and PostgreSQL integration tests. Added browser tests for the first divergence fixture and the historical workflow, including a controlled rerun and emergency stop.

### Release verification

- `MARKET_REPLAY_TEST_DB=1 .venv/bin/python -m unittest discover -s tests` passed 17 tests with PostgreSQL enabled.
- `npm run build` passed compilation and TypeScript checking.
- `npx playwright test` passed both Chromium workflows against the production frontend, API, and local PostgreSQL, using the matching Chromium binary in a temporary cache.
- External provider verification is blocked in this session because Alpaca credentials are absent. The synthetic historical workflow and provider adapter tests passed.
