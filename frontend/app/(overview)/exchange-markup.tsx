"use client";

import { Fragment, useState } from "react";
import type { ExchangeData, OrderDetail, OrderKey, OrderLane, ExchangePart, ExchangeTableData, ExecutionAssumption, LadderQuantity, LadderSnapshot } from "../../src/data/exchange";

function CellContent({ parts }: { parts: ExchangePart[] }) {
  return parts.map(({ tag: Tag, text, unavailableDisplay, children, ...props }, index) => (
    Tag ? <Tag key={index} {...props}>{children ? <CellContent parts={children} /> : text ?? unavailableDisplay}</Tag> : <Fragment key={index}>{text ?? unavailableDisplay}</Fragment>
  ));
}

function DetailPairs({ rows }: { rows: ExecutionAssumption[] }) {
  return rows.map(({ label, value }) => (
    <Fragment key={label}><div>{label}</div><div><CellContent parts={value.parts} /></div></Fragment>
  ));
}

function ExchangeTable({ data }: { data: ExchangeTableData }) {
  return (
    <table className="t dn">
      {data.columns && <colgroup>{data.columns.map((style, index) => <col key={index} style={style} />)}</colgroup>}
      <thead><tr>{data.headers.map((cell, index) => <th className={cell.className} key={index}><CellContent parts={cell.parts} /></th>)}</tr></thead>
      <tbody>{data.rows.map((row, index) => (
        <tr key={index}>{row.map((cell, column) => <td className={cell.className} key={column}><CellContent parts={cell.parts} /></td>)}</tr>
      ))}</tbody>
    </table>
  );
}

function LadderSide({ quantity, side }: { quantity: LadderQuantity | null; side: "bid" | "ask" }) {
  const edge = side === "bid" ? "right" : "left";
  return (
    <div style={{ minWidth: 0 }}>
      {quantity ? <div style={{ position: "relative", height: "100%" }}>
        <i style={{ position: "absolute", [edge]: 0, top: "3px", bottom: "3px", width: quantity.width,
          background: side === "bid" ? "rgba(52,184,138,.28)" : "rgba(224,108,117,.28)" }} />
        <span className="mono" style={{ position: "absolute", [edge]: "8px", top: "4px" }}>{quantity.quantity}</span>
      </div> : <div className="hatch" style={{ height: "100%" }} />}
    </div>
  );
}

function Ladder({ snapshot }: { snapshot: LadderSnapshot }) {
  return (
    <div style={{ position: "static" }}>
      {snapshot.levels.map(level => (
        <div key={level.price} style={{ display: "grid", gridTemplateColumns: "1fr 72px 1fr", height: "24px",
          borderBottom: "1px solid #1b1f25", boxShadow: level.touch ? "inset 0 0 0 1px #2f353e" : undefined }}>
          <LadderSide quantity={level.bid} side="bid" />
          <div className="mono" style={{ textAlign: "center", lineHeight: "24px", background: "#101216",
            color: level.touch ? "#E5E7EB" : "#7A8391", fontWeight: level.touch ? 600 : undefined, position: "relative" }}>{level.price}</div>
          <LadderSide quantity={level.ask} side="ask" />
        </div>
      ))}
    </div>
  );
}

function ArrivalLane({ lane, selected, select }: { lane: OrderLane; selected: boolean; select: (key: OrderKey) => void }) {
  return (
    <button className={"ordr " + (selected ? "on" : "")} onClick={() => select(lane.key)} aria-pressed={selected}
      style={{ display: "flex", alignItems: "stretch", width: "100%", height: "46px", border: 0,
        borderBottom: "1px solid #1b1f25", padding: 0, textAlign: "left", background: "none", color: "inherit", cursor: "pointer" }}>
      <span style={{ width: "96px", flex: "none", padding: "6px 0 0 10px" }}>
        <div className="mono xs b">{lane.id}</div>
        <div className="xs mut">{lane.sideAndSize}{lane.separator}{lane.type}</div>
      </span>
      <span style={{ flex: "1", position: "relative", margin: "0 34px 0 14px" }}>
        {lane.track.map((part, index) => part.kind === "bar"
          ? <div key={index} className={part.className} style={part.style} />
          : <span key={index} className={part.className} style={part.style}>{part.text}</span>)}
      </span>
    </button>
  );
}

