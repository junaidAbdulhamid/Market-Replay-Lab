export interface PaletteItem {
  g: string;
  l: string;
  m: string;
  href: string;
}

export const paletteItems: PaletteItem[] = [
  {
    "g": "Page",
    "l": "Workspace Overview",
    "m": "G O",
    "href": "/"
  },
  {
    "g": "Page",
    "l": "Market Data",
    "m": "G D",
    "href": "/market-data"
  },
  {
    "g": "Page",
    "l": "Strategy Studio",
    "m": "G S",
    "href": "/strategy-studio"
  },
  {
    "g": "Page",
    "l": "Backtesting",
    "m": "G B",
    "href": "/backtesting"
  },
  {
    "g": "Page",
    "l": "Analytics",
    "m": "G A",
    "href": "/analytics"
  },
  {
    "g": "Page",
    "l": "Experiments",
    "m": "G E",
    "href": "/experiments"
  },
  {
    "g": "Page",
    "l": "Optimization",
    "m": "G P",
    "href": "/optimization"
  },
  {
    "g": "Page",
    "l": "Market Replay",
    "m": "G R",
    "href": "/replay"
  },
  {
    "g": "Page",
    "l": "Exchange",
    "m": "G X",
    "href": "/exchange"
  },
  {
    "g": "Page",
    "l": "Orders",
    "m": "G N",
    "href": "/orders"
  },
  {
    "g": "Page",
    "l": "Paper Trading",
    "m": "G L",
    "href": "/paper-trading"
  },
  {
    "g": "Page",
    "l": "Portfolio",
    "m": "G F",
    "href": "/portfolio"
  },
  {
    "g": "Page",
    "l": "Risk Center",
    "m": "G K",
    "href": "/risk"
  },
  {
    "g": "Page",
    "l": "ML Research",
    "m": "G M",
    "href": "/ml-research"
  },
  {
    "g": "Page",
    "l": "AI Research",
    "m": "G I",
    "href": "/ai-research"
  },
  {
    "g": "Page",
    "l": "System Health",
    "m": "G H",
    "href": "/system-health"
  },
  {
    "g": "Page",
    "l": "Settings",
    "m": "G ,",
    "href": "/settings"
  },
  {
    "g": "Strategy",
    "l": "ma_cross_v3",
    "m": "v3 · 2 days ago",
    "href": "/strategy-studio"
  },
  {
    "g": "Strategy",
    "l": "mean_rev_zscore_v2",
    "m": "v2",
    "href": "/strategy-studio"
  },
  {
    "g": "Strategy",
    "l": "xgb_signal_v7",
    "m": "ML · v7",
    "href": "/strategy-studio"
  },
  {
    "g": "Instrument",
    "l": "AAPL",
    "m": "us_eq_l1@v14",
    "href": "/market-data"
  },
  {
    "g": "Instrument",
    "l": "NVDA",
    "m": "us_eq_l1@v14",
    "href": "/market-data"
  },
  {
    "g": "Instrument",
    "l": "SPY",
    "m": "us_eq_l1@v14",
    "href": "/market-data"
  },
  {
    "g": "Experiment",
    "l": "run_0a41 · ma_cross_v3 · 0 ms",
    "m": "completed",
    "href": "/experiments/run_0a41"
  },
  {
    "g": "Experiment",
    "l": "run_0a42 · ma_cross_v3 · 250 ms",
    "m": "completed",
    "href": "/experiments/run_0a42"
  },
  {
    "g": "Experiment",
    "l": "run_0a3e · mean_rev_zscore_v2",
    "m": "failed",
    "href": "/system-health"
  },
  {
    "g": "Order",
    "l": "ord_7f3a · BUY 100 AAPL",
    "m": "run_0a42",
    "href": "/orders"
  },
  {
    "g": "Order",
    "l": "ord_7f3b · BUY 60 AAPL",
    "m": "rejected",
    "href": "/orders"
  },
  {
    "g": "Research",
    "l": "Why fewer fills at 250 ms?",
    "m": "investigation",
    "href": "/ai-research"
  },
  {
    "g": "Research",
    "l": "Slippage vs latency sweep",
    "m": "investigation",
    "href": "/ai-research"
  }
];

export type ResearchPage = "market-data" | "strategy-studio" | "backtesting" | "analytics" | "experiments" | "optimization" | "ml-research" | "ai-research";

