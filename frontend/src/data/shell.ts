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
    "href": "/mlresearch"
  },
  {
    "g": "Page",
    "l": "AI Research",
    "m": "G I",
    "href": "/airesearch"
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
    "href": "/airesearch"
  },
  {
    "g": "Research",
    "l": "Slippage vs latency sweep",
    "m": "investigation",
    "href": "/airesearch"
  }
];

export type ResearchPage = "market-data" | "strategy-studio" | "backtesting" | "analytics" | "experiments";

export const researchNavigation = [
  { href: "/market-data", label: "Market Data", shortcut: "G D" },
  { href: "/strategy-studio", label: "Strategy Studio", shortcut: "G S" },
  { href: "/backtesting", label: "Backtesting", shortcut: "G B" },
  { href: "/analytics", label: "Analytics", shortcut: "G A" },
  { href: "/experiments", label: "Experiments", shortcut: "G E" },
  { href: "/optimization", label: "Optimization", shortcut: "G P" },
];

export const shellContext = {
  title: { research: "Research", overview: "Overview" },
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
  api: "api 14 ms",
  workers: "workers 6/8",
  simulationTime: "sim 2026-07-06 14:32:07.412",
  datasetLabel: "dataset ",
  dataset: "us_eq_l1@v14",
  version: "v0.9.3-dev",
};
