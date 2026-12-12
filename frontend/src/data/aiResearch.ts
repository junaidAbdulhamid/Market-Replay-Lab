export interface ResearchSession { id: string; title: string; subtitle: string; selected: boolean }
export interface AiResearchSession { source: "synthetic"; copy: Record<string,string> }
export interface AiResearchDataSource {
  getSessions(): Promise<ResearchSession[]>;
  getSession(id: string): Promise<AiResearchSession>;
}
const copy = {
  "aiResearch": "AI Research",
  "baselineNoAiComparisonOn": "Baseline: no-AI comparison on every claim",
  "sessions": "Sessions",
  "3": "3",
  "whyFewerFillsAt250": "Why fewer fills at 250 ms?",
  "run0A41VsRun0A42": "run_0a41 vs run_0a42 · today",
  "isTheSharpeDropSignificant": "Is the Sharpe drop significant?",
  "run0A3DYesterday": "run_0a3d · yesterday",
  "whichParamsDriveTurnover": "Which params drive turnover?",
  "opt019Jul11": "opt_019 · Jul 11",
  "suggested": "Suggested",
  "whatChangesIfLatencyIs": "What changes if latency is 100 ms?",
  "listOrdersThatDivergedAfter": "List orders that diverged after #38",
  "compareToANoAi": "Compare to a no-AI baseline",
  "run0A41Run0A42": "run_0a41 · run_0a42",
  "whyDoesRun0A42Have": "Why does run_0a42 have fewer fills than run_0a41?",
  "answerGroundedIn5Tool": "Answer · grounded in 5 tool calls",
  "theOnlyConfigurationDifferenceIs": "The only configuration difference is simulated latency, 0 ms in A and 250 ms in B. Fills first diverge at order ",
  "ord7F3A": "ord_7f3a",
  "inBTheOrderArrives": ": in B the order arrives 250 ms later, after a recorded 60-share trade removed visible ask size, so 40 of 100 shares fill and the IOC remainder expires ",
  "e1": "E1",
  "e2": "E2",
  "ofThe31DivergentOrders": ". Of the 31 divergent orders, 24 follow the same pattern ",
  "e3": "E3",
  "thisExplainsTheFillRate": ". This explains the fill-rate gap. It does not by itself show that the strategy is worse, only that it is latency-sensitive in this window.",
  "runA0Ms": "Run A · 0 ms",
  "runB250Ms": "Run B · 250 ms",
  "symbol": "Δ",
  "fillRate": "Fill rate",
  "971": "97.1%",
  "786": "78.6%",
  "185Pp": "−18.5 pp",
  "totalReturn": "Total return",
  "184": "+1.84%",
  "110": "+1.10%",
  "074Pp": "−0.74 pp",
  "divergentOrders": "Divergent orders",
  "symbolText": "—",
  "31Of412": "31 of 412",
  "evidence": "Evidence",
  "e1OrderEvent": "E1 · order_event",
  "ord7F3AArrivalBAsk": "ord_7f3a arrival B, ask 40",
  "run0A42143207": "run_0a42 · 14:32:07.662",
  "e2MarketEvent": "E2 · market_event",
  "trade6021432": "trade 60 @ 214.32",
  "usEqL1V1407": "us_eq_l1@v14 · 07.511",
  "e3CompareRuns": "E3 · compare_runs",
  "24Of31SamePattern": "24 of 31 same pattern",
  "toolCall3": "tool call #3",
  "proposedControlledExperiment": "Proposed controlled experiment",
  "sweepLatency050100": "Sweep latency 0 / 50 / 100 / 250 ms",
  "needsApprovalSubmitBacktest": "needs approval · submit_backtest",
  "3NewBacktestsSameSeed": "3 new backtests, same seed 42 and dataset v14. Only latency_ms changes.",
  "approveAndSubmit": "Approve and submit",
  "reject": "Reject",
  "approved3BacktestsQueuedPrototype": "Approved. 3 backtests queued (prototype: not wired to a backend).",
  "rejectedNothingWasSubmitted": "Rejected. Nothing was submitted.",
  "askAboutRunsOrdersEvents": "Ask about runs, orders, events…",
  "ask": "Ask",
  "prototypeComposerNotConnectedTo": "Prototype composer · not connected to a model. Tool calls shown are illustrative records of what a real run would log.",
  "plan": "Plan",
  "5Steps": "5 steps",
  "resolveRunPair": "Resolve run pair",
  "compareHeadlineMetrics": "Compare headline metrics",
  "findFirstDivergentOrder": "Find first divergent order",
  "inspectOrderAndBookState": "Inspect order and book state",
  "countSimilarDivergences": "Count similar divergences",
  "toolCallLedger": "Tool-call ledger",
  "loggedCalls": "logged calls",
  "symbolTextText": "#",
  "tool": "Tool",
  "args": "Args",
  "result": "Result",
  "1": "1",
  "getExperiment": "get_experiment",
  "run0A42": "run_0a42",
  "ok": "ok",
  "2": "2",
  "compareRuns": "compare_runs",
  "a41A42": "a41, a42",
  "inspectOrder": "inspect_order",
  "4": "4",
  "getEventHistory": "get_event_history",
  "18Events": "18 events",
  "5": "5",
  "submitBacktest": "submit_backtest",
  "latencySweep": "latency sweep",
  "needsApproval": "needs approval",
  "evidenceBoundaryAndPermissions": "Evidence boundary and permissions",
  "theAgentReadsResultsThrough": "The agent reads results through typed tools. It cannot change datasets, data splits or metric definitions, and it does not run arbitrary code.",
  "readExperiments": "Read experiments",
  "allowed": "allowed",
  "readOrdersAndEvents": "Read orders and events",
  "asksFirst": "asks first",
  "placePaperOrders": "Place paper orders",
  "notAvailable": "not available",
  "editStrategyCode": "Edit strategy code",
  "intelligence": "Intelligence"
};
const sessions = [
  {
    "id": "latency",
    "title": "Why fewer fills at 250 ms?",
    "subtitle": "run_0a41 vs run_0a42 \u00b7 today",
    "selected": true
  },
  {
    "id": "sharpe",
    "title": "Is the Sharpe drop significant?",
    "subtitle": "run_0a3d \u00b7 yesterday",
    "selected": false
  },
  {
    "id": "turnover",
    "title": "Which params drive turnover?",
    "subtitle": "opt_019 \u00b7 Jul 11",
    "selected": false
  }
];
export function getAiResearchSource(): AiResearchDataSource {
  if (process.env.VITE_DATA_SOURCE === "api") throw new Error("AI research API is not configured");
  return {
    async getSessions() { return sessions; },
    async getSession(id) {
      if (id !== sessions[0].id) throw new Error("No conversation fixture for this session");
      return {source: "synthetic", copy};
    }
  };
}
