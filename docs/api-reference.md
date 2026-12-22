# API reference

FastAPI serves OpenAPI at `/openapi.json` and an interactive reference at `/docs`. Monetary inputs and outputs use integer cents. Historical timestamps use UTC epoch milliseconds unless stated otherwise.

Every route under `/api/v1` except the auth routes requires a signed-in session. A record that belongs to another account returns 404, the same as a record that does not exist.

## Accounts

| Method and path | Behavior |
| --- | --- |
| `POST /api/v1/auth/register` | Creates an account from `email` and `password` and starts a session. Refused when `MARKET_SIGNUP=closed` and an account exists. |
| `POST /api/v1/auth/login` | Starts a session cookie. |
| `POST /api/v1/auth/logout` | Ends the current session. |
| `GET /api/v1/auth/me` | Returns the signed-in account. |

## Research

| Method and path | Behavior |
| --- | --- |
| `GET /health` | Reports API liveness. |
| `GET /api/v1/datasets` | Lists versions, coverage, symbols, provenance, and data quality. |
| `GET /api/v1/datasets/{version}/events` | Reads ordered events for `symbol`, `start`, `end`, and optional `limit`. |
| `GET /api/v1/datasets/{version}/count` | Counts market events for `symbols`, `start` and `end`, and returns the per-run limit, so a form can show the window size before submission. |
| `POST /api/v1/datasets/import` | Takes unique `symbols`, timezone-aware ISO `start` and `end`, and the `iex` or `sip` feed. Calls Alpaca using server credentials. |
| `GET /api/v1/strategies` | Lists versioned built-ins, default parameters, and inspectable source. |
| `POST /api/v1/backtests` | Validates the configuration, queues work, and returns HTTP 202 with the run ID. Optional `Idempotency-Key` replays the same submission. |
| `GET /api/v1/backtests` | Lists the latest 50 runs and their current status. |
| `GET /api/v1/backtests/{id}` | Retrieves run status and the result after completion. The result carries metrics, orders and a bucketed equity curve, but not the event log. |
| `GET /api/v1/backtests/{id}/events` | Pages through the run's event log with `offset` and `limit` (at most 5,000). Filters: `kinds`, `symbol`, `order_id`, `until`, `before_ms`, `after_ms`, and `latest` for the last page. |
| `GET /api/v1/backtests/{id}/events/summary` | Counts log events by kind and reports the first and last times. |
| `GET /api/v1/backtests/{id}/events/locate` | Finds the index of the first event at or after `time_ms`, optionally of one `kind` or `order_id`. |
| `GET /api/v1/backtests/{id}/frame` | Returns the market state for `symbol` at log `index`: best bid and ask, sizes and the last trade. |
| `POST /api/v1/backtests/{id}/cancel` | Cancels a queued or running job. Completed jobs keep their results. |
| `GET /api/v1/backtests/compare?a=…&b=…` | Compares two completed results and returns aligned divergence evidence when both use the same dataset. |

A run configuration pins the dataset ID, an optional `model_id` for the `ml_signal` strategy, symbols, date range, strategy and version, indicator settings, order size, capital, execution settings, benchmark, and risk limits. Use POST with a copied configuration and one changed field for a controlled experiment.

