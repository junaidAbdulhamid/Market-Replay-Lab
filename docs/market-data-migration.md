# Market data migration status

The historical workflow accepts provider-shaped events and keeps brokerage execution outside the application. No authenticated Alpaca session or download was available for this verification.

| Surface | Implemented and verified locally | Outstanding |
| --- | --- | --- |
| Explorer and ingestion | Select symbols, UTC range, feed and event types. Monitor or cancel jobs. Resume checkpointed pages after interruption. Inspect provider, feed, adjustment, fidelity and quality. | Licensed data verification, instrument discovery, exchange calendars and corporate actions. |
| Storage | Private PostgreSQL ingestion checkpoints and manifests, immutable Parquet, byte checksums, original source timestamps, DuckDB time-range reads. | Partitioned large-scale storage, calendar-aware coverage, persistent malformed-row quarantine and source event types beyond trades, quotes and bars. |
| Strategy, replay and exchange | Existing strategies consume minute bars. Fresh observed quotes supply executable size. Replay uses the existing deterministic millisecond clock. Source timestamp precision is preserved in storage. | Submillisecond execution ordering, verified round-lot conversion before November 3, 2025, historical depth feeds. |
| Orders, portfolio, risk and analytics | Existing engine projects simulated orders, fills and the paper ledger from a pinned dataset. Browser tests exercise the connected run workflow. | Reconciliation against an authenticated provider session. |
| Experiments and optimization | Both use pinned local datasets. Comparison regression exercised in browser. | Real-session latency comparison and real-provider optimization benchmark. |
| Recorded market data | Read-only bounded WebSocket capture with acknowledgement, original timestamps, local receive timestamps and separate replay datasets across disconnects. | Entitled feed test and provider coverage verification. Captured data supports later historical replay only. |
| ML and AI research | Historical data is available to downstream consumers through the catalog. | Training, model-backed historical strategy evaluation, evidence tools and assistant end-to-end verification. |
| Settings and health | Actual credential presence, default import feed, tab-local default dataset, job records, errors and storage totals. | Full traces, latency and lag telemetry, resource monitoring. |

## Reproduce

Use the setup commands in the README and a dedicated test database. Run the backend and browser suites sequentially so each owns its run queue.

1. From backend run `MARKET_REPLAY_TEST_DB=1 uv run --locked python -m unittest discover -s tests` with the test database URL and data directory.
2. From frontend run `npm run build`, then `npx playwright test` with the same isolated database. The browser server explicitly enables demo data. The distributed worker case requires the separate Temporal and Ray setup in the README.
3. For an entitled account, export the backend credentials, run the API, and submit a small historical request from Market Data Explorer. Check its registered provider, feed, source timestamps, checksum and quality before using its ID in Backtesting.
4. From backend use `uv run --locked python -m lab.market_stream AAPL --feed iex --seconds 60` for bounded read-only capture. Use the resulting dataset ID for historical replay and simulated backtests. Confirm feed entitlement and local retention rights first.

Offline verification used simulated HTTP pages and stream frames. The interrupted import test resumed the second page and retrieved the nanosecond exchange timestamp and quote venue from the registered Parquet artifact. Zero authenticated provider records were downloaded. Final local checks passed 39 backend tests and 23 browser tests. One optional distributed worker browser test was skipped. The production frontend build passed.
