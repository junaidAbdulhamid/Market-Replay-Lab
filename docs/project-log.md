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

### Market Data Explorer and Strategy Studio audit

- Reproduced acceptance of reversed event dates, chart bars being filtered after the event cap, client-only event paging, and Strategy Studio drafts being reset when selecting a strategy.
- Added server-side event kind filtering and bounded paging. Charts request bars separately from the inspector, and stale selections clear on instrument, date, or filter changes. The explorer reports chart caps and distinguishes failures from empty data.
- Strategy Studio preserves drafts per strategy, uses defaults and bounds from the same schema as backtest submissions, passes the catalog version into the run, and lets the user select a completed run for decision and risk logs.
- The audit used a disposable PostgreSQL database and temporary Parquet store. Authenticated Alpaca imports still require credentials and market data entitlement.
- Baseline passed 17 backend and four Chromium tests. After remediation, 23 backend and seven Chromium tests passed, along with the production build and TypeScript checks. The browser suite submitted an edited strategy to the real local backtest worker and reopened its decision log.

### Backtesting, Replay, and Simulated Execution audit

- Reproduced a daily-loss breach where two arrivals filled at the same simulated timestamp and the stop ran only at the next market event. Engine version 2 stops after the breaching fill, cancels outstanding orders, and preserves the historical version 1 path for pinned runs.
- The replay chart now limits observations to events processed through the cursor. Pending arrivals use processed decision and arrival events, and version 2 histories surface unfilled cancellations and expirations.
- Backtest retries now honor queue capacity. The Next.js proxy forwards the idempotency key, and the run view retries transient polling failures with bounded backoff.
- Used disposable PostgreSQL and temporary Parquet storage for baseline, regression, and browser tests. Production feed verification and load benchmarks were outside this audit.
- Baseline passed 23 backend and seven Chromium tests. After remediation, 27 backend tests and eight Chromium tests passed. The production build and TypeScript checks passed. The new cancellation test confirmed no result was persisted after the cancellation of a running job.

### Full Module 1 audit

- Walked all ten workspaces and the synthetic demo in Chromium against isolated PostgreSQL and Parquet data. Baseline passed 27 backend and eight browser tests. After remediation, 30 backend and eight browser tests passed, including the expanded cross-workspace walkthrough. The production build and TypeScript checks passed.
- Experiment Comparison now orders tied decisions by numeric dataset sequence, keeps the quote in force at each recorded order event, and clears stale comparisons when a selected run changes.
- Order lifecycle and risk audit links target the matching replay event. Risk peaks include observations before same-timestamp snapshots are consolidated, and emergency stop inputs preserve milliseconds and validate the run window.
- Verified P&L and execution metric reconciliation with independent fixtures. Clarified return histogram intervals and guarded portfolio allocation when equity is zero.
- Authenticated Alpaca import and production-scale performance remain unverified.

### Distributed Strategy Optimization

- Implemented the Optimization workspace, bounded grid and batched Bayesian TPE studies, chronological expanding-history validation, a final winner-only holdout, and measured runtime and CPU usage. Temporal schedules and retries durable activities, Ray executes parallel trials, and PostgreSQL fences duplicate and cancelled results.
- Verified scheduling, chart controls, trial selection, fold boundaries, holdout scoring, idempotency and cancellation in Chromium against local Temporal, Ray, PostgreSQL and Parquet. Injected an activity failure after a trial commit and observed successful retry with one row per trial. A separate Ray fault probe replaced an exited task process and completed its retry.
- Warm three-trial synthetic benchmark from the fault-audit run measured 310 ms with one slot and 177 ms with two slots (17.73 ms and 12.48 ms aggregate trial CPU respectively). These are single local measurements. The cold-start check showed higher overhead.
- Full audit passed 33 backend tests, nine Chromium tests, and the production build with TypeScript checks. The local test used one machine. Multi-node performance and authenticated market-data imports remain unverified.

