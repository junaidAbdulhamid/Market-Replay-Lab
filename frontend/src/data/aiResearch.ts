export interface ResearchSession { id: string; title: string; subtitle: string; selected: boolean }
export interface SuggestedPrompt { text: string }
export type Answer = ({type:"text"|"evidence"; text:string} | {type:"link"; text:string; href:string})[];
export interface EvidenceCard { id:string; kind:string; text:string; source:string }
export interface ComparisonTable { headers:string[]; rows:{label:string; a:string; b:string; delta:string; style:string}[] }
export interface ProposedExperiment { title:string; tool:string; description:string; approval:"pending"|"approved"|"rejected" }
export interface PlanStep { label:string; state:"complete" }
export interface ToolCall { index:string; tool:string; args:string; result:string; state:"ok"|"info"|"needs_approval" }
export interface Permission { label:string; display:string; state:"allowed"|"asks_first"|"not_available" }
export interface AiResearchSession { source:"synthetic"; copy:typeof copy; sessions:ResearchSession[]; prompts:SuggestedPrompt[]; answer:Answer; evidence:EvidenceCard[]; comparison:ComparisonTable; proposal:ProposedExperiment; plan:PlanStep[]; tools:ToolCall[]; permissions:Permission[] }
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
  "suggested": "Suggested",
  "run0A41Run0A42": "run_0a41 · run_0a42",
  "whyDoesRun0A42Have": "Why does run_0a42 have fewer fills than run_0a41?",
  "answerGroundedIn5Tool": "Answer · grounded in 5 tool calls",
  "evidence": "Evidence",
  "proposedControlledExperiment": "Proposed controlled experiment",
  "approveAndSubmit": "Approve and submit",
  "reject": "Reject",
  "approved3BacktestsQueuedPrototype": "Approved. 3 backtests queued (prototype: not wired to a backend).",
  "rejectedNothingWasSubmitted": "Rejected. Nothing was submitted.",
  "askAboutRunsOrdersEvents": "Ask about runs, orders, events…",
  "ask": "Ask",
  "prototypeComposerNotConnectedTo": "Prototype composer · not connected to a model. Tool calls shown are illustrative records of what a real run would log.",
  "plan": "Plan",
  "5Steps": "5 steps",
  "toolCallLedger": "Tool-call ledger",
  "loggedCalls": "logged calls",
  "symbolTextText": "#",
  "tool": "Tool",
  "args": "Args",
  "result": "Result",
  "evidenceBoundaryAndPermissions": "Evidence boundary and permissions",
  "theAgentReadsResultsThrough": "The agent reads results through typed tools. It cannot change datasets, data splits or metric definitions, and it does not run arbitrary code.",
  "intelligence": "Intelligence",
  "approvalPrefix": "needs approval · "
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
      return fixture;
    }
  };
}

const fixture: AiResearchSession = {source:"synthetic", copy, sessions,

  "prompts": [
    {
      "text": "What changes if latency is 100 ms?"
    },
    {
      "text": "List orders that diverged after #38"
    },
    {
      "text": "Compare to a no-AI baseline"
    }
  ],
  "plan": [
    {
      "label": "Resolve run pair",
      "state": "complete"
    },
    {
      "label": "Compare headline metrics",
      "state": "complete"
    },
    {
      "label": "Find first divergent order",
      "state": "complete"
    },
    {
      "label": "Inspect order and book state",
      "state": "complete"
    },
    {
      "label": "Count similar divergences",
      "state": "complete"
    }
  ],
  "tools": [
    {
      "index": "1",
      "tool": "get_experiment",
      "args": "run_0a42",
      "result": "ok",
      "state": "ok"
    },
    {
      "index": "2",
      "tool": "compare_runs",
      "args": "a41, a42",
      "result": "ok",
      "state": "ok"
    },
    {
      "index": "3",
      "tool": "inspect_order",
      "args": "ord_7f3a",
      "result": "ok",
      "state": "ok"
    },
    {
      "index": "4",
      "tool": "get_event_history",
      "args": "ord_7f3a",
      "result": "18 events",
      "state": "info"
    },
    {
      "index": "5",
      "tool": "submit_backtest",
      "args": "latency sweep",
      "result": "needs approval",
      "state": "needs_approval"
    }
  ],
  "permissions": [
    {
      "label": "Read experiments",
      "display": "allowed",
      "state": "allowed"
    },
    {
      "label": "Read orders and events",
      "display": "allowed",
      "state": "allowed"
    },
    {
      "label": "submit_backtest",
      "display": "asks first",
      "state": "asks_first"
    },
    {
      "label": "Place paper orders",
      "display": "not available",
      "state": "not_available"
    },
    {
      "label": "Edit strategy code",
      "display": "not available",
      "state": "not_available"
    }
  ],
  "evidence": [
    {
      "id": "E1",
      "text": "ord_7f3a arrival B, ask 40",
      "source": "run_0a42 · 14:32:07.662",
      "kind": "order_event"
    },
    {
      "id": "E2",
      "text": "trade 60 @ 214.32",
      "source": "us_eq_l1@v14 · 07.511",
      "kind": "market_event"
    },
    {
      "id": "E3",
      "text": "24 of 31 same pattern",
      "source": "tool call #3",
      "kind": "compare_runs"
    }
  ],
  "answer": [
    {
      "type": "text",
      "text": "The only configuration difference is simulated latency, 0 ms in A and 250 ms in B. Fills first diverge at order "
    },
    {
      "type": "link",
      "text": "ord_7f3a",
      "href": "/exchange"
    },
    {
      "type": "text",
      "text": ": in B the order arrives 250 ms later, after a recorded 60-share trade removed visible ask size, so 40 of 100 shares fill and the IOC remainder expires "
    },
    {
      "type": "evidence",
      "text": "E1"
    },
    {
      "type": "evidence",
      "text": "E2"
    },
    {
      "type": "text",
      "text": ". Of the 31 divergent orders, 24 follow the same pattern "
    },
    {
      "type": "evidence",
      "text": "E3"
    },
    {
      "type": "text",
      "text": ". This explains the fill-rate gap. It does not by itself show that the strategy is worse, only that it is latency-sensitive in this window."
    }
  ],
  "comparison": {
    "headers": [
      "",
      "Run A · 0 ms",
      "Run B · 250 ms",
      "Δ"
    ],
    "rows": [
      {
        "label": "Fill rate",
        "a": "97.1%",
        "b": "78.6%",
        "delta": "−18.5 pp",
        "style": "neg"
      },
      {
        "label": "Total return",
        "a": "+1.84%",
        "b": "+1.10%",
        "delta": "−0.74 pp",
        "style": "neg"
      },
      {
        "label": "Divergent orders",
        "a": "—",
        "b": "31 of 412",
        "delta": "",
        "style": ""
      }
    ]
  },
  "proposal": {
    "title": "Sweep latency 0 / 50 / 100 / 250 ms",
    "tool": "submit_backtest",
    "description": "3 new backtests, same seed 42 and dataset v14. Only latency_ms changes.",
    "approval": "pending"
  }
};
