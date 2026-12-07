# Market Replay Lab roadmap

Market Replay Lab is a paper-only quantitative research platform for replaying market conditions, evaluating strategies, and explaining how execution assumptions change results. The build is divided into two modules. Module 1 delivers the historical research workflow end to end. Module 2 extends the same engine to distributed optimization, incoming market feeds, machine learning, and AI-assisted research.

Module 1 has an overnight delivery target once implementation is authorized. Completion depends on the acceptance checks below. Module 2 starts on separate instruction.

## Starting point

The initial checkout contains a README and a Git ignore file. The master specification describes a standalone HTML MVP, but its source and reported automated tests are absent from the checkout. Use the eight documented scenarios below as the regression baseline. Preserve the original source and tests if they become available. Verify GitHub push access and Docker daemon access early. Historical and live provider coverage depends on credentials, entitlements, licensing, and rate limits.

## Module 1 — Historical Replay and Backtesting Lab

A researcher can explore a dataset, configure a strategy, submit a multi-asset backtest, follow its progress, inspect orders and portfolio results, and compare two runs. The comparison identifies the first divergent decision and order and links them to recorded events.

### 1. Market Data Explorer

- Import historical data from one supported provider and ship a synthetic dataset for local runs and demos.
- Normalize bars, trades, and quotes into provider-independent schemas with UTC timestamps and stable event ordering. Validate timestamps, detect duplicates and missing data, and report gaps in the context of the dataset's expected coverage.
- Store historical data in Parquet, query it through DuckDB, and keep dataset versions, provenance, and quality reports in PostgreSQL. Pin the dataset version in every run.
- Provide an instrument watchlist, date-range and interval controls, interactive OHLCV candlesticks with volume, and an event inspector. Label synthetic, historical, and delayed data where applicable. Live ingestion and its UI arrive in Module 2.

### 2. Strategy Studio

- Define a typed Python strategy interface with callbacks for market events, order updates, and fills. Expose indicators, current state, and order intents through a context scoped to simulated time.
- Register versioned moving-average crossover, momentum, and mean-reversion strategies. Validate parameters such as window lengths, thresholds, and order sizes before scheduling a run.
- Provide strategy selection, trusted strategy source inspection, parameter editing, validation feedback, logs, and version history. Record the strategy version and parameters with each run.
- Preserve the same interface for the Module 2 ML strategy. Arbitrary user-submitted Python requires isolation and belongs to stretch scope.

### 3. Market Replay Engine

- Advance a simulated clock through a priority queue ordered by timestamp, event priority, and sequence number. Preserve quote-before-arrival ordering at equal timestamps and schedule order arrivals without wall-clock waits.
- Keep future events out of the strategy context. Persist replay history with enough state and identifiers to audit decisions, orders, fills, and risk actions.
- Provide play, pause, step, reset, and playback-speed controls. Show simulated time, highlight the current event, and display the corresponding market state. Playback speed affects visualization only.

### 4. Simulated Exchange

- Support simultaneous market and limit orders, configurable arrival latency, partial fills, liquidity consumption, fees, simplified slippage, cancellation, and time-in-force behavior.
- Enforce arrival time, order size, limit price, and available liquidity at execution. Document tie-breaking, quote replacement, slippage, and the assumptions used for each dataset type. OHLCV-based fills use explicit approximation rules.
- Show a bid/ask ladder where quotes support it, observable liquidity, pending arrivals, fills, fees, and execution details.

### 5. Order Management System

- Assign unique order IDs and retain stable logical identifiers for cross-run comparisons. Enforce transitions from creation and risk review through acceptance, transit, working, and partial or full execution, with rejection, cancellation, and expiration as applicable.
- Prevent duplicate submissions and invalid transitions. Reconcile cumulative fills and remaining quantities, including partially filled orders that cancel or expire.
- Provide filterable order history and an inspector with lifecycle events, rejection reasons, fills, and timestamps.

### 6. Historical Backtesting Lab

- Configure strategy, instruments, date range, starting capital, benchmark, and execution assumptions such as latency and fees.
- Validate the request, persist the run configuration, and return a run ID for asynchronous execution. Use a bounded local worker, persisted run status, progress reporting, cancellation, and idempotent submission and result writes. Keep the worker interface usable by Temporal and Ray in Module 2.
- Persist dataset and strategy versions, execution settings, metrics, orders, fills, portfolio snapshots, and event history. Provide results views for equity, drawdown, orders, trades, and metrics.