### Real market data migration — historical foundation

Inspected the existing Alpaca importer, immutable Parquet catalog, DuckDB reader, deterministic engine and frontend dataset selectors. Baseline unit discovery ran 34 tests with seven database cases skipped. Existing synthetic dependencies include API startup seeding, the latency fixture, frontend reference reports and browser regression datasets. Existing paper execution requires fresh quotes and rejects missing liquidity.

Production startup now leaves the catalog empty until historical data is imported and filters previously registered synthetic datasets from discovery. Browser regression startup explicitly requests demo mode. Historical imports select event types and enforce range and pagination budgets. Transient requests retry with backoff. Imported rows carry the original exchange timestamp and available venue codes. The engine continues to use integer cents and milliseconds. Prior to the provider's November 2025 size-unit change, quote imports require additional instrument lot metadata and are blocked. Raw bars and trades remain available for that period.

Authenticated historical verification requires server-side credentials and confirmed feed rights. Durable resumable ingestion, calendar-aware quality reports, corporate actions and ML/AI integration remain open. Live strategy deployment and active order entry are outside product scope. Optional read-only captures can be replayed later.

Added PostgreSQL-backed historical ingestion status, cancellation between page reads, compressed page checkpoints, restart recovery and reuse of completed requests. Market Data Explorer shows job progress. Temporal streaming and downstream research remain separate work.

The integrated workspace now exposes selected-run provenance and Market Data Explorer shows adjustment policy and execution fidelity. New files are registered with byte length, UTC registration time and SHA-256 in PostgreSQL. Historical quote prices project onto the simulator grid conservatively (bids down, asks up). Authenticated provider downloads and streaming account verification remain blocked by absent credentials. API status and setup instructions are in the README.

Verification used a disposable PostgreSQL 16 database. Against it, backend unittest discovery passed 38 tests, including a two-page offline provider contract that times out, resumes, registers one dataset and retrieves the original timestamp from Parquet. Frontend production build passed. Playwright on the integrated workspace passed 22 tests and skipped the optional separately provisioned distributed worker test. No licensed provider data was downloaded or committed.

Implemented an Alpaca market-data-only WebSocket capture command with authenticated subscription acknowledgement, bounded message/time budgets, reconnect segmentation and local receive timestamps. Offline protocol testing verified the subscription path and resulting quote. Settings exposes credential presence and tab-local dataset choice; the browser stores the preferred import feed. System Health polls actual ingestion records and manifest storage counts. Provider authentication, data entitlements and private retention rights still require account verification.

Final verification on the integrated branch passed 39 backend tests and 23 browser tests. One optional distributed worker test was skipped. A cancellation regression timed out when two suites shared the same active database worker; the full backend suite passed when run serially after the browser server exited. The migration report records remaining scope and provider blockers.

### Real application

Addressed the five weaknesses from the release assessment on the `real-application` branch.

- **Ownership.** Added accounts with sessions. Datasets, runs, studies, models and AI conversations record an owner, and every query filters on it. Records from another account return 404.
- **Consistent screens.** Removed every mock data source and preview mode. Pages read the API for the signed-in account, carry record IDs in the URL, and show an empty state that says what to create.
- **Large windows.** Backtesting shows the event count and the limit before submission. The engine replays windows of up to five million events in batches and writes each run's log to Parquet. Views read the log a page at a time.
- **Navigation.** Removed Paper Trading. `/paper-trading` redirects to Replay.
- **Release readiness.** ML Research trains and registers XGBoost models with chronological, purged splits and stored evaluation evidence. A completed model can drive the `ml_signal` strategy. AI Research uses Claude over read-only tools scoped to the owner, and proposed backtests wait for the owner's approval. Both pages show an explicit unavailable state until a model or a key exists.

