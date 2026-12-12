import type { AccountTableData } from "./account-table";
const fixture = {
  "source": "synthetic",
  "accountId": "paper-main",
  "copy": {
    "account": "Account",
    "riskCenter": "Risk Center",
    "paperMain": "paper-main",
    "engineHealthy": "engine healthy",
    "paperTrading": "Paper Trading",
    "grossExposure": "Gross exposure",
    "value384Of80": "38.4% of 80%",
    "netExposure": "Net exposure",
    "value213Of40": "21.3% of 40%",
    "dailyLoss": "Daily loss",
    "value1204Of5000": "$1,204 of $5,000",
    "drawdown": "Drawdown",
    "value079Of30": "0.79% of 3.0%",
    "orderRate": "Order rate",
    "value2Of2500Ms": "2 of 2 / 500 ms",
    "maxPosition": "Max position",
    "aapl248Of30": "AAPL 24.8% of 30%",
    "activePolicies": "Active policies",
    "value7PoliciesPaperMain": "7 policies · paper-main",
    "riskEventHistory": "Risk event history",
    "today": "today",
    "emergencyControls": "Emergency controls",
    "controlsActOnThePaperTrading": "Controls act on the paper trading engine only. There is no brokerage connection.",
    "pauseStrategies": "Pause strategies",
    "stopsNewDecisionsWorkingOrdersStay": "Stops new decisions. Working orders stay.",
    "cancelOpenOrders": "Cancel open orders",
    "value1WorkingOrderOrd7F3C": "1 working order · ord_7f3c",
    "emergencyStop": "Emergency stop…",
    "pauseCancelAndHaltNeedsConfirmation": "Pause, cancel and halt. Needs confirmation.",
    "emergencyStopEngagedInThePrototype": "Emergency stop engaged in the prototype. 3 deployments halted, 1 order cancelled.",
    "utilizationOverTheSession": "Utilization over the session",
    "grossExposure2": "Gross exposure %",
    "dailyLossOfLimit": "Daily loss % of limit",
    "confirmEmergencyStop": "Confirm emergency stop",
    "thisWillInThePaperEngine": "This will, in the paper engine:",
    "haltDeployments": "Halt deployments",
    "value3MaCrossV3MeanRev": "3 · ma_cross_v3, mean_rev_v2, xgb_signal_v7",
    "cancelWorkingOrders": "Cancel working orders",
    "value1Ord7F3C": "1 · ord_7f3c",
    "positions": "Positions",
    "keptNotFlattened": "kept · not flattened",
    "itDoesNotAffectSavedExperiments": "It does not affect saved experiments, datasets or backtests. Type ",
    "stop": "STOP",
    "toContinue": " to continue.",
    "cancel": "Cancel",
    "engageEmergencyStop": "Engage emergency stop"
  },
  "tables": {
    "policies": {
      "className": "t dn",
      "columns": [
        {
          "label": "Policy",
          "className": ""
        },
        {
          "label": "Scope",
          "className": ""
        },
        {
          "label": "Limit",
          "className": "r"
        },
        {
          "label": "Current",
          "className": "r"
        },
        {
          "label": "State",
          "className": ""
        },
        {
          "label": "Action on breach",
          "className": ""
        }
      ],
      "rows": [
        {
          "className": "",
          "cells": [
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "max_order_rate",
                  "className": "mono",
                  "href": null
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "per strategy"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "2 / 500 ms"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "3 (peak)"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot r",
                  "href": null
                },
                {
                  "text": " breached 07.781"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "reject order"
                }
              ]
            }
          ]
        },
        {
          "className": "",
          "cells": [
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "position_limit",
                  "className": "mono",
                  "href": null
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "per instrument"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "300 sh"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "AAPL 300"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot y",
                  "href": null
                },
                {
                  "text": " at limit"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "reject order"
                }
              ]
            }
          ]
        },
        {
          "className": "",
          "cells": [
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "max_order_value",
                  "className": "mono",
                  "href": null
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "per order"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "$50,000"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "$21,433"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot g",
                  "href": null
                },
                {
                  "text": " ok"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "reject order"
                }
              ]
            }
          ]
        },
        {
          "className": "",
          "cells": [
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "gross_exposure",
                  "className": "mono",
                  "href": null
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "portfolio"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "80%"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "38.4%"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot g",
                  "href": null
                },
                {
                  "text": " ok"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "reject increasing"
                }
              ]
            }
          ]
        },
        {
          "className": "",
          "cells": [
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "daily_loss_limit",
                  "className": "mono",
                  "href": null
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "per strategy"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "$5,000"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "$1,204"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot g",
                  "href": null
                },
                {
                  "text": " ok"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "suspend strategy"
                }
              ]
            }
          ]
        },
        {
          "className": "",
          "cells": [
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "stale_data_guard",
                  "className": "mono",
                  "href": null
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "per feed"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "5 s gap"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "6.2 s (xgb)"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot y",
                  "href": null
                },
                {
                  "text": " tripped 13:12"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "suspend strategy"
                }
              ]
            }
          ]
        },
        {
          "className": "",
          "cells": [
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "max_drawdown",
                  "className": "mono",
                  "href": null
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "portfolio"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "3.0%"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "0.79%"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "i",
                  "text": "",
                  "className": "dot g",
                  "href": null
                },
                {
                  "text": " ok"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "halt + flatten sim"
                }
              ]
            }
          ]
        }
      ]
    },
    "events": {
      "className": "t dn",
      "columns": [
        {
          "label": "Time",
          "className": ""
        },
        {
          "label": "Policy",
          "className": ""
        },
        {
          "label": "Subject",
          "className": ""
        },
        {
          "label": "Decision",
          "className": ""
        },
        {
          "label": "Detail",
          "className": ""
        },
        {
          "label": "Link",
          "className": ""
        }
      ],
      "rows": [
        {
          "className": "",
          "cells": [
            {
              "className": "",
              "parts": [
                {
                  "text": "14:32:07.781"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "max_order_rate"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "ord_7f3b"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "reject",
                  "className": "neg",
                  "href": null
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "3 > 2 within 500 ms"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "a",
                  "text": "Order",
                  "className": "acc",
                  "href": "/orders"
                },
                {
                  "text": " · "
                },
                {
                  "tag": "a",
                  "text": "Experiment",
                  "className": "acc",
                  "href": "/experiments"
                }
              ]
            }
          ]
        },
        {
          "className": "",
          "cells": [
            {
              "className": "",
              "parts": [
                {
                  "text": "13:12:09.004"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "stale_data_guard"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "xgb_signal_v7"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "suspend",
                  "className": "wrn",
                  "href": null
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "feed gap 6.2 s"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "a",
                  "text": "Deployment",
                  "className": "acc",
                  "href": "/paper-trading"
                }
              ]
            }
          ]
        },
        {
          "className": "",
          "cells": [
            {
              "className": "",
              "parts": [
                {
                  "text": "12:20:31.441"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "position_limit"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "ord_7f33"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "reject",
                  "className": "neg",
                  "href": null
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "AMD would be 400 > 300"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "a",
                  "text": "Order",
                  "className": "acc",
                  "href": "/orders"
                }
              ]
            }
          ]
        },
        {
          "className": "",
          "cells": [
            {
              "className": "",
              "parts": [
                {
                  "text": "11:02:10.220"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "daily_loss_limit"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "mean_rev_v2"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "warn",
                  "className": "wrn",
                  "href": null
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "71% of limit"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "a",
                  "text": "Portfolio",
                  "className": "acc",
                  "href": "/portfolio"
                }
              ]
            }
          ]
        }
      ]
    }
  },
  "series": [
    {
      "path": "M0.0,38.0 L7.7,34.7 L15.4,31.4 L23.1,28.1 L30.8,24.8 L38.5,21.5 L46.2,18.2 L53.8,14.9 L61.5,11.6 L69.2,34.1 L76.9,30.8 L84.6,27.5 L92.3,24.2 L100.0,20.9 L107.7,17.6 L115.4,14.3 L123.1,11.0 L130.8,7.7 L138.5,30.3 L146.2,27.0 L153.8,23.7 L161.5,20.4 L169.2,17.1 L176.9,13.8 L184.6,10.5 L192.3,7.2 L200.0,3.9 L207.7,26.4 L215.4,23.1 L223.1,19.8 L230.8,16.5 L238.5,13.2 L246.2,9.9 L253.8,6.6 L261.5,3.3 L269.2,0.0 L276.9,22.5 L284.6,19.2 L292.3,15.9 L300.0,12.6",
      "points": [
        {
          "x": 0.0,
          "y": 38.0
        },
        {
          "x": 7.7,
          "y": 34.7
        },
        {
          "x": 15.4,
          "y": 31.4
        },
        {
          "x": 23.1,
          "y": 28.1
        },
        {
          "x": 30.8,
          "y": 24.8
        },
        {
          "x": 38.5,
          "y": 21.5
        },
        {
          "x": 46.2,
          "y": 18.2
        },
        {
          "x": 53.8,
          "y": 14.9
        },
        {
          "x": 61.5,
          "y": 11.6
        },
        {
          "x": 69.2,
          "y": 34.1
        },
        {
          "x": 76.9,
          "y": 30.8
        },
        {
          "x": 84.6,
          "y": 27.5
        },
        {
          "x": 92.3,
          "y": 24.2
        },
        {
          "x": 100.0,
          "y": 20.9
        },
        {
          "x": 107.7,
          "y": 17.6
        },
        {
          "x": 115.4,
          "y": 14.3
        },
        {
          "x": 123.1,
          "y": 11.0
        },
        {
          "x": 130.8,
          "y": 7.7
        },
        {
          "x": 138.5,
          "y": 30.3
        },
        {
          "x": 146.2,
          "y": 27.0
        },
        {
          "x": 153.8,
          "y": 23.7
        },
        {
          "x": 161.5,
          "y": 20.4
        },
        {
          "x": 169.2,
          "y": 17.1
        },
        {
          "x": 176.9,
          "y": 13.8
        },
        {
          "x": 184.6,
          "y": 10.5
        },
        {
          "x": 192.3,
          "y": 7.2
        },
        {
          "x": 200.0,
          "y": 3.9
        },
        {
          "x": 207.7,
          "y": 26.4
        },
        {
          "x": 215.4,
          "y": 23.1
        },
        {
          "x": 223.1,
          "y": 19.8
        },
        {
          "x": 230.8,
          "y": 16.5
        },
        {
          "x": 238.5,
          "y": 13.2
        },
        {
          "x": 246.2,
          "y": 9.9
        },
        {
          "x": 253.8,
          "y": 6.6
        },
        {
          "x": 261.5,
          "y": 3.3
        },
        {
          "x": 269.2,
          "y": 0.0
        },
        {
          "x": 276.9,
          "y": 22.5
        },
        {
          "x": 284.6,
          "y": 19.2
        },
        {
          "x": 292.3,
          "y": 15.9
        },
        {
          "x": 300.0,
          "y": 12.6
        }
      ]
    },
    {
      "path": "M0.0,38.0 L7.7,35.7 L15.4,33.4 L23.1,31.1 L30.8,34.5 L38.5,32.2 L46.2,29.9 L53.8,27.6 L61.5,31.1 L69.2,28.8 L76.9,26.5 L84.6,24.2 L92.3,27.6 L100.0,25.3 L107.7,23.0 L115.4,20.7 L123.1,24.2 L130.8,21.9 L138.5,19.6 L146.2,17.3 L153.8,20.7 L161.5,18.4 L169.2,16.1 L176.9,13.8 L184.6,17.3 L192.3,15.0 L200.0,12.7 L207.7,10.4 L215.4,13.8 L223.1,11.5 L230.8,9.2 L238.5,6.9 L246.2,10.4 L253.8,8.1 L261.5,5.8 L269.2,3.5 L276.9,6.9 L284.6,4.6 L292.3,2.3 L300.0,0.0",
      "points": [
        {
          "x": 0.0,
          "y": 38.0
        },
        {
          "x": 7.7,
          "y": 35.7
        },
        {
          "x": 15.4,
          "y": 33.4
        },
        {
          "x": 23.1,
          "y": 31.1
        },
        {
          "x": 30.8,
          "y": 34.5
        },
        {
          "x": 38.5,
          "y": 32.2
        },
        {
          "x": 46.2,
          "y": 29.9
        },
        {
          "x": 53.8,
          "y": 27.6
        },
        {
          "x": 61.5,
          "y": 31.1
        },
        {
          "x": 69.2,
          "y": 28.8
        },
        {
          "x": 76.9,
          "y": 26.5
        },
        {
          "x": 84.6,
          "y": 24.2
        },
        {
          "x": 92.3,
          "y": 27.6
        },
        {
          "x": 100.0,
          "y": 25.3
        },
        {
          "x": 107.7,
          "y": 23.0
        },
        {
          "x": 115.4,
          "y": 20.7
        },
        {
          "x": 123.1,
          "y": 24.2
        },
        {
          "x": 130.8,
          "y": 21.9
        },
        {
          "x": 138.5,
          "y": 19.6
        },
        {
          "x": 146.2,
          "y": 17.3
        },
        {
          "x": 153.8,
          "y": 20.7
        },
        {
          "x": 161.5,
          "y": 18.4
        },
        {
          "x": 169.2,
          "y": 16.1
        },
        {
          "x": 176.9,
          "y": 13.8
        },
        {
          "x": 184.6,
          "y": 17.3
        },
        {
          "x": 192.3,
          "y": 15.0
        },
        {
          "x": 200.0,
          "y": 12.7
        },
        {
          "x": 207.7,
          "y": 10.4
        },
        {
          "x": 215.4,
          "y": 13.8
        },
        {
          "x": 223.1,
          "y": 11.5
        },
        {
          "x": 230.8,
          "y": 9.2
        },
        {
          "x": 238.5,
          "y": 6.9
        },
        {
          "x": 246.2,
          "y": 10.4
        },
        {
          "x": 253.8,
          "y": 8.1
        },
        {
          "x": 261.5,
          "y": 5.8
        },
        {
          "x": 269.2,
          "y": 3.5
        },
        {
          "x": 276.9,
          "y": 6.9
        },
        {
          "x": 284.6,
          "y": 4.6
        },
        {
          "x": 292.3,
          "y": 2.3
        },
        {
          "x": 300.0,
          "y": 0.0
        }
      ]
    }
  ]
} satisfies { source: "synthetic"; accountId: string; copy: Record<string,string>; tables: Record<string,AccountTableData>; series: {path:string;points:{x:number;y:number}[]}[] };
export type RiskData = typeof fixture;
export interface RiskDataSource {
  getRisk(accountId: string): Promise<RiskData>;
  emergencyStop(accountId: string): Promise<{ haltedDeployments: number; cancelledOrders: number }>;
}
const mock: RiskDataSource = {
  async getRisk() { return fixture; },
  async emergencyStop() { return { haltedDeployments: 3, cancelledOrders: 1 }; },
};
export function getRiskSource(): RiskDataSource {
  if (process.env.VITE_DATA_SOURCE === "api") throw new Error("Risk API source is not configured");
  return mock;
}
