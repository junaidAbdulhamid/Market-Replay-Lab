"use client";

import { useState } from "react";

export function MarketDataBreadcrumb() {
  return <div className={"crumb"}>
    <span>{"Research"}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <span>{"Market Data"}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <b>{"AAPL"}</b>
  </div>;
}

export function MarketDataLinks({ active = "market-data" }: { active?: "market-data" | "strategy-studio" | "backtesting" }) {
  return <>
  <a className={active === "market-data" ? "ni on" : "ni "} href={"/market-data"}>
    <span>{"Market Data"}</span>
    <span className={"kbd"}>{"G D"}</span>
  </a>
  <a className={active === "strategy-studio" ? "ni on" : "ni "} href={"/strategy-studio"}>
    <span>{"Strategy Studio"}</span>
    <span className={"kbd"}>{"G S"}</span>
  </a>
  <a className={active === "backtesting" ? "ni on" : "ni "} href={"/backtesting"}>
    <span>{"Backtesting"}</span>
    <span className={"kbd"}>{"G B"}</span>
  </a>
  <a className={"ni "} href={"/analytics"}>
    <span>{"Analytics"}</span>
    <span className={"kbd"}>{"G A"}</span>
  </a>
  <a className={"ni "} href={"/experiments"}>
    <span>{"Experiments"}</span>
    <span className={"kbd"}>{"G E"}</span>
  </a>
  <a className={"ni "} href={"/optimization"}>
    <span>{"Optimization"}</span>
    <span className={"kbd"}>{"G P"}</span>
  </a>
  </>;
}

