const groups = [
  { label: "Research", items: ["Market Data", "Strategy Studio", "Backtesting", "Analytics", "Experiments", "Optimization"] },
  { label: "Execution", items: ["Replay", "Exchange", "Orders"] },
  { label: "Account", items: ["Portfolio", "Risk Center"] },
] as const;

export type Workspace = typeof groups[number]["items"][number];
