import type { CSSProperties } from "react";

export interface ExchangeSession {
  runId: string;
  instrument: string;
  dataset: string;
  simulatedClock: string;
  executionMode: string;
}

export interface LadderQuantity {
  quantity: string;
  width: string;
}

export interface LadderSnapshot {
  levels: { price: string; bid: LadderQuantity | null; ask: LadderQuantity | null; touch: boolean }[];
}

export interface ExchangePart {
  text?: string | null;
  unavailableDisplay?: string;
  tag?: "span" | "a" | "i";
  className?: string;
  style?: CSSProperties;
  href?: string;
  children?: ExchangePart[];
}
export interface ExchangeCell { className?: string; parts: ExchangePart[] }
export interface ExchangeTableData<Row = ExchangeCell[]> { columns: CSSProperties[] | null; headers: ExchangeCell[]; rows: Row[] }
export interface ExecutionAssumption { label: string; value: ExchangeCell }
export interface OrderLane {
  key: OrderKey;
  id: string;
  sideAndSize: string;
  type: string;
  separator: string;
  track: { kind: "bar" | "marker" | "label"; text: string; className: string; style: CSSProperties }[];
}

export interface LiquidityChart {
  areaPath: string;
  linePath: string;
  axisLabels: string[];
  steps: { offsetMs: number; visibleAsk: number }[];
}

export type MatchingEvent = ExchangeCell[];
export type FillRow = ExchangeCell[];

export interface OrderDetail {
  title: string;
  details: ExecutionAssumption[];
  reason: string;
  walk: ExchangeTableData;
}

export type SnapshotKey = "sub" | "arr";
export type OrderKey = "a" | "b" | "c";

interface BreadcrumbCopy {
  execution: string;
  exchange: string;
  run0a42: string;
  aapl: string;
}

interface ToolbarCopy {
  b: string;
  run0a42: string;
  aapl: string;
  reset: string;
  previousEvent: string;
  play: string;
  nextEvent: string;
  executionModeLatency250Ms: string;
  simulatedClock: string;
  value20260706: string;
  value143207662: string;
}

interface LadderCopy {
  priceLadderAAPL: string;
  topOfBook: string;
  bookAt: string;
  submission07412: string;
  arrival07662: string;
  bidQty: string;
  price: string;
  askQty: string;
  spread: string;
  value001047Bp: string;
  dataset: string;
  usEqL1: string;
  isTopOfBookOnly: string;
}

interface AssumptionsCopy {
  executionAssumptions: string;
  fromRun0a42: string;
}

interface TimelineCopy {
  orderArrivalTimeline: string;
  inTransitWorkingMatching: string;
  value100: string;
  value40: string;
  value0: string;
  visibleAskSizeAtTouch: string;
  from07412Ms: string;
  value02: string;
  value1002: string;
  value200: string;
  value300: string;
  value400: string;
  s: string;
  a: string;
  f: string;
  x: string;
  r: string;
  rejectedPreTradeNeverReaches: string;
  sSubmitted: string;
  aArrived: string;
  fMatched: string;
  xExpired: string;
  rRiskRejected: string;
  clickAnOrderToInspect: string;
}

interface MatchingCopy {
  matchingEvents: string;
  chronological: string;
}

interface FillsCopy {
  recentFills: string;
  run0a42: string;
}

interface InspectorCopy {
  selectedOrderExecutionDetails: string;
  simClock143207: string;
}

export interface ExchangeData {
  source: "synthetic";
  session: ExchangeSession;
  initialSnapshot: SnapshotKey;
  initialOrder: OrderKey;
  snapshots: Record<SnapshotKey, LadderSnapshot>;
  orders: Record<OrderKey, OrderDetail>;
  detailLabels: { reason: string; walk: string };
  executionAssumptions: ExecutionAssumption[];
  matchingEvents: ExchangeTableData<MatchingEvent>;
  recentFills: ExchangeTableData<FillRow>;
  liquidity: LiquidityChart;
  orderLanes: OrderLane[];
  breadcrumb: BreadcrumbCopy;
  toolbar: ToolbarCopy;
  ladder: LadderCopy;
  assumptions: AssumptionsCopy;
  timeline: TimelineCopy;
  matching: MatchingCopy;
  fills: FillsCopy;
  inspector: InspectorCopy;
}

