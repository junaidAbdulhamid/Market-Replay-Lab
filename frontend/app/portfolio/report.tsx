"use client";
import { useState } from "react";
import { AccountTable } from "../components/account-table";
import { OverviewShell } from "../(overview)/overview";
import { type PortfolioData } from "../../src/data/portfolio";

export function PortfolioReport({ data }: { data: PortfolioData }) {
  const [tab, setTab] = useState("li");
  return <OverviewShell page="portfolio" breadcrumb={<div className={"crumb"}>
  <span>{data.copy.account}</span>
  <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
    <path d={"m9 6 6 6-6 6"} />
  </svg>
  <span>{data.copy.portfolio}</span>
  <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
    <path d={"m9 6 6 6-6 6"} />
  </svg>
  <b>{data.copy.paperMain}</b>
</div>} panels={<>
<main className={"main"}>
  <div className={"bar"}>
    <span className={"ttl"}>{data.copy.portfolio}</span>
    <span className={"sp"} />
    <span className={"sel"} style={{"height": "24px"}}>
      {data.copy.accountPaperMain}
      <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
        <path d={"m6 9 6 6 6-6"} />
      </svg>
    </span>
    <span className={"chip"}>{data.copy.simulatedNoBrokerage}</span>
  </div>
  <div style={{"display": "flex", "background": "#13161B", "borderBottom": "1px solid #282D35", "flex": "none"}}>
    <div style={{"flex": "1", "padding": "8px 16px", "borderRight": "1px solid #1e232a"}}>
      <div className={"xs mut"}>{data.copy.totalEquity}</div>
      <div className={"mono "} style={{"fontSize": "17px", "fontWeight": "500"}}>{data.copy.value1001284}</div>
    </div>
    <div style={{"flex": "1", "padding": "8px 16px", "borderRight": "1px solid #1e232a"}}>
      <div className={"xs mut"}>{data.copy.availableCash}</div>
      <div className={"mono "} style={{"fontSize": "17px", "fontWeight": "500"}}>{data.copy.value752410}</div>
    </div>
    <div style={{"flex": "1", "padding": "8px 16px", "borderRight": "1px solid #1e232a"}}>
      <div className={"xs mut"}>{data.copy.reservedCapital}</div>
      <div className={"mono "} style={{"fontSize": "17px", "fontWeight": "500"}}>{data.copy.value6430}</div>
    </div>
    <div style={{"flex": "1", "padding": "8px 16px", "borderRight": "1px solid #1e232a"}}>
      <div className={"xs mut"}>{data.copy.buyingPower}</div>
      <div className={"mono "} style={{"fontSize": "17px", "fontWeight": "500"}}>{data.copy.value1496780}</div>
    </div>
    <div style={{"flex": "1", "padding": "8px 16px", "borderRight": "1px solid #1e232a"}}>
      <div className={"xs mut"}>{data.copy.realizedPL}</div>
      <div className={"mono pos"} style={{"fontSize": "17px", "fontWeight": "500"}}>{data.copy.value2181}</div>
    </div>
    <div style={{"flex": "1", "padding": "8px 16px", "borderRight": "1px solid #1e232a"}}>
      <div className={"xs mut"}>{data.copy.unrealizedPL}</div>
      <div className={"mono pos"} style={{"fontSize": "17px", "fontWeight": "500"}}>{data.copy.value67}</div>
    </div>
  </div>
  <div className={"g1"} style={{"flex": "1", "gridTemplateRows": "236px 218px 1fr"}}>
    <div style={{"minHeight": "0"}}>
      <div className={"g1"} style={{"gridTemplateColumns": "1fr 330px", "height": "100%"}}>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{data.copy.portfolioEquity}</span>
            <span className={"mt"}>{data.copy.paperUsd}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"padding": "2px 8px", "height": "100%"}}>
              <div className={"chart"} style={{"height": "100%"}}>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.8 - 6px)"}}>{data.copy.value10008M}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.6 - 6px)"}}>{data.copy.value10028M}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.4 - 6px)"}}>{data.copy.value10048M}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.19999999999999996 - 6px)"}}>{data.copy.value10068M}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0)", "transform": "translateX(-0%)"}}>{data.copy.value0706}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.5)", "transform": "translateX(-50%)"}}>{data.copy.value0710}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 1)", "transform": "translateX(-100%)"}}>{data.copy.value0714}</span>
                <div className={"plot"} style={{"left": "0", "right": "46px", "top": "6px", "bottom": "16px"}}>
                  <svg viewBox={"0 0 1000 300"} preserveAspectRatio={"none"}>
                    <line x1={"0"} x2={"1000"} y1={"75.0"} y2={"75.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"0"} x2={"1000"} y1={"150.0"} y2={"150.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"0"} x2={"1000"} y1={"225.0"} y2={"225.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"200.0"} x2={"200.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"400.0"} x2={"400.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"600.0"} x2={"600.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"800.0"} x2={"800.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <path d={data.series[0].path} fill={"#6B9EFF"} fillOpacity={".07"} stroke={"none"} />
                    <path d={data.series[1].path} fill={"none"} stroke={"#6B9EFF"} strokeWidth={"1.5"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{data.copy.allocationExposure}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div className={"pad"}>
              <div className={"hd"}>{data.copy.assetAllocation}</div>
              <div style={{"display": "flex", "height": "16px", "borderRadius": "2px", "overflow": "hidden"}}>
                <i style={{"width": "24.8%", "background": "#6B9EFF"}} />
                <i style={{"width": "7%", "background": "#8fb4ff"}} />
                <i style={{"width": "5.2%", "background": "#9AA7BD"}} />
                <i style={{"width": "11.2%", "background": "#5d6b82"}} />
                <i style={{"width": "8.1%", "background": "#3f4a5c"}} />
                <i style={{"width": "43.7%", "background": "#20252C"}} />
              </div>
              <div style={{"display": "flex", "gap": "10px", "flexWrap": "wrap", "marginTop": "6px"}} className={"xs sec"}>
                <span>{data.copy.aapl248}</span>
                <span>{data.copy.msft70}</span>
                <span>{data.copy.nvda52}</span>
                <span>{data.copy.spy112}</span>
                <span>{data.copy.qqq81}</span>
                <span className={"mut"}>{data.copy.cash437}</span>
              </div>
              <div className={"hr"} />
              <div className={"hd"}>{data.copy.netExposureByInstrumentEquity}</div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "20px"}}>
                <span className={"mono xs"} style={{"width": "38px"}}>{data.copy.aapl}</span>
                <div style={{"flex": "1", "height": "8px", "position": "relative", "background": "#1b2029"}}>
                  <i style={{"position": "absolute", "left": "50%", "width": "41.3%", "top": "0", "bottom": "0", "background": "#34B88A", "opacity": ".8"}} />
                  <i style={{"position": "absolute", "left": "50%", "top": "-2px", "bottom": "-2px", "borderLeft": "1px solid #4f5865"}} />
                </div>
                <span className={"mono xs pos"} style={{"width": "44px", "textAlign": "right"}}>{data.copy.value248}</span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "20px"}}>
                <span className={"mono xs"} style={{"width": "38px"}}>{data.copy.msft}</span>
                <div style={{"flex": "1", "height": "8px", "position": "relative", "background": "#1b2029"}}>
                  <i style={{"position": "absolute", "left": "50%", "width": "11.7%", "top": "0", "bottom": "0", "background": "#34B88A", "opacity": ".8"}} />
                  <i style={{"position": "absolute", "left": "50%", "top": "-2px", "bottom": "-2px", "borderLeft": "1px solid #4f5865"}} />
                </div>
                <span className={"mono xs pos"} style={{"width": "44px", "textAlign": "right"}}>{data.copy.value70}</span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "20px"}}>
                <span className={"mono xs"} style={{"width": "38px"}}>{data.copy.nvda}</span>
                <div style={{"flex": "1", "height": "8px", "position": "relative", "background": "#1b2029"}}>
                  <i style={{"position": "absolute", "right": "50%", "width": "8.7%", "top": "0", "bottom": "0", "background": "#E06C75", "opacity": ".8"}} />
                  <i style={{"position": "absolute", "left": "50%", "top": "-2px", "bottom": "-2px", "borderLeft": "1px solid #4f5865"}} />
                </div>
                <span className={"mono xs neg"} style={{"width": "44px", "textAlign": "right"}}>{data.copy.value52}</span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "20px"}}>
                <span className={"mono xs"} style={{"width": "38px"}}>{data.copy.spy}</span>
                <div style={{"flex": "1", "height": "8px", "position": "relative", "background": "#1b2029"}}>
                  <i style={{"position": "absolute", "left": "50%", "width": "18.7%", "top": "0", "bottom": "0", "background": "#34B88A", "opacity": ".8"}} />
                  <i style={{"position": "absolute", "left": "50%", "top": "-2px", "bottom": "-2px", "borderLeft": "1px solid #4f5865"}} />
                </div>
                <span className={"mono xs pos"} style={{"width": "44px", "textAlign": "right"}}>{data.copy.value112}</span>
              </div>
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "20px"}}>
                <span className={"mono xs"} style={{"width": "38px"}}>{data.copy.qqq}</span>
                <div style={{"flex": "1", "height": "8px", "position": "relative", "background": "#1b2029"}}>
                  <i style={{"position": "absolute", "left": "50%", "width": "13.5%", "top": "0", "bottom": "0", "background": "#34B88A", "opacity": ".8"}} />
                  <i style={{"position": "absolute", "left": "50%", "top": "-2px", "bottom": "-2px", "borderLeft": "1px solid #4f5865"}} />
                </div>
                <span className={"mono xs pos"} style={{"width": "44px", "textAlign": "right"}}>{data.copy.value81}</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
    <section className={"p "} style={{"height": "100%"}}>
      <div className={"ph"}>
        <span>{data.copy.positions}</span>
        <span className={"mt"}>{data.copy.clickARowToInspectLineage}</span>
        <span className={"sp"} />
      </div>
      <div className={"pb"} style={{}}>
        <AccountTable table={data.tables.positions} />
      </div>
    </section>
    <div className={"p"} style={{"height": "100%"}}>
      <div className={"tabs "}>
        <button className={"tab " + (tab === "li" ? "on" : "")} onClick={() => setTab("li")}>{data.copy.positionLineageAapl}</button>
        <button className={"tab " + (tab === "tx" ? "on" : "")} onClick={() => setTab("tx")}>{data.copy.transactions}</button>
        <button className={"tab " + (tab === "ca" ? "on" : "")} onClick={() => setTab("ca")}>{data.copy.cashMovements}</button>
        <button className={"tab " + (tab === "sn" ? "on" : "")} onClick={() => setTab("sn")}>{data.copy.portfolioSnapshots}</button>
        <button className={"tab " + (tab === "fe" ? "on" : "")} onClick={() => setTab("fe")}>{data.copy.fees}</button>
        <button className={"tab " + (tab === "ph" ? "on" : "")} onClick={() => setTab("ph")}>{data.copy.positionHistory}</button>
      </div>
      <div className={"pb"}>
        {tab === "li" && <> <div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
            <AccountTable table={data.tables.lineage} />
          </div> </>}
        {tab === "tx" && <> <div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
            <AccountTable table={data.tables.transactions} />
          </div> </>}
        {tab === "ca" && <> <div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
            <AccountTable table={data.tables.cashMovements} />
          </div> </>}
        {tab === "sn" && <> <div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
            <AccountTable table={data.tables.snapshots} />
          </div> </>}
        {tab === "fe" && <> <div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
            <AccountTable table={data.tables.fees} />
          </div> </>}
        {tab === "ph" && <> <div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
            <AccountTable table={data.tables.history} />
          </div> </>}
      </div>
    </div>
  </div>
</main>

</>} />;
}
