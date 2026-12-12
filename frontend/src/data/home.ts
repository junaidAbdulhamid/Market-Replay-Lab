import { workspaceNavigation, type ShellPage, type WorkspaceIcon } from "./shell";

export interface InvestigationStep {
  label: string;
  state: "done" | "cur" | "todo";
}

export interface Journey {
  letter: string;
  question: string;
  chain: string[];
  firstPage: string;
}

export interface RecentItem {
  name: string;
  meta: string;
  target: string;
}

export interface PageEntry extends ShellPage {
  description: string;
}

export interface WorkspaceIndex {
  name: string;
  icon: WorkspaceIcon[];
  pages: PageEntry[];
}

export interface BreadcrumbCopy {
  overview: string;
  home: string;
}

export interface HeroCopy {
  syntheticDATA: string;
  paperModeSimulatedFillsOnly: string;
  whyDidTwoRunsGive: string;
  marketReplayLabReplaysRecorded: string;
  continueInvestigation: string;
  newBacktest: string;
  openMarketReplay: string;
  searchOrJumpTo: string;
  k: string;
}

export interface ResumeInvestigation {
  pickUpWhereYouLeft: string;
  resumeAtExchange: string;
  whyFewerFillsAt250: string;
  investigationJourneyA: string;
  a: string;
  run0a41: string;
  display: string;
  b: string;
  run0a42: string;
  firstDivergentOrder: string;
  ord7f3a: string;
  value10040SharesFilledNext: string;
  steps: InvestigationStep[];
  actionTarget: string;
  target: string;
}

export interface JourneySectionCopy {
  startWithAQuestion: string;
}

export interface RecentSectionCopy {
  recent: string;
}

export interface HintsCopy {
  k: string;
  searchAnything: string;
  g: string;
  thenALetterJumpsTo: string;
  b: string;
  toggleNavigation: string;
  illustrativeDataPaperOnly: string;
}

export interface IndexCopy {
  allPages: string;
}

export interface HomeData {
  source: "synthetic";
  workspaces: WorkspaceIndex[];
  journeys: Journey[];
  recent: RecentItem[];
  journeySeparator: string;
  stepsLabel: string;
  workspacesLabel: string;
  pagesLabel: string;
  breadcrumb: BreadcrumbCopy;
  hero: HeroCopy;
  resume: ResumeInvestigation;
  journeySection: JourneySectionCopy;
  recentSection: RecentSectionCopy;
  hints: HintsCopy;
  index: IndexCopy;
}

export interface HomeDataSource {
  getHome(): Promise<HomeData>;
}

const descriptions: Record<string, string> = {
  "/": "Portfolio, runs and alerts at a glance",
  "/market-data": "Explore recorded L1 datasets",
  "/strategy-studio": "Write and version strategies",
  "/backtesting": "Run a strategy on recorded data",
  "/analytics": "Returns, drawdown and risk of a run",
  "/experiments": "Compare two runs, find the divergence",
  "/optimization": "Parameter search, walk-forward",
  "/replay": "Replay ticks and events step by step",
  "/exchange": "How the simulated matcher filled orders",
  "/orders": "Every order and its lifecycle",
  "/paper-trading": "Simulated live trading, no real money",
  "/portfolio": "Positions, cash and P&L",
  "/risk": "Limits, policies and rejections",
  "/ml-research": "Train and review models",
  "/ai-research": "Evidence-backed investigations",
  "/system-health": "Feeds, workers and services",
  "/settings": "Datasets, execution defaults, access"
};