export interface ExchangeDataSource {
  getExchange(runId: string, instrument: string): Promise<ExchangeData>;
}

export const exchangeSelection = { runId: "run_0a42", instrument: "AAPL" };

const fixture: ExchangeData = {
  source: "synthetic",
  session: {
    "runId": "run_0a42",
    "instrument": "AAPL",
    "dataset": "us_eq_l1@v14",
    "simulatedClock": "2026-07-06 14:32:07.662",
    "executionMode": "latency 250 ms · IOC · partial fills on"
  },
  initialSnapshot: "arr",
  initialOrder: "a",
  snapshots: {
    "sub": {
      "levels": [
        {
          "price": "214.35",
          "touch": false,
          "bid": null,
          "ask": null
        },
        {
          "price": "214.34",
          "touch": false,
          "bid": null,
          "ask": null
        },
        {
          "price": "214.33",
          "touch": false,
          "bid": null,
          "ask": null
        },
        {
          "price": "214.32",
          "touch": true,
          "bid": null,
          "ask": {
            "quantity": "100",
            "width": "100%"
          }
        },
        {
          "price": "214.31",
          "touch": true,
          "bid": {
            "quantity": "220",
            "width": "100%"
          },
          "ask": null
        },
        {
          "price": "214.30",
          "touch": false,
          "bid": null,
          "ask": null
        },
        {
          "price": "214.29",
          "touch": false,
          "bid": null,
          "ask": null
        },
        {
          "price": "214.28",
          "touch": false,
          "bid": null,
          "ask": null
        }
      ]
    },
    "arr": {
      "levels": [
        {
          "price": "214.35",
          "touch": false,
          "bid": null,
          "ask": null
        },
        {
          "price": "214.34",
          "touch": false,
          "bid": null,
          "ask": null
        },
        {
          "price": "214.33",
          "touch": false,
          "bid": null,
          "ask": null
        },
        {
          "price": "214.32",
          "touch": true,
          "bid": null,
          "ask": {
            "quantity": "40",
            "width": "40%"
          }
        },
        {
          "price": "214.31",
          "touch": true,
          "bid": {
            "quantity": "190",
            "width": "86.36363636363636%"
          },
          "ask": null
        },
        {
          "price": "214.30",
          "touch": false,
          "bid": null,
          "ask": null
        },
        {
          "price": "214.29",
          "touch": false,
          "bid": null,
          "ask": null
        },
        {
          "price": "214.28",
          "touch": false,
          "bid": null,
          "ask": null
        }
      ]
    }
  },
  orders: {
    "a": {
      "title": "ord_7f3a · BUY 100 AAPL",
      "details": [
        {
          "label": "Submission time",
          "value": {
            "parts": [
              {
                "text": "14:32:07.412"
              }
            ]
          }
        },
        {
          "label": "Arrival time",
          "value": {
            "parts": [
              {
                "text": "14:32:07.662 (+250 ms)"
              }
            ]
          }
        },
        {
          "label": "Available liquidity",
          "value": {
            "parts": [
              {
                "tag": "span",
                "text": "40 sh",
                "className": "wrn"
              },
              {
                "text": " at 214.32"
              }
            ]
          }
        },
        {
          "label": "Requested / filled / remaining",
          "value": {
            "parts": [
              {
                "text": "100 / 40 / 60"
              }
            ]
          }
        },
        {
          "label": "Fee",
          "value": {
            "parts": [
              {
                "text": "$0.35"
              }
            ]
          }
        },
        {
          "label": "Slippage",
          "value": {
            "parts": [
              {
                "text": "0.00"
              }
            ]
          }
        }
      ],
      "reason": "Order arrived 250 ms after submission. By then a recorded trade had reduced visible ask size from 100 to 40. The IOC limit (214.33) allowed the fill, so 40 shares matched at 214.32 and the remaining 60 expired by time-in-force.",
      "walk": {
        "columns": null,
        "headers": [
          {
            "className": "",
            "parts": [
              {
                "text": "Step"
              }
            ]
          },
          {
            "className": "r",
            "parts": [
              {
                "text": "Visible"
              }
            ]
          },
          {
            "className": "r",
            "parts": [
              {
                "text": "Taken"
              }
            ]
          },
          {
            "className": "r",
            "parts": [
              {
                "text": "Left"
              }
            ]
          }
        ],
        "rows": [
          [
            {
              "className": "",
              "parts": [
                {
                  "text": "1 · ask 214.32"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "40"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "40"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "0"
                }
              ]
            }
          ],
          [
            {
              "className": "",
              "parts": [
                {
                  "text": "2 · limit 214.33"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "n/a (no depth)"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": null, "unavailableDisplay": "—"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": null, "unavailableDisplay": "—"
                }
              ]
            }
          ],
          [
            {
              "className": "",
              "parts": [
                {
                  "text": "3 · IOC"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": null, "unavailableDisplay": "—"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "expire 60"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": null, "unavailableDisplay": "—"
                }
              ]
            }
          ]
        ]
      }
    },
    "b": {
      "title": "ord_7f3b · BUY 60 AAPL",
      "details": [
        {
          "label": "Submission time",
          "value": {
            "parts": [
              {
                "text": "14:32:07.480"
              }
            ]
          }
        },
        {
          "label": "Arrival time",
          "value": {
            "parts": [
              {
                "text": null, "unavailableDisplay": "— (never arrived)"
              }
            ]
          }
        },
        {
          "label": "Available liquidity",
          "value": {
            "parts": [
              {
                "text": "not evaluated"
              }
            ]
          }
        },
        {
          "label": "Requested / filled / remaining",
          "value": {
            "parts": [
              {
                "text": "60 / 0 / 60"
              }
            ]
          }
        },
        {
          "label": "Fee",
          "value": {
            "parts": [
              {
                "text": "$0.00"
              }
            ]
          }
        },
        {
          "label": "Risk decision",
          "value": {
            "parts": [
              {
                "tag": "span",
                "text": "rejected",
                "className": "neg"
              }
            ]
          }
        }
      ],
      "reason": "Rejected before transit by risk policy max_order_rate: 3 orders within 500 ms, limit 2. No exchange arrival event exists for this order.",
      "walk": {
        "columns": null,
        "headers": [
          {
            "className": "",
            "parts": [
              {
                "text": "Step"
              }
            ]
          },
          {
            "className": "",
            "parts": [
              {
                "text": "Result"
              }
            ]
          }
        ],
        "rows": [
          [
            {
              "className": "",
              "parts": [
                {
                  "text": "risk · max_order_rate"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "3 > 2",
                  "className": "neg"
                }
              ]
            }
          ],
          [
            {
              "className": "",
              "parts": [
                {
                  "text": "transit"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "not started"
                }
              ]
            }
          ],
          [
            {
              "className": "",
              "parts": [
                {
                  "text": "matching"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "not reached"
                }
              ]
            }
          ]
        ]
      }
    },
    "c": {
      "title": "ord_7f3c · BUY 30 AAPL",
      "details": [
        {
          "label": "Submission time",
          "value": {
            "parts": [
              {
                "text": "14:32:07.592"
              }
            ]
          }
        },
        {
          "label": "Arrival time",
          "value": {
            "parts": [
              {
                "text": "14:32:08.022 (pending)"
              }
            ]
          }
        },
        {
          "label": "Available liquidity",
          "value": {
            "parts": [
              {
                "text": "unknown until arrival"
              }
            ]
          }
        },
        {
          "label": "Requested / filled / remaining",
          "value": {
            "parts": [
              {
                "text": "30 / 0 / 30"
              }
            ]
          }
        },
        {
          "label": "Fee",
          "value": {
            "parts": [
              {
                "text": null, "unavailableDisplay": "—"
              }
            ]
          }
        },
        {
          "label": "Status",
          "value": {
            "parts": [
              {
                "tag": "span",
                "text": "in transit",
                "style": {
                  "color": "#6B9EFF"
                }
              }
            ]
          }
        }
      ],
      "reason": "Submitted at +180 ms and still in simulated transit at the current clock. Liquidity is evaluated when the order arrives, not now.",
      "walk": {
        "columns": null,
        "headers": [
          {
            "className": "",
            "parts": [
              {
                "text": "Step"
              }
            ]
          },
          {
            "className": "",
            "parts": [
              {
                "text": "Result"
              }
            ]
          }
        ],
        "rows": [
          [
            {
              "className": "",
              "parts": [
                {
                  "text": "risk"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "approved"
                }
              ]
            }
          ],
          [
            {
              "className": "",
              "parts": [
                {
                  "text": "transit"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "250 ms · 62% elapsed"
                }
              ]
            }
          ],
          [
            {
              "className": "",
              "parts": [
                {
                  "text": "matching"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "pending"
                }
              ]
            }
          ]
        ]
      }
    }
  },
  executionAssumptions: [
    {
      "label": "Latency",
      "value": {
        "parts": [
          {
            "text": "250 ms · constant"
          }
        ]
      }
    },
    {
      "label": "Matching",
      "value": {
        "parts": [
          {
            "text": "top-of-book consume"
          }
        ]
      }
    },
    {
      "label": "Time in force",
      "value": {
        "parts": [
          {
            "text": "IOC · partial allowed"
          }
        ]
      }
    },
    {
      "label": "Fee model",
      "value": {
        "parts": [
          {
            "text": "$0.0035 / sh · min $0.35"
          }
        ]
      }
    },
    {
      "label": "Slippage",
      "value": {
        "parts": [
          {
            "text": "none"
          }
        ]
      }
    },
    {
      "label": "Queue position",
      "value": {
        "parts": [
          {
            "text": "not modeled"
          }
        ]
      }
    },
    {
      "label": "Book depth",
      "value": {
        "parts": [
          {
            "text": "L1 only"
          }
        ]
      }
    }
  ],
  matchingEvents: {
    "columns": [
      {
        "width": "94px"
      },
      {
        "width": "96px"
      },
      {
        "width": "76px"
      },
      {
        "width": ""
      }
    ],
    "headers": [
      {
        "className": "",
        "parts": [
          {
            "text": "Sim time"
          }
        ]
      },
      {
        "className": "",
        "parts": [
          {
            "text": "Event"
          }
        ]
      },
      {
        "className": "",
        "parts": [
          {
            "text": "Order"
          }
        ]
      },
      {
        "className": "",
        "parts": [
          {
            "text": "Detail"
          }
        ]
      }
    ],
    "rows": [
      [
        {
          "className": "",
          "parts": [
            {
              "text": "14:32:07.412"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "submit"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "ord_7f3a"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "BUY 100 @ ≤ 214.33 IOC"
            }
          ]
        }
      ],
      [
        {
          "className": "",
          "parts": [
            {
              "text": "14:32:07.511"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "market trade"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": null, "unavailableDisplay": "—"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "60 @ 214.32 consumed visible ask"
            }
          ]
        }
      ],
      [
        {
          "className": "",
          "parts": [
            {
              "text": "14:32:07.662"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "arrival"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "ord_7f3a"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "visible ask 214.32 × 40"
            }
          ]
        }
      ],
      [
        {
          "className": "",
          "parts": [
            {
              "text": "14:32:07.662"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "match",
              "className": "pos"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "ord_7f3a"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "fill 40 @ 214.32 · remainder 60 expired"
            }
          ]
        }
      ]
    ]
  },
  recentFills: {
    "columns": [
      {
        "width": "58px"
      },
      {
        "width": "66px"
      },
      {
        "width": "34px"
      },
      {
        "width": "38px"
      },
      {
        "width": "56px"
      },
      {
        "width": "36px"
      },
      {
        "width": ""
      }
    ],
    "headers": [
      {
        "className": "",
        "parts": [
          {
            "text": "Time"
          }
        ]
      },
      {
        "className": "",
        "parts": [
          {
            "text": "Order"
          }
        ]
      },
      {
        "className": "",
        "parts": [
          {
            "text": "Side"
          }
        ]
      },
      {
        "className": "r",
        "parts": [
          {
            "text": "Qty"
          }
        ]
      },
      {
        "className": "r",
        "parts": [
          {
            "text": "Price"
          }
        ]
      },
      {
        "className": "r",
        "parts": [
          {
            "text": "Rem"
          }
        ]
      },
      {
        "className": "",
        "parts": [
          {
            "text": "Status"
          }
        ]
      }
    ],
    "rows": [
      [
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "07.662",
              "className": "mono"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "ord_7f3a"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "B",
              "className": "pos"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "40"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "214.32"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "60"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "style": {
                "display": "inline-flex",
                "alignItems": "center",
                "gap": "6px"
              },
              "children": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot "
                },
                {
                  "text": "expired"
                }
              ]
            }
          ]
        }
      ],
      [
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "07.101",
              "className": "mono"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "ord_7f39"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "S",
              "className": "neg"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "47"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "423.60"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "0"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "style": {
                "display": "inline-flex",
                "alignItems": "center",
                "gap": "6px"
              },
              "children": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot g"
                },
                {
                  "text": "filled"
                }
              ]
            }
          ]
        }
      ],
      [
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "06.884",
              "className": "mono"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "ord_7f38"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "B",
              "className": "pos"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "100"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "130.61"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "120"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "style": {
                "display": "inline-flex",
                "alignItems": "center",
                "gap": "6px"
              },
              "children": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot y"
                },
                {
                  "text": "partially filled"
                }
              ]
            }
          ]
        }
      ],
      [
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "06.442",
              "className": "mono"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "ord_7f38"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "B",
              "className": "pos"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "80"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "130.60"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "220"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "style": {
                "display": "inline-flex",
                "alignItems": "center",
                "gap": "6px"
              },
              "children": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot y"
                },
                {
                  "text": "partially filled"
                }
              ]
            }
          ]
        }
      ],
      [
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "05.917",
              "className": "mono"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "ord_7f37"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "S",
              "className": "neg"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "100"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "214.10"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "0"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "style": {
                "display": "inline-flex",
                "alignItems": "center",
                "gap": "6px"
              },
              "children": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot g"
                },
                {
                  "text": "filled"
                }
              ]
            }
          ]
        }
      ],
      [
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "05.330",
              "className": "mono"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "ord_7f36"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "B",
              "className": "pos"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "60"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "561.18"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "0"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "style": {
                "display": "inline-flex",
                "alignItems": "center",
                "gap": "6px"
              },
              "children": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot g"
                },
                {
                  "text": "filled"
                }
              ]
            }
          ]
        }
      ],
      [
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "04.710",
              "className": "mono"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "ord_7f35"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "S",
              "className": "neg"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "25"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "488.04"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "0"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "style": {
                "display": "inline-flex",
                "alignItems": "center",
                "gap": "6px"
              },
              "children": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot g"
                },
                {
                  "text": "filled"
                }
              ]
            }
          ]
        }
      ],
      [
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "04.052",
              "className": "mono"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "text": "ord_7f34"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "text": "B",
              "className": "pos"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "150"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "162.31"
            }
          ]
        },
        {
          "className": "r mono",
          "parts": [
            {
              "text": "0"
            }
          ]
        },
        {
          "className": "",
          "parts": [
            {
              "tag": "span",
              "style": {
                "display": "inline-flex",
                "alignItems": "center",
                "gap": "6px"
              },
              "children": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot g"
                },
                {
                  "text": "filled"
                }
              ]
            }
          ]
        }
      ]
    ]
  },
  detailLabels: {
    "reason": "Execution reason",
    "walk": "Matching walk"
  },
  liquidity: {
    axisLabels: ["100", "40", "0"],
    "areaPath": "M0,13 L250,13 L250,89 L720,89 L720,32 L1000,32 L1000,140 L0,140 Z",
    "linePath": "M0,13 L250,13 L250,89 L720,89 L720,32 L1000,32",
    "steps": [
      {
        "offsetMs": 0,
        "visibleAsk": 100
      },
      {
        "offsetMs": 100,
        "visibleAsk": 40
      },
      {
        "offsetMs": 288,
        "visibleAsk": 85
      }
    ]
  },
  orderLanes: [
    {
      "key": "a",
      "id": "ord_7f3a",
      "sideAndSize": "BUY 100",
      "type": "IOC",
      "separator": " · ",
      "track": [
        {
          "kind": "bar",
          "text": "",
          "className": "hatch",
          "style": {
            "position": "absolute",
            "left": "0.0%",
            "width": "62.5%",
            "top": "15px",
            "height": "14px",
            "border": "1px solid #4f5865"
          }
        },
        {
          "kind": "label",
          "text": "in transit 250 ms",
          "className": "mono xs sec",
          "style": {
            "position": "absolute",
            "left": "1.0%",
            "top": "15px",
            "lineHeight": "14px",
            "background": "#13161B",
            "padding": "0 3px"
          }
        },
        {
          "kind": "marker",
          "text": "S",
          "className": "mono",
          "style": {
            "position": "absolute",
            "left": "0.0%",
            "top": "14px",
            "width": "16px",
            "height": "16px",
            "marginLeft": "-8px",
            "border": "1.5px solid #6B9EFF",
            "background": "transparent",
            "color": "#6B9EFF",
            "font": "600 9px IBM Plex Mono,monospace",
            "display": "flex",
            "alignItems": "center",
            "justifyContent": "center",
            "borderRadius": "3px"
          }
        },
        {
          "kind": "marker",
          "text": "A",
          "className": "mono",
          "style": {
            "position": "absolute",
            "left": "62.5%",
            "top": "14px",
            "width": "16px",
            "height": "16px",
            "marginLeft": "-8px",
            "border": "1.5px solid #6B9EFF",
            "background": "transparent",
            "color": "#6B9EFF",
            "font": "600 9px IBM Plex Mono,monospace",
            "display": "flex",
            "alignItems": "center",
            "justifyContent": "center",
            "borderRadius": "3px"
          }
        },
        {
          "kind": "marker",
          "text": "F",
          "className": "mono",
          "style": {
            "position": "absolute",
            "left": "calc(62.5% + 18px)",
            "top": "14px",
            "width": "16px",
            "height": "16px",
            "marginLeft": "-8px",
            "border": "1.5px solid #34B88A",
            "background": "#34B88A",
            "color": "#07120d",
            "font": "600 9px IBM Plex Mono,monospace",
            "display": "flex",
            "alignItems": "center",
            "justifyContent": "center",
            "borderRadius": "3px"
          }
        },
        {
          "kind": "marker",
          "text": "X",
          "className": "mono",
          "style": {
            "position": "absolute",
            "left": "calc(62.5% + 36px)",
            "top": "14px",
            "width": "16px",
            "height": "16px",
            "marginLeft": "-8px",
            "border": "1.5px solid #7A8391",
            "background": "transparent",
            "color": "#7A8391",
            "font": "600 9px IBM Plex Mono,monospace",
            "display": "flex",
            "alignItems": "center",
            "justifyContent": "center",
            "borderRadius": "3px"
          }
        }
      ]
    },
    {
      "key": "b",
      "id": "ord_7f3b",
      "sideAndSize": "BUY 60",
      "type": "IOC",
      "separator": " · ",
      "track": [
        {
          "kind": "marker",
          "text": "S",
          "className": "mono",
          "style": {
            "position": "absolute",
            "left": "17.0%",
            "top": "14px",
            "width": "16px",
            "height": "16px",
            "marginLeft": "-8px",
            "border": "1.5px solid #6B9EFF",
            "background": "transparent",
            "color": "#6B9EFF",
            "font": "600 9px IBM Plex Mono,monospace",
            "display": "flex",
            "alignItems": "center",
            "justifyContent": "center",
            "borderRadius": "3px"
          }
        },
        {
          "kind": "marker",
          "text": "R",
          "className": "mono",
          "style": {
            "position": "absolute",
            "left": "calc(17.0% + 18px)",
            "top": "14px",
            "width": "16px",
            "height": "16px",
            "marginLeft": "-8px",
            "border": "1.5px solid #E06C75",
            "background": "transparent",
            "color": "#E06C75",
            "font": "600 9px IBM Plex Mono,monospace",
            "display": "flex",
            "alignItems": "center",
            "justifyContent": "center",
            "borderRadius": "3px"
          }
        },
        {
          "kind": "label",
          "text": "rejected pre-trade · never reaches exchange",
          "className": "xs neg",
          "style": {
            "position": "absolute",
            "left": "calc(17% + 40px)",
            "top": "15px",
            "lineHeight": "16px"
          }
        }
      ]
    },
    {
      "key": "c",
      "id": "ord_7f3c",
      "sideAndSize": "BUY 30",
      "type": "LMT",
      "separator": " · ",
      "track": [
        {
          "kind": "bar",
          "text": "",
          "className": "hatch",
          "style": {
            "position": "absolute",
            "left": "17.0%",
            "right": "-30px",
            "top": "15px",
            "height": "14px",
            "border": "1px solid #4f5865"
          }
        },
        {
          "kind": "marker",
          "text": "S",
          "className": "mono",
          "style": {
            "position": "absolute",
            "left": "17.0%",
            "top": "14px",
            "width": "16px",
            "height": "16px",
            "marginLeft": "-8px",
            "border": "1.5px solid #6B9EFF",
            "background": "transparent",
            "color": "#6B9EFF",
            "font": "600 9px IBM Plex Mono,monospace",
            "display": "flex",
            "alignItems": "center",
            "justifyContent": "center",
            "borderRadius": "3px"
          }
        },
        {
          "kind": "label",
          "text": "pending arrival · +430 ms →",
          "className": "mono xs sec",
          "style": {
            "position": "absolute",
            "left": "38%",
            "top": "15px",
            "lineHeight": "14px",
            "background": "#13161B",
            "padding": "0 3px"
          }
        }
      ]
    }
  ],
  breadcrumb: {
    "execution": "Execution",
    "exchange": "Exchange",
    "run0a42": "run_0a42",
    "aapl": "AAPL"
  },
  toolbar: {
    "b": "B",
    "run0a42": "run_0a42",
    "aapl": "AAPL",
    "reset": "Reset",
    "previousEvent": "Previous event",
    "play": "Play",
    "nextEvent": "Next event",
    "executionModeLatency250Ms": "Execution mode · latency 250 ms · IOC · partial fills on",
    "simulatedClock": "Simulated clock",
    "value20260706": "2026-07-06 ",
    "value143207662": "14:32:07.662"
  },
  ladder: {
    "priceLadderAAPL": "Price ladder · AAPL",
    "topOfBook": "top of book",
    "bookAt": "Book at",
    "submission07412": "submission 07.412",
    "arrival07662": "arrival 07.662",
    "bidQty": "Bid qty",
    "price": "Price",
    "askQty": "Ask qty",
    "spread": "Spread",
    "value001047Bp": "0.01 · 0.47 bp",
    "dataset": "Dataset ",
    "usEqL1": "us_eq_l1",
    "isTopOfBookOnly": " is top-of-book only. Quantities appear at the touch; other price levels are not available and are not inferred."
  },
  assumptions: {
    "executionAssumptions": "Execution assumptions",
    "fromRun0a42": "from run_0a42"
  },
  timeline: {
    "orderArrivalTimeline": "Order arrival timeline",
    "inTransitWorkingMatching": "in transit · working · matching",
    "value100": "100",
    "value40": "40",
    "value0": "0",
    "visibleAskSizeAtTouch": "Visible ask size at touch · shares",
    "from07412Ms": "Δ from 07.412 (ms)",
    "value02": "+0",
    "value1002": "+100",
    "value200": "+200",
    "value300": "+300",
    "value400": "+400",
    "s": "S",
    "a": "A",
    "f": "F",
    "x": "X",
    "r": "R",
    "rejectedPreTradeNeverReaches": "rejected pre-trade · never reaches exchange",
    "sSubmitted": "S submitted",
    "aArrived": "A arrived",
    "fMatched": "F matched",
    "xExpired": "X expired",
    "rRiskRejected": "R risk-rejected",
    "clickAnOrderToInspect": "Click an order to inspect"
  },
  matching: {
    "matchingEvents": "Matching events",
    "chronological": "chronological"
  },
  fills: {
    "recentFills": "Recent fills",
    "run0a42": "run_0a42"
  },
  inspector: {
    "selectedOrderExecutionDetails": "Selected order · execution details",
    "simClock143207": "sim clock 14:32:07.662"
  },
};

export const mockExchangeSource: ExchangeDataSource = {
  async getExchange(runId, instrument) {
    if (runId !== fixture.session.runId || instrument !== fixture.session.instrument) {
      throw new Error(`Unknown exchange session: ${runId} · ${instrument}`);
    }
    return fixture;
  },
};

export function getExchangeSource(): ExchangeDataSource {
  const source = process.env.VITE_DATA_SOURCE ?? "mock";
  if (source === "mock") return mockExchangeSource;
  throw new Error(`Exchange data source "${source}" is not configured`);
}