### 7. Performance Analytics

- Calculate total and annualized return where meaningful, Sharpe and Sortino ratios, maximum drawdown, realized and unrealized P&L, win rate, profit factor, turnover, and benchmark-relative performance.
- Calculate quantity fill rate, completion rate, average simulated execution latency, fees, slippage, rejection rate, and partial-fill frequency.
- Document formulas, sampling and annualization assumptions, and insufficient-data behavior. Return unavailable values explicitly. Show equity and drawdown curves, return distributions, and execution cost breakdowns.

### 8. Experiment Comparison and Root-Cause Analysis

- Compare configuration, dataset and strategy versions, metrics, fills, and equity curves side by side.
- Align timelines using stable logical identifiers and documented matching rules. Identify the first divergent strategy decision and the first divergent order, including orders present in only one run. Show the associated quotes, arrival times, risk decisions, and fills.
- Explain the divergence from recorded backend evidence. Support creating a controlled rerun from an existing experiment with a selected parameter changed.

### 9. Portfolio Management

- Use long-only, whole-share positions and integer-cent accounting. Track cash, reserved capital, buying power, average entry price, positions, equity, and realized and unrealized P&L across instruments.
- Apply fills atomically and idempotently. Reconcile positions and cash against ledger transactions and release remaining reservations on cancellation or expiration. Document cost-basis and mark-price conventions.
- Provide allocation, position, transaction, and equity views backed by portfolio snapshots.

### 10. Risk Management Center

- Check capital, order quantity and value, position size, exposure, daily loss, drawdown, stale data, and duplicate orders before acceptance. Include pending orders when calculating reserved exposure.
- Support strategy suspension and a kill switch. The proposed kill-switch behavior blocks new orders and cancels outstanding orders. Record triggers, policy decisions, affected orders, and rejection reasons in the audit history.
- Show current limits, utilization, violations, and stop controls. Display PAPER MODE on trading interfaces.

### Module 1 acceptance criteria

- A browser user can explore data, submit a backtest, monitor progress, open results, replay execution, inspect risk decisions, and compare two completed runs. Verify the critical path in Playwright.
- The synthetic fixture starts with 100 shares offered at $50 at 0 ms, changes to 40 shares at $50 at 100 ms, and moves above the limit at 400 ms. For a 100-share order, the 0 ms run fills 100 shares for $5,000 and the 250 ms run fills 40 shares for $2,000 before fees. The comparison identifies the 100 ms quote update as evidence for the first divergent order.

| Requested shares | Arrival latency | Expected fill |
| ---: | ---: | ---: |
| 100 | 0 ms | 100 |
| 100 | 99 ms | 100 |
| 100 | 100 ms | 40 |
| 100 | 250 ms | 40 |
| 100 | 400 ms | 0 |
| 20 | 250 ms | 20 |
| 150 | 250 ms | 40 |
| 40 | 250 ms | 40 |

- Unit, property, and integration tests cover repeatability, look-ahead prevention, liquidity and price bounds, invalid transitions, duplicate handling, accounting reconciliation, risk rejections, data ingestion, run persistence, and cancellation.
- A documented local setup boots the delivered stack. CI runs the relevant checks, and the project log records exact commands, observed results, and unresolved blockers.

## Module 2 — Distributed Research and Live Paper Trading

Module 2 reuses the Module 1 engine, run configuration, result store, and evidence APIs. It adds five workstreams and completes the live data and model-backed strategy portions of Market Data Explorer and Strategy Studio.

### 11. Distributed Strategy Optimization

- Use Temporal to coordinate scheduling, progress, retries, cancellation, and recovery. Use Ray for parallel backtests with bounded worker concurrency. Use Optuna for grid and Bayesian search.
- Make run scheduling and result persistence idempotent. Reconcile scheduling and persistence failures so retries and duplicate activity delivery produce one committed result per trial.
- Support chronological train/test splits and walk-forward validation. Show trial rankings, worker status, search progress, and parameter sensitivity. Report measured sequential and parallel runtime and resource usage.
- Verify worker termination and recovery, duplicate activity delivery, database write failure, and cancellation in integration tests.

### 12. Live Paper Trading