const fixture: HomeData = {
  source: "synthetic",
  workspaces: workspaceNavigation.map(({ pages, ...workspace }) => ({
    ...workspace,
    pages: pages.map(page => ({ ...page, description: descriptions[page.href] ?? "" })),
  })),
  journeySeparator: " › ",
  stepsLabel: "steps",
  workspacesLabel: "workspaces",
  pagesLabel: "pages",
  breadcrumb: {
    "overview": "Overview",
    "home": "Home"
  },
  hero: {
    "syntheticDATA": "SYNTHETIC DATA",
    "paperModeSimulatedFillsOnly": "Paper mode · simulated fills only · no real-money trading",
    "whyDidTwoRunsGive": "Why did two runs give different results?",
    "marketReplayLabReplaysRecorded": "Market Replay Lab replays recorded market data tick by tick, runs your strategy against a simulated exchange, and shows exactly where two runs diverge and why. Pick a question below, or jump to any page.",
    "continueInvestigation": "Continue investigation",
    "newBacktest": "New backtest",
    "openMarketReplay": "Open Market Replay",
    "searchOrJumpTo": "Search or jump to ",
    "k": "⌘K"
  },
  resume: {
    "pickUpWhereYouLeft": "Pick up where you left off",
    "resumeAtExchange": "Resume at Exchange",
    "whyFewerFillsAt250": "Why fewer fills at 250 ms?",
    "investigationJourneyA": "investigation · journey A",
    "a": "A",
    "run0a41": "run_0a41",
    "display": "↔",
    "b": "B",
    "run0a42": "run_0a42",
    "firstDivergentOrder": "First divergent order ",
    "ord7f3a": "ord_7f3a",
    "value10040SharesFilledNext": " · 100 → 40 shares filled · next: trace the order in Exchange",
    "steps": [
      {
        "label": "Overview",
        "state": "done"
      },
      {
        "label": "Experiments",
        "state": "done"
      },
      {
        "label": "Exchange",
        "state": "cur"
      },
      {
        "label": "Replay",
        "state": "todo"
      },
      {
        "label": "AI Research",
        "state": "todo"
      }
    ],
    "actionTarget": "/exchange",
    "target": "/experiments"
  },
  journeySection: {
    "startWithAQuestion": "Start with a question"
  },
  recentSection: {
    "recent": "Recent"
  },
  hints: {
    "k": "⌘K",
    "searchAnything": " search anything",
    "g": "G",
    "thenALetterJumpsTo": " then a letter jumps to a page",
    "b": "⌘B",
    "toggleNavigation": " toggle navigation",
    "illustrativeDataPaperOnly": "Illustrative data · paper only"
  },
  index: {
    "allPages": "All pages"
  },
  journeys: [
    {
      "letter": "A",
      "question": "Why did results differ?",
      "chain": [
        "Overview",
        "Experiments",
        "Exchange",
        "Replay",
        "AI Research"
      ],
      "firstPage": "/experiments"
    },
    {
      "letter": "B",
      "question": "Run a backtest",
      "chain": [
        "Strategy Studio",
        "Backtesting",
        "Analytics"
      ],
      "firstPage": "/strategy-studio"
    },
    {
      "letter": "C",
      "question": "Optimize a strategy",
      "chain": [
        "Optimization",
        "Experiments"
      ],
      "firstPage": "/optimization"
    },
    {
      "letter": "D",
      "question": "Trace an order",
      "chain": [
        "Orders",
        "Exchange",
        "Replay",
        "Portfolio"
      ],
      "firstPage": "/orders"
    },
    {
      "letter": "E",
      "question": "Paper trade safely",
      "chain": [
        "Paper Trading",
        "Risk Center",
        "Orders"
      ],
      "firstPage": "/paper-trading"
    },
    {
      "letter": "F",
      "question": "Review a model",
      "chain": [
        "ML Research",
        "Backtesting"
      ],
      "firstPage": "/ml-research"
    }
  ],
  recent: [
    {
      "name": "ma_cross_v3 · v3",
      "meta": "strategy",
      "target": "/strategy-studio"
    },
    {
      "name": "run_0a42",
      "meta": "run · 250 ms",
      "target": "/experiments/detail"
    },
    {
      "name": "ord_7f3a",
      "meta": "order",
      "target": "/orders"
    },
    {
      "name": "AAPL",
      "meta": "us_eq_l1@v14",
      "target": "/market-data"
    }
  ],
};

export const mockHomeSource: HomeDataSource = {
  async getHome() { return fixture; },
};

export function getHomeSource(): HomeDataSource {
  const source = process.env.VITE_DATA_SOURCE ?? "mock";
  if (source === "mock") return mockHomeSource;
  throw new Error(`Home data source "${source}" is not configured`);
}
