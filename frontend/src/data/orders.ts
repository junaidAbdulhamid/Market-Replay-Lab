export type OrderStatus = "working" | "partial" | "filled" | "cancelled" | "rejected" | "expired";
export type OrderFilter = OrderStatus | "all";

export interface Fill { id: string; q: number; p: string; t: string }
export interface HistoryEvent { t: string; s: string; n: string }
export interface LifecycleStep { l: string; c: "done" | "cur" | "bad" | "end" | "todo" }
export interface ImpactRow { a: string; b: string }

export interface Order {
  id: string;
  ins: string;
  st: string;
  side: "BUY" | "SELL";
  ty: string;
  req: number;
  fil: number;
  rem: number;
  lim: string;
  avg: string;
  limitPrice: number | null;
  averageFillPrice: number | null;
  status: OrderStatus;
  stn: string;
  sub: string;
  arr: string;
  arrivalTime: string | null;
  lat: string;
  latencyMs: number | null;
  tif: string;
  path: string[];
  term: string;
  run: string;
  fills: Fill[];
  risk: string;
  hist: HistoryEvent[];
  imp: ImpactRow[];
  i: number;
  steps: LifecycleStep[];
}

export interface OrdersDataSource {
  getOrders(runId: string): Promise<Order[]>;
}

export const ordersRunId = "run_0a42";

export const ordersCopy = {
  breadcrumb: {
    "execution": "Execution",
    "orders": "Orders",
    "run0a42": "run_0a42"
  },
  toolbar: {
    "orders": "Orders",
    "filterByIdSymbolStrategy": "Filter by id, symbol, strategy",
    "cancelIsAvailableForWorking": "Cancel is available for working orders in paper mode",
    "cancelSelected": "Cancel selected"
  },
  list: {
    "orders": "Orders",
    "run0a42AllStrategies": "run_0a42 · all strategies",
    "all": "All",
    "working": "Working",
    "partiallyFilled": "Partially filled",
    "filled": "Filled",
    "cancelled": "Cancelled",
    "rejected": "Rejected",
    "expired": "Expired",
    "orderID": "Order ID",
    "instr": "Instr",
    "strategy": "Strategy",
    "side": "Side",
    "type": "Type",
    "req": "Req",
    "rem": "Rem",
    "limit": "Limit",
    "avgFill": "Avg fill",
    "status": "Status",
    "submitted": "Submitted",
    "arrived": "Arrived"
  },
  inspector: {
    "lifecycle": "Lifecycle",
    "execution": "Execution",
    "submitted": "Submitted",
    "arrived": "Arrived",
    "simulatedLatency": "Simulated latency",
    "requestedFilledRem": "Requested / filled / rem",
    "fills": "Fills",
    "noFillsForThisOrder": "No fills for this order.",
    "risk": "Risk",
    "eventHistory": "Event history",
    "portfolioImpact": "Portfolio impact",
    "replay": "Replay",
    "exchange": "Exchange",
    "portfolio": "Portfolio"
  },
};

export type OrdersCopy = typeof ordersCopy;

