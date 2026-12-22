# Architecture

The browser uses a same-origin Next.js API proxy. FastAPI validates inputs and exposes account, dataset, strategy, experiment, comparison, model and assistant operations. Each request resolves the signed-in account, and every query is scoped to records that account owns. The simulation core takes normalized events and a pinned run configuration. It can run without HTTP or PostgreSQL.

```text
Next.js → FastAPI → PostgreSQL run queue → local Python worker
                                            ↓
                      DuckDB / Parquet → replay clock → strategy
                                            ↓
                              risk → order book → exchange → ledger
                                            ↓
                analytics → PostgreSQL     event log → var/runs/<id>.parquet

PostgreSQL model queue → training worker → XGBoost → var/models/<id>.ubj
Assistant thread → Claude API ⇄ read-only, owner-scoped tools → proposals (approved by the owner)
Tour registry (JSON) → browser tour engine ⇄ onboarding state (PostgreSQL)
Copilot → Claude API ⇄ registry and owner-scoped tools → suggested actions (run on click) | fallback: help topics
```

## Architecture decisions

| Problem | Selected approach and tradeoff |
| --- | --- |
| Reproducible replay | A simulated-time heap orders events by timestamp, priority, and sequence. It avoids real-time sleeps and isolates simulation ordering from infrastructure timing. Market data must be normalized before enqueueing. |
| Money reconciliation | Integer cents and whole shares give exact ledger updates. Average cost is derived from the share quantity and total integer cost basis. Sub-cent market prices are rounded by the provider adapter. |
| Shared execution | The order book owns lifecycle transitions, the exchange owns quotes and liquidity, and the ledger owns reservations and financial effects. The backtest coordinates them and records evidence. |
| Market history and run state | Parquet and DuckDB handle immutable market rows. PostgreSQL handles provenance, run state, database migrations, and persisted results. Dataset writes use a temporary file and atomic replacement before publishing metadata. |
| Asynchronous execution | A bounded database queue and one local worker keep the deployment small. An advisory lock elects the worker and the next owner requeues interrupted runs. Conditional updates prevent cancelled runs from committing results. A single worker limits throughput. |
| Explainable comparison | Run records retain stable strategy decisions, order IDs, quote changes, and fills. Shared dataset sequences align orders. Across different dataset versions the UI can compare settings and metrics, while sequence-based first-order attribution is unavailable. |
| Ownership | Accounts sign in with a session cookie. Datasets, runs, studies, models and conversations record an owner, and every read and write filters on it. A missing and a foreign record both return 404. Server-side environment settings hold provider and Claude credentials. The provider adapter fetches market data only. |
| Large windows | The engine pulls market events from DuckDB in batches of 50,000 and writes evidence to a staged JSONL file. That file becomes a Parquet event log when the run completes. Memory stays bounded by the batch and the bucketed equity curve rather than the window. Views page through the log. |
| Model evidence | Training splits rows chronologically and purges labels that cross a boundary, so test metrics never see future rows. Evaluation is stored with the model, and a model is usable in a backtest only once it completes. |
| AI | Claude answers through a manual tool loop. Its tools only read the caller's records, and the one action it can take, proposing a backtest, waits for the owner's approval. Daily request and per-conversation token limits bound cost. |
| Onboarding | A declarative registry drives deterministic tours. Completion is read from application state and API responses, and progress is stored per account. The Copilot can only offer registered navigation, highlight and tour actions, and the browser re-validates each one before running it on a click. See [onboarding](onboarding.md). |

Bring up PostgreSQL with Compose and run the API and frontend as directed in the README. For a private remote deployment, provision a durable PostgreSQL instance, keep the API behind the Next.js proxy and access controls, mount durable shared storage for the Parquet catalog, then set `DATABASE_URL`, `MARKET_REPLAY_DATA`, and `MARKET_REPLAY_API_URL`. The deployment model assumes the worker can read the same Parquet files as the API.
