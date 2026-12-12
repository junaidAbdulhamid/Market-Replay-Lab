import type { AccountTableData } from "./account-table";
const fixture = {
  "source": "synthetic",
  "accountId": "paper-main",
  "copy": {
    "account": "Account",
    "portfolio": "Portfolio",
    "paperMain": "paper-main",
    "accountPaperMain": "Account · paper-main",
    "simulatedNoBrokerage": "simulated · no brokerage",
    "totalEquity": "Total equity",
    "value1001284": "$1,001,284",
    "availableCash": "Available cash",
    "value752410": "$752,410",
    "reservedCapital": "Reserved capital",
    "value6430": "$6,430",
    "buyingPower": "Buying power",
    "value1496780": "$1,496,780",
    "realizedPL": "Realized P&L",
    "value2181": "+$2,181",
    "unrealizedPL": "Unrealized P&L",
    "value67": "+$67",
    "portfolioEquity": "Portfolio equity",
    "paperUsd": "paper · USD",
    "value10008M": "1.0008M",
    "value10028M": "1.0028M",
    "value10048M": "1.0048M",
    "value10068M": "1.0068M",
    "value0706": "07-06",
    "value0710": "07-10",
    "value0714": "07-14",
    "allocationExposure": "Allocation & exposure",
    "assetAllocation": "Asset allocation",
    "aapl248": "AAPL 24.8%",
    "msft70": "MSFT 7.0%",
    "nvda52": "NVDA 5.2%",
    "spy112": "SPY 11.2%",
    "qqq81": "QQQ 8.1%",
    "cash437": "Cash 43.7%",
    "netExposureByInstrumentEquity": "Net exposure by instrument · % equity",
    "aapl": "AAPL",
    "value248": "+24.8%",
    "msft": "MSFT",
    "value70": "+7.0%",
    "nvda": "NVDA",
    "value52": "-5.2%",
    "spy": "SPY",
    "value112": "+11.2%",
    "qqq": "QQQ",
    "value81": "+8.1%",
    "positions": "Positions",
    "clickARowToInspectLineage": "click a row to inspect lineage · AAPL selected",
    "positionLineageAapl": "Position lineage · AAPL",
    "transactions": "Transactions",
    "cashMovements": "Cash movements",
    "portfolioSnapshots": "Portfolio snapshots",
    "fees": "Fees",
    "positionHistory": "Position history"
  },
  "tables": {
    "positions": {
      "className": "t",
      "columns": [
        {
          "label": "Instrument",
          "className": ""
        },
        {
          "label": "Quantity",
          "className": "r"
        },
        {
          "label": "Avg entry",
          "className": "r"
        },
        {
          "label": "Market price",
          "className": "r"
        },
        {
          "label": "Market value",
          "className": "r"
        },
        {
          "label": "Unrealized P&L",
          "className": "r"
        },
        {
          "label": "Realized P&L",
          "className": "r"
        },
        {
          "label": "Weight",
          "className": "r"
        }
      ],
      "rows": [
        {
          "className": "on",
          "cells": [
            {
              "className": "",
              "parts": [
                {
                  "tag": "b",
                  "text": "AAPL",
                  "className": null,
                  "href": null
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "300"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "213.84"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "214.52"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "64,356.00"
                }
              ]
            },
            {
              "className": "r mono pos",
              "parts": [
                {
                  "text": "+204.00"
                }
              ]
            },
            {
              "className": "r mono pos",
              "parts": [
                {
                  "text": "+1,420.10"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "6.4%"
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
                  "tag": "b",
                  "text": "MSFT",
                  "className": null,
                  "href": null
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
              "className": "r mono",
              "parts": [
                {
                  "text": "421.10"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "423.77"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "50,852.40"
                }
              ]
            },
            {
              "className": "r mono pos",
              "parts": [
                {
                  "text": "+320.40"
                }
              ]
            },
            {
              "className": "r mono pos",
              "parts": [
                {
                  "text": "+612.80"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "5.1%"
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
                  "tag": "b",
                  "text": "NVDA",
                  "className": null,
                  "href": null
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "-80"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "131.02"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "130.48"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "10,438.40"
                }
              ]
            },
            {
              "className": "r mono pos",
              "parts": [
                {
                  "text": "+43.20"
                }
              ]
            },
            {
              "className": "r mono neg",
              "parts": [
                {
                  "text": "-88.00"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "1.0%"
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
                  "tag": "b",
                  "text": "SPY",
                  "className": null,
                  "href": null
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "200"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "562.30"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "561.12"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "112,224.00"
                }
              ]
            },
            {
              "className": "r mono neg",
              "parts": [
                {
                  "text": "-236.00"
                }
              ]
            },
            {
              "className": "r mono neg",
              "parts": [
                {
                  "text": "-21.30"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "11.2%"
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
                  "tag": "b",
                  "text": "QQQ",
                  "className": null,
                  "href": null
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
                  "text": "489.77"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "488.01"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "73,201.50"
                }
              ]
            },
            {
              "className": "r mono neg",
              "parts": [
                {
                  "text": "-264.00"
                }
              ]
            },
            {
              "className": "r mono ",
              "parts": [
                {
                  "text": "+0.00"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "7.3%"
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
                  "tag": "b",
                  "text": "AMD",
                  "className": null,
                  "href": null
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
              "className": "r mono",
              "parts": [
                {
                  "text": null
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "162.30"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": null
                }
              ]
            },
            {
              "className": "r mono ",
              "parts": [
                {
                  "text": null
                }
              ]
            },
            {
              "className": "r mono pos",
              "parts": [
                {
                  "text": "+255.40"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "0.0%"
                }
              ]
            }
          ]
        }
      ]
    },
    "lineage": {
      "className": "t dn",
      "columns": [
        {
          "label": "Fill",
          "className": ""
        },
        {
          "label": "Order",
          "className": ""
        },
        {
          "label": "Strategy",
          "className": ""
        },
        {
          "label": "Side",
          "className": ""
        },
        {
          "label": "Qty",
          "className": "r"
        },
        {
          "label": "Price",
          "className": "r"
        },
        {
          "label": "Time",
          "className": ""
        },
        {
          "label": "Effect",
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
                  "text": "fl_0cd1"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "a",
                  "text": "ord_7f3a",
                  "className": "acc mono",
                  "href": "/orders"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "ma_cross_v3"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "BUY",
                  "className": "pos",
                  "href": null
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
                  "text": "pos 0 → +40"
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
                  "text": "fl_0b72"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "ord_7f2e"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "ma_cross_v3"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "BUY",
                  "className": "pos",
                  "href": null
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "160"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "213.60"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "11:08:15.220"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "pos +40 → +200"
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
                  "text": "fl_0b40"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "ord_7f20"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "ma_cross_v3"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "BUY",
                  "className": "pos",
                  "href": null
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
                  "text": "213.82"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "10:12:41.905"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "pos +200 → +300"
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
                  "text": "fl_0a9d"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "ord_7f11"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "ma_cross_v3"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "tag": "span",
                  "text": "SELL",
                  "className": "neg",
                  "href": null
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
              "className": "",
              "parts": [
                {
                  "text": "09:58:31.524"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "closed 100 · +68.00"
                }
              ]
            }
          ]
        }
      ]
    },
    "transactions": {
      "className": "t dn",
      "columns": [
        {
          "label": "Time",
          "className": ""
        },
        {
          "label": "Type",
          "className": ""
        },
        {
          "label": "Instrument",
          "className": ""
        },
        {
          "label": "Qty",
          "className": "r"
        },
        {
          "label": "Amount",
          "className": "r"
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
                  "text": "14:32:07.662"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "BUY"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "AAPL"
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
                  "text": "−8,572.80"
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
                  "text": "14:21:40.368"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "SELL"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "MSFT"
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
                  "text": "+19,909.20"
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
                  "text": "14:11:03.884"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "BUY"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "NVDA"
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
                  "text": "−13,061.00"
                }
              ]
            }
          ]
        }
      ]
    },
    "cashMovements": {
      "className": "t dn",
      "columns": [
        {
          "label": "Time",
          "className": ""
        },
        {
          "label": "Movement",
          "className": ""
        },
        {
          "label": "Amount",
          "className": "r"
        },
        {
          "label": "Balance",
          "className": "r"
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
                  "text": "09:30:00"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "Initial funding"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "+1,000,000.00"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "1,000,000.00"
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
                  "text": "14:32:07"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "Trade settlement"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "−8,572.80"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "752,410.20"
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
                  "text": "14:32:07"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "Fee"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "−0.35"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "752,409.85"
                }
              ]
            }
          ]
        }
      ]
    },
    "snapshots": {
      "className": "t dn",
      "columns": [
        {
          "label": "Snapshot",
          "className": ""
        },
        {
          "label": "Equity",
          "className": "r"
        },
        {
          "label": "Cash",
          "className": "r"
        },
        {
          "label": "Positions MV",
          "className": "r"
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
                  "text": "14:30"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "1,001,284"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "752,410"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "248,874"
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
                  "text": "12:00"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "999,730"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "801,230"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "198,500"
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
                  "text": "09:30"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "1,000,000"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "1,000,000"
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
          ]
        }
      ]
    },
    "fees": {
      "className": "t dn",
      "columns": [
        {
          "label": "Instrument",
          "className": ""
        },
        {
          "label": "Fills",
          "className": "r"
        },
        {
          "label": "Fees",
          "className": "r"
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
                  "text": "AAPL"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "12"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "$4.20"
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
                  "text": "MSFT"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "8"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "$2.80"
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
                  "text": "NVDA"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "9"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "$3.15"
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
                  "text": "Total"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "29"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "$10.15"
                }
              ]
            }
          ]
        }
      ]
    },
    "history": {
      "className": "t dn",
      "columns": [
        {
          "label": "Date",
          "className": ""
        },
        {
          "label": "Instrument",
          "className": ""
        },
        {
          "label": "Opening",
          "className": "r"
        },
        {
          "label": "Closing",
          "className": "r"
        },
        {
          "label": "Change",
          "className": "r"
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
                  "text": "07-06"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "AAPL"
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
              "className": "r mono",
              "parts": [
                {
                  "text": "300"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "+300"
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
                  "text": "07-06"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "MSFT"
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
              "className": "r mono",
              "parts": [
                {
                  "text": "120"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "+120"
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
                  "text": "07-06"
                }
              ]
            },
            {
              "className": "",
              "parts": [
                {
                  "text": "NVDA"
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
              "className": "r mono",
              "parts": [
                {
                  "text": "-80"
                }
              ]
            },
            {
              "className": "r mono",
              "parts": [
                {
                  "text": "−80"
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
      "path": "M0.0,277.7 L5.0,275.4 L10.1,269.7 L15.1,277.7 L20.1,283.9 L25.1,265.4 L30.2,274.9 L35.2,272.1 L40.2,279.3 L45.2,271.4 L50.3,261.2 L55.3,244.6 L60.3,228.3 L65.3,237.9 L70.4,243.3 L75.4,249.7 L80.4,254.1 L85.4,249.5 L90.5,249.1 L95.5,257.3 L100.5,264.3 L105.5,229.7 L110.6,245.9 L115.6,215.9 L120.6,229.2 L125.6,241.1 L130.7,244.6 L135.7,248.2 L140.7,248.6 L145.7,255.8 L150.8,259.4 L155.8,254.1 L160.8,241.5 L165.8,235.5 L170.9,221.9 L175.9,219.0 L180.9,191.6 L185.9,225.0 L191.0,228.3 L196.0,223.8 L201.0,224.5 L206.0,219.0 L211.1,213.8 L216.1,195.5 L221.1,196.0 L226.1,196.2 L231.2,207.0 L236.2,204.2 L241.2,207.6 L246.2,201.9 L251.3,204.5 L256.3,199.2 L261.3,204.2 L266.3,218.5 L271.4,225.2 L276.4,232.4 L281.4,219.4 L286.4,220.7 L291.5,215.5 L296.5,202.5 L301.5,194.7 L306.5,196.6 L311.6,192.3 L316.6,218.9 L321.6,209.0 L326.6,218.0 L331.7,239.5 L336.7,230.1 L341.7,233.7 L346.7,253.1 L351.8,244.1 L356.8,227.5 L361.8,226.3 L366.8,233.4 L371.9,225.4 L376.9,201.3 L381.9,210.8 L386.9,214.1 L392.0,221.6 L397.0,218.9 L402.0,217.0 L407.0,209.5 L412.1,213.2 L417.1,207.5 L422.1,181.6 L427.1,198.1 L432.2,200.7 L437.2,201.7 L442.2,205.6 L447.2,207.9 L452.3,210.4 L457.3,204.1 L462.3,207.0 L467.3,205.1 L472.4,205.0 L477.4,194.5 L482.4,220.0 L487.4,212.3 L492.5,229.0 L497.5,237.2 L502.5,237.7 L507.5,250.5 L512.6,244.9 L517.6,241.4 L522.6,229.9 L527.6,217.3 L532.7,230.3 L537.7,204.9 L542.7,201.1 L547.7,193.2 L552.8,201.9 L557.8,212.8 L562.8,200.5 L567.8,195.1 L572.9,214.4 L577.9,204.9 L582.9,198.6 L587.9,221.0 L593.0,246.9 L598.0,251.4 L603.0,259.4 L608.0,255.8 L613.1,239.4 L618.1,220.1 L623.1,228.1 L628.1,239.8 L633.2,221.1 L638.2,221.6 L643.2,226.7 L648.2,207.6 L653.3,199.0 L658.3,200.6 L663.3,187.0 L668.3,189.5 L673.4,176.8 L678.4,165.6 L683.4,161.1 L688.4,173.1 L693.5,173.7 L698.5,151.4 L703.5,135.1 L708.5,122.5 L713.6,131.5 L718.6,116.9 L723.6,124.9 L728.6,123.5 L733.7,115.5 L738.7,92.1 L743.7,99.8 L748.7,95.4 L753.8,110.9 L758.8,120.4 L763.8,107.2 L768.8,98.3 L773.9,84.5 L778.9,65.8 L783.9,41.9 L788.9,33.6 L794.0,45.4 L799.0,49.0 L804.0,56.7 L809.0,57.2 L814.1,62.4 L819.1,58.4 L824.1,66.7 L829.1,52.1 L834.2,58.5 L839.2,63.6 L844.2,77.6 L849.2,90.0 L854.3,88.0 L859.3,87.2 L864.3,92.8 L869.3,91.0 L874.4,82.4 L879.4,95.1 L884.4,108.8 L889.4,101.0 L894.5,107.5 L899.5,106.2 L904.5,100.8 L909.5,101.1 L914.6,89.5 L919.6,85.4 L924.6,76.2 L929.6,65.3 L934.7,72.5 L939.7,78.7 L944.7,66.3 L949.7,66.5 L954.8,33.1 L959.8,43.8 L964.8,63.0 L969.8,67.7 L974.9,40.8 L979.9,26.0 L984.9,34.5 L989.9,28.7 L995.0,16.1 L1000.0,20.1 L1000,300 L0,300 Z",
      "points": [
        {
          "x": 0.0,
          "y": 277.7
        },
        {
          "x": 5.0,
          "y": 275.4
        },
        {
          "x": 10.1,
          "y": 269.7
        },
        {
          "x": 15.1,
          "y": 277.7
        },
        {
          "x": 20.1,
          "y": 283.9
        },
        {
          "x": 25.1,
          "y": 265.4
        },
        {
          "x": 30.2,
          "y": 274.9
        },
        {
          "x": 35.2,
          "y": 272.1
        },
        {
          "x": 40.2,
          "y": 279.3
        },
        {
          "x": 45.2,
          "y": 271.4
        },
        {
          "x": 50.3,
          "y": 261.2
        },
        {
          "x": 55.3,
          "y": 244.6
        },
        {
          "x": 60.3,
          "y": 228.3
        },
        {
          "x": 65.3,
          "y": 237.9
        },
        {
          "x": 70.4,
          "y": 243.3
        },
        {
          "x": 75.4,
          "y": 249.7
        },
        {
          "x": 80.4,
          "y": 254.1
        },
        {
          "x": 85.4,
          "y": 249.5
        },
        {
          "x": 90.5,
          "y": 249.1
        },
        {
          "x": 95.5,
          "y": 257.3
        },
        {
          "x": 100.5,
          "y": 264.3
        },
        {
          "x": 105.5,
          "y": 229.7
        },
        {
          "x": 110.6,
          "y": 245.9
        },
        {
          "x": 115.6,
          "y": 215.9
        },
        {
          "x": 120.6,
          "y": 229.2
        },
        {
          "x": 125.6,
          "y": 241.1
        },
        {
          "x": 130.7,
          "y": 244.6
        },
        {
          "x": 135.7,
          "y": 248.2
        },
        {
          "x": 140.7,
          "y": 248.6
        },
        {
          "x": 145.7,
          "y": 255.8
        },
        {
          "x": 150.8,
          "y": 259.4
        },
        {
          "x": 155.8,
          "y": 254.1
        },
        {
          "x": 160.8,
          "y": 241.5
        },
        {
          "x": 165.8,
          "y": 235.5
        },
        {
          "x": 170.9,
          "y": 221.9
        },
        {
          "x": 175.9,
          "y": 219.0
        },
        {
          "x": 180.9,
          "y": 191.6
        },
        {
          "x": 185.9,
          "y": 225.0
        },
        {
          "x": 191.0,
          "y": 228.3
        },
        {
          "x": 196.0,
          "y": 223.8
        },
        {
          "x": 201.0,
          "y": 224.5
        },
        {
          "x": 206.0,
          "y": 219.0
        },
        {
          "x": 211.1,
          "y": 213.8
        },
        {
          "x": 216.1,
          "y": 195.5
        },
        {
          "x": 221.1,
          "y": 196.0
        },
        {
          "x": 226.1,
          "y": 196.2
        },
        {
          "x": 231.2,
          "y": 207.0
        },
        {
          "x": 236.2,
          "y": 204.2
        },
        {
          "x": 241.2,
          "y": 207.6
        },
        {
          "x": 246.2,
          "y": 201.9
        },
        {
          "x": 251.3,
          "y": 204.5
        },
        {
          "x": 256.3,
          "y": 199.2
        },
        {
          "x": 261.3,
          "y": 204.2
        },
        {
          "x": 266.3,
          "y": 218.5
        },
        {
          "x": 271.4,
          "y": 225.2
        },
        {
          "x": 276.4,
          "y": 232.4
        },
        {
          "x": 281.4,
          "y": 219.4
        },
        {
          "x": 286.4,
          "y": 220.7
        },
        {
          "x": 291.5,
          "y": 215.5
        },
        {
          "x": 296.5,
          "y": 202.5
        },
        {
          "x": 301.5,
          "y": 194.7
        },
        {
          "x": 306.5,
          "y": 196.6
        },
        {
          "x": 311.6,
          "y": 192.3
        },
        {
          "x": 316.6,
          "y": 218.9
        },
        {
          "x": 321.6,
          "y": 209.0
        },
        {
          "x": 326.6,
          "y": 218.0
        },
        {
          "x": 331.7,
          "y": 239.5
        },
        {
          "x": 336.7,
          "y": 230.1
        },
        {
          "x": 341.7,
          "y": 233.7
        },
        {
          "x": 346.7,
          "y": 253.1
        },
        {
          "x": 351.8,
          "y": 244.1
        },
        {
          "x": 356.8,
          "y": 227.5
        },
        {
          "x": 361.8,
          "y": 226.3
        },
        {
          "x": 366.8,
          "y": 233.4
        },
        {
          "x": 371.9,
          "y": 225.4
        },
        {
          "x": 376.9,
          "y": 201.3
        },
        {
          "x": 381.9,
          "y": 210.8
        },
        {
          "x": 386.9,
          "y": 214.1
        },
        {
          "x": 392.0,
          "y": 221.6
        },
        {
          "x": 397.0,
          "y": 218.9
        },
        {
          "x": 402.0,
          "y": 217.0
        },
        {
          "x": 407.0,
          "y": 209.5
        },
        {
          "x": 412.1,
          "y": 213.2
        },
        {
          "x": 417.1,
          "y": 207.5
        },
        {
          "x": 422.1,
          "y": 181.6
        },
        {
          "x": 427.1,
          "y": 198.1
        },
        {
          "x": 432.2,
          "y": 200.7
        },
        {
          "x": 437.2,
          "y": 201.7
        },
        {
          "x": 442.2,
          "y": 205.6
        },
        {
          "x": 447.2,
          "y": 207.9
        },
        {
          "x": 452.3,
          "y": 210.4
        },
        {
          "x": 457.3,
          "y": 204.1
        },
        {
          "x": 462.3,
          "y": 207.0
        },
        {
          "x": 467.3,
          "y": 205.1
        },
        {
          "x": 472.4,
          "y": 205.0
        },
        {
          "x": 477.4,
          "y": 194.5
        },
        {
          "x": 482.4,
          "y": 220.0
        },
        {
          "x": 487.4,
          "y": 212.3
        },
        {
          "x": 492.5,
          "y": 229.0
        },
        {
          "x": 497.5,
          "y": 237.2
        },
        {
          "x": 502.5,
          "y": 237.7
        },
        {
          "x": 507.5,
          "y": 250.5
        },
        {
          "x": 512.6,
          "y": 244.9
        },
        {
          "x": 517.6,
          "y": 241.4
        },
        {
          "x": 522.6,
          "y": 229.9
        },
        {
          "x": 527.6,
          "y": 217.3
        },
        {
          "x": 532.7,
          "y": 230.3
        },
        {
          "x": 537.7,
          "y": 204.9
        },
        {
          "x": 542.7,
          "y": 201.1
        },
        {
          "x": 547.7,
          "y": 193.2
        },
        {
          "x": 552.8,
          "y": 201.9
        },
        {
          "x": 557.8,
          "y": 212.8
        },
        {
          "x": 562.8,
          "y": 200.5
        },
        {
          "x": 567.8,
          "y": 195.1
        },
        {
          "x": 572.9,
          "y": 214.4
        },
        {
          "x": 577.9,
          "y": 204.9
        },
        {
          "x": 582.9,
          "y": 198.6
        },
        {
          "x": 587.9,
          "y": 221.0
        },
        {
          "x": 593.0,
          "y": 246.9
        },
        {
          "x": 598.0,
          "y": 251.4
        },
        {
          "x": 603.0,
          "y": 259.4
        },
        {
          "x": 608.0,
          "y": 255.8
        },
        {
          "x": 613.1,
          "y": 239.4
        },
        {
          "x": 618.1,
          "y": 220.1
        },
        {
          "x": 623.1,
          "y": 228.1
        },
        {
          "x": 628.1,
          "y": 239.8
        },
        {
          "x": 633.2,
          "y": 221.1
        },
        {
          "x": 638.2,
          "y": 221.6
        },
        {
          "x": 643.2,
          "y": 226.7
        },
        {
          "x": 648.2,
          "y": 207.6
        },
        {
          "x": 653.3,
          "y": 199.0
        },
        {
          "x": 658.3,
          "y": 200.6
        },
        {
          "x": 663.3,
          "y": 187.0
        },
        {
          "x": 668.3,
          "y": 189.5
        },
        {
          "x": 673.4,
          "y": 176.8
        },
        {
          "x": 678.4,
          "y": 165.6
        },
        {
          "x": 683.4,
          "y": 161.1
        },
        {
          "x": 688.4,
          "y": 173.1
        },
        {
          "x": 693.5,
          "y": 173.7
        },
        {
          "x": 698.5,
          "y": 151.4
        },
        {
          "x": 703.5,
          "y": 135.1
        },
        {
          "x": 708.5,
          "y": 122.5
        },
        {
          "x": 713.6,
          "y": 131.5
        },
        {
          "x": 718.6,
          "y": 116.9
        },
        {
          "x": 723.6,
          "y": 124.9
        },
        {
          "x": 728.6,
          "y": 123.5
        },
        {
          "x": 733.7,
          "y": 115.5
        },
        {
          "x": 738.7,
          "y": 92.1
        },
        {
          "x": 743.7,
          "y": 99.8
        },
        {
          "x": 748.7,
          "y": 95.4
        },
        {
          "x": 753.8,
          "y": 110.9
        },
        {
          "x": 758.8,
          "y": 120.4
        },
        {
          "x": 763.8,
          "y": 107.2
        },
        {
          "x": 768.8,
          "y": 98.3
        },
        {
          "x": 773.9,
          "y": 84.5
        },
        {
          "x": 778.9,
          "y": 65.8
        },
        {
          "x": 783.9,
          "y": 41.9
        },
        {
          "x": 788.9,
          "y": 33.6
        },
        {
          "x": 794.0,
          "y": 45.4
        },
        {
          "x": 799.0,
          "y": 49.0
        },
        {
          "x": 804.0,
          "y": 56.7
        },
        {
          "x": 809.0,
          "y": 57.2
        },
        {
          "x": 814.1,
          "y": 62.4
        },
        {
          "x": 819.1,
          "y": 58.4
        },
        {
          "x": 824.1,
          "y": 66.7
        },
        {
          "x": 829.1,
          "y": 52.1
        },
        {
          "x": 834.2,
          "y": 58.5
        },
        {
          "x": 839.2,
          "y": 63.6
        },
        {
          "x": 844.2,
          "y": 77.6
        },
        {
          "x": 849.2,
          "y": 90.0
        },
        {
          "x": 854.3,
          "y": 88.0
        },
        {
          "x": 859.3,
          "y": 87.2
        },
        {
          "x": 864.3,
          "y": 92.8
        },
        {
          "x": 869.3,
          "y": 91.0
        },
        {
          "x": 874.4,
          "y": 82.4
        },
        {
          "x": 879.4,
          "y": 95.1
        },
        {
          "x": 884.4,
          "y": 108.8
        },
        {
          "x": 889.4,
          "y": 101.0
        },
        {
          "x": 894.5,
          "y": 107.5
        },
        {
          "x": 899.5,
          "y": 106.2
        },
        {
          "x": 904.5,
          "y": 100.8
        },
        {
          "x": 909.5,
          "y": 101.1
        },
        {
          "x": 914.6,
          "y": 89.5
        },
        {
          "x": 919.6,
          "y": 85.4
        },
        {
          "x": 924.6,
          "y": 76.2
        },
        {
          "x": 929.6,
          "y": 65.3
        },
        {
          "x": 934.7,
          "y": 72.5
        },
        {
          "x": 939.7,
          "y": 78.7
        },
        {
          "x": 944.7,
          "y": 66.3
        },
        {
          "x": 949.7,
          "y": 66.5
        },
        {
          "x": 954.8,
          "y": 33.1
        },
        {
          "x": 959.8,
          "y": 43.8
        },
        {
          "x": 964.8,
          "y": 63.0
        },
        {
          "x": 969.8,
          "y": 67.7
        },
        {
          "x": 974.9,
          "y": 40.8
        },
        {
          "x": 979.9,
          "y": 26.0
        },
        {
          "x": 984.9,
          "y": 34.5
        },
        {
          "x": 989.9,
          "y": 28.7
        },
        {
          "x": 995.0,
          "y": 16.1
        },
        {
          "x": 1000.0,
          "y": 20.1
        },
        {
          "x": 1000.0,
          "y": 300.0
        },
        {
          "x": 0.0,
          "y": 300.0
        }
      ]
    },
    {
      "path": "M0.0,277.7 L5.0,275.4 L10.1,269.7 L15.1,277.7 L20.1,283.9 L25.1,265.4 L30.2,274.9 L35.2,272.1 L40.2,279.3 L45.2,271.4 L50.3,261.2 L55.3,244.6 L60.3,228.3 L65.3,237.9 L70.4,243.3 L75.4,249.7 L80.4,254.1 L85.4,249.5 L90.5,249.1 L95.5,257.3 L100.5,264.3 L105.5,229.7 L110.6,245.9 L115.6,215.9 L120.6,229.2 L125.6,241.1 L130.7,244.6 L135.7,248.2 L140.7,248.6 L145.7,255.8 L150.8,259.4 L155.8,254.1 L160.8,241.5 L165.8,235.5 L170.9,221.9 L175.9,219.0 L180.9,191.6 L185.9,225.0 L191.0,228.3 L196.0,223.8 L201.0,224.5 L206.0,219.0 L211.1,213.8 L216.1,195.5 L221.1,196.0 L226.1,196.2 L231.2,207.0 L236.2,204.2 L241.2,207.6 L246.2,201.9 L251.3,204.5 L256.3,199.2 L261.3,204.2 L266.3,218.5 L271.4,225.2 L276.4,232.4 L281.4,219.4 L286.4,220.7 L291.5,215.5 L296.5,202.5 L301.5,194.7 L306.5,196.6 L311.6,192.3 L316.6,218.9 L321.6,209.0 L326.6,218.0 L331.7,239.5 L336.7,230.1 L341.7,233.7 L346.7,253.1 L351.8,244.1 L356.8,227.5 L361.8,226.3 L366.8,233.4 L371.9,225.4 L376.9,201.3 L381.9,210.8 L386.9,214.1 L392.0,221.6 L397.0,218.9 L402.0,217.0 L407.0,209.5 L412.1,213.2 L417.1,207.5 L422.1,181.6 L427.1,198.1 L432.2,200.7 L437.2,201.7 L442.2,205.6 L447.2,207.9 L452.3,210.4 L457.3,204.1 L462.3,207.0 L467.3,205.1 L472.4,205.0 L477.4,194.5 L482.4,220.0 L487.4,212.3 L492.5,229.0 L497.5,237.2 L502.5,237.7 L507.5,250.5 L512.6,244.9 L517.6,241.4 L522.6,229.9 L527.6,217.3 L532.7,230.3 L537.7,204.9 L542.7,201.1 L547.7,193.2 L552.8,201.9 L557.8,212.8 L562.8,200.5 L567.8,195.1 L572.9,214.4 L577.9,204.9 L582.9,198.6 L587.9,221.0 L593.0,246.9 L598.0,251.4 L603.0,259.4 L608.0,255.8 L613.1,239.4 L618.1,220.1 L623.1,228.1 L628.1,239.8 L633.2,221.1 L638.2,221.6 L643.2,226.7 L648.2,207.6 L653.3,199.0 L658.3,200.6 L663.3,187.0 L668.3,189.5 L673.4,176.8 L678.4,165.6 L683.4,161.1 L688.4,173.1 L693.5,173.7 L698.5,151.4 L703.5,135.1 L708.5,122.5 L713.6,131.5 L718.6,116.9 L723.6,124.9 L728.6,123.5 L733.7,115.5 L738.7,92.1 L743.7,99.8 L748.7,95.4 L753.8,110.9 L758.8,120.4 L763.8,107.2 L768.8,98.3 L773.9,84.5 L778.9,65.8 L783.9,41.9 L788.9,33.6 L794.0,45.4 L799.0,49.0 L804.0,56.7 L809.0,57.2 L814.1,62.4 L819.1,58.4 L824.1,66.7 L829.1,52.1 L834.2,58.5 L839.2,63.6 L844.2,77.6 L849.2,90.0 L854.3,88.0 L859.3,87.2 L864.3,92.8 L869.3,91.0 L874.4,82.4 L879.4,95.1 L884.4,108.8 L889.4,101.0 L894.5,107.5 L899.5,106.2 L904.5,100.8 L909.5,101.1 L914.6,89.5 L919.6,85.4 L924.6,76.2 L929.6,65.3 L934.7,72.5 L939.7,78.7 L944.7,66.3 L949.7,66.5 L954.8,33.1 L959.8,43.8 L964.8,63.0 L969.8,67.7 L974.9,40.8 L979.9,26.0 L984.9,34.5 L989.9,28.7 L995.0,16.1 L1000.0,20.1",
      "points": [
        {
          "x": 0.0,
          "y": 277.7
        },
        {
          "x": 5.0,
          "y": 275.4
        },
        {
          "x": 10.1,
          "y": 269.7
        },
        {
          "x": 15.1,
          "y": 277.7
        },
        {
          "x": 20.1,
          "y": 283.9
        },
        {
          "x": 25.1,
          "y": 265.4
        },
        {
          "x": 30.2,
          "y": 274.9
        },
        {
          "x": 35.2,
          "y": 272.1
        },
        {
          "x": 40.2,
          "y": 279.3
        },
        {
          "x": 45.2,
          "y": 271.4
        },
        {
          "x": 50.3,
          "y": 261.2
        },
        {
          "x": 55.3,
          "y": 244.6
        },
        {
          "x": 60.3,
          "y": 228.3
        },
        {
          "x": 65.3,
          "y": 237.9
        },
        {
          "x": 70.4,
          "y": 243.3
        },
        {
          "x": 75.4,
          "y": 249.7
        },
        {
          "x": 80.4,
          "y": 254.1
        },
        {
          "x": 85.4,
          "y": 249.5
        },
        {
          "x": 90.5,
          "y": 249.1
        },
        {
          "x": 95.5,
          "y": 257.3
        },
        {
          "x": 100.5,
          "y": 264.3
        },
        {
          "x": 105.5,
          "y": 229.7
        },
        {
          "x": 110.6,
          "y": 245.9
        },
        {
          "x": 115.6,
          "y": 215.9
        },
        {
          "x": 120.6,
          "y": 229.2
        },
        {
          "x": 125.6,
          "y": 241.1
        },
        {
          "x": 130.7,
          "y": 244.6
        },
        {
          "x": 135.7,
          "y": 248.2
        },
        {
          "x": 140.7,
          "y": 248.6
        },
        {
          "x": 145.7,
          "y": 255.8
        },
        {
          "x": 150.8,
          "y": 259.4
        },
        {
          "x": 155.8,
          "y": 254.1
        },
        {
          "x": 160.8,
          "y": 241.5
        },
        {
          "x": 165.8,
          "y": 235.5
        },
        {
          "x": 170.9,
          "y": 221.9
        },
        {
          "x": 175.9,
          "y": 219.0
        },
        {
          "x": 180.9,
          "y": 191.6
        },
        {
          "x": 185.9,
          "y": 225.0
        },
        {
          "x": 191.0,
          "y": 228.3
        },
        {
          "x": 196.0,
          "y": 223.8
        },
        {
          "x": 201.0,
          "y": 224.5
        },
        {
          "x": 206.0,
          "y": 219.0
        },
        {
          "x": 211.1,
          "y": 213.8
        },
        {
          "x": 216.1,
          "y": 195.5
        },
        {
          "x": 221.1,
          "y": 196.0
        },
        {
          "x": 226.1,
          "y": 196.2
        },
        {
          "x": 231.2,
          "y": 207.0
        },
        {
          "x": 236.2,
          "y": 204.2
        },
        {
          "x": 241.2,
          "y": 207.6
        },
        {
          "x": 246.2,
          "y": 201.9
        },
        {
          "x": 251.3,
          "y": 204.5
        },
        {
          "x": 256.3,
          "y": 199.2
        },
        {
          "x": 261.3,
          "y": 204.2
        },
        {
          "x": 266.3,
          "y": 218.5
        },
        {
          "x": 271.4,
          "y": 225.2
        },
        {
          "x": 276.4,
          "y": 232.4
        },
        {
          "x": 281.4,
          "y": 219.4
        },
        {
          "x": 286.4,
          "y": 220.7
        },
        {
          "x": 291.5,
          "y": 215.5
        },
        {
          "x": 296.5,
          "y": 202.5
        },
        {
          "x": 301.5,
          "y": 194.7
        },
        {
          "x": 306.5,
          "y": 196.6
        },
        {
          "x": 311.6,
          "y": 192.3
        },
        {
          "x": 316.6,
          "y": 218.9
        },
        {
          "x": 321.6,
          "y": 209.0
        },
        {
          "x": 326.6,
          "y": 218.0
        },
        {
          "x": 331.7,
          "y": 239.5
        },
        {
          "x": 336.7,
          "y": 230.1
        },
        {
          "x": 341.7,
          "y": 233.7
        },
        {
          "x": 346.7,
          "y": 253.1
        },
        {
          "x": 351.8,
          "y": 244.1
        },
        {
          "x": 356.8,
          "y": 227.5
        },
        {
          "x": 361.8,
          "y": 226.3
        },
        {
          "x": 366.8,
          "y": 233.4
        },
        {
          "x": 371.9,
          "y": 225.4
        },
        {
          "x": 376.9,
          "y": 201.3
        },
        {
          "x": 381.9,
          "y": 210.8
        },
        {
          "x": 386.9,
          "y": 214.1
        },
        {
          "x": 392.0,
          "y": 221.6
        },
        {
          "x": 397.0,
          "y": 218.9
        },
        {
          "x": 402.0,
          "y": 217.0
        },
        {
          "x": 407.0,
          "y": 209.5
        },
        {
          "x": 412.1,
          "y": 213.2
        },
        {
          "x": 417.1,
          "y": 207.5
        },
        {
          "x": 422.1,
          "y": 181.6
        },
        {
          "x": 427.1,
          "y": 198.1
        },
        {
          "x": 432.2,
          "y": 200.7
        },
        {
          "x": 437.2,
          "y": 201.7
        },
        {
          "x": 442.2,
          "y": 205.6
        },
        {
          "x": 447.2,
          "y": 207.9
        },
        {
          "x": 452.3,
          "y": 210.4
        },
        {
          "x": 457.3,
          "y": 204.1
        },
        {
          "x": 462.3,
          "y": 207.0
        },
        {
          "x": 467.3,
          "y": 205.1
        },
        {
          "x": 472.4,
          "y": 205.0
        },
        {
          "x": 477.4,
          "y": 194.5
        },
        {
          "x": 482.4,
          "y": 220.0
        },
        {
          "x": 487.4,
          "y": 212.3
        },
        {
          "x": 492.5,
          "y": 229.0
        },
        {
          "x": 497.5,
          "y": 237.2
        },
        {
          "x": 502.5,
          "y": 237.7
        },
        {
          "x": 507.5,
          "y": 250.5
        },
        {
          "x": 512.6,
          "y": 244.9
        },
        {
          "x": 517.6,
          "y": 241.4
        },
        {
          "x": 522.6,
          "y": 229.9
        },
        {
          "x": 527.6,
          "y": 217.3
        },
        {
          "x": 532.7,
          "y": 230.3
        },
        {
          "x": 537.7,
          "y": 204.9
        },
        {
          "x": 542.7,
          "y": 201.1
        },
        {
          "x": 547.7,
          "y": 193.2
        },
        {
          "x": 552.8,
          "y": 201.9
        },
        {
          "x": 557.8,
          "y": 212.8
        },
        {
          "x": 562.8,
          "y": 200.5
        },
        {
          "x": 567.8,
          "y": 195.1
        },
        {
          "x": 572.9,
          "y": 214.4
        },
        {
          "x": 577.9,
          "y": 204.9
        },
        {
          "x": 582.9,
          "y": 198.6
        },
        {
          "x": 587.9,
          "y": 221.0
        },
        {
          "x": 593.0,
          "y": 246.9
        },
        {
          "x": 598.0,
          "y": 251.4
        },
        {
          "x": 603.0,
          "y": 259.4
        },
        {
          "x": 608.0,
          "y": 255.8
        },
        {
          "x": 613.1,
          "y": 239.4
        },
        {
          "x": 618.1,
          "y": 220.1
        },
        {
          "x": 623.1,
          "y": 228.1
        },
        {
          "x": 628.1,
          "y": 239.8
        },
        {
          "x": 633.2,
          "y": 221.1
        },
        {
          "x": 638.2,
          "y": 221.6
        },
        {
          "x": 643.2,
          "y": 226.7
        },
        {
          "x": 648.2,
          "y": 207.6
        },
        {
          "x": 653.3,
          "y": 199.0
        },
        {
          "x": 658.3,
          "y": 200.6
        },
        {
          "x": 663.3,
          "y": 187.0
        },
        {
          "x": 668.3,
          "y": 189.5
        },
        {
          "x": 673.4,
          "y": 176.8
        },
        {
          "x": 678.4,
          "y": 165.6
        },
        {
          "x": 683.4,
          "y": 161.1
        },
        {
          "x": 688.4,
          "y": 173.1
        },
        {
          "x": 693.5,
          "y": 173.7
        },
        {
          "x": 698.5,
          "y": 151.4
        },
        {
          "x": 703.5,
          "y": 135.1
        },
        {
          "x": 708.5,
          "y": 122.5
        },
        {
          "x": 713.6,
          "y": 131.5
        },
        {
          "x": 718.6,
          "y": 116.9
        },
        {
          "x": 723.6,
          "y": 124.9
        },
        {
          "x": 728.6,
          "y": 123.5
        },
        {
          "x": 733.7,
          "y": 115.5
        },
        {
          "x": 738.7,
          "y": 92.1
        },
        {
          "x": 743.7,
          "y": 99.8
        },
        {
          "x": 748.7,
          "y": 95.4
        },
        {
          "x": 753.8,
          "y": 110.9
        },
        {
          "x": 758.8,
          "y": 120.4
        },
        {
          "x": 763.8,
          "y": 107.2
        },
        {
          "x": 768.8,
          "y": 98.3
        },
        {
          "x": 773.9,
          "y": 84.5
        },
        {
          "x": 778.9,
          "y": 65.8
        },
        {
          "x": 783.9,
          "y": 41.9
        },
        {
          "x": 788.9,
          "y": 33.6
        },
        {
          "x": 794.0,
          "y": 45.4
        },
        {
          "x": 799.0,
          "y": 49.0
        },
        {
          "x": 804.0,
          "y": 56.7
        },
        {
          "x": 809.0,
          "y": 57.2
        },
        {
          "x": 814.1,
          "y": 62.4
        },
        {
          "x": 819.1,
          "y": 58.4
        },
        {
          "x": 824.1,
          "y": 66.7
        },
        {
          "x": 829.1,
          "y": 52.1
        },
        {
          "x": 834.2,
          "y": 58.5
        },
        {
          "x": 839.2,
          "y": 63.6
        },
        {
          "x": 844.2,
          "y": 77.6
        },
        {
          "x": 849.2,
          "y": 90.0
        },
        {
          "x": 854.3,
          "y": 88.0
        },
        {
          "x": 859.3,
          "y": 87.2
        },
        {
          "x": 864.3,
          "y": 92.8
        },
        {
          "x": 869.3,
          "y": 91.0
        },
        {
          "x": 874.4,
          "y": 82.4
        },
        {
          "x": 879.4,
          "y": 95.1
        },
        {
          "x": 884.4,
          "y": 108.8
        },
        {
          "x": 889.4,
          "y": 101.0
        },
        {
          "x": 894.5,
          "y": 107.5
        },
        {
          "x": 899.5,
          "y": 106.2
        },
        {
          "x": 904.5,
          "y": 100.8
        },
        {
          "x": 909.5,
          "y": 101.1
        },
        {
          "x": 914.6,
          "y": 89.5
        },
        {
          "x": 919.6,
          "y": 85.4
        },
        {
          "x": 924.6,
          "y": 76.2
        },
        {
          "x": 929.6,
          "y": 65.3
        },
        {
          "x": 934.7,
          "y": 72.5
        },
        {
          "x": 939.7,
          "y": 78.7
        },
        {
          "x": 944.7,
          "y": 66.3
        },
        {
          "x": 949.7,
          "y": 66.5
        },
        {
          "x": 954.8,
          "y": 33.1
        },
        {
          "x": 959.8,
          "y": 43.8
        },
        {
          "x": 964.8,
          "y": 63.0
        },
        {
          "x": 969.8,
          "y": 67.7
        },
        {
          "x": 974.9,
          "y": 40.8
        },
        {
          "x": 979.9,
          "y": 26.0
        },
        {
          "x": 984.9,
          "y": 34.5
        },
        {
          "x": 989.9,
          "y": 28.7
        },
        {
          "x": 995.0,
          "y": 16.1
        },
        {
          "x": 1000.0,
          "y": 20.1
        }
      ]
    }
  ]
} satisfies { source: "synthetic"; accountId: string; copy: Record<string,string>; tables: Record<string,AccountTableData>; series: {path:string;points:{x:number;y:number}[]}[] };
export type PortfolioData = typeof fixture;
export interface PortfolioDataSource {
  getPortfolio(accountId: string): Promise<PortfolioData>;
  
}
const mock: PortfolioDataSource = {
  async getPortfolio() { return fixture; },
};
export function getPortfolioSource(): PortfolioDataSource {
  if (process.env.VITE_DATA_SOURCE === "api") throw new Error("Portfolio API source is not configured");
  return mock;
}
