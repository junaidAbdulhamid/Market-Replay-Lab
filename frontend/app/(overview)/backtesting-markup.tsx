"use client";

import { useState } from "react";

export function BacktestingBreadcrumb() {
  return <div className={"crumb"}>
    <span>{"Research"}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <span>{"Backtesting"}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <b>{"run_0a41"}</b>
  </div>;
}

export function BacktestingPanels() {
  const [tab, setTab] = useState<"or" | "fi" | "po" | "me" | "co" | "lo">("or");
  const [running, setRunning] = useState(false);
  const startRun = () => setRunning(true);
  const cancelRun = () => setRunning(false);
  return <main className={"main"}>
    <div className={"g1"} style={{"flex": "1", "gridTemplateColumns": "292px 1fr"}}>
      <div className={"p"} style={{"height": "100%"}}>
        <div className={"ph"}>
          <span>{"Configuration"}</span>
          <span className={"mt"}>{"draft · hash 7ae1c"}</span>
        </div>
        <div className={"pb"}>
          <div style={{"padding": "10px 12px", "borderBottom": "1px solid #282D35"}}>
            <div className={"hd"}>{"Strategy"}</div>
            <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "8px", "marginBottom": "6px"}}>
              <span className={"sec"} style={{"fontSize": "12px"}}>{"Strategy"}</span>
              <span className={"sel "} style={{"minWidth": "128px"}}>
                {"ma_cross_v3"}
                <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"m6 9 6 6 6-6"} />
                </svg>
              </span>
            </div>
            <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "8px", "marginBottom": "6px"}}>
              <span className={"sec"} style={{"fontSize": "12px"}}>{"Version"}</span>
              <span className={"sel mono"} style={{"minWidth": "128px"}}>
                {"v3 · 4e1a9c"}
                <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"m6 9 6 6 6-6"} />
                </svg>
              </span>
            </div>
          </div>
          <div style={{"padding": "10px 12px", "borderBottom": "1px solid #282D35"}}>
            <div className={"hd"}>{"Data"}</div>
            <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "8px", "marginBottom": "6px"}}>
              <span className={"sec"} style={{"fontSize": "12px"}}>{"Dataset"}</span>
              <span className={"sel mono"} style={{"minWidth": "128px"}}>
                {"us_eq_l1@v14"}
                <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"m6 9 6 6 6-6"} />
                </svg>
              </span>
            </div>
            <div className={"sec"} style={{"fontSize": "12px", "marginBottom": "5px"}}>{"Instruments"}</div>
            <div style={{"display": "flex", "gap": "5px", "flexWrap": "wrap", "marginBottom": "8px"}}>
              <span className={"chip on"}>{"AAPL"}</span>
              <span className={"chip on"}>{"MSFT"}</span>
              <span className={"chip on"}>{"NVDA"}</span>
              <span className={"chip"}>{"+ add"}</span>
            </div>
            <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "8px", "marginBottom": "6px"}}>
              <span className={"sec"} style={{"fontSize": "12px"}}>{"Date range"}</span>
              <span className={"sel mono"} style={{"minWidth": "128px"}}>
                {"2026-07-06 → 07-14"}
                <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"m6 9 6 6 6-6"} />
                </svg>
              </span>
            </div>
            <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "8px", "marginBottom": "6px"}}>
              <span className={"sec"} style={{"fontSize": "12px"}}>{"Initial capital"}</span>
              <span className={"sel mono"} style={{"minWidth": "128px"}}>
                {"$1,000,000"}
                <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"m6 9 6 6 6-6"} />
                </svg>
              </span>
            </div>
          </div>
          <div style={{"padding": "10px 12px", "borderBottom": "1px solid #282D35"}}>
            <div className={"hd"}>{"Execution"}</div>
            <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "8px", "marginBottom": "6px"}}>
              <span className={"sec"} style={{"fontSize": "12px"}}>{"Latency"}</span>
              <span className={"sel mono"} style={{"minWidth": "128px"}}>
                <b style={{"fontWeight": "500"}}>{"0 ms"}</b>
                <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"m6 9 6 6 6-6"} />
                </svg>
              </span>
            </div>
            <div style={{"display": "flex", "gap": "4px", "margin": "-2px 0 8px", "justifyContent": "flex-end"}}>
              <span className={"chip on mono"}>{"0"}</span>
              <span className={"chip  mono"}>{"50"}</span>
              <span className={"chip  mono"}>{"250"}</span>
              <span className={"chip  mono"}>{"1000"}</span>
              <span className={"xs mut"} style={{"alignSelf": "center"}}>{"ms"}</span>
            </div>
            <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "8px", "marginBottom": "6px"}}>
              <span className={"sec"} style={{"fontSize": "12px"}}>{"Fees"}</span>
              <span className={"sel mono"} style={{"minWidth": "128px"}}>
                {"$0.0035 / sh · min $0.35"}
                <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"m6 9 6 6 6-6"} />
                </svg>
              </span>
            </div>
            <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "8px", "marginBottom": "6px"}}>
              <span className={"sec"} style={{"fontSize": "12px"}}>{"Slippage"}</span>
              <span className={"sel mono"} style={{"minWidth": "128px"}}>
                {"none (top-of-book)"}
                <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"m6 9 6 6 6-6"} />
                </svg>
              </span>
            </div>
            <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "8px", "marginBottom": "6px"}}>
              <span className={"sec"} style={{"fontSize": "12px"}}>{"Risk profile"}</span>
              <span className={"sel "} style={{"minWidth": "128px"}}>
                {"conservative"}
                <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"m6 9 6 6 6-6"} />
                </svg>
              </span>
            </div>
          </div>
          <div style={{"padding": "10px 12px", "borderBottom": "1px solid #282D35"}}>
            <div className={"hd"}>{"Advanced execution assumptions"}</div>
            <div className={"kv"}>
              <div>{"Partial fills"}</div>
              <div>{"allowed"}</div>
              <div>{"Time in force"}</div>
              <div>{"per strategy (IOC)"}</div>
              <div>{"Queue position"}</div>
              <div>{"not modeled"}</div>
              <div>{"Book depth"}</div>
              <div>{"L1 only"}</div>
              <div>{"Random seed"}</div>
              <div>{"42"}</div>
            </div>
          </div>
        </div>
        <div style={{"padding": "10px 12px", "borderTop": "1px solid #282D35", "background": "#101216"}}>
          <div className={"xs mut"} style={{"marginBottom": "6px"}}>{"Est. 2.4 M events · ~40 s · 1 worker slot"}</div>
          <div style={{"display": "flex", "gap": "6px"}}>
            <button className={"btn pri"} style={{"flex": "1", "justifyContent": "center"}} onClick={startRun}>
              <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"M7 5v14l11-7z"} />
              </svg>
              {"Run backtest"}
            </button>
            <span className={"btn"}>{"Save config"}</span>
          </div>
        </div>
      </div>
      <div style={{"display": "flex", "flexDirection": "column", "minHeight": "0", "minWidth": "0", "background": "#0C0E12"}}>
        <div className={"tb"}>
          <span className={"mono acc"}>{"run_0a41"}</span>
          <span className={"mut"}>{"ma_cross_v3 · us_eq_l1@v14 · latency 0 ms"}</span>
          <span className={"chip"}>
            <i className={"dot g"} />
            {"completed · 38.2 s"}
          </span>
          <span className={"sp"} style={{"flex": "1"}} />
          <span className={"xs mut"}>{"Config hash 7ae1c — results are stored with this exact configuration"}</span>
          <a className={"btn sm"} href={"/analytics"}>{"Full analytics"}</a>
          <a className={"btn sm"} href={"/experiments"}>{"Compare…"}</a>
        </div>
        {running && <>
<div style={{"flex": "none", "background": "#101722", "borderBottom": "1px solid #26344f", "padding": "8px 14px", "display": "flex", "alignItems": "center", "gap": "18px"}}>
            <span style={{"display": "flex", "gap": "7px", "alignItems": "center"}} className={"b"}>
              <i className={"dot b"} />
              {"Running"}
            </span>
            <div style={{"width": "240px"}}>
              <div className={"prog"}>
                <i style={{"width": "62%"}} />
              </div>
            </div>
            <span className={"mono xs sec"}>{"62% · 1,482,310 / 2,391,774 events"}</span>
            <span className={"mono xs sec"}>{"elapsed 00:23"}</span>
            <span className={"xs sec"}>{"worker w-03 · w-04 · healthy"}</span>
            <span className={"sp"} style={{"flex": "1"}} />
            <span className={"xs mut"}>{"partial results below"}</span>
            <button className={"btn dng sm"} onClick={cancelRun}>
              <svg width={"11"} height={"11"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <rect x={"6"} y={"6"} width={"12"} height={"12"} rx={"1"} />
              </svg>
              {"Cancel run"}
            </button>
          </div>
</>}
        <div style={{"display": "flex", "background": "#13161B", "borderBottom": "1px solid #282D35", "flex": "none"}}>
          <div style={{"flex": "1", "padding": "8px 14px", "borderRight": "1px solid #1e232a"}}>
            <div className={"xs mut"}>{"Total return"}</div>
            <div className={"mono pos"} style={{"fontSize": "16px", "fontWeight": "500", "marginTop": "1px"}}>{"+1.84%"}</div>
          </div>
          <div style={{"flex": "1", "padding": "8px 14px", "borderRight": "1px solid #1e232a"}}>
            <div className={"xs mut"}>{"Net P&L"}</div>
            <div className={"mono pos"} style={{"fontSize": "16px", "fontWeight": "500", "marginTop": "1px"}}>{"+$18,420"}</div>
          </div>
          <div style={{"flex": "1", "padding": "8px 14px", "borderRight": "1px solid #1e232a"}}>
            <div className={"xs mut"}>{"Sharpe (ann.)"}</div>
            <div className={"mono "} style={{"fontSize": "16px", "fontWeight": "500", "marginTop": "1px"}}>{"2.12"}</div>
          </div>
          <div style={{"flex": "1", "padding": "8px 14px", "borderRight": "1px solid #1e232a"}}>
            <div className={"xs mut"}>{"Max drawdown"}</div>
            <div className={"mono neg"} style={{"fontSize": "16px", "fontWeight": "500", "marginTop": "1px"}}>{"−0.68%"}</div>
          </div>
          <div style={{"flex": "1", "padding": "8px 14px", "borderRight": "1px solid #1e232a"}}>
            <div className={"xs mut"}>{"Win rate"}</div>
            <div className={"mono "} style={{"fontSize": "16px", "fontWeight": "500", "marginTop": "1px"}}>{"54.2%"}</div>
          </div>
          <div style={{"flex": "1", "padding": "8px 14px", "borderRight": "1px solid #1e232a"}}>
            <div className={"xs mut"}>{"Trades"}</div>
            <div className={"mono "} style={{"fontSize": "16px", "fontWeight": "500", "marginTop": "1px"}}>{"412"}</div>
          </div>
          <div style={{"flex": "1", "padding": "8px 14px", "borderRight": "1px solid #1e232a"}}>
            <div className={"xs mut"}>{"Fill rate"}</div>
            <div className={"mono "} style={{"fontSize": "16px", "fontWeight": "500", "marginTop": "1px"}}>{"97.1%"}</div>
          </div>
          <div style={{"flex": "1", "padding": "8px 14px", "borderRight": "1px solid #1e232a"}}>
            <div className={"xs mut"}>{"Fees + slippage"}</div>
            <div className={"mono "} style={{"fontSize": "16px", "fontWeight": "500", "marginTop": "1px"}}>{"$1,284"}</div>
          </div>
        </div>
        <div className={"g1"} style={{"flex": "1", "gridTemplateRows": "1fr 220px"}}>
          <div className={"p"} style={{"flex": "1", "minHeight": "0"}}>
            <div className={"ph"}>
              <span>{"Equity & drawdown"}</span>
              <span className={"mt"}>{"benchmark SPY · trade markers"}</span>
              <span className={"sp"} />
              <span className={"xs sec"}>
                <i className={"dot b"} />
                {" ma_cross_v3"}
              </span>
              <span className={"xs mut"}>{"- - SPY"}</span>
              <span className={"xs sec"}>
                <span className={"mk buy"} style={{"position": "static", "display": "inline-block"}} />
                {" buy"}
              </span>
              <span className={"xs sec"}>
                <span className={"mk sell"} style={{"position": "static", "display": "inline-block", "transform": "none"}} />
                {" sell"}
              </span>
            </div>
            <div style={{"flex": "1", "minHeight": "0", "display": "grid", "gridTemplateRows": "1fr 96px", "padding": "2px 6px"}}>
              <div style={{"minHeight": "0"}}>
                <div className={"chart"} style={{"height": "100%"}}>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.7999999999999992 - 6px)"}}>{"1.0038M"}</span>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.5999999999999983 - 6px)"}}>{"1.0093M"}</span>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.4000000000000017 - 6px)"}}>{"1.0148M"}</span>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.20000000000000084 - 6px)"}}>{"1.0204M"}</span>
                  <div className={"plot"} style={{"left": "0", "right": "46px", "top": "6px", "bottom": "16px"}}>
                    <svg viewBox={"0 0 1000 300"} preserveAspectRatio={"none"}>
                      <line x1={"0"} x2={"1000"} y1={"75.0"} y2={"75.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line x1={"0"} x2={"1000"} y1={"150.0"} y2={"150.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line x1={"0"} x2={"1000"} y1={"225.0"} y2={"225.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"300"} x1={"200.0"} x2={"200.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"300"} x1={"400.0"} x2={"400.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"300"} x1={"600.0"} x2={"600.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"300"} x1={"800.0"} x2={"800.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <path d={"M0.0,277.6 L4.2,277.9 L8.4,258.0 L12.6,254.7 L16.7,253.1 L20.9,250.2 L25.1,252.7 L29.3,256.3 L33.5,252.8 L37.7,254.9 L41.8,249.9 L46.0,250.6 L50.2,260.3 L54.4,267.4 L58.6,271.8 L62.8,282.7 L66.9,282.7 L71.1,283.9 L75.3,278.2 L79.5,282.7 L83.7,283.5 L87.9,279.8 L92.1,275.2 L96.2,280.6 L100.4,271.5 L104.6,274.6 L108.8,267.4 L113.0,268.6 L117.2,270.6 L121.3,277.2 L125.5,277.5 L129.7,263.5 L133.9,266.7 L138.1,257.5 L142.3,249.5 L146.4,251.3 L150.6,244.5 L154.8,236.1 L159.0,237.4 L163.2,240.0 L167.4,233.2 L171.5,230.7 L175.7,218.1 L179.9,215.2 L184.1,221.3 L188.3,221.2 L192.5,227.5 L196.7,222.7 L200.8,218.3 L205.0,220.2 L209.2,224.8 L213.4,219.2 L217.6,220.9 L221.8,213.5 L225.9,218.6 L230.1,219.8 L234.3,222.4 L238.5,227.9 L242.7,211.9 L246.9,201.8 L251.0,205.0 L255.2,199.9 L259.4,209.8 L263.6,202.2 L267.8,195.5 L272.0,197.0 L276.2,198.5 L280.3,196.7 L284.5,193.6 L288.7,195.2 L292.9,199.6 L297.1,200.6 L301.3,202.6 L305.4,197.7 L309.6,196.7 L313.8,194.8 L318.0,203.9 L322.2,205.6 L326.4,207.4 L330.5,209.9 L334.7,210.1 L338.9,211.3 L343.1,219.5 L347.3,213.6 L351.5,207.9 L355.6,210.3 L359.8,206.2 L364.0,211.1 L368.2,217.8 L372.4,218.4 L376.6,209.0 L380.8,209.1 L384.9,217.3 L389.1,215.4 L393.3,218.1 L397.5,221.7 L401.7,219.1 L405.9,228.5 L410.0,238.2 L414.2,246.0 L418.4,239.2 L422.6,238.0 L426.8,240.9 L431.0,244.1 L435.1,239.7 L439.3,232.0 L443.5,235.5 L447.7,233.3 L451.9,219.1 L456.1,215.0 L460.3,216.2 L464.4,213.6 L468.6,212.3 L472.8,207.7 L477.0,205.0 L481.2,207.1 L485.4,207.1 L489.5,204.2 L493.7,207.4 L497.9,206.3 L502.1,210.8 L506.3,203.0 L510.5,193.3 L514.6,197.6 L518.8,192.0 L523.0,190.3 L527.2,189.0 L531.4,189.8 L535.6,187.5 L539.7,181.0 L543.9,187.3 L548.1,180.7 L552.3,181.5 L556.5,187.0 L560.7,186.6 L564.9,182.2 L569.0,181.9 L573.2,179.5 L577.4,180.7 L581.6,183.0 L585.8,176.5 L590.0,181.1 L594.1,174.7 L598.3,172.0 L602.5,172.8 L606.7,173.4 L610.9,174.3 L615.1,173.7 L619.2,173.2 L623.4,173.3 L627.6,183.6 L631.8,194.9 L636.0,192.2 L640.2,195.0 L644.4,197.5 L648.5,197.7 L652.7,203.3 L656.9,193.7 L661.1,193.0 L665.3,193.2 L669.5,198.5 L673.6,192.7 L677.8,187.8 L682.0,178.6 L686.2,172.7 L690.4,176.6 L694.6,183.0 L698.7,174.5 L702.9,177.6 L707.1,177.4 L711.3,177.6 L715.5,173.9 L719.7,170.1 L723.8,175.2 L728.0,178.0 L732.2,187.1 L736.4,183.2 L740.6,183.3 L744.8,192.1 L749.0,185.5 L753.1,184.7 L757.3,189.6 L761.5,191.2 L765.7,193.7 L769.9,192.4 L774.1,190.4 L778.2,192.9 L782.4,189.7 L786.6,203.7 L790.8,204.8 L795.0,200.4 L799.2,194.2 L803.3,188.9 L807.5,194.0 L811.7,202.8 L815.9,203.9 L820.1,190.3 L824.3,188.1 L828.5,191.5 L832.6,200.2 L836.8,198.6 L841.0,200.4 L845.2,196.8 L849.4,195.0 L853.6,207.5 L857.7,207.4 L861.9,202.2 L866.1,204.8 L870.3,210.8 L874.5,216.6 L878.7,223.4 L882.8,210.3 L887.0,201.7 L891.2,204.4 L895.4,196.0 L899.6,201.2 L903.8,203.6 L907.9,207.1 L912.1,207.4 L916.3,203.0 L920.5,190.9 L924.7,186.1 L928.9,186.0 L933.1,184.4 L937.2,185.0 L941.4,182.3 L945.6,186.5 L949.8,184.4 L954.0,181.1 L958.2,175.1 L962.3,179.1 L966.5,176.0 L970.7,173.8 L974.9,177.7 L979.1,188.1 L983.3,190.5 L987.4,185.0 L991.6,185.9 L995.8,172.4 L1000.0,168.6"} fill={"none"} stroke={"#7A8391"} strokeWidth={"1"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} stroke-dasharray={"4 3"} />
                      <path d={"M0.0,274.9 L4.2,265.3 L8.4,269.3 L12.6,273.9 L16.7,270.4 L20.9,258.2 L25.1,254.4 L29.3,260.7 L33.5,264.6 L37.7,263.7 L41.8,256.5 L46.0,255.4 L50.2,256.5 L54.4,256.8 L58.6,254.5 L62.8,258.1 L66.9,256.9 L71.1,254.1 L75.3,242.4 L79.5,241.6 L83.7,234.2 L87.9,239.6 L92.1,232.9 L96.2,230.7 L100.4,233.0 L104.6,231.9 L108.8,225.0 L113.0,225.9 L117.2,218.1 L121.3,207.1 L125.5,195.5 L129.7,183.9 L133.9,190.9 L138.1,187.5 L142.3,190.7 L146.4,183.4 L150.6,181.7 L154.8,179.1 L159.0,174.9 L163.2,177.5 L167.4,175.6 L171.5,179.1 L175.7,164.4 L179.9,166.2 L184.1,164.8 L188.3,175.0 L192.5,183.3 L196.7,187.5 L200.8,181.1 L205.0,175.0 L209.2,171.9 L213.4,174.8 L217.6,161.7 L221.8,167.1 L225.9,171.4 L230.1,167.0 L234.3,172.2 L238.5,169.3 L242.7,161.8 L246.9,161.0 L251.0,157.2 L255.2,155.7 L259.4,158.8 L263.6,178.1 L267.8,184.8 L272.0,183.6 L276.2,193.0 L280.3,195.4 L284.5,192.8 L288.7,183.0 L292.9,190.6 L297.1,192.8 L301.3,190.1 L305.4,185.5 L309.6,193.2 L313.8,180.0 L318.0,184.0 L322.2,175.8 L326.4,175.9 L330.5,172.0 L334.7,160.0 L338.9,154.2 L343.1,152.1 L347.3,157.4 L351.5,160.4 L355.6,168.5 L359.8,154.2 L364.0,163.0 L368.2,178.5 L372.4,166.7 L376.6,157.1 L380.8,158.3 L384.9,151.6 L389.1,155.7 L393.3,158.3 L397.5,153.8 L401.7,150.0 L405.9,151.8 L410.0,140.0 L414.2,134.0 L418.4,131.9 L422.6,138.4 L426.8,136.2 L431.0,137.1 L435.1,136.4 L439.3,130.0 L443.5,132.5 L447.7,129.5 L451.9,123.1 L456.1,119.6 L460.3,103.4 L464.4,113.6 L468.6,112.8 L472.8,119.4 L477.0,118.6 L481.2,100.9 L485.4,110.5 L489.5,111.2 L493.7,105.7 L497.9,103.9 L502.1,96.7 L506.3,105.7 L510.5,98.2 L514.6,103.3 L518.8,110.1 L523.0,105.2 L527.2,100.9 L531.4,104.5 L535.6,108.7 L539.7,108.8 L543.9,107.7 L548.1,107.7 L552.3,113.2 L556.5,127.2 L560.7,117.5 L564.9,115.2 L569.0,122.2 L573.2,131.3 L577.4,134.7 L581.6,136.3 L585.8,149.1 L590.0,138.8 L594.1,134.9 L598.3,135.9 L602.5,132.5 L606.7,129.9 L610.9,121.8 L615.1,119.6 L619.2,110.3 L623.4,99.0 L627.6,99.9 L631.8,101.8 L636.0,106.5 L640.2,106.9 L644.4,110.5 L648.5,109.4 L652.7,106.3 L656.9,101.6 L661.1,108.1 L665.3,99.9 L669.5,100.8 L673.6,100.5 L677.8,102.8 L682.0,114.8 L686.2,112.1 L690.4,122.6 L694.6,114.3 L698.7,112.9 L702.9,101.6 L707.1,96.2 L711.3,90.5 L715.5,80.2 L719.7,79.4 L723.8,68.2 L728.0,67.9 L732.2,65.2 L736.4,68.5 L740.6,63.9 L744.8,58.4 L749.0,60.6 L753.1,68.0 L757.3,67.2 L761.5,63.3 L765.7,63.3 L769.9,68.6 L774.1,72.3 L778.2,73.0 L782.4,89.3 L786.6,92.1 L790.8,81.5 L795.0,88.9 L799.2,89.3 L803.3,77.1 L807.5,71.4 L811.7,64.2 L815.9,64.1 L820.1,71.9 L824.3,51.8 L828.5,48.7 L832.6,46.1 L836.8,34.2 L841.0,27.7 L845.2,26.3 L849.4,32.5 L853.6,32.5 L857.7,32.4 L861.9,35.8 L866.1,40.5 L870.3,46.1 L874.5,45.8 L878.7,48.7 L882.8,44.9 L887.0,37.2 L891.2,34.0 L895.4,32.8 L899.6,21.5 L903.8,16.1 L907.9,24.8 L912.1,28.5 L916.3,26.2 L920.5,31.0 L924.7,24.9 L928.9,35.5 L933.1,47.1 L937.2,39.5 L941.4,34.7 L945.6,44.2 L949.8,42.7 L954.0,32.8 L958.2,39.1 L962.3,46.0 L966.5,53.0 L970.7,58.4 L974.9,68.9 L979.1,71.1 L983.3,79.6 L987.4,78.2 L991.6,62.4 L995.8,68.3 L1000.0,61.3"} fill={"none"} stroke={"#6B9EFF"} strokeWidth={"1.6"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                    </svg>
                    <i className={"mk buy"} style={{"left": "30.1%", "top": "calc(61.8% )"}} />
                    <i className={"mk buy"} style={{"left": "50.2%", "top": "calc(29.7% )"}} />
                    <i className={"mk buy"} style={{"left": "55.2%", "top": "calc(35.3% )"}} />
                    <i className={"mk buy"} style={{"left": "65.3%", "top": "calc(33.0% )"}} />
                    <i className={"mk sell"} style={{"left": "70.3%", "top": "calc(31.4% )"}} />
                    <i className={"mk sell"} style={{"left": "80.3%", "top": "calc(23.0% )"}} />
                    <i className={"mk sell"} style={{"left": "85.4%", "top": "calc(7.6% )"}} />
                    <i className={"mk buy"} style={{"left": "90.4%", "top": "calc(2.0% )"}} />
                  </div>
                </div>
              </div>
              <div>
                <div className={"chart"} style={{"height": "100%"}}>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.39735894978769526 - 6px)"}}>{"−0.25%"}</span>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.7947178995753905 - 6px)"}}>{"−0.50%"}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0)", "transform": "translateX(-0%)"}}>{"07-06"}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.2)", "transform": "translateX(-50%)"}}>{"07-07"}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.4)", "transform": "translateX(-50%)"}}>{"07-09"}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.6)", "transform": "translateX(-50%)"}}>{"07-10"}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.8)", "transform": "translateX(-50%)"}}>{"07-13"}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 1)", "transform": "translateX(-100%)"}}>{"07-14"}</span>
                  <div className={"plot"} style={{"left": "0", "right": "46px", "top": "6px", "bottom": "16px"}}>
                    <svg viewBox={"0 0 1000 100"} preserveAspectRatio={"none"}>
                      <line x1={"0"} x2={"1000"} y1={"33.0"} y2={"33.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line x1={"0"} x2={"1000"} y1={"66.0"} y2={"66.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"100"} x1={"200.0"} x2={"200.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"100"} x1={"400.0"} x2={"400.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"100"} x1={"600.0"} x2={"600.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"100"} x1={"800.0"} x2={"800.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <path d={"M0.0,0.0 L4.2,0.0 L8.4,5.8 L12.6,12.5 L16.7,7.5 L20.9,0.0 L25.1,0.0 L29.3,9.3 L33.5,14.8 L37.7,13.6 L41.8,3.0 L46.0,1.4 L50.2,3.1 L54.4,3.5 L58.6,0.2 L62.8,5.4 L66.9,3.7 L71.1,0.0 L75.3,0.0 L79.5,0.0 L83.7,0.0 L87.9,7.9 L92.1,0.0 L96.2,0.0 L100.4,3.3 L104.6,1.8 L108.8,0.0 L113.0,1.3 L117.2,0.0 L121.3,0.0 L125.5,0.0 L129.7,0.0 L133.9,10.1 L138.1,5.2 L142.3,9.8 L146.4,0.0 L150.6,0.0 L154.8,0.0 L159.0,0.0 L163.2,3.8 L167.4,1.1 L171.5,6.1 L175.7,0.0 L179.9,2.5 L184.1,0.6 L188.3,15.3 L192.5,27.4 L196.7,33.4 L200.8,24.2 L205.0,15.3 L209.2,10.9 L213.4,15.1 L217.6,0.0 L221.8,7.8 L225.9,14.1 L230.1,7.7 L234.3,15.3 L238.5,11.0 L242.7,0.2 L246.9,0.0 L251.0,0.0 L255.2,0.0 L259.4,4.5 L263.6,32.5 L267.8,42.1 L272.0,40.4 L276.2,54.0 L280.3,57.5 L284.5,53.8 L288.7,39.5 L292.9,50.6 L297.1,53.7 L301.3,49.9 L305.4,43.2 L309.6,54.3 L313.8,35.2 L318.0,41.1 L322.2,29.1 L326.4,29.2 L330.5,23.6 L334.7,6.2 L338.9,0.0 L343.1,0.0 L347.3,7.7 L351.5,12.1 L355.6,23.7 L359.8,3.0 L364.0,15.8 L368.2,38.3 L372.4,21.1 L376.6,7.3 L380.8,8.9 L384.9,0.0 L389.1,6.0 L393.3,9.7 L397.5,3.2 L401.7,0.0 L405.9,2.6 L410.0,0.0 L414.2,0.0 L418.4,0.0 L422.6,9.4 L426.8,6.4 L431.0,7.6 L435.1,6.6 L439.3,0.0 L443.5,3.7 L447.7,0.0 L451.9,0.0 L456.1,0.0 L460.3,0.0 L464.4,14.7 L468.6,13.6 L472.8,23.0 L477.0,22.0 L481.2,0.0 L485.4,13.8 L489.5,14.8 L493.7,6.9 L497.9,4.3 L502.1,0.0 L506.3,13.0 L510.5,2.1 L514.6,9.4 L518.8,19.2 L523.0,12.2 L527.2,6.0 L531.4,11.2 L535.6,17.2 L539.7,17.4 L543.9,15.8 L548.1,15.8 L552.3,23.7 L556.5,44.0 L560.7,29.9 L564.9,26.6 L569.0,36.7 L573.2,49.9 L577.4,54.8 L581.6,57.0 L585.8,75.5 L590.0,60.7 L594.1,55.0 L598.3,56.5 L602.5,51.5 L606.7,47.8 L610.9,36.1 L615.1,33.0 L619.2,19.5 L623.4,3.3 L627.6,4.6 L631.8,7.3 L636.0,14.0 L640.2,14.6 L644.4,19.9 L648.5,18.2 L652.7,13.7 L656.9,7.1 L661.1,16.4 L665.3,4.6 L669.5,5.9 L673.6,5.4 L677.8,8.7 L682.0,26.1 L686.2,22.1 L690.4,37.3 L694.6,25.3 L698.7,23.3 L702.9,7.0 L707.1,0.0 L711.3,0.0 L715.5,0.0 L719.7,0.0 L723.8,0.0 L728.0,0.0 L732.2,0.0 L736.4,4.9 L740.6,0.0 L744.8,0.0 L749.0,3.2 L753.1,13.8 L757.3,12.6 L761.5,7.1 L765.7,7.1 L769.9,14.8 L774.1,20.1 L778.2,21.1 L782.4,44.4 L786.6,48.4 L790.8,33.3 L795.0,43.9 L799.2,44.4 L803.3,26.9 L807.5,18.7 L811.7,8.4 L815.9,8.3 L820.1,19.4 L824.3,0.0 L828.5,0.0 L832.6,0.0 L836.8,0.0 L841.0,0.0 L845.2,0.0 L849.4,8.9 L853.6,8.9 L857.7,8.8 L861.9,13.7 L866.1,20.4 L870.3,28.4 L874.5,28.0 L878.7,32.1 L882.8,26.7 L887.0,15.6 L891.2,11.1 L895.4,9.4 L899.6,0.0 L903.8,0.0 L907.9,12.5 L912.1,17.8 L916.3,14.5 L920.5,21.3 L924.7,12.6 L928.9,27.8 L933.1,44.4 L937.2,33.6 L941.4,26.6 L945.6,40.3 L949.8,38.1 L954.0,23.9 L958.2,33.0 L962.3,42.8 L966.5,52.8 L970.7,60.6 L974.9,75.6 L979.1,78.7 L983.3,90.9 L987.4,88.9 L991.6,66.3 L995.8,74.8 L1000.0,64.7 L1000,0 L0,0 Z"} fill={"#E06C75"} fillOpacity={".10"} stroke={"none"} />
                      <path d={"M0.0,0.0 L4.2,0.0 L8.4,5.8 L12.6,12.5 L16.7,7.5 L20.9,0.0 L25.1,0.0 L29.3,9.3 L33.5,14.8 L37.7,13.6 L41.8,3.0 L46.0,1.4 L50.2,3.1 L54.4,3.5 L58.6,0.2 L62.8,5.4 L66.9,3.7 L71.1,0.0 L75.3,0.0 L79.5,0.0 L83.7,0.0 L87.9,7.9 L92.1,0.0 L96.2,0.0 L100.4,3.3 L104.6,1.8 L108.8,0.0 L113.0,1.3 L117.2,0.0 L121.3,0.0 L125.5,0.0 L129.7,0.0 L133.9,10.1 L138.1,5.2 L142.3,9.8 L146.4,0.0 L150.6,0.0 L154.8,0.0 L159.0,0.0 L163.2,3.8 L167.4,1.1 L171.5,6.1 L175.7,0.0 L179.9,2.5 L184.1,0.6 L188.3,15.3 L192.5,27.4 L196.7,33.4 L200.8,24.2 L205.0,15.3 L209.2,10.9 L213.4,15.1 L217.6,0.0 L221.8,7.8 L225.9,14.1 L230.1,7.7 L234.3,15.3 L238.5,11.0 L242.7,0.2 L246.9,0.0 L251.0,0.0 L255.2,0.0 L259.4,4.5 L263.6,32.5 L267.8,42.1 L272.0,40.4 L276.2,54.0 L280.3,57.5 L284.5,53.8 L288.7,39.5 L292.9,50.6 L297.1,53.7 L301.3,49.9 L305.4,43.2 L309.6,54.3 L313.8,35.2 L318.0,41.1 L322.2,29.1 L326.4,29.2 L330.5,23.6 L334.7,6.2 L338.9,0.0 L343.1,0.0 L347.3,7.7 L351.5,12.1 L355.6,23.7 L359.8,3.0 L364.0,15.8 L368.2,38.3 L372.4,21.1 L376.6,7.3 L380.8,8.9 L384.9,0.0 L389.1,6.0 L393.3,9.7 L397.5,3.2 L401.7,0.0 L405.9,2.6 L410.0,0.0 L414.2,0.0 L418.4,0.0 L422.6,9.4 L426.8,6.4 L431.0,7.6 L435.1,6.6 L439.3,0.0 L443.5,3.7 L447.7,0.0 L451.9,0.0 L456.1,0.0 L460.3,0.0 L464.4,14.7 L468.6,13.6 L472.8,23.0 L477.0,22.0 L481.2,0.0 L485.4,13.8 L489.5,14.8 L493.7,6.9 L497.9,4.3 L502.1,0.0 L506.3,13.0 L510.5,2.1 L514.6,9.4 L518.8,19.2 L523.0,12.2 L527.2,6.0 L531.4,11.2 L535.6,17.2 L539.7,17.4 L543.9,15.8 L548.1,15.8 L552.3,23.7 L556.5,44.0 L560.7,29.9 L564.9,26.6 L569.0,36.7 L573.2,49.9 L577.4,54.8 L581.6,57.0 L585.8,75.5 L590.0,60.7 L594.1,55.0 L598.3,56.5 L602.5,51.5 L606.7,47.8 L610.9,36.1 L615.1,33.0 L619.2,19.5 L623.4,3.3 L627.6,4.6 L631.8,7.3 L636.0,14.0 L640.2,14.6 L644.4,19.9 L648.5,18.2 L652.7,13.7 L656.9,7.1 L661.1,16.4 L665.3,4.6 L669.5,5.9 L673.6,5.4 L677.8,8.7 L682.0,26.1 L686.2,22.1 L690.4,37.3 L694.6,25.3 L698.7,23.3 L702.9,7.0 L707.1,0.0 L711.3,0.0 L715.5,0.0 L719.7,0.0 L723.8,0.0 L728.0,0.0 L732.2,0.0 L736.4,4.9 L740.6,0.0 L744.8,0.0 L749.0,3.2 L753.1,13.8 L757.3,12.6 L761.5,7.1 L765.7,7.1 L769.9,14.8 L774.1,20.1 L778.2,21.1 L782.4,44.4 L786.6,48.4 L790.8,33.3 L795.0,43.9 L799.2,44.4 L803.3,26.9 L807.5,18.7 L811.7,8.4 L815.9,8.3 L820.1,19.4 L824.3,0.0 L828.5,0.0 L832.6,0.0 L836.8,0.0 L841.0,0.0 L845.2,0.0 L849.4,8.9 L853.6,8.9 L857.7,8.8 L861.9,13.7 L866.1,20.4 L870.3,28.4 L874.5,28.0 L878.7,32.1 L882.8,26.7 L887.0,15.6 L891.2,11.1 L895.4,9.4 L899.6,0.0 L903.8,0.0 L907.9,12.5 L912.1,17.8 L916.3,14.5 L920.5,21.3 L924.7,12.6 L928.9,27.8 L933.1,44.4 L937.2,33.6 L941.4,26.6 L945.6,40.3 L949.8,38.1 L954.0,23.9 L958.2,33.0 L962.3,42.8 L966.5,52.8 L970.7,60.6 L974.9,75.6 L979.1,78.7 L983.3,90.9 L987.4,88.9 L991.6,66.3 L995.8,74.8 L1000.0,64.7"} fill={"none"} stroke={"#E06C75"} strokeWidth={"1.2"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={"p"} style={{"height": "100%"}}>
            <div className={"tabs "}>
              <button className={"tab " + (tab === "or" ? "on" : "")} onClick={() => setTab("or")}>
                {"Orders "}
                <span className={"ct"}>{"412"}</span>
              </button>
              <button className={"tab " + (tab === "fi" ? "on" : "")} onClick={() => setTab("fi")}>
                {"Fills "}
                <span className={"ct"}>{"400"}</span>
              </button>
              <button className={"tab " + (tab === "po" ? "on" : "")} onClick={() => setTab("po")}>
                {"Positions "}
                <span className={"ct"}>{"3"}</span>
              </button>
              <button className={"tab " + (tab === "me" ? "on" : "")} onClick={() => setTab("me")}>{"Performance metrics"}</button>
              <button className={"tab " + (tab === "co" ? "on" : "")} onClick={() => setTab("co")}>{"Configuration"}</button>
              <button className={"tab " + (tab === "lo" ? "on" : "")} onClick={() => setTab("lo")}>{"Execution logs"}</button>
            </div>
            <div className={"pb"}>
              {tab === "or" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
                  <table className={"t dn"}>
                    <thead>
                      <tr>
                        <th className={""}>{"Order"}</th>
                        <th className={""}>{"Sym"}</th>
                        <th className={""}>{"Side"}</th>
                        <th className={"r"}>{"Qty"}</th>
                        <th className={"r"}>{"Filled"}</th>
                        <th className={"r"}>{"Limit"}</th>
                        <th className={""}>{"Status"}</th>
                        <th className={"r"}>{"Submitted"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className={""}>
                          <a className={"acc mono"} href={"/orders"}>{"ord_7f3a"}</a>
                        </td>
                        <td className={""}>{"AAPL"}</td>
                        <td className={""}>
                          <span className={"pos"}>{"BUY"}</span>
                        </td>
                        <td className={"r mono"}>{"100"}</td>
                        <td className={"r mono"}>{"100"}</td>
                        <td className={"r mono"}>{"214.33"}</td>
                        <td className={""}>
                          <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                            <i className={"dot g"} />
                            {"filled"}
                          </span>
                        </td>
                        <td className={"r mono"}>{"14:32:07.412"}</td>
                      </tr>
                      <tr>
                        <td className={""}>
                          <a className={"acc mono"} href={"/orders"}>{"ord_7f3b"}</a>
                        </td>
                        <td className={""}>{"AAPL"}</td>
                        <td className={""}>
                          <span className={"pos"}>{"BUY"}</span>
                        </td>
                        <td className={"r mono"}>{"60"}</td>
                        <td className={"r mono"}>{"0"}</td>
                        <td className={"r mono"}>{"214.33"}</td>
                        <td className={""}>
                          <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                            <i className={"dot r"} />
                            {"rejected"}
                          </span>
                        </td>
                        <td className={"r mono"}>{"14:32:07.780"}</td>
                      </tr>
                      <tr>
                        <td className={""}>
                          <a className={"acc mono"} href={"/orders"}>{"ord_7f39"}</a>
                        </td>
                        <td className={""}>{"MSFT"}</td>
                        <td className={""}>
                          <span className={"neg"}>{"SELL"}</span>
                        </td>
                        <td className={"r mono"}>{"47"}</td>
                        <td className={"r mono"}>{"47"}</td>
                        <td className={"r mono"}>{"423.60"}</td>
                        <td className={""}>
                          <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                            <i className={"dot g"} />
                            {"filled"}
                          </span>
                        </td>
                        <td className={"r mono"}>{"14:21:40.118"}</td>
                      </tr>
                      <tr>
                        <td className={""}>
                          <a className={"acc mono"} href={"/orders"}>{"ord_7f38"}</a>
                        </td>
                        <td className={""}>{"NVDA"}</td>
                        <td className={""}>
                          <span className={"pos"}>{"BUY"}</span>
                        </td>
                        <td className={"r mono"}>{"220"}</td>
                        <td className={"r mono"}>{"180"}</td>
                        <td className={"r mono"}>{"130.62"}</td>
                        <td className={""}>
                          <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                            <i className={"dot y"} />
                            {"partially filled"}
                          </span>
                        </td>
                        <td className={"r mono"}>{"14:11:02.990"}</td>
                      </tr>
                      <tr>
                        <td className={""}>
                          <a className={"acc mono"} href={"/orders"}>{"ord_7f37"}</a>
                        </td>
                        <td className={""}>{"AAPL"}</td>
                        <td className={""}>
                          <span className={"neg"}>{"SELL"}</span>
                        </td>
                        <td className={"r mono"}>{"100"}</td>
                        <td className={"r mono"}>{"100"}</td>
                        <td className={"r mono"}>{"214.10"}</td>
                        <td className={""}>
                          <span style={{"display": "inline-flex", "alignItems": "center", "gap": "6px"}}>
                            <i className={"dot g"} />
                            {"filled"}
                          </span>
                        </td>
                        <td className={"r mono"}>{"13:58:31.274"}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
</>}
              {tab === "fi" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
                  <table className={"t dn"}>
                    <thead>
                      <tr>
                        <th className={""}>{"Fill"}</th>
                        <th className={""}>{"Order"}</th>
                        <th className={""}>{"Sym"}</th>
                        <th className={"r"}>{"Qty"}</th>
                        <th className={"r"}>{"Price"}</th>
                        <th className={"r"}>{"Fee"}</th>
                        <th className={"r"}>{"Time"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className={""}>{"fl_900"}</td>
                        <td className={""}>{"ord_7f3a"}</td>
                        <td className={""}>{"AAPL"}</td>
                        <td className={"r mono"}>{"100"}</td>
                        <td className={"r mono"}>{"214.32"}</td>
                        <td className={"r mono"}>{"0.35"}</td>
                        <td className={"r mono"}>{"14:32:07.412"}</td>
                      </tr>
                      <tr>
                        <td className={""}>{"fl_901"}</td>
                        <td className={""}>{"ord_7f3a"}</td>
                        <td className={""}>{"AAPL"}</td>
                        <td className={"r mono"}>{"47"}</td>
                        <td className={"r mono"}>{"423.60"}</td>
                        <td className={"r mono"}>{"0.35"}</td>
                        <td className={"r mono"}>{"14:21:40.118"}</td>
                      </tr>
                      <tr>
                        <td className={""}>{"fl_902"}</td>
                        <td className={""}>{"ord_7f3a"}</td>
                        <td className={""}>{"AAPL"}</td>
                        <td className={"r mono"}>{"120"}</td>
                        <td className={"r mono"}>{"130.60"}</td>
                        <td className={"r mono"}>{"0.35"}</td>
                        <td className={"r mono"}>{"14:11:03.002"}</td>
                      </tr>
                      <tr>
                        <td className={""}>{"fl_903"}</td>
                        <td className={""}>{"ord_7f3a"}</td>
                        <td className={""}>{"AAPL"}</td>
                        <td className={"r mono"}>{"60"}</td>
                        <td className={"r mono"}>{"130.61"}</td>
                        <td className={"r mono"}>{"0.35"}</td>
                        <td className={"r mono"}>{"14:11:03.490"}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
</>}
              {tab === "po" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
                  <table className={"t dn"}>
                    <thead>
                      <tr>
                        <th className={""}>{"Sym"}</th>
                        <th className={"r"}>{"Qty"}</th>
                        <th className={"r"}>{"Avg entry"}</th>
                        <th className={"r"}>{"Mark"}</th>
                        <th className={"r"}>{"Unrealized"}</th>
                        <th className={"r"}>{"Realized"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className={""}>{"AAPL"}</td>
                        <td className={"r mono"}>{"300"}</td>
                        <td className={"r mono"}>{"213.84"}</td>
                        <td className={"r mono"}>{"214.52"}</td>
                        <td className={"r mono"}>
                          <span className={"pos"}>{"+204.00"}</span>
                        </td>
                        <td className={"r mono"}>
                          <span className={"pos"}>{"+1,420.10"}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className={""}>{"MSFT"}</td>
                        <td className={"r mono"}>{"120"}</td>
                        <td className={"r mono"}>{"421.10"}</td>
                        <td className={"r mono"}>{"423.77"}</td>
                        <td className={"r mono"}>
                          <span className={"pos"}>{"+320.40"}</span>
                        </td>
                        <td className={"r mono"}>
                          <span className={"pos"}>{"+612.80"}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className={""}>{"NVDA"}</td>
                        <td className={"r mono"}>{"-80"}</td>
                        <td className={"r mono"}>{"131.02"}</td>
                        <td className={"r mono"}>{"130.48"}</td>
                        <td className={"r mono"}>
                          <span className={"pos"}>{"+43.20"}</span>
                        </td>
                        <td className={"r mono"}>
                          <span className={"neg"}>{"−88.00"}</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
</>}
              {tab === "me" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
                  <div className={"pad"} style={{"display": "grid", "gridTemplateColumns": "1fr 1fr 1fr", "gap": "22px"}}>
                    <div className={"kv "}>
                      <div>{"Total return"}</div>
                      <div>{"+1.84%"}</div>
                      <div>{"Annualized"}</div>
                      <div>{"n/a · 7 sessions"}</div>
                      <div>{"Sharpe"}</div>
                      <div>{"2.12"}</div>
                      <div>{"Sortino"}</div>
                      <div>{"3.05"}</div>
                    </div>
                    <div className={"kv "}>
                      <div>{"Max drawdown"}</div>
                      <div>{"−0.68%"}</div>
                      <div>{"Profit factor"}</div>
                      <div>{"1.62"}</div>
                      <div>{"Win rate"}</div>
                      <div>{"54.2%"}</div>
                      <div>{"Avg win / loss"}</div>
                      <div>{"1.38"}</div>
                    </div>
                    <div className={"kv "}>
                      <div>{"Fill rate"}</div>
                      <div>{"97.1%"}</div>
                      <div>{"Partial fills"}</div>
                      <div>{"3.2%"}</div>
                      <div>{"Rejections"}</div>
                      <div>{"0.5%"}</div>
                      <div>{"Turnover"}</div>
                      <div>{"4.2×"}</div>
                    </div>
                  </div>
                </div>
</>}
              {tab === "co" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
                  <div className={"pad code"} style={{"fontSize": "11.5px", "lineHeight": "17px"}}>{"{\n  \"run_id\": \"run_0a41\",\n  \"strategy\": {\"name\": \"ma_cross_v3\", \"version\": \"v3\", \"hash\": \"4e1a9c\"},\n  \"dataset\": {\"id\": \"us_eq_l1\", \"version\": \"v14\", \"checksum\": \"9c1e…b27a\"},\n  \"instruments\": [\"AAPL\", \"MSFT\", \"NVDA\"],\n  \"range\": [\"2026-07-06\", \"2026-07-14\"],\n  \"initial_capital\": 1000000,\n  \"execution\": {\"latency_ms\": 0, \"fee\": {\"per_share\": 0.0035, \"min\": 0.35}, \"slippage\": \"none\"},\n  \"risk_profile\": \"conservative\",\n  \"seed\": 42\n}"}</div>
                </div>
</>}
              {tab === "lo" && <>
<div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
                  <div className={"pad mono xs sec"} style={{"lineHeight": "1.7"}}>
                    {"14:21:03 INFO  workflow wf_0a41 started · worker w-03"}
                    <br />
                    {"14:21:04 INFO  dataset us_eq_l1@v14 loaded 2,391,774 events (0.9 s)"}
                    <br />
                    {"14:21:41 INFO  replay complete · 412 orders · 400 filled"}
                    <br />
                    {"14:21:41 INFO  persisted results (1.1 s)"}
                    <br />
                    {"14:21:41 INFO  workflow completed in 38.2 s"}
                  </div>
                </div>
</>}
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>;
}