export const shellContext = {
  title: { research: "Research", execution: "Execution", overview: "Overview" },
  carriedLabel: "Carried context",
  carried: {
    reference: { badge: "A", id: "run_0a41", latency: "0 ms" },
    comparison: { badge: "B", id: "run_0a42", latency: "250 ms" },
    instrument: { symbol: "AAPL", dataset: "us_eq_l1@v14" },
    time: "14:32:07.412",
  },
  pinnedLabel: "Pinned",
  pinned: [
    { href: "/experiments", label: "Why fewer fills at 250 ms?" },
    { href: "/strategy-studio", label: "ma_cross_v3 · v3" },
  ],
  disclaimer: "Illustrative data · not market performance",
};

export const shellStatus = {
  mode: "PAPER",
  marketData: "market data: replay · us_eq_l1",
  marketDataDot: "dot g",
  api: "api 14 ms",
  workers: "workers 6/8",
  simulationTime: "sim 2026-07-06 14:32:07.412",
  datasetLabel: "dataset ",
  dataset: "us_eq_l1@v14",
  version: "v0.9.3-dev",
};



export const replayStatus = {
  ...shellStatus,
  marketDataDot: "dot b",
  simulationTime: "sim 2026-07-06 14:32:07.662",
};

export const exchangeStatus = {
  ...shellStatus,
  simulationTime: replayStatus.simulationTime,
};

export interface ShellPage {
  href: string;
  label: string;
  shortcut: string;
}

export type WorkspaceIcon =
  | { kind: "path"; d: string }
  | { kind: "rect"; x: string; y: string; width: string; height: string; rx: string };

interface WorkspaceNavigation {
  name: string;
  icon: WorkspaceIcon[];
  routes: string[];
}

const workspaceGroups: WorkspaceNavigation[] = [
  {
    "name": "Overview",
    "icon": [
      {
        "kind": "rect",
        "x": "3",
        "y": "3",
        "width": "7",
        "height": "7",
        "rx": "1"
      },
      {
        "kind": "rect",
        "x": "14",
        "y": "3",
        "width": "7",
        "height": "4",
        "rx": "1"
      },
      {
        "kind": "rect",
        "x": "14",
        "y": "10",
        "width": "7",
        "height": "11",
        "rx": "1"
      },
      {
        "kind": "rect",
        "x": "3",
        "y": "13",
        "width": "7",
        "height": "8",
        "rx": "1"
      }
    ],
    "routes": [
      "/"
    ]
  },
  {
    "name": "Research",
    "icon": [
      {
        "kind": "path",
        "d": "M9 3h6M10 3v6l-5.2 9.2A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.8L14 9V3"
      },
      {
        "kind": "path",
        "d": "M7.5 15h9"
      }
    ],
    "routes": [
      "/market-data",
      "/strategy-studio",
      "/backtesting",
      "/analytics",
      "/experiments",
      "/optimization"
    ]
  },
  {
    "name": "Execution",
    "icon": [
      {
        "kind": "path",
        "d": "M13 2 4 14h7l-1 8 9-12h-7z"
      }
    ],
    "routes": [
      "/replay",
      "/exchange",
      "/orders",
      "/paper-trading"
    ]
  },
  {
    "name": "Account",
    "icon": [
      {
        "kind": "rect",
        "x": "3",
        "y": "7",
        "width": "18",
        "height": "13",
        "rx": "2"
      },
      {
        "kind": "path",
        "d": "M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 13h18"
      }
    ],
    "routes": [
      "/portfolio",
      "/risk"
    ]
  },
  {
    "name": "Intelligence",
    "icon": [
      {
        "kind": "rect",
        "x": "7",
        "y": "7",
        "width": "10",
        "height": "10",
        "rx": "1.5"
      },
      {
        "kind": "path",
        "d": "M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"
      }
    ],
    "routes": [
      "/ml-research",
      "/ai-research"
    ]
  },
  {
    "name": "Infrastructure",
    "icon": [
      {
        "kind": "path",
        "d": "M3 12h4l3-8 4 16 3-8h4"
      }
    ],
    "routes": [
      "/system-health",
      "/settings"
    ]
  }
];

const shellPages = paletteItems.filter(item => item.g === "Page")
  .map(({ href, l, m }) => ({ href, label: l, shortcut: m }));

export const workspaceNavigation = workspaceGroups.map(({ name, icon, routes }) => ({
  name,
  icon,
  pages: routes.map(href => {
    const page = shellPages.find(item => item.href === href);
    if (!page) throw new Error(`Missing navigation entry: ${href}`);
    return page;
  }),
}));

export const overviewNavigation = workspaceNavigation[0].pages;
export const researchNavigation = workspaceNavigation[1].pages;
export const executionNavigation = workspaceNavigation[2].pages;
