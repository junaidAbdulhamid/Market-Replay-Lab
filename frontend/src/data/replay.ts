export interface ReplayEvent {
  i: number;
  n: number;
  t: number;
  k: "Q" | "T" | "D" | "S" | "A" | "F" | "X" | "P" | "R";
  tn: string;
  col: string;
  lane: number;
  left: number;
  top: number;
  ltop: number;
  title: string;
  ref: string;
  f: { a: string; b: string }[];
  clk: string;
  bid: string;
  ask: string;
  pos: string;
  opn: string;
}

export interface QuoteSegment {
  timeMs: number;
  price: number;
}

interface ReplayBreadcrumb {
  execution: string;
  marketReplay: string;
  run0a42: string;
  aapl: string;
}

interface ReplayToolbar {
  b: string;
  run0a42: string;
  value250Ms: string;
  aapl: string;
  reset: string;
  previousEvent: string;
  pause: string;
  play: string;
  nextEvent: string;
  value05: string;
  value1: string;
  value2: string;
  value5: string;
  simulatedClock: string;
  value20260706: string;
  offsetPrefix: string;
  offsetSuffix: string;
}

interface ReplayChart {
  aaplTickReplay: string;
  bidAskTouch1432: string;
  bid: string;
  ask: string;
  chipsDDecisionSSubmit: string;
  value21430: string;
  value21432: string;
  value21434: string;
  value21436: string;
  value300: string;
  value400: string;
  value500: string;
  value600: string;
  value700: string;
  value800: string;
  value900: string;
}

interface ReplayInspector {
  inspector: string;
  eventPrefix: string;
  eventSeparator: string;
  eventDetails: string;
  marketStateAAPL: string;
  bestBid: string;
  bestAsk: string;
  position: string;
  openOrders: string;
  dataset: string;
  usEqL1V14: string;
  continueInvestigation: string;
  openInExchange: string;
  orderLifecycleOrd7f3a: string;
  backToComparison: string;
}

interface ReplayTimeline {
  eventTimeline: string;
  value18Events600MsWindow: string;
  scrubTimeline: string;
  marketQuotes: string;
  trades: string;
  strategyDecisions: string;
  orderSubmissions: string;
  orderArrivals: string;
  fills: string;
  riskRejections: string;
  portfolioUpdates: string;
  value0Ms: string;
  value100Ms: string;
  value200Ms: string;
  value300Ms: string;
  value400Ms: string;
  value500Ms: string;
  value600Ms: string;
}

interface ReplayLog {
  eventLog: string;
  searchEvents: string;
  all: string;
  orders: string;
  fills: string;
  market: string;
  risk: string;
  display: string;
  simTime: string;
  type: string;
  event: string;
  ref: string;
}

export interface ReplaySession {
  source: "synthetic";
  instrument: string;
  runId: string;
  dataset: string;
  windowStart: string;
  windowEnd: string;
  sessionDate: string;
  windowStartMs: number;
  windowMs: number;
  initialIndex: number;
  periods: Record<"h" | "n" | "d" | "f", number>;
  filters: Record<"all" | "ord" | "fil" | "mkt" | "rsk", ReplayEvent["k"][]>;
  bidPath: string;
  askPath: string;
  bid: QuoteSegment[];
  ask: QuoteSegment[];
  events: ReplayEvent[];
  breadcrumb: ReplayBreadcrumb;
  toolbar: ReplayToolbar;
  chart: ReplayChart;
  inspector: ReplayInspector;
  timeline: ReplayTimeline;
  log: ReplayLog;
}

export interface ReplayDataSource {
  getReplay(runId: string, instrument: string): Promise<ReplaySession>;
}

export const replaySelection = { runId: "run_0a42", instrument: "AAPL" };

