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
