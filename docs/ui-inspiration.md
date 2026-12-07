# Market Replay Lab UI inspiration

Use this companion to the [two-module roadmap](roadmap.md) when designing each feature. The supplied screenshots are the visual references. The numbered features below match the roadmap, and the screenshot index identifies each reference by its position in the original images.

## Shared visual direction

Build a dark-first quantitative research terminal. Use the references for panel proportions, information hierarchy, chart treatments, and interaction patterns. Apply Market Replay Lab's own navigation, typography, components, and branding throughout.

- Use charcoal surfaces, subtle borders, compact toolbars, and restrained accents. The master spec proposes `#0B0E14` for the workspace, `#111722` for panels, `#18202D` for elevated surfaces, and `#3B82F6` for primary actions. Translate light reference screens into the same palette.
- Use tabular or monospaced numbers for prices, quantities, timestamps, and metric columns. Right-align comparable numeric values and show units where the reader needs them.
- Give the primary chart, timeline, table, or conversation the most space. Put filters near the content they control and reveal secondary details in an inspector or drawer. On narrow screens, stack panels in reading order and keep primary controls visible.
- Keep **PAPER MODE** visible in trading views and label synthetic, historical, delayed, and live data where applicable. Pair status colors with words or icons. Include keyboard focus and usable loading, empty, error, and unavailable-data states.
- Render financial results from backend records. Link chart selections, order IDs, and evidence references to the underlying application records where available.

## Module 1 — Historical Replay and Backtesting Lab

### 1. Market Data Explorer — TradingView Supercharts

Use a chart-first workspace with a narrow watchlist, a large candlestick chart, and a volume pane on the same time axis. Group instrument, interval, and date-range controls above the chart. Selecting a symbol updates the chart and event inspector. Use crosshairs and zoom for precise navigation, with dataset provenance and data-quality results in a lower panel.

### 2. Strategy Studio — QuantConnect Algorithm Lab

Use an IDE-style layout with a strategy/version list, a central syntax-highlighted Python source viewer, and a parameter inspector. Keep validation and strategy logs in a collapsible lower panel. Place **Run backtest** beside version and configuration controls. Module 1 edits parameters for trusted built-ins and displays their source for inspection.

### 3. Market Replay Engine — TradingView Bar Replay

Keep the chart above a transport bar with play, pause, step, reset, speed, and the simulated clock. Add a scrubbable timeline with distinct markers for market events, order arrivals, fills, and risk actions. Scrubbing or stepping selects an event and updates the corresponding market state and event details. Use paired histories with a shared time axis when replaying a comparison.

### 4. Simulated Exchange — IBKR BookTrader

Center a vertical price ladder between bid and ask size columns. Use horizontal bars for visible liquidity and a clear highlight for the current best prices. Place pending arrivals and recent fills beside or below the ladder, with execution details for fees and slippage. Label the depth the dataset actually supports and show an unavailable state when depth is missing.

### 5. Order Management — IBKR Trader Workstation

Use a compact, sortable blotter with status filters and columns for symbol, side, requested and filled quantity, price, and state. Selecting a row opens a lifecycle inspector for creation, risk decision, arrival, fills, and terminal events. Link the order's timestamps to replay and show specific rejection or cancellation reasons.

### 6. Backtesting Lab — QuantConnect reports

Pair a compact configuration panel with a report workspace. Place key results above the strategy equity chart, with drawdown immediately below on the same date range. Use tabs for orders, trades, and detailed metrics. During execution, keep the run ID, current status, progress, and cancel action easy to find.

### 7. Performance Analytics — QuantStats tear sheets and QuantConnect reports

Use a report grid of related charts. Lead with cumulative return versus benchmark and drawdown, then show return distributions, periodic returns, and execution-cost breakdowns. Keep strategy and benchmark colors consistent across panels. Expose metric definitions and sampling periods and label unavailable values.

### 8. Experiment Comparison — experiment-tracking dashboards, MLflow, and GitHub split diffs

Use stable Run A and Run B colors with paired run selectors, overlaid charts, and aligned configuration and metric rows. Mark changed values and surface the first divergent decision or order above synchronized event timelines. Selecting the divergence opens the underlying events on both sides. Keep **Run controlled experiment** next to the changed setting it uses.

### 9. Portfolio Management — IBKR PortfolioAnalyst

Lead with account equity, cash, buying power, and P&L. Pair an equity or net asset value chart with allocation and key statistics. Place sortable holdings and transaction history below. Selecting an instrument drills into its position, marks, and ledger entries while keeping the portfolio context visible.

### 10. Risk Management Center — professional risk terminals

Show policy cards with the current value, configured limit, utilization, and explicit state. Put breaches and stale-data warnings near the top. Show recent violations in a compact audit feed linked to the affected orders. Keep strategy suspension and **Emergency stop** visible, and show the stop's effect on new and outstanding orders.

## Module 2 — Distributed Research and Live Paper Trading

### 11. Distributed Strategy Optimization — Optuna Dashboard

Pair search setup with trial history, parameter sensitivity, and ranked results. Show the best-so-far objective over trials and let the user select a trial to inspect parameters, validation windows, and run results. Label in-sample and out-of-sample scores. Keep queue progress, worker state, and cancellation visible during an active search.

### 12. Live Paper Trading — Alpaca paper dashboard

Use a prominent paper-mode header with equity, buying power, strategy state, and feed status. Make the live equity chart the main panel, with positions, orders, and fills below. Use a side panel for deployment controls and start, pause, and stop actions. Show last update time and explicit reconnecting, delayed, or stale-feed states.

### 13. ML Research Lab — Weights & Biases and MLflow

Use a searchable run list with consistent colors across evaluation plots, feature importance, and prediction distributions. Show training and validation ranges beside their scores. Include a model registry view with model and dataset versions, drift status, and a strategy action that selects a specific model version.

### 14. AI Research Assistant — source-grounded research interfaces

Use a conversation pane with a separate evidence inspector. Show a collapsible sequence of tool activity and link claims to application records such as runs, orders, and replay events. Present proposed experiments with the exact configuration change and an approval action. Show tool failures and missing evidence in the same workspace.

### 15. System Observability — Grafana

Use a searchable service list, a global time range, and a dense grid of time-series panels for latency, errors, throughput, worker utilization, queue depth, and feed health. Add duration histograms and a service or job table for drill-down. Carry the selected time range into logs and traces. Label infrastructure timing and simulated execution latency separately.

## Screenshot index

| Supplied screenshot | Reference panels in reading order |
| --- | --- |
| 1 — Market data and execution infrastructure | TradingView Supercharts, QuantConnect Algorithm Lab, TradingView Bar Replay, IBKR BookTrader |
| 2 — Execution and quantitative research | IBKR Trader Workstation, QuantConnect reports, performance tear sheet, experiment comparison dashboard |
| 3 — Portfolio, risk, optimization, and trading | IBKR PortfolioAnalyst, professional risk terminal, Optuna Dashboard, Alpaca Paper Trading |
| 4 — AI, ML, and production infrastructure | Weights & Biases and MLflow, source-grounded research interface, Grafana |
