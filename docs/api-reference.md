# Module 1 API reference

FastAPI serves OpenAPI at `/openapi.json` and an interactive reference at `/docs`. Monetary inputs and outputs use integer cents. Historical timestamps use UTC epoch milliseconds unless stated otherwise.

| Method and path | Behavior |
| --- | --- |
| `GET /health` | Reports API liveness. |
| `GET /api/v1/datasets` | Lists versions, coverage, symbols, provenance, and data quality. |
| `GET /api/v1/datasets/{version}/events` | Reads ordered events for `symbol`, `start`, `end`, and optional `limit`. |
| `POST /api/v1/datasets/import` | Takes unique `symbols`, timezone-aware ISO `start` and `end`, and the `iex` or `sip` feed. Calls Alpaca using server credentials. |
| `GET /api/v1/strategies` | Lists versioned built-ins, default parameters, and inspectable source. |
| `POST /api/v1/backtests` | Validates the configuration, queues work, and returns HTTP 202 with the run ID. Optional `Idempotency-Key` replays the same submission. |
| `GET /api/v1/backtests` | Lists the latest 50 runs and their current status. |
| `GET /api/v1/backtests/{id}` | Retrieves run status and the result after completion. |
| `POST /api/v1/backtests/{id}/cancel` | Cancels a queued or running job. Completed jobs keep their results. |
| `GET /api/v1/backtests/compare?a=…&b=…` | Compares two completed results and returns aligned divergence evidence when both use the same dataset. |
| `POST /api/v1/fixture` | Replays the original synthetic IOC limit-order fixture. |
| `POST /api/v1/fixture/compare` | Compares two latencies and returns the original fixture's arrival quotes. |

A run configuration pins the dataset ID, symbols, date range, strategy and version, indicator settings, order size, capital, execution settings, benchmark, and risk limits. Use POST with a copied configuration and one changed field for a controlled experiment.

Alpaca provider references are [historical stock data](https://docs.alpaca.markets/us/docs/historical-stock-data-1), [bars](https://docs.alpaca.markets/us/reference/stockbars), [quotes](https://docs.alpaca.markets/us/reference/stockquotes-1), and [trades](https://docs.alpaca.markets/us/reference/stocktrades-1).