const fixture: { source: "synthetic"; orders: Order[] } = {
  source: "synthetic",
  orders: [
    {
      "id": "ord_7f3a",
      "ins": "AAPL",
      "st": "ma_cross_v3",
      "side": "BUY",
      "ty": "LMT",
      "req": 100,
      "fil": 40,
      "rem": 0,
      "lim": "214.33",
      "avg": "214.32",
      "status": "expired",
      "sub": "14:32:07.412",
      "arr": "14:32:07.662",
      "lat": "250 ms",
      "tif": "IOC",
      "path": [
        "Created",
        "Risk Approved",
        "In Transit",
        "Working",
        "Partially Filled"
      ],
      "term": "Expired",
      "run": "run_0a42",
      "fills": [
        {
          "id": "fl_0cd1",
          "q": 40,
          "p": "214.32",
          "t": "14:32:07.662"
        }
      ],
      "risk": "Approved · order value $21,433 < $50,000 · rate 2/500 ms",
      "hist": [
        {
          "t": "07.412",
          "s": "Created",
          "n": "ma_cross_v3 decision BUY 100"
        },
        {
          "t": "07.412",
          "s": "Risk approved",
          "n": "4 checks passed"
        },
        {
          "t": "07.412",
          "s": "In transit",
          "n": "latency 250 ms"
        },
        {
          "t": "07.662",
          "s": "Working",
          "n": "arrived · visible ask 40"
        },
        {
          "t": "07.662",
          "s": "Partially filled",
          "n": "40 @ 214.32"
        },
        {
          "t": "07.662",
          "s": "Expired",
          "n": "IOC remainder 60 cancelled"
        }
      ],
      "imp": [
        {
          "a": "Position AAPL",
          "b": "+40"
        },
        {
          "a": "Cash",
          "b": "−$8,572.80"
        },
        {
          "a": "Fees",
          "b": "$0.35"
        },
        {
          "a": "Realized P&L",
          "b": "$0.00"
        }
      ],
      "i": 0,
      "stn": "expired",
      "steps": [
        {
          "l": "Created",
          "c": "done"
        },
        {
          "l": "Risk Approved",
          "c": "done"
        },
        {
          "l": "In Transit",
          "c": "done"
        },
        {
          "l": "Working",
          "c": "done"
        },
        {
          "l": "Partially Filled",
          "c": "done"
        },
        {
          "l": "Expired",
          "c": "end"
        }
      ],
      "limitPrice": 214.33,
      "averageFillPrice": 214.32,
      "arrivalTime": "14:32:07.662",
      "latencyMs": 250
    },
    {
      "id": "ord_7f3b",
      "ins": "AAPL",
      "st": "ma_cross_v3",
      "side": "BUY",
      "ty": "LMT",
      "req": 60,
      "fil": 0,
      "rem": 60,
      "lim": "214.34",
      "avg": "—",
      "status": "rejected",
      "sub": "14:32:07.780",
      "arr": "—",
      "lat": "—",
      "tif": "IOC",
      "path": [
        "Created"
      ],
      "term": "Rejected",
      "run": "run_0a42",
      "fills": [],
      "risk": "Rejected · max_order_rate · observed 3 / 500 ms · allowed 2",
      "hist": [
        {
          "t": "07.780",
          "s": "Created",
          "n": "ma_cross_v3 decision BUY 60"
        },
        {
          "t": "07.781",
          "s": "Rejected",
          "n": "risk policy max_order_rate"
        }
      ],
      "imp": [
        {
          "a": "Position AAPL",
          "b": "0"
        },
        {
          "a": "Cash",
          "b": "$0.00"
        },
        {
          "a": "Fees",
          "b": "$0.00"
        },
        {
          "a": "Realized P&L",
          "b": "$0.00"
        }
      ],
      "i": 1,
      "stn": "rejected",
      "steps": [
        {
          "l": "Created",
          "c": "done"
        },
        {
          "l": "Rejected",
          "c": "bad"
        }
      ],
      "limitPrice": 214.34,
      "averageFillPrice": null,
      "arrivalTime": null,
      "latencyMs": null
    },
    {
      "id": "ord_7f3c",
      "ins": "AAPL",
      "st": "ma_cross_v3",
      "side": "BUY",
      "ty": "LMT",
      "req": 30,
      "fil": 0,
      "rem": 30,
      "lim": "214.34",
      "avg": "—",
      "status": "working",
      "sub": "14:32:07.892",
      "arr": "pending",
      "lat": "250 ms",
      "tif": "DAY",
      "path": [
        "Created",
        "Risk Approved",
        "In Transit"
      ],
      "term": "",
      "run": "run_0a42",
      "fills": [],
      "risk": "Approved · 4 checks passed",
      "hist": [
        {
          "t": "07.892",
          "s": "Created",
          "n": "ma_cross_v3 decision"
        },
        {
          "t": "07.892",
          "s": "Risk approved",
          "n": "4 checks passed"
        },
        {
          "t": "07.892",
          "s": "In transit",
          "n": "arrives 14:32:08.142"
        }
      ],
      "imp": [
        {
          "a": "Position AAPL",
          "b": "0"
        },
        {
          "a": "Reserved cash",
          "b": "$6,430.20"
        },
        {
          "a": "Fees",
          "b": "—"
        },
        {
          "a": "Realized P&L",
          "b": "$0.00"
        }
      ],
      "i": 2,
      "stn": "working",
      "steps": [
        {
          "l": "Created",
          "c": "done"
        },
        {
          "l": "Risk Approved",
          "c": "done"
        },
        {
          "l": "In Transit",
          "c": "cur"
        },
        {
          "l": "Working",
          "c": "todo"
        },
        {
          "l": "Partially Filled",
          "c": "todo"
        },
        {
          "l": "Filled",
          "c": "todo"
        }
      ],
      "limitPrice": 214.34,
      "averageFillPrice": null,
      "arrivalTime": null,
      "latencyMs": 250
    },
    {
      "id": "ord_7f39",
      "ins": "MSFT",
      "st": "ma_cross_v3",
      "side": "SELL",
      "ty": "LMT",
      "req": 47,
      "fil": 47,
      "rem": 0,
      "lim": "423.60",
      "avg": "423.60",
      "status": "filled",
      "sub": "14:21:40.118",
      "arr": "14:21:40.368",
      "lat": "250 ms",
      "tif": "IOC",
      "path": [
        "Created",
        "Risk Approved",
        "In Transit",
        "Working",
        "Partially Filled",
        "Filled"
      ],
      "term": "",
      "run": "run_0a42",
      "fills": [
        {
          "id": "fl_0cc8",
          "q": 47,
          "p": "423.60",
          "t": "14:21:40.368"
        }
      ],
      "risk": "Approved",
      "hist": [
        {
          "t": "40.118",
          "s": "Created",
          "n": "decision SELL 47"
        },
        {
          "t": "40.118",
          "s": "Risk approved",
          "n": ""
        },
        {
          "t": "40.368",
          "s": "Working",
          "n": "arrived"
        },
        {
          "t": "40.368",
          "s": "Filled",
          "n": "47 @ 423.60"
        }
      ],
      "imp": [
        {
          "a": "Position MSFT",
          "b": "−47"
        },
        {
          "a": "Cash",
          "b": "+$19,909.20"
        },
        {
          "a": "Fees",
          "b": "$0.35"
        },
        {
          "a": "Realized P&L",
          "b": "+$112.40"
        }
      ],
      "i": 3,
      "stn": "filled",
      "steps": [
        {
          "l": "Created",
          "c": "done"
        },
        {
          "l": "Risk Approved",
          "c": "done"
        },
        {
          "l": "In Transit",
          "c": "done"
        },
        {
          "l": "Working",
          "c": "done"
        },
        {
          "l": "Partially Filled",
          "c": "done"
        },
        {
          "l": "Filled",
          "c": "done"
        }
      ],
      "limitPrice": 423.6,
      "averageFillPrice": 423.6,
      "arrivalTime": "14:21:40.368",
      "latencyMs": 250
    },
    {
      "id": "ord_7f38",
      "ins": "NVDA",
      "st": "ma_cross_v3",
      "side": "BUY",
      "ty": "LMT",
      "req": 220,
      "fil": 180,
      "rem": 40,
      "lim": "130.62",
      "avg": "130.60",
      "status": "partial",
      "sub": "14:11:02.990",
      "arr": "14:11:03.240",
      "lat": "250 ms",
      "tif": "GTC",
      "path": [
        "Created",
        "Risk Approved",
        "In Transit",
        "Working",
        "Partially Filled"
      ],
      "term": "",
      "run": "run_0a42",
      "fills": [
        {
          "id": "fl_0cb2",
          "q": 80,
          "p": "130.60",
          "t": "14:11:03.240"
        },
        {
          "id": "fl_0cb9",
          "q": 100,
          "p": "130.61",
          "t": "14:11:03.884"
        }
      ],
      "risk": "Approved",
      "hist": [
        {
          "t": "02.990",
          "s": "Created",
          "n": ""
        },
        {
          "t": "03.240",
          "s": "Working",
          "n": "arrived"
        },
        {
          "t": "03.240",
          "s": "Partially filled",
          "n": "80 @ 130.60"
        },
        {
          "t": "03.884",
          "s": "Partially filled",
          "n": "100 @ 130.61"
        }
      ],
      "imp": [
        {
          "a": "Position NVDA",
          "b": "+180"
        },
        {
          "a": "Cash",
          "b": "−$23,509.80"
        },
        {
          "a": "Fees",
          "b": "$0.63"
        },
        {
          "a": "Realized P&L",
          "b": "$0.00"
        }
      ],
      "i": 4,
      "stn": "partially filled",
      "steps": [
        {
          "l": "Created",
          "c": "done"
        },
        {
          "l": "Risk Approved",
          "c": "done"
        },
        {
          "l": "In Transit",
          "c": "done"
        },
        {
          "l": "Working",
          "c": "done"
        },
        {
          "l": "Partially Filled",
          "c": "cur"
        },
        {
          "l": "Filled",
          "c": "todo"
        }
      ],
      "limitPrice": 130.62,
      "averageFillPrice": 130.6,
      "arrivalTime": "14:11:03.240",
      "latencyMs": 250
    },
    {
      "id": "ord_7f37",
      "ins": "AAPL",
      "st": "ma_cross_v3",
      "side": "SELL",
      "ty": "LMT",
      "req": 100,
      "fil": 100,
      "rem": 0,
      "lim": "214.10",
      "avg": "214.10",
      "status": "filled",
      "sub": "13:58:31.274",
      "arr": "13:58:31.524",
      "lat": "250 ms",
      "tif": "IOC",
      "path": [
        "Created",
        "Risk Approved",
        "In Transit",
        "Working",
        "Partially Filled",
        "Filled"
      ],
      "term": "",
      "run": "run_0a42",
      "fills": [
        {
          "id": "fl_0ca0",
          "q": 100,
          "p": "214.10",
          "t": "13:58:31.524"
        }
      ],
      "risk": "Approved",
      "hist": [
        {
          "t": "31.274",
          "s": "Created",
          "n": ""
        },
        {
          "t": "31.524",
          "s": "Filled",
          "n": "100 @ 214.10"
        }
      ],
      "imp": [
        {
          "a": "Position AAPL",
          "b": "−100"
        },
        {
          "a": "Cash",
          "b": "+$21,410.00"
        },
        {
          "a": "Fees",
          "b": "$0.35"
        },
        {
          "a": "Realized P&L",
          "b": "+$68.00"
        }
      ],
      "i": 5,
      "stn": "filled",
      "steps": [
        {
          "l": "Created",
          "c": "done"
        },
        {
          "l": "Risk Approved",
          "c": "done"
        },
        {
          "l": "In Transit",
          "c": "done"
        },
        {
          "l": "Working",
          "c": "done"
        },
        {
          "l": "Partially Filled",
          "c": "done"
        },
        {
          "l": "Filled",
          "c": "done"
        }
      ],
      "limitPrice": 214.1,
      "averageFillPrice": 214.1,
      "arrivalTime": "13:58:31.524",
      "latencyMs": 250
    },
    {
      "id": "ord_7f36",
      "ins": "TSLA",
      "st": "xgb_signal_v7",
      "side": "BUY",
      "ty": "LMT",
      "req": 50,
      "fil": 0,
      "rem": 50,
      "lim": "247.90",
      "avg": "—",
      "status": "cancelled",
      "sub": "13:40:12.610",
      "arr": "13:40:12.860",
      "lat": "250 ms",
      "tif": "GTC",
      "path": [
        "Created",
        "Risk Approved",
        "In Transit",
        "Working"
      ],
      "term": "Cancelled",
      "run": "run_0a40",
      "fills": [],
      "risk": "Approved",
      "hist": [
        {
          "t": "12.610",
          "s": "Created",
          "n": ""
        },
        {
          "t": "12.860",
          "s": "Working",
          "n": "resting, no liquidity at limit"
        },
        {
          "t": "18.402",
          "s": "Cancelled",
          "n": "strategy suspended (stale_data_guard)"
        }
      ],
      "imp": [
        {
          "a": "Position TSLA",
          "b": "0"
        },
        {
          "a": "Cash",
          "b": "$0.00"
        },
        {
          "a": "Fees",
          "b": "$0.00"
        },
        {
          "a": "Realized P&L",
          "b": "$0.00"
        }
      ],
      "i": 6,
      "stn": "cancelled",
      "steps": [
        {
          "l": "Created",
          "c": "done"
        },
        {
          "l": "Risk Approved",
          "c": "done"
        },
        {
          "l": "In Transit",
          "c": "done"
        },
        {
          "l": "Working",
          "c": "done"
        },
        {
          "l": "Cancelled",
          "c": "end"
        }
      ],
      "limitPrice": 247.9,
      "averageFillPrice": null,
      "arrivalTime": "13:40:12.860",
      "latencyMs": 250
    },
    {
      "id": "ord_7f35",
      "ins": "QQQ",
      "st": "mean_rev_v2",
      "side": "BUY",
      "ty": "LMT",
      "req": 80,
      "fil": 0,
      "rem": 80,
      "lim": "487.20",
      "avg": "—",
      "status": "expired",
      "sub": "13:12:44.003",
      "arr": "13:12:44.253",
      "lat": "250 ms",
      "tif": "GTD",
      "path": [
        "Created",
        "Risk Approved",
        "In Transit",
        "Working"
      ],
      "term": "Expired",
      "run": "run_0a3f",
      "fills": [],
      "risk": "Approved",
      "hist": [
        {
          "t": "44.003",
          "s": "Created",
          "n": ""
        },
        {
          "t": "44.253",
          "s": "Working",
          "n": ""
        },
        {
          "t": "50.000",
          "s": "Expired",
          "n": "GTD 13:12:50 reached"
        }
      ],
      "imp": [
        {
          "a": "Position QQQ",
          "b": "0"
        },
        {
          "a": "Cash",
          "b": "$0.00"
        },
        {
          "a": "Fees",
          "b": "$0.00"
        },
        {
          "a": "Realized P&L",
          "b": "$0.00"
        }
      ],
      "i": 7,
      "stn": "expired",
      "steps": [
        {
          "l": "Created",
          "c": "done"
        },
        {
          "l": "Risk Approved",
          "c": "done"
        },
        {
          "l": "In Transit",
          "c": "done"
        },
        {
          "l": "Working",
          "c": "done"
        },
        {
          "l": "Expired",
          "c": "end"
        }
      ],
      "limitPrice": 487.2,
      "averageFillPrice": null,
      "arrivalTime": "13:12:44.253",
      "latencyMs": 250
    },
    {
      "id": "ord_7f34",
      "ins": "SPY",
      "st": "mean_rev_v2",
      "side": "SELL",
      "ty": "LMT",
      "req": 25,
      "fil": 25,
      "rem": 0,
      "lim": "561.20",
      "avg": "561.22",
      "status": "filled",
      "sub": "12:47:09.771",
      "arr": "12:47:10.021",
      "lat": "250 ms",
      "tif": "IOC",
      "path": [
        "Created",
        "Risk Approved",
        "In Transit",
        "Working",
        "Partially Filled",
        "Filled"
      ],
      "term": "",
      "run": "run_0a3f",
      "fills": [
        {
          "id": "fl_0c91",
          "q": 25,
          "p": "561.22",
          "t": "12:47:10.021"
        }
      ],
      "risk": "Approved",
      "hist": [
        {
          "t": "09.771",
          "s": "Created",
          "n": ""
        },
        {
          "t": "10.021",
          "s": "Filled",
          "n": "25 @ 561.22"
        }
      ],
      "imp": [
        {
          "a": "Position SPY",
          "b": "−25"
        },
        {
          "a": "Cash",
          "b": "+$14,030.50"
        },
        {
          "a": "Fees",
          "b": "$0.35"
        },
        {
          "a": "Realized P&L",
          "b": "−$21.25"
        }
      ],
      "i": 8,
      "stn": "filled",
      "steps": [
        {
          "l": "Created",
          "c": "done"
        },
        {
          "l": "Risk Approved",
          "c": "done"
        },
        {
          "l": "In Transit",
          "c": "done"
        },
        {
          "l": "Working",
          "c": "done"
        },
        {
          "l": "Partially Filled",
          "c": "done"
        },
        {
          "l": "Filled",
          "c": "done"
        }
      ],
      "limitPrice": 561.2,
      "averageFillPrice": 561.22,
      "arrivalTime": "12:47:10.021",
      "latencyMs": 250
    },
    {
      "id": "ord_7f33",
      "ins": "AMD",
      "st": "xgb_signal_v7",
      "side": "BUY",
      "ty": "MKT",
      "req": 400,
      "fil": 0,
      "rem": 400,
      "lim": "—",
      "avg": "—",
      "status": "rejected",
      "sub": "12:20:31.440",
      "arr": "—",
      "lat": "—",
      "tif": "IOC",
      "path": [
        "Created"
      ],
      "term": "Rejected",
      "run": "run_0a40",
      "fills": [],
      "risk": "Rejected · position_limit AMD · would be 400, limit 300",
      "hist": [
        {
          "t": "31.440",
          "s": "Created",
          "n": ""
        },
        {
          "t": "31.441",
          "s": "Rejected",
          "n": "risk policy position_limit"
        }
      ],
      "imp": [
        {
          "a": "Position AMD",
          "b": "0"
        },
        {
          "a": "Cash",
          "b": "$0.00"
        },
        {
          "a": "Fees",
          "b": "$0.00"
        },
        {
          "a": "Realized P&L",
          "b": "$0.00"
        }
      ],
      "i": 9,
      "stn": "rejected",
      "steps": [
        {
          "l": "Created",
          "c": "done"
        },
        {
          "l": "Rejected",
          "c": "bad"
        }
      ],
      "limitPrice": null,
      "averageFillPrice": null,
      "arrivalTime": null,
      "latencyMs": null
    }
  ],
};

export const mockOrdersSource: OrdersDataSource = {
  async getOrders(runId) {
    if (runId !== ordersRunId) throw new Error(`Unknown order run: ${runId}`);
    return fixture.orders;
  },
};

export function getOrdersSource(): OrdersDataSource {
  const source = process.env.VITE_DATA_SOURCE ?? "mock";
  if (source === "mock") return mockOrdersSource;
  throw new Error(`Orders data source "${source}" is not configured`);
}