The browser suite was rewritten around real accounts. It signs up through the UI, seeds a labelled synthetic dataset per account, and checks the acceptance path: empty states, backtest, replay, exchange, comparison, reload and a second account being refused. AI stays unconfigured in tests, so no billed calls are made. Verification passed the backend suite and the browser suite. The optional distributed optimization test was skipped. Authenticated Alpaca imports and live Claude calls were not exercised.

### Onboarding and Copilot

Added guided onboarding and a product Copilot on the `onboarding-copilot` branch. The design and maintenance guide is `docs/onboarding.md`.

- **Tour registry.** `backend/lab/onboarding_registry.json` holds 18 tours and 84 steps, the pages, about 68 `data-tour-id` targets, learning paths, recommendations per experience level, metric definitions and help topics. Every routed page has a walkthrough. Paper Trading does not exist, so it is listed as unavailable and has no tour. Tests fail if a target is missing from the frontend source or a route has no page.
- **Tour engine.** Built into the app, with no new dependency. It spotlights the target and waits for targets that load asynchronously, and moves the spot when the layout changes. Tours continue across pages. Next, Back, Pause, Resume, Restart, Skip step, Skip tour and Exit are available, and Esc and Alt+← / Alt+→ work from the keyboard. A task step stays open until the application shows the task is done: a control's state, the URL context, or a record read from the API.
- **Flagship tutorial.** "Your First Trading Experiment" has 17 steps. It creates a labelled synthetic dataset for the account. The person runs a 100-share moving-average crossover backtest. With no latency, the order fills 100 shares. With 250 ms latency, it fills 40 shares. The tutorial then compares the two runs and finds where they first diverge.
- **State and telemetry.** Progress is saved per account in PostgreSQL. A state that is corrupt or out of date is migrated or reset. Telemetry events record kind, tour, step, code and duration, and no user identifier. System Health shows 30-day totals.
- **Copilot.** Opens from every page with ⌘J. It receives only allowlisted context: the page and the selected record IDs. It answers with Claude using 11 validated tools, and reads experiments only for the owner. Tools that would start a tour, open a page or highlight a control only offer a button, and nothing happens until the person clicks it. When AI is not configured, the daily limit is reached, or the provider fails, it answers from the built-in help topics and says so.
- **Learning Center.** `/learn` shows the checklist, verified in the application; the learning profile and level; help search; the learning paths with progress; and preferences in Settings.

Verification:
- Backend: 87 tests passed, 22 of them for onboarding. The onboarding tests include a real worker running the tutorial scenario, which fills 100 and then 40 shares, account isolation, and a scripted Copilot tool loop.
- Browser: 8 Chromium tests passed, and the optional distributed optimization test was skipped. They cover the full 17-step tutorial; the tour controls across pages and after a reload; recovery when a target is missing; the Copilot fallback; small viewports; and reset.
- Copilot evaluation, built-in help mode: 24 of 24 cases passed. No forbidden content and no unregistered actions. The help topics were tuned on these same cases, so this result overstates how well it handles new questions.

Evaluation against live Claude (billed, three runs on 2026-12-22):
- **Run 1: 18 of 24 passed.** Five answers only described the offered buttons and did not explain anything. Separately, the Copilot dropped any text Claude wrote alongside its tool calls. That second bug is now fixed and has a regression test.
- **Run 2: 18 of 24 passed.** A grader case had rejected a correct Paper Trading answer and was widened. The system prompt still did not say that the written reply must answer the question.
- **Run 3: 22 of 24 passed,** after the prompt and the action-tool note were changed to require a written answer. Six answers came from the built-in help, because Claude ended its turn without any text. The 22 includes those six, so they are not Claude answers.
- **Every run:** no forbidden content and no unregistered actions. Latency was about 6 s at p50, 8.7 s at p90 and up to 14 s.
- **After run 3:** the Copilot now asks Claude once for the written answer when a turn ends empty. A unit test covers this. It has not been measured against live Claude.
- **Caveat:** the prompt fix was checked against the same 24 cases, so the run 3 score may overstate quality on new questions.