const fixture: ReplaySession = {
  source: "synthetic",
  instrument: "AAPL",
  runId: "run_0a42",
  dataset: "us_eq_l1@v14",
  windowStart: "14:32:07.300",
  windowEnd: "14:32:07.900",
  sessionDate: "2026-07-06",
  windowStartMs: 0,
  windowMs: 600,
  initialIndex: 7,
  periods: {
    "h": 1200,
    "n": 700,
    "d": 350,
    "f": 140
  },
  filters: {
    "all": [],
    "ord": [
      "S",
      "A",
      "X",
      "D"
    ],
    "fil": [
      "F",
      "X",
      "P"
    ],
    "mkt": [
      "Q",
      "T"
    ],
    "rsk": [
      "R"
    ]
  },
  bidPath: "M0.0,200.0 L233.3,200.0 L233.3,200.0 L353.3,200.0 L353.3,200.0 L666.7,200.0 L666.7,166.7 L866.7,166.7 L866.7,166.7 L1000.0,166.7 L1000.0,133.3 L1000,133.3",
  askPath: "M0.0,166.7 L233.3,166.7 L233.3,166.7 L353.3,166.7 L353.3,166.7 L666.7,166.7 L666.7,133.3 L866.7,133.3 L866.7,100.0 L1000.0,100.0 L1000.0,100.0 L1000,100.0",
  bid: [
    {
      "timeMs": 0,
      "price": 214.31
    },
    {
      "timeMs": 140,
      "price": 214.31
    },
    {
      "timeMs": 212,
      "price": 214.31
    },
    {
      "timeMs": 400,
      "price": 214.32
    },
    {
      "timeMs": 520,
      "price": 214.32
    },
    {
      "timeMs": 600,
      "price": 214.33
    }
  ],
  ask: [
    {
      "timeMs": 0,
      "price": 214.32
    },
    {
      "timeMs": 140,
      "price": 214.32
    },
    {
      "timeMs": 212,
      "price": 214.32
    },
    {
      "timeMs": 400,
      "price": 214.33
    },
    {
      "timeMs": 520,
      "price": 214.34
    },
    {
      "timeMs": 600,
      "price": 214.34
    }
  ],
  breadcrumb: {
    "execution": "Execution",
    "marketReplay": "Market Replay",
    "run0a42": "run_0a42",
    "aapl": "AAPL"
  },
  toolbar: {
    "b": "B",
    "run0a42": "run_0a42",
    "value250Ms": "250 ms",
    "aapl": "AAPL",
    "reset": "Reset",
    "previousEvent": "Previous event",
    "pause": "Pause",
    "play": "Play",
    "nextEvent": "Next event",
    "value05": "0.5×",
    "value1": "1×",
    "value2": "2×",
    "value5": "5×",
    "simulatedClock": "Simulated clock",
    "value20260706": "2026-07-06 ",
    "offsetPrefix": "Δ +",
    "offsetSuffix": " ms"
  },
  chart: {
    "aaplTickReplay": "AAPL · tick replay",
    "bidAskTouch1432": "bid / ask touch · 14:32:07.300 → .900",
    "bid": " bid",
    "ask": " ask",
    "chipsDDecisionSSubmit": "chips: D decision · S submit · A arrive · F fill · R reject · T trade",
    "value21430": "214.30",
    "value21432": "214.32",
    "value21434": "214.34",
    "value21436": "214.36",
    "value300": ".300",
    "value400": ".400",
    "value500": ".500",
    "value600": ".600",
    "value700": ".700",
    "value800": ".800",
    "value900": ".900"
  },
  inspector: {
    "inspector": "Inspector",
    "eventPrefix": "event ",
    "eventSeparator": " of ",
    "eventDetails": "Event details",
    "marketStateAAPL": "Market state · AAPL",
    "bestBid": "Best bid",
    "bestAsk": "Best ask",
    "position": "Position",
    "openOrders": "Open orders",
    "dataset": "Dataset",
    "usEqL1V14": "us_eq_l1@v14",
    "continueInvestigation": "Continue investigation",
    "openInExchange": "Open in Exchange",
    "orderLifecycleOrd7f3a": "Order lifecycle · ord_7f3a",
    "backToComparison": "Back to comparison"
  },
  timeline: {
    "eventTimeline": "Event timeline",
    "value18Events600MsWindow": "18 events · 600 ms window · drag to scrub",
    "scrubTimeline": "Scrub timeline",
    "marketQuotes": "Market quotes",
    "trades": "Trades",
    "strategyDecisions": "Strategy decisions",
    "orderSubmissions": "Order submissions",
    "orderArrivals": "Order arrivals",
    "fills": "Fills",
    "riskRejections": "Risk rejections",
    "portfolioUpdates": "Portfolio updates",
    "value0Ms": "+0 ms",
    "value100Ms": "+100 ms",
    "value200Ms": "+200 ms",
    "value300Ms": "+300 ms",
    "value400Ms": "+400 ms",
    "value500Ms": "+500 ms",
    "value600Ms": "+600 ms"
  },
  log: {
    "eventLog": "Event log",
    "searchEvents": "Search events",
    "all": "All",
    "orders": "Orders",
    "fills": "Fills",
    "market": "Market",
    "risk": "Risk",
    "display": "#",
    "simTime": "Sim time",
    "type": "Type",
    "event": "Event",
    "ref": "Ref"
  },
  events: [
    {
      "i": 0,
      "n": 1,
      "t": 0,
      "k": "Q",
      "tn": "Quote",
      "col": "#7A8391",
      "lane": 0,
      "left": 0.0,
      "top": 61.11,
      "ltop": 29,
      "title": "Quote 214.31 × 220 / 214.32 × 100",
      "ref": "seq 88,214,022",
      "f": [
        {
          "a": "Bid",
          "b": "214.31 × 220"
        },
        {
          "a": "Ask",
          "b": "214.32 × 100"
        },
        {
          "a": "Spread",
          "b": "0.01"
        }
      ],
      "clk": "14:32:07.300",
      "bid": "214.31 × 220",
      "ask": "214.32 × 100",
      "pos": "0",
      "opn": "0"
    },
    {
      "i": 1,
      "n": 2,
      "t": 61,
      "k": "T",
      "tn": "Trade",
      "col": "#C9CED6",
      "lane": 1,
      "left": 10.17,
      "top": 66.67,
      "ltop": 51,
      "title": "Trade 30 @ 214.31 · sell aggressor",
      "ref": "seq 88,214,024",
      "f": [
        {
          "a": "Price",
          "b": "214.31"
        },
        {
          "a": "Size",
          "b": "30"
        },
        {
          "a": "Aggressor",
          "b": "sell"
        }
      ],
      "clk": "14:32:07.361",
      "bid": "214.31 × 220",
      "ask": "214.32 × 100",
      "pos": "0",
      "opn": "0"
    },
    {
      "i": 2,
      "n": 3,
      "t": 112,
      "k": "D",
      "tn": "Decision",
      "col": "#E5E7EB",
      "lane": 2,
      "left": 18.67,
      "top": 55.56,
      "ltop": 73,
      "title": "ma_cross_v3 · BUY 100 (fast > slow)",
      "ref": "sig_0412",
      "f": [
        {
          "a": "Strategy",
          "b": "ma_cross_v3 v3"
        },
        {
          "a": "Signal",
          "b": "fast 214.29 > slow 213.97"
        },
        {
          "a": "Intent",
          "b": "BUY 100 AAPL"
        }
      ],
      "clk": "14:32:07.412",
      "bid": "214.31 × 220",
      "ask": "214.32 × 100",
      "pos": "0",
      "opn": "1"
    },
    {
      "i": 3,
      "n": 4,
      "t": 112,
      "k": "S",
      "tn": "Submit",
      "col": "#6B9EFF",
      "lane": 3,
      "left": 18.67,
      "top": 44.44,
      "ltop": 95,
      "title": "Submit ord_7f3a BUY 100 LMT 214.33 IOC",
      "ref": "ord_7f3a",
      "f": [
        {
          "a": "Order",
          "b": "ord_7f3a"
        },
        {
          "a": "Side / qty",
          "b": "BUY 100"
        },
        {
          "a": "Limit / TIF",
          "b": "214.33 / IOC"
        },
        {
          "a": "Risk",
          "b": "approved"
        }
      ],
      "clk": "14:32:07.412",
      "bid": "214.31 × 220",
      "ask": "214.32 × 100",
      "pos": "0",
      "opn": "1"
    },
    {
      "i": 4,
      "n": 5,
      "t": 140,
      "k": "Q",
      "tn": "Quote",
      "col": "#7A8391",
      "lane": 0,
      "left": 23.33,
      "top": 61.11,
      "ltop": 29,
      "title": "Quote 214.31 × 190 / 214.32 × 100",
      "ref": "seq 88,214,026",
      "f": [
        {
          "a": "Bid",
          "b": "214.31 × 190"
        },
        {
          "a": "Ask",
          "b": "214.32 × 100"
        },
        {
          "a": "Spread",
          "b": "0.01"
        }
      ],
      "clk": "14:32:07.440",
      "bid": "214.31 × 190",
      "ask": "214.32 × 100",
      "pos": "0",
      "opn": "1"
    },
    {
      "i": 5,
      "n": 6,
      "t": 211,
      "k": "T",
      "tn": "Trade",
      "col": "#C9CED6",
      "lane": 1,
      "left": 35.17,
      "top": 55.56,
      "ltop": 51,
      "title": "Trade 60 @ 214.32 · buy aggressor",
      "ref": "seq 88,214,030",
      "f": [
        {
          "a": "Price",
          "b": "214.32"
        },
        {
          "a": "Size",
          "b": "60"
        },
        {
          "a": "Aggressor",
          "b": "buy · other participant"
        }
      ],
      "clk": "14:32:07.511",
      "bid": "214.31 × 190",
      "ask": "214.32 × 100",
      "pos": "0",
      "opn": "1"
    },
    {
      "i": 6,
      "n": 7,
      "t": 212,
      "k": "Q",
      "tn": "Quote",
      "col": "#7A8391",
      "lane": 0,
      "left": 35.33,
      "top": 61.11,
      "ltop": 29,
      "title": "Quote 214.31 × 190 / 214.32 × 40",
      "ref": "seq 88,214,031",
      "f": [
        {
          "a": "Bid",
          "b": "214.31 × 190"
        },
        {
          "a": "Ask",
          "b": "214.32 × 40"
        },
        {
          "a": "Spread",
          "b": "0.01"
        }
      ],
      "clk": "14:32:07.512",
      "bid": "214.31 × 190",
      "ask": "214.32 × 40",
      "pos": "0",
      "opn": "1"
    },
    {
      "i": 7,
      "n": 8,
      "t": 362,
      "k": "A",
      "tn": "Arrival",
      "col": "#6B9EFF",
      "lane": 4,
      "left": 60.33,
      "top": 44.44,
      "ltop": 117,
      "title": "Arrive ord_7f3a at exchange · +250 ms",
      "ref": "ord_7f3a",
      "f": [
        {
          "a": "Order",
          "b": "ord_7f3a"
        },
        {
          "a": "In transit",
          "b": "250 ms (configured)"
        },
        {
          "a": "Visible ask",
          "b": "40 sh"
        }
      ],
      "clk": "14:32:07.662",
      "bid": "214.31 × 190",
      "ask": "214.32 × 40",
      "pos": "0",
      "opn": "0"
    },
    {
      "i": 8,
      "n": 9,
      "t": 362,
      "k": "F",
      "tn": "Fill",
      "col": "#34B88A",
      "lane": 5,
      "left": 60.33,
      "top": 55.56,
      "ltop": 139,
      "title": "Fill 40 @ 214.32 · remaining 60",
      "ref": "fl_0cd1",
      "f": [
        {
          "a": "Fill",
          "b": "40 @ 214.32"
        },
        {
          "a": "Requested",
          "b": "100"
        },
        {
          "a": "Remaining",
          "b": "60"
        },
        {
          "a": "Fee",
          "b": "$0.35"
        }
      ],
      "clk": "14:32:07.662",
      "bid": "214.31 × 190",
      "ask": "214.32 × 40",
      "pos": "0",
      "opn": "0"
    },
    {
      "i": 9,
      "n": 10,
      "t": 362,
      "k": "X",
      "tn": "Expire",
      "col": "#7A8391",
      "lane": 5,
      "left": 60.33,
      "top": 50.0,
      "ltop": 139,
      "title": "Expire remaining 60 · IOC",
      "ref": "ord_7f3a",
      "f": [
        {
          "a": "Order",
          "b": "ord_7f3a"
        },
        {
          "a": "Reason",
          "b": "IOC remainder cancelled"
        },
        {
          "a": "Final status",
          "b": "partially filled → expired"
        }
      ],
      "clk": "14:32:07.662",
      "bid": "214.31 × 190",
      "ask": "214.32 × 40",
      "pos": "0",
      "opn": "0"
    },
    {
      "i": 10,
      "n": 11,
      "t": 363,
      "k": "P",
      "tn": "Portfolio",
      "col": "#9AA7BD",
      "lane": 7,
      "left": 60.5,
      "top": 55.56,
      "ltop": 183,
      "title": "Portfolio AAPL +40 · cash −8,572.80",
      "ref": "pf_snap_118",
      "f": [
        {
          "a": "Position",
          "b": "AAPL +40"
        },
        {
          "a": "Avg entry",
          "b": "214.32"
        },
        {
          "a": "Cash",
          "b": "−8,572.80"
        }
      ],
      "clk": "14:32:07.663",
      "bid": "214.31 × 190",
      "ask": "214.32 × 40",
      "pos": "+40",
      "opn": "0"
    },
    {
      "i": 11,
      "n": 12,
      "t": 400,
      "k": "Q",
      "tn": "Quote",
      "col": "#7A8391",
      "lane": 0,
      "left": 66.67,
      "top": 50.0,
      "ltop": 29,
      "title": "Quote 214.32 × 150 / 214.33 × 85",
      "ref": "seq 88,214,051",
      "f": [
        {
          "a": "Bid",
          "b": "214.32 × 150"
        },
        {
          "a": "Ask",
          "b": "214.33 × 85"
        },
        {
          "a": "Spread",
          "b": "0.01"
        }
      ],
      "clk": "14:32:07.700",
      "bid": "214.32 × 150",
      "ask": "214.33 × 85",
      "pos": "+40",
      "opn": "0"
    },
    {
      "i": 12,
      "n": 13,
      "t": 455,
      "k": "T",
      "tn": "Trade",
      "col": "#C9CED6",
      "lane": 1,
      "left": 75.83,
      "top": 44.44,
      "ltop": 51,
      "title": "Trade 15 @ 214.33 · buy aggressor",
      "ref": "seq 88,214,058",
      "f": [
        {
          "a": "Price",
          "b": "214.33"
        },
        {
          "a": "Size",
          "b": "15"
        },
        {
          "a": "Aggressor",
          "b": "buy"
        }
      ],
      "clk": "14:32:07.755",
      "bid": "214.32 × 150",
      "ask": "214.33 × 85",
      "pos": "+40",
      "opn": "0"
    },
    {
      "i": 13,
      "n": 14,
      "t": 480,
      "k": "D",
      "tn": "Decision",
      "col": "#E5E7EB",
      "lane": 2,
      "left": 80.0,
      "top": 44.44,
      "ltop": 73,
      "title": "ma_cross_v3 · BUY 60 (rebalance)",
      "ref": "sig_0413",
      "f": [
        {
          "a": "Strategy",
          "b": "ma_cross_v3 v3"
        },
        {
          "a": "Signal",
          "b": "rebalance to target"
        },
        {
          "a": "Intent",
          "b": "BUY 60 AAPL"
        }
      ],
      "clk": "14:32:07.780",
      "bid": "214.32 × 150",
      "ask": "214.33 × 85",
      "pos": "+40",
      "opn": "0"
    },
    {
      "i": 14,
      "n": 15,
      "t": 480,
      "k": "S",
      "tn": "Submit",
      "col": "#6B9EFF",
      "lane": 3,
      "left": 80.0,
      "top": 33.33,
      "ltop": 95,
      "title": "Submit ord_7f3b BUY 60 LMT 214.34 IOC",
      "ref": "ord_7f3b",
      "f": [
        {
          "a": "Order",
          "b": "ord_7f3b"
        },
        {
          "a": "Side / qty",
          "b": "BUY 60"
        },
        {
          "a": "Limit / TIF",
          "b": "214.34 / IOC"
        }
      ],
      "clk": "14:32:07.780",
      "bid": "214.32 × 150",
      "ask": "214.33 × 85",
      "pos": "+40",
      "opn": "0"
    },
    {
      "i": 15,
      "n": 16,
      "t": 481,
      "k": "R",
      "tn": "Risk reject",
      "col": "#E06C75",
      "lane": 6,
      "left": 80.17,
      "top": 33.33,
      "ltop": 161,
      "title": "Reject ord_7f3b · max_order_rate",
      "ref": "risk_0091",
      "f": [
        {
          "a": "Policy",
          "b": "max_order_rate"
        },
        {
          "a": "Observed",
          "b": "3 orders / 500 ms"
        },
        {
          "a": "Allowed",
          "b": "2 orders / 500 ms"
        },
        {
          "a": "Action",
          "b": "reject, no exchange arrival"
        }
      ],
      "clk": "14:32:07.781",
      "bid": "214.32 × 150",
      "ask": "214.33 × 85",
      "pos": "+40",
      "opn": "0"
    },
    {
      "i": 16,
      "n": 17,
      "t": 520,
      "k": "Q",
      "tn": "Quote",
      "col": "#7A8391",
      "lane": 0,
      "left": 86.67,
      "top": 50.0,
      "ltop": 29,
      "title": "Quote 214.32 × 160 / 214.34 × 70",
      "ref": "seq 88,214,066",
      "f": [
        {
          "a": "Bid",
          "b": "214.32 × 160"
        },
        {
          "a": "Ask",
          "b": "214.34 × 70"
        },
        {
          "a": "Spread",
          "b": "0.02"
        }
      ],
      "clk": "14:32:07.820",
      "bid": "214.32 × 160",
      "ask": "214.34 × 70",
      "pos": "+40",
      "opn": "0"
    },
    {
      "i": 17,
      "n": 18,
      "t": 600,
      "k": "Q",
      "tn": "Quote",
      "col": "#7A8391",
      "lane": 0,
      "left": 100.0,
      "top": 44.44,
      "ltop": 29,
      "title": "Quote 214.33 × 120 / 214.34 × 70",
      "ref": "seq 88,214,073",
      "f": [
        {
          "a": "Bid",
          "b": "214.33 × 120"
        },
        {
          "a": "Ask",
          "b": "214.34 × 70"
        },
        {
          "a": "Spread",
          "b": "0.01"
        }
      ],
      "clk": "14:32:07.900",
      "bid": "214.33 × 120",
      "ask": "214.34 × 70",
      "pos": "+40",
      "opn": "0"
    }
  ],
};

export const mockReplaySource: ReplayDataSource = {
  async getReplay(runId, instrument) {
    if (runId !== fixture.runId || instrument !== fixture.instrument) {
      throw new Error(`Unknown replay: ${runId} · ${instrument}`);
    }
    return fixture;
  },
};

export function getReplaySource(): ReplayDataSource {
  const source = process.env.VITE_DATA_SOURCE ?? "mock";
  if (source === "mock") return mockReplaySource;
  throw new Error(`Replay data source "${source}" is not configured`);
}
