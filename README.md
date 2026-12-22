# Market Replay Lab

A paper-only workbench for historical strategy research, deterministic execution simulation, and evidence-based experiment comparison.

## Run locally

Prerequisites include Docker with Compose, uv, and Node.js 22 or later in the supported Next.js range. Start the database from the repository root.

```sh
docker compose up -d --wait postgres
```

Start the backend in one terminal. The API applies the numbered migrations when it starts.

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

Open `http://localhost:3000`. The API reference is at `http://127.0.0.1:8000/docs`. See [.env.example](.env.example) for server environment settings. Export provider credentials before starting the backend to enable Alpaca imports.

## Accounts

Open `http://localhost:3000` and create an account. Every dataset, run, study, model and AI conversation belongs to the account that created it, and other accounts receive 404 for it. The first account on a deployment also claims records created before accounts existed. Synthetic test datasets are not claimed. Set `MARKET_SIGNUP=closed` after creating the first account to stop new sign-ups.

## Try the historical workflow

1. Open **Market Data** and import entitled Alpaca history. A new account has no data, and each page says so rather than showing sample values.
2. Open **Strategy Studio** and choose a built-in strategy. Configure the indicator windows, threshold and order size.
3. In **Backtesting**, select instruments and a UTC date range. The form shows how many market events the window contains, and the limit, before you submit. Configure capital, fees, latency, slippage, benchmark and limits, then run the backtest.
4. Inspect analytics, orders, replay, exchange, portfolio and risk for the run. The run ID is in the URL, so a link or reload opens the same run. Open **Experiments** to compare completed runs or rerun one with a different latency.
5. Open **ML Research** to train an XGBoost model on a dataset, review its evidence, and backtest the `ml_signal` strategy with it.
6. Open **AI Research** to ask Claude about your own datasets, runs and models. Claude can propose a backtest; it runs only after you approve it.

New to the application? Choose **Interactive tutorial** in the welcome card, or open **Learning Center**. Your First Trading Experiment uses a labelled synthetic tutorial dataset in which 250 ms of latency turns a 100-share fill into a 40-share fill.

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

The browser suite starts its own API and web servers on ports 8031 and 3031 against `E2E_DATABASE_URL`, falling back to `DATABASE_URL` and then `postgresql://replay:replay@127.0.0.1:54329/replay_test`, and the dataset folder `backend/var/e2e/data`. Use a disposable database. Tests sign up throwaway accounts, and they give those accounts labelled synthetic datasets with `uv run python -m lab.seed synthetic|walk --email <account>`. AI is left unconfigured, so the suite checks the unavailable state and does not make billed calls. Set `E2E_BROWSER_CHANNEL=chrome` to use the installed Chrome instead of the downloaded Chromium.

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

Every page reads from the API for the signed-in account. There are no mock data sources or preview modes. A page with nothing to show says what is missing and links to where it can be created.

### Historical market data

Export server-side `ALPACA_KEY_ID` and `ALPACA_SECRET_KEY` before starting FastAPI. Open Market Data → Import Alpaca historical data. Select symbols, a UTC interval, event types and an entitled feed. For example, select AAPL on December 2, 2025, 15:00–15:05 UTC with IEX quotes, trades and bars. Inspect the registered dataset and quality counters before selecting it in Backtesting. The importer stores raw-adjustment bars. Execution uses available quote liquidity and the simulator's cent price grid. Historical quotes before November 3, 2025 require round-lot metadata and currently cannot be imported.

Default import budgets are seven days and ten pages per event type (`MARKET_IMPORT_MAX_DAYS`, `MARKET_IMPORT_MAX_PAGES`). Confirm private storage and feed entitlements with the provider before importing licensed data.

The Explorer submits a durable import to `POST /api/v1/datasets/ingestions`. Poll its ID with `GET /api/v1/datasets/ingestions/{id}` or cancel with `POST /api/v1/datasets/ingestions/{id}/cancel`. Identical completed requests reuse their dataset. Retrying an interrupted request reuses checkpointed pages. PostgreSQL keeps compressed provider pages for unfinished jobs and removes them on completion.

For an entitled market-data stream, run `uv run --locked python -m lab.market_stream AAPL --feed iex --seconds 60 --max-events 10000` from `backend/` with the same database, storage directory and credentials as the API. This optional, read-only capture registers a replay dataset per connection segment. A disconnect closes the segment so replay does not carry liquidity across the gap. It does not deploy a strategy or submit orders.

### Large backtests

A backtest may replay up to `MARKET_MAX_RUN_EVENTS` market events (default 5,000,000). The engine reads the window in batches, and writes each run's event log to `var/runs/<run id>.parquet` (`MARKET_REPLAY_RUNS`). Replay, order and risk views read that log a page at a time. The equity curve keeps at most 20,000 points and preserves each bucket's drawdown.

### ML Research

Models are XGBoost classifiers trained on bar features from one of your datasets. Rows are split chronologically into 60% train, 20% validation and 20% test, and rows whose label crosses a split boundary are removed. The registry stores each model's metrics, calibration, feature importance, prediction distribution and drift, and its artifact in `var/models/<model id>.ubj` (`MARKET_REPLAY_MODELS`). A model is usable in Backtesting only after training completes. Until then, the page shows that no evidence exists.

### AI Research

AI Research uses the Claude API. Put `ANTHROPIC_API_KEY` in `backend/.env` (never in the frontend) and restart the API. Without a key the page shows that AI is not configured. Claude reads your account's datasets, runs, orders, events and models through read-only tools. It can only propose a backtest, and the proposal runs after you approve it. `MARKET_AI_DAILY_REQUESTS` limits model requests per account per day, and `MARKET_AI_MAX_CONVERSATION_TOKENS` limits each conversation.

### Onboarding and Copilot

A new account sees a short welcome with a quick tour, the guided Your First Trading Experiment, or independent exploration. Tours highlight real controls, move across pages and check completion against application state. Progress is saved per account. The Learning Center at `/learn` lists every walkthrough, learning path and help topic. Copilot (**? Copilot** in the top bar, or ⌘J) answers questions about the application on any page. Without an Anthropic key it answers from the built-in help topics, and tours work either way. See [docs/onboarding.md](docs/onboarding.md).

### Deployment

Sessions use an HTTP-only cookie. Set `MARKET_SECURE_COOKIES=1` when serving over HTTPS. The API refuses requests from outside localhost unless `MARKET_API_TOKEN` is set. Set the same random token on Next.js and FastAPI, and keep the backend on loopback or a private network. Set `MARKET_SIGNUP=closed` once the operator account exists. See [.env.example](.env.example) for every setting.