export function MarketDataPanels() {
  const [tab, setTab] = useState<"tr" | "qu" | "oh" | "di" | "dq">("tr");
  return <main className={"main"}>
    <div className={"g1"} style={{"flex": "1", "gridTemplateColumns": "238px 1fr 252px", "gridTemplateRows": "1fr 232px"}}>
      <div style={{"gridRow": "1/3", "display": "flex", "minHeight": "0"}}>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{"Watchlist"}</span>
            <span className={"mt"}>{"16"}</span>
            <span className={"sp"} />
            <button className={"ib"} style={{"width": "22px", "height": "22px"}} aria-label={"Add symbol"}>
              <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M12 5v14M5 12h14"} />
              </svg>
            </button>
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"padding": "6px 8px", "borderBottom": "1px solid #282D35"}}>
              <div className={"in"} style={{"width": "100%", "display": "flex", "alignItems": "center", "gap": "6px", "color": "#7A8391"}}>
                <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <circle cx={"11"} cy={"11"} r={"6"} />
                  <path d={"m20 20-4.2-4.2"} />
                </svg>
                {" Filter symbols…"}
              </div>
            </div>
            <div className={"gt h"} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <span>{"Symbol"}</span>
              <span className={"r"}>{"Last"}</span>
              <span className={"r"}>{"Chg %"}</span>
              <span className={"r"}>{"Data"}</span>
            </div>
            <div className={"gt on"} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"AAPL"}</b>
              <span className={"mono r"}>{"214.32"}</span>
              <span className={"mono r pos"}>{"+0.41%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"L1"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"MSFT"}</b>
              <span className={"mono r"}>{"423.77"}</span>
              <span className={"mono r pos"}>{"+0.63%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"L1"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"NVDA"}</b>
              <span className={"mono r"}>{"130.48"}</span>
              <span className={"mono r neg"}>{"-0.42%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"L1"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"AMZN"}</b>
              <span className={"mono r"}>{"187.05"}</span>
              <span className={"mono r pos"}>{"+0.18%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"L1"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"GOOGL"}</b>
              <span className={"mono r"}>{"178.91"}</span>
              <span className={"mono r neg"}>{"-0.09%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"L1"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"META"}</b>
              <span className={"mono r"}>{"512.40"}</span>
              <span className={"mono r pos"}>{"+1.12%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"L1"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"TSLA"}</b>
              <span className={"mono r"}>{"248.66"}</span>
              <span className={"mono r neg"}>{"-1.31%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"L1"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"AMD"}</b>
              <span className={"mono r"}>{"162.30"}</span>
              <span className={"mono r pos"}>{"+0.77%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"L1"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"JPM"}</b>
              <span className={"mono r"}>{"201.18"}</span>
              <span className={"mono r pos"}>{"+0.22%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"L1"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"SPY"}</b>
              <span className={"mono r"}>{"561.12"}</span>
              <span className={"mono r neg"}>{"-0.21%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"L1+DEPTH"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"QQQ"}</b>
              <span className={"mono r"}>{"488.01"}</span>
              <span className={"mono r neg"}>{"-0.36%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"L1"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"IWM"}</b>
              <span className={"mono r"}>{"211.44"}</span>
              <span className={"mono r pos"}>{"+0.09%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"L1"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"GLD"}</b>
              <span className={"mono r"}>{"218.72"}</span>
              <span className={"mono r pos"}>{"+0.31%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"OHLCV"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"TLT"}</b>
              <span className={"mono r"}>{"92.15"}</span>
              <span className={"mono r neg"}>{"-0.12%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag hist"}>{"OHLCV"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"SYN-GBM1"}</b>
              <span className={"mono r"}>{"100.00"}</span>
              <span className={"mono r "}>{"+0.00%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag syn"}>{"SYN"}</span>
              </span>
            </div>
            <div className={"gt "} style={{"gridTemplateColumns": "62px 1fr 52px 62px"}}>
              <b>{"BTC-USD"}</b>
              <span className={"mono r"}>{"61,240.50"}</span>
              <span className={"mono r pos"}>{"+0.84%"}</span>
              <span style={{"justifySelf": "end"}}>
                <span className={"tag dly"}>{"DLY"}</span>
              </span>
            </div>
          </div>
        </section>
      </div>
      <div style={{"flex": "1", "minHeight": "0", "display": "flex", "flexDirection": "column", "background": "#13161B"}}>
        <div className={"tb"}>
          <b>{"AAPL"}</b>
          <span className={"mut"}>{"Apple Inc · XNAS"}</span>
          <span className={"tag hist"}>{"HISTORICAL"}</span>
          <span className={"mono mut xs"}>{"us_eq_l1@v14"}</span>
          <i className={"vsep"} style={{"margin": "0 4px"}} />
          <span className={"btn sm gh"}>{"1s"}</span>
          <span className={"btn sm on"}>{"1m"}</span>
          <span className={"btn sm gh"}>{"5m"}</span>
          <span className={"btn sm gh"}>{"15m"}</span>
          <span className={"btn sm gh"}>{"1h"}</span>
          <span className={"btn sm gh"}>{"1D"}</span>
          <i className={"vsep"} style={{"margin": "0 4px"}} />
          <span className={"btn sm"}>
            <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M4 5h16l-6 8v6l-4-2v-4z"} />
            </svg>
            {"Indicators · SMA 20 · SMA 50 · VWAP"}
          </span>
          <span className={"sp"} style={{"flex": "1"}} />
          <span className={"sel mono"} style={{"height": "22px"}}>{"2026-07-06 09:30 → 15:55"}</span>
          <span className={"btn sm gh"}>{"Zoom −"}</span>
          <span className={"btn sm gh"}>{"Fit"}</span>
        </div>
        <div style={{"flex": "1", "minHeight": "0", "padding": "4px 6px 0"}}>
          <div className={"chart"} style={{"height": "100%"}}>
            <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.6613333333333319 - 6px)"}}>{"207.88"}</span>
            <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.4960000000000007 - 6px)"}}>{"209.20"}</span>
            <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.33066666666666594 - 6px)"}}>{"210.52"}</span>
            <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.16533333333333478 - 6px)"}}>{"211.84"}</span>
            <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0)", "transform": "translateX(-0%)"}}>{"09:30"}</span>
            <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.25)", "transform": "translateX(-50%)"}}>{"11:00"}</span>
            <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.5)", "transform": "translateX(-50%)"}}>{"12:30"}</span>
            <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.75)", "transform": "translateX(-50%)"}}>{"14:00"}</span>
            <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 1)", "transform": "translateX(-100%)"}}>{"15:55"}</span>
            <div className={"plot"} style={{"left": "0", "right": "46px", "top": "6px", "bottom": "16px"}}>
              <svg viewBox={"0 0 1000 300"} preserveAspectRatio={"none"}>
                <line x1={"0"} x2={"1000"} y1={"60.0"} y2={"60.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line x1={"0"} x2={"1000"} y1={"120.0"} y2={"120.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line x1={"0"} x2={"1000"} y1={"180.0"} y2={"180.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line x1={"0"} x2={"1000"} y1={"240.0"} y2={"240.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line y1={"0"} y2={"300"} x1={"200.0"} x2={"200.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line y1={"0"} y2={"300"} x1={"400.0"} x2={"400.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line y1={"0"} y2={"300"} x1={"600.0"} x2={"600.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line y1={"0"} y2={"300"} x1={"800.0"} x2={"800.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                <line x1={"5.6"} x2={"5.6"} y1={"32.7"} y2={"39.9"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"2.0"} y={"35.9"} width={"7.1"} height={"2.5"} fill={"#E06C75"} />
                <rect x={"2.0"} y={"282.5"} width={"7.1"} height={"17.5"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"16.7"} x2={"16.7"} y1={"36.9"} y2={"43.3"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"13.1"} y={"38.4"} width={"7.1"} height={"3.2"} fill={"#E06C75"} />
                <rect x={"13.1"} y={"282.6"} width={"7.1"} height={"17.4"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"27.8"} x2={"27.8"} y1={"26.0"} y2={"44.2"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"24.2"} y={"27.6"} width={"7.1"} height={"14.0"} fill={"#34B88A"} />
                <rect x={"24.2"} y={"279.1"} width={"7.1"} height={"20.9"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"38.9"} x2={"38.9"} y1={"22.9"} y2={"30.5"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"35.3"} y={"24.4"} width={"7.1"} height={"3.2"} fill={"#34B88A"} />
                <rect x={"35.3"} y={"287.9"} width={"7.1"} height={"12.1"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"50.0"} x2={"50.0"} y1={"13.3"} y2={"50.9"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"46.4"} y={"24.4"} width={"7.1"} height={"20.8"} fill={"#E06C75"} />
                <rect x={"46.4"} y={"260.4"} width={"7.1"} height={"39.6"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"61.1"} x2={"61.1"} y1={"33.2"} y2={"54.1"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"57.6"} y={"45.3"} width={"7.1"} height={"5.2"} fill={"#E06C75"} />
                <rect x={"57.6"} y={"285.9"} width={"7.1"} height={"14.1"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"72.2"} x2={"72.2"} y1={"43.2"} y2={"54.7"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"68.7"} y={"45.7"} width={"7.1"} height={"4.7"} fill={"#34B88A"} />
                <rect x={"68.7"} y={"288.2"} width={"7.1"} height={"11.8"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"83.3"} x2={"83.3"} y1={"15.1"} y2={"50.2"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"79.8"} y={"23.0"} width={"7.1"} height={"22.7"} fill={"#34B88A"} />
                <rect x={"79.8"} y={"276.5"} width={"7.1"} height={"23.5"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"94.4"} x2={"94.4"} y1={"22.3"} y2={"30.6"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"90.9"} y={"23.0"} width={"7.1"} height={"3.6"} fill={"#E06C75"} />
                <rect x={"90.9"} y={"279.2"} width={"7.1"} height={"20.8"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"105.6"} x2={"105.6"} y1={"17.6"} y2={"29.0"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"102.0"} y={"22.6"} width={"7.1"} height={"4.0"} fill={"#34B88A"} />
                <rect x={"102.0"} y={"280.8"} width={"7.1"} height={"19.2"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"116.7"} x2={"116.7"} y1={"21.1"} y2={"34.9"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"113.1"} y={"22.6"} width={"7.1"} height={"9.5"} fill={"#E06C75"} />
                <rect x={"113.1"} y={"285.2"} width={"7.1"} height={"14.8"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"127.8"} x2={"127.8"} y1={"25.2"} y2={"53.9"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"124.2"} y={"32.2"} width={"7.1"} height={"18.2"} fill={"#E06C75"} />
                <rect x={"124.2"} y={"265.1"} width={"7.1"} height={"34.9"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"138.9"} x2={"138.9"} y1={"45.2"} y2={"54.1"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"135.3"} y={"50.4"} width={"7.1"} height={"1.0"} fill={"#E06C75"} />
                <rect x={"135.3"} y={"285.6"} width={"7.1"} height={"14.4"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"150.0"} x2={"150.0"} y1={"50.8"} y2={"54.6"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"146.4"} y={"51.0"} width={"7.1"} height={"1.0"} fill={"#34B88A"} />
                <rect x={"146.4"} y={"284.6"} width={"7.1"} height={"15.4"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"161.1"} x2={"161.1"} y1={"29.5"} y2={"51.7"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"157.6"} y={"31.8"} width={"7.1"} height={"19.2"} fill={"#34B88A"} />
                <rect x={"157.6"} y={"264.3"} width={"7.1"} height={"35.7"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"172.2"} x2={"172.2"} y1={"28.0"} y2={"56.7"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"168.7"} y={"31.8"} width={"7.1"} height={"15.8"} fill={"#E06C75"} />
                <rect x={"168.7"} y={"274.0"} width={"7.1"} height={"26.0"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"183.3"} x2={"183.3"} y1={"44.2"} y2={"67.3"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"179.8"} y={"47.6"} width={"7.1"} height={"11.5"} fill={"#E06C75"} />
                <rect x={"179.8"} y={"279.1"} width={"7.1"} height={"20.9"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"194.4"} x2={"194.4"} y1={"58.0"} y2={"86.1"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"190.9"} y={"59.1"} width={"7.1"} height={"25.1"} fill={"#E06C75"} />
                <rect x={"190.9"} y={"265.4"} width={"7.1"} height={"34.6"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"205.6"} x2={"205.6"} y1={"68.2"} y2={"109.8"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"202.0"} y={"84.2"} width={"7.1"} height={"23.3"} fill={"#E06C75"} />
                <rect x={"202.0"} y={"275.8"} width={"7.1"} height={"24.2"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"216.7"} x2={"216.7"} y1={"106.9"} y2={"117.2"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"213.1"} y={"107.5"} width={"7.1"} height={"8.5"} fill={"#E06C75"} />
                <rect x={"213.1"} y={"280.9"} width={"7.1"} height={"19.1"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"227.8"} x2={"227.8"} y1={"109.4"} y2={"126.1"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"224.2"} y={"112.2"} width={"7.1"} height={"3.9"} fill={"#34B88A"} />
                <rect x={"224.2"} y={"289.4"} width={"7.1"} height={"10.6"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"238.9"} x2={"238.9"} y1={"103.5"} y2={"118.5"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"235.3"} y={"103.6"} width={"7.1"} height={"8.6"} fill={"#34B88A"} />
                <rect x={"235.3"} y={"272.0"} width={"7.1"} height={"28.0"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"250.0"} x2={"250.0"} y1={"87.3"} y2={"116.0"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"246.4"} y={"90.7"} width={"7.1"} height={"12.9"} fill={"#34B88A"} />
                <rect x={"246.4"} y={"270.2"} width={"7.1"} height={"29.8"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"261.1"} x2={"261.1"} y1={"87.3"} y2={"101.8"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"257.6"} y={"90.7"} width={"7.1"} height={"7.2"} fill={"#E06C75"} />
                <rect x={"257.6"} y={"282.5"} width={"7.1"} height={"17.5"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"272.2"} x2={"272.2"} y1={"87.7"} y2={"117.2"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"268.7"} y={"97.9"} width={"7.1"} height={"15.8"} fill={"#E06C75"} />
                <rect x={"268.7"} y={"284.5"} width={"7.1"} height={"15.5"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"283.3"} x2={"283.3"} y1={"113.2"} y2={"119.4"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"279.8"} y={"113.7"} width={"7.1"} height={"1.1"} fill={"#E06C75"} />
                <rect x={"279.8"} y={"284.1"} width={"7.1"} height={"15.9"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"294.4"} x2={"294.4"} y1={"112.2"} y2={"129.0"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"290.9"} y={"114.8"} width={"7.1"} height={"7.6"} fill={"#E06C75"} />
                <rect x={"290.9"} y={"283.3"} width={"7.1"} height={"16.7"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"305.6"} x2={"305.6"} y1={"107.0"} y2={"128.7"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"302.0"} y={"121.3"} width={"7.1"} height={"1.1"} fill={"#34B88A"} />
                <rect x={"302.0"} y={"280.5"} width={"7.1"} height={"19.5"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"316.7"} x2={"316.7"} y1={"120.4"} y2={"138.9"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"313.1"} y={"121.3"} width={"7.1"} height={"16.6"} fill={"#E06C75"} />
                <rect x={"313.1"} y={"265.4"} width={"7.1"} height={"34.6"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"327.8"} x2={"327.8"} y1={"135.5"} y2={"153.5"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"324.2"} y={"137.9"} width={"7.1"} height={"3.0"} fill={"#E06C75"} />
                <rect x={"324.2"} y={"277.4"} width={"7.1"} height={"22.6"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"338.9"} x2={"338.9"} y1={"136.9"} y2={"157.1"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"335.3"} y={"140.9"} width={"7.1"} height={"9.1"} fill={"#E06C75"} />
                <rect x={"335.3"} y={"289.3"} width={"7.1"} height={"10.7"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"350.0"} x2={"350.0"} y1={"134.5"} y2={"151.8"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"346.4"} y={"138.4"} width={"7.1"} height={"11.6"} fill={"#34B88A"} />
                <rect x={"346.4"} y={"286.3"} width={"7.1"} height={"13.7"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"361.1"} x2={"361.1"} y1={"136.7"} y2={"143.5"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"357.6"} y={"138.4"} width={"7.1"} height={"1.4"} fill={"#E06C75"} />
                <rect x={"357.6"} y={"290.7"} width={"7.1"} height={"9.3"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"372.2"} x2={"372.2"} y1={"138.1"} y2={"140.9"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"368.7"} y={"139.1"} width={"7.1"} height={"1.0"} fill={"#34B88A"} />
                <rect x={"368.7"} y={"277.6"} width={"7.1"} height={"22.4"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"383.3"} x2={"383.3"} y1={"136.7"} y2={"143.8"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"379.8"} y={"139.1"} width={"7.1"} height={"4.6"} fill={"#E06C75"} />
                <rect x={"379.8"} y={"284.7"} width={"7.1"} height={"15.3"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"394.4"} x2={"394.4"} y1={"122.5"} y2={"152.2"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"390.9"} y={"131.2"} width={"7.1"} height={"12.4"} fill={"#34B88A"} />
                <rect x={"390.9"} y={"266.3"} width={"7.1"} height={"33.7"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"405.6"} x2={"405.6"} y1={"129.7"} y2={"147.1"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"402.0"} y={"131.2"} width={"7.1"} height={"13.4"} fill={"#E06C75"} />
                <rect x={"402.0"} y={"281.3"} width={"7.1"} height={"18.7"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"416.7"} x2={"416.7"} y1={"139.7"} y2={"156.4"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"413.1"} y={"140.8"} width={"7.1"} height={"3.8"} fill={"#34B88A"} />
                <rect x={"413.1"} y={"288.9"} width={"7.1"} height={"11.1"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"427.8"} x2={"427.8"} y1={"107.2"} y2={"144.3"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"424.2"} y={"109.4"} width={"7.1"} height={"31.4"} fill={"#34B88A"} />
                <rect x={"424.2"} y={"266.7"} width={"7.1"} height={"33.3"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"438.9"} x2={"438.9"} y1={"101.8"} y2={"111.2"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"435.3"} y={"109.4"} width={"7.1"} height={"1.0"} fill={"#E06C75"} />
                <rect x={"435.3"} y={"276.1"} width={"7.1"} height={"23.9"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"450.0"} x2={"450.0"} y1={"88.9"} y2={"110.3"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"446.4"} y={"96.3"} width={"7.1"} height={"13.6"} fill={"#34B88A"} />
                <rect x={"446.4"} y={"285.5"} width={"7.1"} height={"14.5"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"461.1"} x2={"461.1"} y1={"82.4"} y2={"104.1"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"457.6"} y={"83.5"} width={"7.1"} height={"12.9"} fill={"#34B88A"} />
                <rect x={"457.6"} y={"271.1"} width={"7.1"} height={"28.9"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"472.2"} x2={"472.2"} y1={"79.5"} y2={"93.9"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"468.7"} y={"83.5"} width={"7.1"} height={"3.5"} fill={"#E06C75"} />
                <rect x={"468.7"} y={"276.0"} width={"7.1"} height={"24.0"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"483.3"} x2={"483.3"} y1={"83.0"} y2={"131.2"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"479.8"} y={"87.0"} width={"7.1"} height={"33.2"} fill={"#E06C75"} />
                <rect x={"479.8"} y={"258.9"} width={"7.1"} height={"41.1"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"494.4"} x2={"494.4"} y1={"109.7"} y2={"121.2"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"490.9"} y={"117.2"} width={"7.1"} height={"3.0"} fill={"#34B88A"} />
                <rect x={"490.9"} y={"291.6"} width={"7.1"} height={"8.4"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"505.6"} x2={"505.6"} y1={"113.1"} y2={"122.1"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"502.0"} y={"114.0"} width={"7.1"} height={"3.2"} fill={"#34B88A"} />
                <rect x={"502.0"} y={"279.2"} width={"7.1"} height={"20.8"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"516.7"} x2={"516.7"} y1={"98.1"} y2={"131.4"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"513.1"} y={"100.0"} width={"7.1"} height={"14.0"} fill={"#34B88A"} />
                <rect x={"513.1"} y={"266.0"} width={"7.1"} height={"34.0"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"527.8"} x2={"527.8"} y1={"97.0"} y2={"117.1"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"524.2"} y={"100.0"} width={"7.1"} height={"13.7"} fill={"#E06C75"} />
                <rect x={"524.2"} y={"284.0"} width={"7.1"} height={"16.0"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"538.9"} x2={"538.9"} y1={"106.1"} y2={"123.4"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"535.3"} y={"110.1"} width={"7.1"} height={"3.6"} fill={"#34B88A"} />
                <rect x={"535.3"} y={"276.2"} width={"7.1"} height={"23.8"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"550.0"} x2={"550.0"} y1={"101.0"} y2={"129.6"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"546.4"} y={"110.1"} width={"7.1"} height={"18.3"} fill={"#E06C75"} />
                <rect x={"546.4"} y={"266.9"} width={"7.1"} height={"33.1"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"561.1"} x2={"561.1"} y1={"106.9"} y2={"137.7"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"557.6"} y={"111.7"} width={"7.1"} height={"16.8"} fill={"#34B88A"} />
                <rect x={"557.6"} y={"269.2"} width={"7.1"} height={"30.8"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"572.2"} x2={"572.2"} y1={"107.7"} y2={"123.3"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"568.7"} y={"111.7"} width={"7.1"} height={"11.1"} fill={"#E06C75"} />
                <rect x={"568.7"} y={"272.1"} width={"7.1"} height={"27.9"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"583.3"} x2={"583.3"} y1={"112.9"} y2={"139.4"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"579.8"} y={"122.7"} width={"7.1"} height={"10.5"} fill={"#E06C75"} />
                <rect x={"579.8"} y={"281.3"} width={"7.1"} height={"18.7"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"594.4"} x2={"594.4"} y1={"123.6"} y2={"138.0"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"590.9"} y={"133.2"} width={"7.1"} height={"1.5"} fill={"#E06C75"} />
                <rect x={"590.9"} y={"289.5"} width={"7.1"} height={"10.5"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"605.6"} x2={"605.6"} y1={"126.2"} y2={"144.1"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"602.0"} y={"128.8"} width={"7.1"} height={"5.8"} fill={"#34B88A"} />
                <rect x={"602.0"} y={"288.5"} width={"7.1"} height={"11.5"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"616.7"} x2={"616.7"} y1={"120.6"} y2={"156.6"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"613.1"} y={"128.8"} width={"7.1"} height={"12.1"} fill={"#E06C75"} />
                <rect x={"613.1"} y={"274.5"} width={"7.1"} height={"25.5"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"627.8"} x2={"627.8"} y1={"134.5"} y2={"150.2"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"624.2"} y={"140.9"} width={"7.1"} height={"8.6"} fill={"#E06C75"} />
                <rect x={"624.2"} y={"269.8"} width={"7.1"} height={"30.2"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"638.9"} x2={"638.9"} y1={"142.6"} y2={"155.7"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"635.3"} y={"147.1"} width={"7.1"} height={"2.4"} fill={"#34B88A"} />
                <rect x={"635.3"} y={"275.4"} width={"7.1"} height={"24.6"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"650.0"} x2={"650.0"} y1={"142.0"} y2={"171.7"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"646.4"} y={"147.1"} width={"7.1"} height={"22.6"} fill={"#E06C75"} />
                <rect x={"646.4"} y={"280.0"} width={"7.1"} height={"20.0"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"661.1"} x2={"661.1"} y1={"168.5"} y2={"181.1"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"657.6"} y={"169.7"} width={"7.1"} height={"6.9"} fill={"#E06C75"} />
                <rect x={"657.6"} y={"279.1"} width={"7.1"} height={"20.9"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"672.2"} x2={"672.2"} y1={"170.0"} y2={"185.9"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"668.7"} y={"176.6"} width={"7.1"} height={"1.0"} fill={"#34B88A"} />
                <rect x={"668.7"} y={"286.9"} width={"7.1"} height={"13.1"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"683.3"} x2={"683.3"} y1={"147.6"} y2={"178.7"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"679.8"} y={"155.6"} width={"7.1"} height={"21.0"} fill={"#34B88A"} />
                <rect x={"679.8"} y={"262.0"} width={"7.1"} height={"38.0"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"694.4"} x2={"694.4"} y1={"148.9"} y2={"187.2"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"690.9"} y={"155.6"} width={"7.1"} height={"23.9"} fill={"#E06C75"} />
                <rect x={"690.9"} y={"271.3"} width={"7.1"} height={"28.7"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"705.6"} x2={"705.6"} y1={"172.2"} y2={"180.3"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"702.0"} y={"178.9"} width={"7.1"} height={"1.0"} fill={"#34B88A"} />
                <rect x={"702.0"} y={"289.5"} width={"7.1"} height={"10.5"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"716.7"} x2={"716.7"} y1={"155.3"} y2={"182.2"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"713.1"} y={"155.6"} width={"7.1"} height={"23.2"} fill={"#34B88A"} />
                <rect x={"713.1"} y={"265.6"} width={"7.1"} height={"34.4"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"727.8"} x2={"727.8"} y1={"137.0"} y2={"157.6"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"724.2"} y={"142.2"} width={"7.1"} height={"13.4"} fill={"#34B88A"} />
                <rect x={"724.2"} y={"277.0"} width={"7.1"} height={"23.0"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"738.9"} x2={"738.9"} y1={"138.5"} y2={"168.5"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"735.3"} y={"142.2"} width={"7.1"} height={"20.0"} fill={"#E06C75"} />
                <rect x={"735.3"} y={"281.1"} width={"7.1"} height={"18.9"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"750.0"} x2={"750.0"} y1={"149.6"} y2={"172.9"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"746.4"} y={"151.5"} width={"7.1"} height={"10.7"} fill={"#34B88A"} />
                <rect x={"746.4"} y={"278.7"} width={"7.1"} height={"21.3"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"761.1"} x2={"761.1"} y1={"147.4"} y2={"176.1"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"757.6"} y={"151.5"} width={"7.1"} height={"18.9"} fill={"#E06C75"} />
                <rect x={"757.6"} y={"271.6"} width={"7.1"} height={"28.4"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"772.2"} x2={"772.2"} y1={"162.8"} y2={"176.9"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"768.7"} y={"170.4"} width={"7.1"} height={"6.3"} fill={"#E06C75"} />
                <rect x={"768.7"} y={"277.2"} width={"7.1"} height={"22.8"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"783.3"} x2={"783.3"} y1={"174.4"} y2={"205.5"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"779.8"} y={"176.7"} width={"7.1"} height={"14.0"} fill={"#E06C75"} />
                <rect x={"779.8"} y={"272.2"} width={"7.1"} height={"27.8"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"794.4"} x2={"794.4"} y1={"175.1"} y2={"201.2"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"790.9"} y={"185.8"} width={"7.1"} height={"4.9"} fill={"#34B88A"} />
                <rect x={"790.9"} y={"286.6"} width={"7.1"} height={"13.4"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"805.6"} x2={"805.6"} y1={"180.3"} y2={"214.8"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"802.0"} y={"185.8"} width={"7.1"} height={"27.2"} fill={"#E06C75"} />
                <rect x={"802.0"} y={"282.4"} width={"7.1"} height={"17.6"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"816.7"} x2={"816.7"} y1={"210.7"} y2={"218.8"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"813.1"} y={"213.0"} width={"7.1"} height={"4.9"} fill={"#E06C75"} />
                <rect x={"813.1"} y={"286.9"} width={"7.1"} height={"13.1"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"827.8"} x2={"827.8"} y1={"196.4"} y2={"220.7"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"824.2"} y={"200.5"} width={"7.1"} height={"17.4"} fill={"#34B88A"} />
                <rect x={"824.2"} y={"284.5"} width={"7.1"} height={"15.5"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"838.9"} x2={"838.9"} y1={"198.5"} y2={"234.7"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"835.3"} y={"200.5"} width={"7.1"} height={"25.3"} fill={"#E06C75"} />
                <rect x={"835.3"} y={"282.3"} width={"7.1"} height={"17.7"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"850.0"} x2={"850.0"} y1={"189.8"} y2={"228.7"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"846.4"} y={"200.8"} width={"7.1"} height={"25.0"} fill={"#34B88A"} />
                <rect x={"846.4"} y={"274.5"} width={"7.1"} height={"25.5"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"861.1"} x2={"861.1"} y1={"150.7"} y2={"202.3"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"857.6"} y={"169.7"} width={"7.1"} height={"31.1"} fill={"#34B88A"} />
                <rect x={"857.6"} y={"256.8"} width={"7.1"} height={"43.2"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"872.2"} x2={"872.2"} y1={"156.2"} y2={"175.4"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"868.7"} y={"161.9"} width={"7.1"} height={"7.8"} fill={"#34B88A"} />
                <rect x={"868.7"} y={"286.8"} width={"7.1"} height={"13.2"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"883.3"} x2={"883.3"} y1={"157.7"} y2={"171.3"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"879.8"} y={"161.9"} width={"7.1"} height={"1.0"} fill={"#E06C75"} />
                <rect x={"879.8"} y={"292.4"} width={"7.1"} height={"7.6"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"894.4"} x2={"894.4"} y1={"159.9"} y2={"179.8"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"890.9"} y={"162.2"} width={"7.1"} height={"12.0"} fill={"#E06C75"} />
                <rect x={"890.9"} y={"275.3"} width={"7.1"} height={"24.7"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"905.6"} x2={"905.6"} y1={"169.8"} y2={"174.4"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"902.0"} y={"172.1"} width={"7.1"} height={"2.1"} fill={"#34B88A"} />
                <rect x={"902.0"} y={"274.7"} width={"7.1"} height={"25.3"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"916.7"} x2={"916.7"} y1={"147.0"} y2={"176.0"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"913.1"} y={"163.3"} width={"7.1"} height={"8.8"} fill={"#34B88A"} />
                <rect x={"913.1"} y={"289.8"} width={"7.1"} height={"10.2"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"927.8"} x2={"927.8"} y1={"155.6"} y2={"168.2"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"924.2"} y={"156.5"} width={"7.1"} height={"6.8"} fill={"#34B88A"} />
                <rect x={"924.2"} y={"288.5"} width={"7.1"} height={"11.5"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"938.9"} x2={"938.9"} y1={"150.0"} y2={"182.2"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"935.3"} y={"156.5"} width={"7.1"} height={"23.7"} fill={"#E06C75"} />
                <rect x={"935.3"} y={"282.7"} width={"7.1"} height={"17.3"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"950.0"} x2={"950.0"} y1={"173.1"} y2={"192.2"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"946.4"} y={"180.2"} width={"7.1"} height={"8.0"} fill={"#E06C75"} />
                <rect x={"946.4"} y={"276.0"} width={"7.1"} height={"24.0"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"961.1"} x2={"961.1"} y1={"182.6"} y2={"190.7"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"957.6"} y={"183.8"} width={"7.1"} height={"4.4"} fill={"#34B88A"} />
                <rect x={"957.6"} y={"290.4"} width={"7.1"} height={"9.6"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"972.2"} x2={"972.2"} y1={"175.5"} y2={"198.6"} stroke={"#E06C75"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"968.7"} y={"183.8"} width={"7.1"} height={"11.4"} fill={"#E06C75"} />
                <rect x={"968.7"} y={"271.5"} width={"7.1"} height={"28.5"} fill={"#E06C75"} fillOpacity={".38"} />
                <line x1={"983.3"} x2={"983.3"} y1={"166.9"} y2={"206.6"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"979.8"} y={"173.1"} width={"7.1"} height={"22.1"} fill={"#34B88A"} />
                <rect x={"979.8"} y={"274.2"} width={"7.1"} height={"25.8"} fill={"#34B88A"} fillOpacity={".38"} />
                <line x1={"994.4"} x2={"994.4"} y1={"157.9"} y2={"179.8"} stroke={"#34B88A"} strokeWidth={"1"} vectorEffect={"non-scaling-stroke"} />
                <rect x={"990.9"} y={"162.1"} width={"7.1"} height={"11.0"} fill={"#34B88A"} />
                <rect x={"990.9"} y={"269.0"} width={"7.1"} height={"31.0"} fill={"#34B88A"} fillOpacity={".38"} />
                <path d={"M5.6,38.4 L16.7,40.0 L27.8,35.9 L38.9,33.0 L50.0,35.5 L61.1,38.0 L72.2,39.1 L83.3,37.1 L94.4,35.9 L105.6,34.6 L116.7,34.4 L127.8,35.7 L138.9,36.9 L150.0,37.9 L161.1,37.5 L172.2,38.1 L183.3,39.3 L194.4,41.8 L205.6,45.3 L216.7,48.8 L227.8,52.5 L238.9,55.6 L250.0,58.8 L261.1,62.4 L272.2,65.9 L283.3,69.1 L294.4,72.9 L305.6,77.8 L316.7,83.4 L327.8,89.3 L338.9,95.2 L350.0,99.6 L361.1,104.1 L372.2,108.5 L383.3,114.1 L394.4,118.2 L405.6,122.5 L416.7,125.3 L427.8,125.4 L438.9,125.1 L450.0,124.3 L461.1,123.3 L472.2,123.1 L483.3,124.3 L494.4,124.4 L505.6,124.4 L516.7,123.3 L527.8,122.9 L538.9,121.5 L550.0,120.9 L561.1,119.0 L572.2,118.2 L583.3,117.8 L594.4,117.6 L605.6,116.9 L616.7,117.4 L627.8,117.6 L638.9,117.9 L650.0,120.9 L661.1,124.3 L672.2,128.3 L683.3,131.9 L694.4,136.5 L705.6,139.4 L716.7,141.4 L727.8,142.8 L738.9,145.9 L750.0,147.8 L761.1,150.8 L772.2,153.2 L783.3,157.1 L794.4,160.3 L805.6,164.3 L816.7,168.5 L827.8,172.0 L838.9,176.3 L850.0,178.8 L861.1,180.0 L872.2,179.6 L883.3,178.9 L894.4,178.7 L905.6,179.6 L916.7,178.8 L927.8,177.6 L938.9,178.9 L950.0,181.2 L961.1,182.2 L972.2,184.4 L983.3,184.6 L994.4,183.8"} fill={"none"} stroke={"#E5E7EB"} strokeWidth={"1"} strokeOpacity={"0.8"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                <path d={"M5.6,38.4 L16.7,40.0 L27.8,35.9 L38.9,33.0 L50.0,35.5 L61.1,38.0 L72.2,39.1 L83.3,37.1 L94.4,35.9 L105.6,34.6 L116.7,34.4 L127.8,35.7 L138.9,36.9 L150.0,37.9 L161.1,37.5 L172.2,38.1 L183.3,39.3 L194.4,41.8 L205.6,45.3 L216.7,48.8 L227.8,51.8 L238.9,54.2 L250.0,55.8 L261.1,57.5 L272.2,59.8 L283.3,61.9 L294.4,64.1 L305.6,66.2 L316.7,68.7 L327.8,71.1 L338.9,73.6 L350.0,75.6 L361.1,77.6 L372.2,79.4 L383.3,81.2 L394.4,82.6 L405.6,84.3 L416.7,85.8 L427.8,86.4 L438.9,87.0 L450.0,87.2 L461.1,87.1 L472.2,87.1 L483.3,87.9 L494.4,88.5 L505.6,89.1 L516.7,89.3 L527.8,89.8 L538.9,90.2 L550.0,91.0 L561.1,92.5 L572.2,94.1 L583.3,96.2 L594.4,98.4 L605.6,100.1 L616.7,101.9 L627.8,104.0 L638.9,106.4 L650.0,109.3 L661.1,112.4 L672.2,115.3 L683.3,117.4 L694.4,119.9 L705.6,122.5 L716.7,125.0 L727.8,126.9 L738.9,128.9 L750.0,130.3 L761.1,131.5 L772.2,132.7 L783.3,134.3 L794.4,136.0 L805.6,138.4 L816.7,140.8 L827.8,142.5 L838.9,144.8 L850.0,146.3 L861.1,147.3 L872.2,147.8 L883.3,148.2 L894.4,148.7 L905.6,149.4 L916.7,149.8 L927.8,150.2 L938.9,150.9 L950.0,152.0 L961.1,152.8 L972.2,153.9 L983.3,155.2 L994.4,156.2"} fill={"none"} stroke={"#6B9EFF"} strokeWidth={"1"} strokeOpacity={"0.8"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
              </svg>
              <div style={{"position": "absolute", "left": "46%", "width": "3.4%", "top": "0", "bottom": "0"}} className={"hatch"} title={"Missing data 10:42–10:49"} />
              <div style={{"position": "absolute", "left": "46%", "width": "3.4%", "top": "4px"}} className={"xs wrn"}>{"gap"}</div>
              <div style={{"position": "absolute", "left": "62%", "top": "0", "bottom": "0", "borderLeft": "1px dashed #4f5865"}} />
              <div className={"mono xs"} style={{"position": "absolute", "left": "62.6%", "top": "6px", "color": "#C9CED6", "background": "#13161B", "padding": "2px 6px", "border": "1px solid #282D35", "borderRadius": "3px", "lineHeight": "1.5"}}>
                {"13:06  O 214.02 H 214.31 L 213.95 C 214.27"}
                <br />
                {"Vol 18,420  SMA20 214.11"}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={{"gridRow": "1/3", "minHeight": "0", "display": "flex", "flexDirection": "column", "overflow": "hidden"}}>
        <div className={"g1"} style={{"gridTemplateRows": "auto auto 1fr", "height": "100%"}}>
          <section className={"p "} style={{}}>
            <div className={"ph"}>
              <span>{"Instrument"}</span>
              <span className={"sp"} />
            </div>
            <div className={"pb"} style={{}}>
              <div className={"pad"}>
                <div className={"kv "}>
                  <div>{"Symbol"}</div>
                  <div>{"AAPL"}</div>
                  <div>{"Type"}</div>
                  <div>{"Equity · common"}</div>
                  <div>{"Currency"}</div>
                  <div>{"USD"}</div>
                  <div>{"Tick size"}</div>
                  <div>{"0.01"}</div>
                  <div>{"Lot size"}</div>
                  <div>{"1"}</div>
                  <div>{"Venue"}</div>
                  <div>{"XNAS"}</div>
                </div>
                <div className={"hr"} />
                <div className={"hd"}>{"Top of book"}</div>
                <div style={{"display": "grid", "gridTemplateColumns": "1fr 1fr", "gap": "6px"}}>
                  <div style={{"border": "1px solid #1f6b52", "borderRadius": "3px", "padding": "5px 8px"}}>
                    <div className={"xs mut"}>{"Bid"}</div>
                    <div className={"mono pos"} style={{"fontSize": "15px"}}>{"214.31"}</div>
                    <div className={"mono xs mut"}>{"× 220"}</div>
                  </div>
                  <div style={{"border": "1px solid #6e343a", "borderRadius": "3px", "padding": "5px 8px"}}>
                    <div className={"xs mut"}>{"Ask"}</div>
                    <div className={"mono neg"} style={{"fontSize": "15px"}}>{"214.32"}</div>
                    <div className={"mono xs mut"}>{"× 100"}</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className={"p "} style={{}}>
            <div className={"ph"}>
              <span>{"Data source & provenance"}</span>
              <span className={"sp"} />
            </div>
            <div className={"pb"} style={{}}>
              <div className={"pad"}>
                <div className={"kv "}>
                  <div>{"Source"}</div>
                  <div>{"Databento"}</div>
                  <div>{"Mode"}</div>
                  <div>
                    <span className={"tag hist"}>{"HISTORICAL"}</span>
                  </div>
                  <div>{"Dataset"}</div>
                  <div>{"us_eq_l1"}</div>
                  <div>{"Version"}</div>
                  <div>{"v14"}</div>
                  <div>{"Depth"}</div>
                  <div>{"not in dataset"}</div>
                </div>
                <div className={"hr"} />
                <div className={"hd"}>{"Coverage · 2026-07-06"}</div>
                <div style={{"height": "10px", "background": "#1f3a2f", "borderRadius": "2px", "position": "relative", "margin": "4px 0"}}>
                  <i className={"hatch"} style={{"position": "absolute", "left": "46%", "width": "3.4%", "height": "100%", "backgroundColor": "#D6A454", "opacity": ".7"}} />
                  <i className={"hatch"} style={{"position": "absolute", "left": "78%", "width": "1%", "height": "100%", "backgroundColor": "#D6A454", "opacity": ".7"}} />
                </div>
                <div className={"xs mut"} style={{"display": "flex", "justifyContent": "space-between"}}>
                  <span>{"09:30"}</span>
                  <span>{"coverage 99.1%"}</span>
                  <span>{"16:00"}</span>
                </div>
              </div>
            </div>
          </section>
          <section className={"p "} style={{}}>
            <div className={"ph"}>
              <span>{"Quality"}</span>
              <span className={"sp"} />
            </div>
            <div className={"pb"} style={{}}>
              <div className={"pad"}>
                <div className={"kv "}>
                  <div>{"Missing intervals"}</div>
                  <div>
                    <span className={"wrn"}>{"2"}</span>
                  </div>
                  <div>{"Stale quotes"}</div>
                  <div>
                    <span className={"wrn"}>{"3"}</span>
                  </div>
                  <div>{"Crossed"}</div>
                  <div>
                    <span className={"pos"}>{"0"}</span>
                  </div>
                  <div>{"Duplicates"}</div>
                  <div>
                    <span className={"pos"}>{"0"}</span>
                  </div>
                </div>
                <div className={"xs mut"} style={{"marginTop": "8px"}}>{"Data-type legend"}</div>
                <div style={{"display": "flex", "gap": "6px", "marginTop": "4px", "flexWrap": "wrap"}}>
                  <span className={"tag live"}>{"LIVE"}</span>
                  <span className={"tag hist"}>{"HISTORICAL"}</span>
                  <span className={"tag dly"}>{"DELAYED"}</span>
                  <span className={"tag syn"}>{"SYNTHETIC"}</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      <div className={"p"} style={{"height": "100%"}}>
        <div className={"tabs "}>
          <button className={"tab " + (tab === "tr" ? "on" : "")} onClick={() => setTab("tr")}>
            {"Trades "}
            <span className={"ct"}>{"8"}</span>
          </button>
          <button className={"tab " + (tab === "qu" ? "on" : "")} onClick={() => setTab("qu")}>{"Quotes"}</button>
          <button className={"tab " + (tab === "oh" ? "on" : "")} onClick={() => setTab("oh")}>{"OHLCV"}</button>
          <button className={"tab " + (tab === "di" ? "on" : "")} onClick={() => setTab("di")}>{"Dataset information"}</button>
          <button className={"tab " + (tab === "dq" ? "on" : "")} onClick={() => setTab("dq")}>
            {"Data quality "}
            <span className={"ct"}>{"2"}</span>
          </button>
        </div>
        <div className={"pb"}>
          {tab === "tr" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
              <table className={"t dn"}>
                <thead>
                  <tr>
                    <th className={""}>{"Time (sim)"}</th>
                    <th className={"r"}>{"Price"}</th>
                    <th className={"r"}>{"Size"}</th>
                    <th className={""}>{"Side"}</th>
                    <th className={""}>{"Venue"}</th>
                    <th className={""}>{"Cond"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:00.412"}</span>
                    </td>
                    <td className={"r mono"}>{"214.32"}</td>
                    <td className={"r mono"}>{"100"}</td>
                    <td className={""}>
                      <span className={"pos"}>{"Buy"}</span>
                    </td>
                    <td className={""}>{"XNAS"}</td>
                    <td className={""}>{"—"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:01.398"}</span>
                    </td>
                    <td className={"r mono"}>{"214.31"}</td>
                    <td className={"r mono"}>{"60"}</td>
                    <td className={""}>
                      <span className={"neg"}>{"Sell"}</span>
                    </td>
                    <td className={""}>{"XNAS"}</td>
                    <td className={""}>{"—"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:02.377"}</span>
                    </td>
                    <td className={"r mono"}>{"214.31"}</td>
                    <td className={"r mono"}>{"200"}</td>
                    <td className={""}>
                      <span className={"neg"}>{"Sell"}</span>
                    </td>
                    <td className={""}>{"XNAS"}</td>
                    <td className={""}>{"—"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:03.361"}</span>
                    </td>
                    <td className={"r mono"}>{"214.32"}</td>
                    <td className={"r mono"}>{"30"}</td>
                    <td className={""}>
                      <span className={"pos"}>{"Buy"}</span>
                    </td>
                    <td className={""}>{"XNAS"}</td>
                    <td className={""}>{"—"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:04.340"}</span>
                    </td>
                    <td className={"r mono"}>{"214.30"}</td>
                    <td className={"r mono"}>{"500"}</td>
                    <td className={""}>
                      <span className={"neg"}>{"Sell"}</span>
                    </td>
                    <td className={""}>{"XNAS"}</td>
                    <td className={""}>{"—"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:05.312"}</span>
                    </td>
                    <td className={"r mono"}>{"214.31"}</td>
                    <td className={"r mono"}>{"40"}</td>
                    <td className={""}>
                      <span className={"pos"}>{"Buy"}</span>
                    </td>
                    <td className={""}>{"XNAS"}</td>
                    <td className={""}>{"—"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:06.298"}</span>
                    </td>
                    <td className={"r mono"}>{"214.32"}</td>
                    <td className={"r mono"}>{"100"}</td>
                    <td className={""}>
                      <span className={"pos"}>{"Buy"}</span>
                    </td>
                    <td className={""}>{"XNAS"}</td>
                    <td className={""}>{"—"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:07.281"}</span>
                    </td>
                    <td className={"r mono"}>{"214.31"}</td>
                    <td className={"r mono"}>{"75"}</td>
                    <td className={""}>
                      <span className={"neg"}>{"Sell"}</span>
                    </td>
                    <td className={""}>{"XNAS"}</td>
                    <td className={""}>{"—"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
</>}
          {tab === "qu" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
              <table className={"t dn"}>
                <thead>
                  <tr>
                    <th className={""}>{"Time (sim)"}</th>
                    <th className={"r"}>{"Bid"}</th>
                    <th className={"r"}>{"Bid size"}</th>
                    <th className={"r"}>{"Ask"}</th>
                    <th className={"r"}>{"Ask size"}</th>
                    <th className={"r"}>{"Spread"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:07.412"}</span>
                    </td>
                    <td className={"r mono"}>{"214.31"}</td>
                    <td className={"r mono"}>{"220"}</td>
                    <td className={"r mono"}>{"214.32"}</td>
                    <td className={"r mono"}>{"100"}</td>
                    <td className={"r mono"}>{"0.01"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:07.360"}</span>
                    </td>
                    <td className={"r mono"}>{"214.31"}</td>
                    <td className={"r mono"}>{"190"}</td>
                    <td className={"r mono"}>{"214.32"}</td>
                    <td className={"r mono"}>{"100"}</td>
                    <td className={"r mono"}>{"0.01"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:07.298"}</span>
                    </td>
                    <td className={"r mono"}>{"214.31"}</td>
                    <td className={"r mono"}>{"190"}</td>
                    <td className={"r mono"}>{"214.32"}</td>
                    <td className={"r mono"}>{"140"}</td>
                    <td className={"r mono"}>{"0.01"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:07.211"}</span>
                    </td>
                    <td className={"r mono"}>{"214.30"}</td>
                    <td className={"r mono"}>{"400"}</td>
                    <td className={"r mono"}>{"214.32"}</td>
                    <td className={"r mono"}>{"140"}</td>
                    <td className={"r mono"}>{"0.01"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:07.150"}</span>
                    </td>
                    <td className={"r mono"}>{"214.30"}</td>
                    <td className={"r mono"}>{"400"}</td>
                    <td className={"r mono"}>{"214.31"}</td>
                    <td className={"r mono"}>{"90"}</td>
                    <td className={"r mono"}>{"0.01"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:32:07.62"}</span>
                    </td>
                    <td className={"r mono"}>{"214.30"}</td>
                    <td className={"r mono"}>{"410"}</td>
                    <td className={"r mono"}>{"214.31"}</td>
                    <td className={"r mono"}>{"90"}</td>
                    <td className={"r mono"}>{"0.01"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
</>}
          {tab === "oh" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
              <table className={"t dn"}>
                <thead>
                  <tr>
                    <th className={""}>{"Bar open"}</th>
                    <th className={"r"}>{"Open"}</th>
                    <th className={"r"}>{"High"}</th>
                    <th className={"r"}>{"Low"}</th>
                    <th className={"r"}>{"Close"}</th>
                    <th className={"r"}>{"Volume"}</th>
                    <th className={"r"}>{"VWAP"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:31"}</span>
                    </td>
                    <td className={"r mono"}>{"214.05"}</td>
                    <td className={"r mono"}>{"214.38"}</td>
                    <td className={"r mono"}>{"213.97"}</td>
                    <td className={"r mono"}>{"214.19"}</td>
                    <td className={"r mono"}>{"18,420"}</td>
                    <td className={"r mono"}>{"214.18"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:30"}</span>
                    </td>
                    <td className={"r mono"}>{"214.07"}</td>
                    <td className={"r mono"}>{"214.39"}</td>
                    <td className={"r mono"}>{"213.97"}</td>
                    <td className={"r mono"}>{"214.21"}</td>
                    <td className={"r mono"}>{"17,690"}</td>
                    <td className={"r mono"}>{"214.18"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:29"}</span>
                    </td>
                    <td className={"r mono"}>{"214.09"}</td>
                    <td className={"r mono"}>{"214.40"}</td>
                    <td className={"r mono"}>{"213.97"}</td>
                    <td className={"r mono"}>{"214.23"}</td>
                    <td className={"r mono"}>{"16,960"}</td>
                    <td className={"r mono"}>{"214.18"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:28"}</span>
                    </td>
                    <td className={"r mono"}>{"214.11"}</td>
                    <td className={"r mono"}>{"214.41"}</td>
                    <td className={"r mono"}>{"213.97"}</td>
                    <td className={"r mono"}>{"214.25"}</td>
                    <td className={"r mono"}>{"16,230"}</td>
                    <td className={"r mono"}>{"214.18"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:27"}</span>
                    </td>
                    <td className={"r mono"}>{"214.13"}</td>
                    <td className={"r mono"}>{"214.42"}</td>
                    <td className={"r mono"}>{"213.97"}</td>
                    <td className={"r mono"}>{"214.27"}</td>
                    <td className={"r mono"}>{"15,500"}</td>
                    <td className={"r mono"}>{"214.18"}</td>
                  </tr>
                  <tr>
                    <td className={""}>
                      <span className={"mono"}>{"14:26"}</span>
                    </td>
                    <td className={"r mono"}>{"214.15"}</td>
                    <td className={"r mono"}>{"214.43"}</td>
                    <td className={"r mono"}>{"213.97"}</td>
                    <td className={"r mono"}>{"214.29"}</td>
                    <td className={"r mono"}>{"14,770"}</td>
                    <td className={"r mono"}>{"214.18"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
</>}
          {tab === "di" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
              <div className={"pad"} style={{"display": "grid", "gridTemplateColumns": "1fr 1fr 1fr", "gap": "20px"}}>
                <div className={"kv "}>
                  <div>{"Dataset"}</div>
                  <div>{"us_eq_l1"}</div>
                  <div>{"Version"}</div>
                  <div>{"v14 (pinned)"}</div>
                  <div>{"Schema"}</div>
                  <div>{"L1 quotes + trades"}</div>
                  <div>{"Rows"}</div>
                  <div>{"4,812,090"}</div>
                  <div>{"Checksum"}</div>
                  <div>{"sha256:9c1e…b27a"}</div>
                </div>
                <div className={"kv "}>
                  <div>{"Source"}</div>
                  <div>{"Databento · XNAS.ITCH"}</div>
                  <div>{"Ingested"}</div>
                  <div>{"2026-07-02 03:12 UTC"}</div>
                  <div>{"Licence"}</div>
                  <div>{"research, internal"}</div>
                  <div>{"Parent"}</div>
                  <div>{"us_eq_l1@v13"}</div>
                  <div>{"Transform"}</div>
                  <div>{"dedupe, ts-align"}</div>
                </div>
                <div className={"sec xs"} style={{"lineHeight": "1.6"}}>
                  {"v14 vs v13: "}
                  <span className={"pos"}>{"+3,204"}</span>
                  {" rows backfilled for 2026-07-09; "}
                  <span className={"neg"}>{"−14"}</span>
                  {" duplicate trades removed. Runs pinned to v13 are flagged in Experiments when compared."}
                </div>
              </div>
            </div>
</>}
          {tab === "dq" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
              <table className={"t dn"}>
                <thead>
                  <tr>
                    <th className={""}>{"Check"}</th>
                    <th className={""}>{"Result"}</th>
                    <th className={"r"}>{"Count"}</th>
                    <th className={""}>{"Detail"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={""}>{"Missing intervals"}</td>
                    <td className={""}>
                      <span className={"wrn"}>{"warn"}</span>
                    </td>
                    <td className={"r mono"}>{"2"}</td>
                    <td className={""}>{"10:42–10:49 · 14:03–14:04"}</td>
                  </tr>
                  <tr>
                    <td className={""}>{"Crossed quotes"}</td>
                    <td className={""}>
                      <span className={"pos"}>{"pass"}</span>
                    </td>
                    <td className={"r mono"}>{"0"}</td>
                    <td className={""} />
                  </tr>
                  <tr>
                    <td className={""}>{"Duplicate trades"}</td>
                    <td className={""}>
                      <span className={"pos"}>{"pass"}</span>
                    </td>
                    <td className={"r mono"}>{"0"}</td>
                    <td className={""}>{"14 removed in v14"}</td>
                  </tr>
                  <tr>
                    <td className={""}>{"Stale quotes > 5 s"}</td>
                    <td className={""}>
                      <span className={"wrn"}>{"warn"}</span>
                    </td>
                    <td className={"r mono"}>{"3"}</td>
                    <td className={""}>{"pre-open only"}</td>
                  </tr>
                  <tr>
                    <td className={""}>{"Out-of-order timestamps"}</td>
                    <td className={""}>
                      <span className={"pos"}>{"pass"}</span>
                    </td>
                    <td className={"r mono"}>{"0"}</td>
                    <td className={""} />
                  </tr>
                  <tr>
                    <td className={""}>{"Price outliers (> 6σ)"}</td>
                    <td className={""}>
                      <span className={"pos"}>{"pass"}</span>
                    </td>
                    <td className={"r mono"}>{"0"}</td>
                    <td className={""} />
                  </tr>
                </tbody>
              </table>
            </div>
</>}
        </div>
      </div>
    </div>
  </main>;
}