Alpaca provider references are [historical stock data](https://docs.alpaca.markets/us/docs/historical-stock-data-1), [bars](https://docs.alpaca.markets/us/reference/stockbars), [quotes](https://docs.alpaca.markets/us/reference/stockquotes-1), and [trades](https://docs.alpaca.markets/us/reference/stocktrades-1).

Market event reads accept optional `kind` (`bar`, `quote`, or `trade`) and bounded `offset` parameters. The server filters by event type before applying pagination. The strategy catalog exposes the parameter defaults and numeric bounds used by backtest validation.

### Strategy Optimization

- `GET /api/v1/optimization` lists studies and completed trial counts.
- `POST /api/v1/optimization` accepts a base backtest configuration, grid or Bayesian search, candidate values, trial count, worker slots, fold count, seed, and objective. It returns HTTP 202 and accepts an optional `Idempotency-Key`.
- `GET /api/v1/optimization/{id}` returns study status, dispatched trials, committed fold metrics, and the winning trial's holdout result when complete.
- `POST /api/v1/optimization/{id}/cancel` fences result writes and signals cancellation through the persisted study state.

### ML models

| Method and path | Behavior |
| --- | --- |
| `GET /api/v1/models` | Lists the account's models and their status. |
| `GET /api/v1/models/features` | Describes the feature set, label and split policy. |
| `POST /api/v1/models` | Queues training from `name`, `dataset_id`, `symbols`, `start_ms`, `end_ms`, the label `horizon` in bars, and XGBoost `n_estimators`, `max_depth` and `learning_rate`. Returns HTTP 202. |
| `GET /api/v1/models/{id}` | Returns the model with its evaluation: metrics per split, calibration, importance, prediction histogram and drift. |
| `POST /api/v1/models/{id}/cancel` | Cancels queued or running training. |

### AI assistant

| Method and path | Behavior |
| --- | --- |
| `GET /api/v1/assistant/status` | Reports whether a Claude key is configured, the model, and the daily request and per-conversation token limits. |
| `GET /api/v1/assistant/conversations` | Lists the account's conversations. |
| `POST /api/v1/assistant/conversations` | Creates a conversation. |
| `GET /api/v1/assistant/conversations/{id}` | Returns messages, tool calls, proposals and whether a reply is in progress. |
| `POST /api/v1/assistant/conversations/{id}/messages` | Sends a message. Returns HTTP 202, and the reply is written in the background. Returns 409 while a reply is in progress and 429 when a limit is reached. |
| `POST /api/v1/assistant/proposals/{id}/approve` | Submits the proposed backtest under the account and returns its run ID. |
| `POST /api/v1/assistant/proposals/{id}/reject` | Rejects the proposal. |

### Isolated paper ticket

`POST /api/v1/paper-ticket` reads either a pinned replay event index and run ID or a dataset ID and UTC window. With just the source and symbol, it returns the recorded best bid, ask, sizes, and applicable per-share execution costs. With quantity and integer-cent limit, it simulates an immediate-or-cancel buy against a copy of that quote. The response may be unfilled or partially filled. Repeating the request cannot modify the run, portfolio, or market data. Replay quotes are subject to the run's stale-data policy.

## Historical ingestion

| Method | Route under /api/v1 | Result |
| --- | --- | --- |
| POST | /datasets/ingestions | Queue or resume an import. Supply symbols, UTC start and end, feed, and a list of kinds (quotes, trades, bars). |
| GET | /datasets/ingestions/{id} | Read status, page and row counts, error, and completed dataset ID. |
| POST | /datasets/ingestions/{id}/cancel | Request cancellation of a queued or running import. |
| GET | /datasets/provider-status | Read credential presence, supported historical event types, job counts and registered storage totals. Entitlements remain unverified until the provider accepts a request. |

## Onboarding and Copilot

| Method and path | Behavior |
| --- | --- |
| `GET /api/v1/onboarding/registry` | Returns the declarative tour registry: pages, targets, tours, paths, levels, checklist, metrics and help topics. |
| `GET /api/v1/onboarding/state` | Returns the account's progress, the recommended next tutorial and whether AI is configured. |
| `PUT /api/v1/onboarding/state` | Validates and stores progress. Returns 422 for unknown tours or steps, a step outside its tour, or a tutorial dataset the account cannot read. |
| `POST /api/v1/onboarding/reset` | Clears progress and keeps the tutorial dataset. |
| `POST /api/v1/onboarding/tutorial-dataset` | Grants the labelled synthetic tutorial dataset and returns its ID. Idempotent. |
| `POST /api/v1/onboarding/events` | Records an anonymous telemetry event (kind, registered tour and step IDs, code, duration). Returns 204. |
| `GET /api/v1/onboarding/metrics` | Returns 30-day aggregates of onboarding events. |
| `GET /api/v1/onboarding/help?q=` | Keyword search over help topics, metrics and pages. |
| `POST /api/v1/onboarding/copilot` | Takes `question`, an allowlisted `context` (`page_id` and optional tour, step, run, dataset, model, instrument, strategy and error code) and up to six prior text turns. Returns `answer`, registered `actions`, `sources`, `source` (`ai` or `guide`), `ai_available` and `notice`. |
