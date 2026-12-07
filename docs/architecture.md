# Module 1 architecture

The browser uses a same-origin Next.js API proxy. FastAPI validates inputs and exposes dataset, strategy, experiment, and comparison operations. The simulation core takes normalized events and a pinned run configuration. It can run without HTTP or PostgreSQL.

```text
Next.js → FastAPI → PostgreSQL run queue → local Python worker
                                            ↓
                      DuckDB / Parquet → replay clock → strategy
                                            ↓
                              risk → order book → exchange → ledger
                                            ↓
                              analytics and evidence → PostgreSQL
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
| Private paper-only operation | Server-side environment settings hold provider credentials and the API serves local research. Use authentication and tenant isolation before a public multi-user deployment. The provider adapter fetches market data only. |

Bring up PostgreSQL with Compose and run the API and frontend as directed in the README. For a private remote deployment, provision a durable PostgreSQL instance, keep the API behind the Next.js proxy and access controls, mount durable shared storage for the Parquet catalog, then set `DATABASE_URL`, `MARKET_REPLAY_DATA`, and `MARKET_REPLAY_API_URL`. The deployment model assumes the worker can read the same Parquet files as the API.