- Ingest an entitled provider's incoming feed through the canonical market schema. Handle reconnects, duplicates, stale and out-of-order events, feed lag, and connection health. Label live and delayed data in the explorer.
- Feed incoming events through the shared strategy, risk, OMS, exchange, and portfolio services. Keep execution entirely simulated.
- Add strategy deployment, start, pause, stop, status, and heartbeats. Persist runtime state and checkpoints so a restart restores positions, outstanding orders, and processing progress without duplicating fills.
- Stream portfolio, risk, order, and connection updates to the paper-trading dashboard. Test recovery from disconnects and process crashes, including stale-data enforcement.

### 13. Machine Learning Trading Infrastructure

- Build versioned historical training datasets with lagged returns, volatility, and technical indicators. Use chronological splits and fit preprocessing on the training period only.
- Train an XGBoost baseline and use MLflow to track evaluation metrics, datasets, parameters, and versioned artifacts.
- Add model-backed strategy inference through the existing strategy interface. Validate feature inputs, pin each run to a model version, and monitor basic feature drift.
- Show training and validation results, feature importance, prediction distributions, and registry status in the ML Research Lab. Evaluate trading behavior through reproducible experiments.

### 14. Agentic AI Research Assistant

- Use LangGraph with typed tools for reading experiment configurations, metrics, comparisons, orders, timelines, risk rejections, and dataset metadata.
- Cite actual run IDs, order IDs, and events when explaining results. Show tool activity and require user approval for proposed experiment submissions, with execution budgets, iteration limits, and bounded retries.
- Route approved backtests through the existing application service and risk checks. Keep financial calculations and execution decisions in backend services.
- Build golden evaluations for tool selection, numerical accuracy, evidence grounding, and recovery from timed-out or malformed tool responses. Demonstrate an investigation that runs a one-variable experiment and cites the results.

### 15. System Observability and Monitoring

- Instrument API and worker requests with OpenTelemetry. Propagate correlation and experiment IDs in traces and structured logs.
- Use Prometheus and Grafana to show API latency, throughput, errors, worker utilization, queue depth, run duration, failures, ingestion lag, feed health, strategy failures, and AI tool failures. Use bounded metric labels and distinguish infrastructure timings from simulated latency.
- Deliver a System Health view and deploy the supported stack with documented Docker Compose and GitHub Actions workflows. Use a private or single-user deployment until authentication and tenant isolation support public access.
- Run concurrency, load, failure-recovery, and browser checks. Record measured benchmarks, deployment steps, and the final demo walkthrough.

### Module 2 acceptance criteria

- A parameter sweep completes across multiple workers, shows out-of-sample results, and recovers from worker termination without duplicate committed results.
- A strategy runs against incoming market data in paper mode, survives a tested restart or reconnect, and continues to enforce risk policies.
- A versioned model produces signals from validated inputs in a reproducible backtest.
- The research assistant explains a run comparison using cited evidence, with approval recorded for any submitted experiment.
- System Health and Grafana show actual API, job, and feed behavior. The deployment and demo can be reproduced from the documented setup.

### Stretch scope

Isolated execution of user-authored Python, advanced order-book reconstruction and market-impact models, additional providers, advanced ML and portfolio optimization, multiple specialized agents, and large-scale distributed deployment remain stretch work. The original specification ranks the historical workflow as mandatory and the Module 2 workstreams as targeted release scope.

## Module 1 GitHub checkpoints

Use a dedicated `module-1` branch. Each checkpoint groups roughly two related capabilities and may contain multiple focused commits.

| Push | Checkpoint |
| --- | --- |
| 1 | Baseline fixture, backend and frontend foundations, deterministic replay, and CI |
| 2 | Simulated exchange and order lifecycle |
| 3 | Portfolio ledger and risk controls |
| 4 | Historical data and Strategy Studio |
| 5 | Backtest execution and analytics |
| 6 | Comparison and replay experience, full browser verification, and release documentation |

At each checkpoint, run the relevant tests, review changes for secrets and generated artifacts, commit by concern, push to `origin`, and verify the remote branch points to the expected commit. Report the pushed hashes, exact test commands, and any failures or blockers. Keep credentials in environment variables and document required settings in `.env.example`.

Maintain the README, architecture notes, API reference, simulation assumptions, architecture decision records, and project log as implementation proceeds. Record each feature's status as planned, in progress, implemented, tested, verified, or blocked based on observed evidence.
