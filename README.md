# Market Replay Lab

A paper-only workbench for historical strategy research, deterministic execution simulation, and evidence-based experiment comparison.

## Run Module 1 locally

Prerequisites include Docker with Compose, uv, and Node.js 22 or later in the supported Next.js range. Start the database from the repository root.

```sh
docker compose up -d --wait postgres
```

Start the backend in one terminal. The API applies the numbered migrations and registers the synthetic two-instrument dataset when it starts.

```sh
cd backend
uv sync --locked --python 3.12
uv run --locked uvicorn lab.api:app
```

Start the frontend in another terminal.

```sh
cd frontend
npm ci
npm run dev
```

Open `http://localhost:3000`. The API reference is at `http://127.0.0.1:8000/docs`. See [.env.example](.env.example) for server environment settings. Export provider credentials before starting the backend to enable Alpaca imports. Keep this setup private or single-user.

## Try the historical workflow

1. Open **Market Data** and select SIM or DEMO. Inspect candles, quotes, trades, and dataset quality. Use **Import Alpaca historical data** for entitled data.
2. Open **Strategy Studio** and choose a built-in strategy. Configure the indicator windows, threshold, and order size.
3. In **Backtesting**, select instruments and a UTC date range. Configure capital, fees, latency, slippage, benchmark, and limits. Run the backtest.
4. Inspect analytics, order lifecycles, replay, top of book, portfolio, and risk. Open **Experiments** to compare completed runs or change latency in a controlled rerun.
5. Open **Synthetic demo** and compare 0 ms against 250 ms. The two orders fill 100 and 40 shares respectively. The evidence panel shows the 100 ms quote that reduced available liquidity.

## Verify

Run these commands from the indicated folders while the local database is up.

```sh
cd backend
MARKET_REPLAY_TEST_DB=1 uv run --locked python -m unittest discover -s tests
```

```sh
cd frontend
npm run build
npx playwright install chromium
npx playwright test
```

See the [roadmap](docs/roadmap.md), [UI inspiration](docs/ui-inspiration.md), [architecture](docs/architecture.md), [simulation assumptions](docs/simulation-assumptions.md), [API reference](docs/api-reference.md), and [project log](docs/project-log.md).

## Run Strategy Optimization

Start the local development Temporal service in addition to PostgreSQL.

```sh
docker compose -f compose.yaml -f compose.optimization.yaml up -d temporal
```

Install the optimization extra. From `backend/`, start the API and then the optimization worker in separate terminals with the same database and dataset environment variables.

```sh
TEMPORAL_ADDRESS=127.0.0.1:7233 uv run --locked --extra optimization uvicorn lab.api:app
TEMPORAL_ADDRESS=127.0.0.1:7233 uv run --locked --extra optimization python -m lab.optimization_worker
```

The worker starts Ray locally by default. Set `RAY_ADDRESS` to attach to a Ray cluster with the same Python dependencies and application code. The worker reads Parquet once and passes the dataset through Ray's object store. The Compose Temporal service is a development service with a SQLite volume.

Complete a backtest, open **Optimization**, choose a base run, then enter candidate values and start the study. Grid search evaluates every combination. Bayesian TPE uses completed earlier batches to propose candidates. Every validation fold receives only preceding bars for indicator warmup and starts with fresh capital. The final chronological window scores the winning trial only.

With the worker running, set `MARKET_REPLAY_TEST_OPTIMIZATION=1` and `TEMPORAL_ADDRESS` when running Playwright to include the distributed path. Use a disposable database and dataset directory for testing.

## Data

Performance Analytics at `/analytics` uses synthetic data for the report, including the chart series and unavailable metric states. The source is selected in `frontend/src/data/analytics.ts` through `AnalyticsDataSource`. It defaults to `VITE_DATA_SOURCE=mock`. To connect real reports, implement the `api` source and register it in `getAnalyticsSource()`. The engine-backed analytics workspace is at `/analytics-workbench`.

Experiments & Root-Cause Analysis at `/experiments` uses a synthetic comparison and event evidence. To connect real runs, implement `ExperimentsDataSource` and register it in `getExperimentsSource()` in `frontend/src/data/experiments.ts`. It defaults to `VITE_DATA_SOURCE=mock`. The engine-backed comparison is available at `/experiments-workbench`.

### ML Research

All ML Research values at `/ml-research` are synthetic, including the model registry, importance scores, drift, calibration bins, offline quality and simulated performance. Presentation data and the `MlResearchDataSource` seam live in `frontend/src/data/mlResearch.ts`; the mock is the default. Set `NEXT_PUBLIC_DATA_SOURCE=api` only after an API implementation is registered. The page is analysis-only and does not place trades.

### Historical market data