function OrderDetails({ detail, labels }: { detail: OrderDetail; labels: ExchangeData["detailLabels"] }) {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "330px 330px 1fr", gap: 0, height: "100%" }}>
        <div style={{ padding: "10px 14px", borderRight: "1px solid #282D35" }}>
          <div className="hd">{detail.title}</div>
          <div className="kv "><DetailPairs rows={detail.details} /></div>
        </div>
        <div style={{ padding: "10px 14px", borderRight: "1px solid #282D35" }}>
          <div className="hd">{labels.reason}</div>
          <div className="sec" style={{ lineHeight: 1.55, fontSize: "12px" }}>{detail.reason}</div>
        </div>
        <div style={{ padding: "10px 14px" }}>
          <div className="hd">{labels.walk}</div>
          <ExchangeTable data={detail.walk} />
        </div>
      </div>
    </div>
  );
}

export function ExchangeBreadcrumb({ data }: { data: ExchangeData }) {
  return <div className={"crumb"}>
    <span>{data.breadcrumb.execution}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <span>{data.breadcrumb.exchange}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <span>{data.breadcrumb.run0a42}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <b>{data.breadcrumb.aapl}</b>
  </div>;
}

export function ExchangePanels({ data }: { data: ExchangeData }) {
  const [snapshot, setSnapshot] = useState(data.initialSnapshot);
  const [order, setOrder] = useState(data.initialOrder);
  return <main className={"main"}>
    <div className={"tb"} style={{"height": "42px"}}>
      <span className={"chip"}>
        <i className={"ab b"}>{data.toolbar.b}</i>
        <span className={"mono"}>{data.toolbar.run0a42}</span>
      </span>
      <span className={"sel mono"} style={{"height": "26px"}}>
        {data.toolbar.aapl}
        <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"m6 9 6 6 6-6"} />
        </svg>
      </span>
      <i className={"vsep"} style={{"margin": "0 6px"}} />
      <button className={"ib"} aria-label={data.toolbar.reset}>
        <svg width={"15"} height={"15"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M4 12a8 8 0 1 0 3-6.2M4 4v5h5"} />
        </svg>
      </button>
      <button className={"ib"} aria-label={data.toolbar.previousEvent}>
        <svg width={"15"} height={"15"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M18 5v14l-9-7zM6 5v14"} />
        </svg>
      </button>
      <button className={"ib"} aria-label={data.toolbar.play}>
        <svg width={"15"} height={"15"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M7 5v14l11-7z"} />
        </svg>
      </button>
      <button className={"ib"} aria-label={data.toolbar.nextEvent}>
        <svg width={"15"} height={"15"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"M6 5v14l9-7zM18 5v14"} />
        </svg>
      </button>
      <span className={"sp"} style={{"flex": "1"}} />
      <span className={"chip"}>{data.toolbar.executionModeLatency250Ms}</span>
      <span className={"xs mut"}>{data.toolbar.simulatedClock}</span>
      <span className={"mono"} style={{"fontSize": "15px", "fontWeight": "500"}}>
        {data.toolbar.value20260706}
        <span className={"acc"}>{data.toolbar.value143207662}</span>
      </span>
    </div>
    <div className={"g1"} style={{"flex": "1", "gridTemplateColumns": "300px 1fr 372px", "gridTemplateRows": "1fr 206px"}}>
      <div style={{"gridRow": "1/2", "minHeight": "0"}}>
        <div className={"g1"} style={{"gridTemplateRows": "auto 1fr", "height": "100%"}}>
          <section className={"p "} style={{}}>
            <div className={"ph"}>
              <span>{data.ladder.priceLadderAAPL}</span>
              <span className={"mt"}>{data.ladder.topOfBook}</span>
              <span className={"sp"} />
            </div>
            <div className={"pb"} style={{}}>
              <div style={{"padding": "6px 10px", "borderBottom": "1px solid #282D35", "display": "flex", "gap": "4px", "alignItems": "center"}}>
                <span className={"xs mut"}>{data.ladder.bookAt}</span>
                <button className={"btn sm " + (snapshot === "sub" ? "on" : "")} onClick={() => setSnapshot("sub")} aria-pressed={snapshot === "sub"}>{data.ladder.submission07412}</button>
                <button className={"btn sm " + (snapshot === "arr" ? "on" : "")} onClick={() => setSnapshot("arr")} aria-pressed={snapshot === "arr"}>{data.ladder.arrival07662}</button>
              </div>
              <div style={{"display": "grid", "gridTemplateColumns": "1fr 72px 1fr", "height": "24px", "borderBottom": "1px solid #282D35", "fontSize": "11px", "color": "#7A8391", "lineHeight": "24px"}}>
                <span style={{"textAlign": "center"}} className={"pos"}>{data.ladder.bidQty}</span>
                <span style={{"textAlign": "center"}}>{data.ladder.price}</span>
                <span style={{"textAlign": "center"}} className={"neg"}>{data.ladder.askQty}</span>
              </div>
              <div style={{"position": "relative"}}>
                <Ladder snapshot={data.snapshots[snapshot]} />
                
              </div>
              <div style={{"padding": "8px 10px", "display": "flex", "justifyContent": "space-between", "borderBottom": "1px solid #282D35"}}>
                <span className={"xs mut"}>{data.ladder.spread}</span>
                <span className={"mono"}>{data.ladder.value001047Bp}</span>
              </div>
              <div style={{"padding": "8px 10px", "fontSize": "11.5px", "lineHeight": "1.5", "color": "#D6A454", "background": "#1a1610", "display": "flex", "gap": "8px"}}>
                <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M12 4 2.5 20h19zM12 10v5M12 17.5v.5"} />
                </svg>
                <span>
                  {data.ladder.dataset}
                  <span className={"mono"}>{data.ladder.usEqL1}</span>
                  {data.ladder.isTopOfBookOnly}
                </span>
              </div>
            </div>
          </section>
          <section className={"p "} style={{}}>
            <div className={"ph"}>
              <span>{data.assumptions.executionAssumptions}</span>
              <span className={"mt"}>{data.assumptions.fromRun0a42}</span>
              <span className={"sp"} />
            </div>
            <div className={"pb"} style={{}}>
              <div className={"pad"}>
                <div className="kv "><DetailPairs rows={data.executionAssumptions} /></div>
              </div>
            </div>
          </section>
        </div>
      </div>
      <div style={{"minHeight": "0"}}>
        <div className={"g1"} style={{"gridTemplateRows": "auto 1fr", "height": "100%"}}>
          <section className={"p "} style={{}}>
            <div className={"ph"}>
              <span>{data.timeline.orderArrivalTimeline}</span>
              <span className={"mt"}>{data.timeline.inTransitWorkingMatching}</span>
              <span className={"sp"} />
            </div>
            <div className={"pb"} style={{}}>
              <div style={{"padding": "6px 0 0"}}>
                <div style={{"display": "flex"}}>
                  <span style={{"width": "96px", "flex": "none"}} />
                  <div style={{"flex": "1", "marginLeft": "14px"}}>
                    <div className={"chart"} style={{"height": "96px"}}>
                      <span className={"ax"} style={{"right": "2px", "top": "calc(4px + (100% - 8px) * 0.09090909090909094 - 6px)"}}>{data.liquidity.axisLabels[0]}</span>
                      <span className={"ax"} style={{"right": "2px", "top": "calc(4px + (100% - 8px) * 0.6363636363636364 - 6px)"}}>{data.liquidity.axisLabels[1]}</span>
                      <span className={"ax"} style={{"right": "2px", "top": "calc(4px + (100% - 8px) * 1 - 6px)"}}>{data.liquidity.axisLabels[2]}</span>
                      <div className={"plot"} style={{"left": "0", "right": "34px", "top": "4px", "bottom": "4px"}}>
                        <svg viewBox={"0 0 1000 140"} preserveAspectRatio={"none"}>
                          <line x1={"0"} x2={"1000"} y1={"46.2"} y2={"46.2"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                          <line x1={"0"} x2={"1000"} y1={"92.4"} y2={"92.4"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                          <line y1={"0"} y2={"140"} x1={"250.0"} x2={"250.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                          <line y1={"0"} y2={"140"} x1={"500.0"} x2={"500.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                          <line y1={"0"} y2={"140"} x1={"750.0"} x2={"750.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                          <path d={data.liquidity.areaPath} fill={"#E06C75"} fillOpacity={".12"} stroke={"none"} />
                          <path d={data.liquidity.linePath} fill={"none"} stroke={"#E06C75"} strokeWidth={"1.5"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                        </svg>
                        <span className={"xs sec"} style={{"position": "absolute", "left": "6px", "top": "2px"}}>{data.timeline.visibleAskSizeAtTouch}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div style={{"display": "flex", "height": "24px", "borderBottom": "1px solid #282D35", "background": "#101216"}}>
                <span className={"xs mut"} style={{"width": "96px", "flex": "none", "padding": "5px 0 0 10px"}}>{data.timeline.from07412Ms}</span>
                <div style={{"flex": "1", "position": "relative", "margin": "0 34px 0 14px"}}>
                  <span className={"mono xs mut"} style={{"position": "absolute", "left": "0.0%", "top": "5px", "transform": "translateX(0)"}}>{data.timeline.value02}</span>
                  <i style={{"position": "absolute", "left": "0.0%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
                  <span className={"mono xs mut"} style={{"position": "absolute", "left": "25.0%", "top": "5px", "transform": "translateX(-50%)"}}>{data.timeline.value1002}</span>
                  <i style={{"position": "absolute", "left": "25.0%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
                  <span className={"mono xs mut"} style={{"position": "absolute", "left": "50.0%", "top": "5px", "transform": "translateX(-50%)"}}>{data.timeline.value200}</span>
                  <i style={{"position": "absolute", "left": "50.0%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
                  <span className={"mono xs mut"} style={{"position": "absolute", "left": "75.0%", "top": "5px", "transform": "translateX(-50%)"}}>{data.timeline.value300}</span>
                  <i style={{"position": "absolute", "left": "75.0%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
                  <span className={"mono xs mut"} style={{"position": "absolute", "left": "100.0%", "top": "5px", "transform": "translateX(-100%)"}}>{data.timeline.value400}</span>
                  <i style={{"position": "absolute", "left": "100.0%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
                </div>
              </div>
              {data.orderLanes.map(lane => <ArrivalLane key={lane.key} lane={lane} selected={order === lane.key} select={setOrder} />)}
              <div style={{"padding": "8px 12px", "display": "flex", "gap": "14px", "fontSize": "11px"}} className={"mut"}>
                <span>{data.timeline.sSubmitted}</span>
                <span>{data.timeline.aArrived}</span>
                <span>{data.timeline.fMatched}</span>
                <span>{data.timeline.xExpired}</span>
                <span>{data.timeline.rRiskRejected}</span>
                <span style={{"marginLeft": "auto"}}>{data.timeline.clickAnOrderToInspect}</span>
              </div>
            </div>
          </section>
          <section className={"p "} style={{}}>
            <div className={"ph"}>
              <span>{data.matching.matchingEvents}</span>
              <span className={"mt"}>{data.matching.chronological}</span>
              <span className={"sp"} />
            </div>
            <div className={"pb"} style={{}}>
              <ExchangeTable data={data.matchingEvents} />
            </div>
          </section>
        </div>
      </div>
      <div style={{"minHeight": "0"}}>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.fills.recentFills}</span>
            <span className={"mt"}>{data.fills.run0a42}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <ExchangeTable data={data.recentFills} />
          </div>
        </section>
      </div>
      <div style={{"gridColumn": "2/4", "minHeight": "0"}}>
        <div className={"p"} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.inspector.selectedOrderExecutionDetails}</span>
            <span className={"mt"}>{data.inspector.simClock143207}</span>
          </div>
          <div className={"pb"} style={{"position": "relative"}}>
            <OrderDetails key={order} detail={data.orders[order]} labels={data.detailLabels} />
            
            
          </div>
        </div>
      </div>
    </div>
  </main>;
}