Export server-side `ALPACA_KEY_ID` and `ALPACA_SECRET_KEY` before starting FastAPI. Open Market Data Explorer → Import Alpaca historical data. Select symbols, a UTC interval, event types and an entitled feed. For example, select AAPL on December 2, 2025, 15:00–15:05 UTC with IEX quotes, trades and bars. Inspect the registered dataset and quality counters before selecting it in Backtesting. The importer stores raw-adjustment bars. Execution uses available quote liquidity and the simulator's cent price grid. Historical quotes before November 3, 2025 require round-lot metadata and currently cannot be imported.

Set `MARKET_REPLAY_DEMO=1` explicitly when using synthetic regression datasets. Default historical import budgets are seven days and ten pages per event type. Streaming ingestion is pending. Confirm private storage and feed entitlements with the provider before importing licensed data.

The Explorer submits a durable import to `POST /api/v1/datasets/ingestions`. Poll its ID with `GET /api/v1/datasets/ingestions/{id}` or cancel with `POST /api/v1/datasets/ingestions/{id}/cancel`. Identical completed requests reuse their dataset. Retrying an interrupted request reuses checkpointed pages. The private PostgreSQL database retains compressed provider pages for unfinished jobs and removes them on completion. Use this storage only with appropriate provider permissions.
Strategy Optimization at `/optimization` uses a synthetic search, chart series, and worker state. To connect real studies, register an `OptimizationDataSource` in `frontend/src/data/optimization.ts` with a search loader and progress subscription. `VITE_DATA_SOURCE` defaults to `mock`. The engine-backed optimizer is available at `/optimization-workbench`.

Market Replay at `/replay` steps through a synthetic session. Replace the fixture through `ReplayDataSource` in `frontend/src/data/replay.ts` to connect recorded events. `VITE_DATA_SOURCE` defaults to `mock`. The engine-backed replay workspace is available at `/replay-workbench`.

Simulated Exchange at `/exchange` shows synthetic order-book snapshots and matching evidence. Replace the fixture through `ExchangeDataSource` in `frontend/src/data/exchange.ts` to connect the simulator. `VITE_DATA_SOURCE` defaults to `mock`. The engine-backed Exchange remains at `/exchange-workbench`.

Home at `/home` uses synthetic investigation progress, journeys, and recent activity. Replace the mock through `HomeDataSource` in `frontend/src/data/home.ts` to connect real activity. The page index uses the shared navigation in `frontend/src/data/shell.ts`. `VITE_DATA_SOURCE` defaults to `mock`.

Order Management at `/orders` uses synthetic orders and lifecycle evidence. Replace the fixture through `OrdersDataSource` in `frontend/src/data/orders.ts` to connect recorded orders. `VITE_DATA_SOURCE` defaults to `mock`. The engine-backed order workspace is at `/orders-workbench`.

### Account workspace data

Portfolio and Risk Center use synthetic paper-account data. Their source interfaces live in `frontend/src/data/portfolio.ts` and `frontend/src/data/risk.ts`. The default mock source runs locally, including emergency-stop confirmation. The `api` source selection is reserved for the future service integration. Engine-backed views are available at `/portfolio-workbench` and `/risk-workbench`.

### Connected paper workspace

The main workspace opens in engine mode. Start at `/strategy-studio`, configure a historical backtest, then inspect its replay, exchange events, orders, analytics, portfolio and risk audit from the sidebar. The selected dataset, strategy parameters and run are carried within the browser tab. Home lists persisted runs and links to their individual reports. Reference preview in the top bar opens the illustrative design fixtures described above. All execution is simulated.

For an entitled market-data stream, run `uv run --locked python -m lab.market_stream AAPL --feed iex --seconds 60 --max-events 10000` from `backend/` with the same database, storage directory and credentials as the API. This optional, read-only capture registers a replay dataset per connection segment. A disconnect closes the segment so replay will not carry liquidity across the gap. Use Market Data Explorer and Backtesting to inspect the registered capture. It does not deploy a strategy or submit orders.
AI Research at /ai-research uses synthetic session data from AiResearchDataSource in frontend/src/data/aiResearch.ts. Proposal decisions affect only the open page.

### Private workspace deployment

Public access requires HTTPS and MARKET_WORKSPACE_CREDENTIAL (a username:password pair) on the Next.js server. Set the same random MARKET_API_TOKEN on Next.js and FastAPI and keep the backend bound to loopback or a private network. Each deployment authorizes one shared workspace. Use a separate database and dataset storage directory per independently authorized workspace. Local development without credentials requires loopback binding. Keep MARKET_REPLAY_DEMO disabled outside disposable test environments.

For a local production preview, bind Next.js to 127.0.0.1 and set MARKET_LOCAL_PREVIEW=1. Without that explicit development exception the production frontend requires workspace credentials.
