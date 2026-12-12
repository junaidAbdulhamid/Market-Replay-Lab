"use client";

import { Fragment, useState } from "react";
import type { ComparisonData, EventDetail, EventId, TimelineEvent } from "../../src/data/experiments";

interface EventControlProps {
  event: TimelineEvent;
  selected: boolean;
  select: (id: EventId) => void;
}

function EventMarker({ event, selected, select }: EventControlProps) {
  return (
    <button className={"evm " + (selected ? "on" : "")} title={event.markerTitle}
      aria-pressed={selected} onClick={() => select(event.id)} style={{ ...markerStyle,
        left: event.position, color: event.markerColor, border: event.markerBorder, background: event.markerBackground,
        borderRadius: event.markerRadius,
      }}>
      {event.letter}
    </button>
  );
}

const markerStyle = {"position": "absolute", "top": "4px", "width": "14px", "height": "14px", "font": "600 8px IBM Plex Mono,monospace", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "0", "cursor": "pointer", "transform": "translateX(-50%)"} as const;

function EventRow({ event, selected, select }: EventControlProps) {
  return (
    <button className={"evr " + (selected ? "on" : "")} aria-pressed={selected} onClick={() => select(event.id)}>
      <span className="mono mut" style={{ width: "54px", flex: "none" }}>{event.delta}</span>
      <span className="mono" style={{ width: "14px", flex: "none", color: event.rowColor }}>{event.letter}</span>
      <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{event.label}</span>
    </button>
  );
}

function EventInspector({ event }: { event: EventDetail }) {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "auto" }}>
      <div style={{ padding: "10px 12px", borderBottom: "1px solid #282D35" }}>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <i className={event.badgeClass}>{event.run}</i>
          <span className="b">{event.title}</span>
        </div>
        <div className="xs mut mono" style={{ marginTop: "3px" }}>{event.timestamp}</div>
        <div className="sec" style={{ marginTop: "8px", lineHeight: 1.5 }}>{event.explanation}</div>
      </div>
      <div style={{ padding: "10px 12px" }}>
        <div className="hd">{event.marketTitle}</div>
        <div className="kv ">
          {event.market.map(({ label, value }) => <Fragment key={label}><div>{label}</div><div>{value}</div></Fragment>)}
        </div>
      </div>
    </div>
  );
}

export function ExperimentsBreadcrumb({ data }: { data: ComparisonData }) {
  return <div className={"crumb"}>
    <span>{data.breadcrumb.research}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <span>{data.breadcrumb.experiments}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <span>{data.breadcrumb.compare}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <b>{data.breadcrumb.run0a41Run0a42}</b>
  </div>;
}

export function ExperimentsPanels({ data }: { data: ComparisonData }) {
  const [showAll, setShowAll] = useState(false);
  const [selectedId, setSelectedId] = useState(data.timeline.initialEventId);
  return <main className={"main"} style={{"overflowY": "auto"}}>
    <div className={"tb"} style={{"height": "48px", "gap": "10px", "background": "#0C0E12"}}>
      <span className={"xs mut"}>{data.toolbar.runABaseline}</span>
      <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "32px", "padding": "0 10px", "border": "1px solid #2f353e", "borderRadius": "4px", "background": "#13161B"}}>
        <i className={"ab a"}>{data.runA.badge}</i>
        <span className={"mono"}>{data.runA.id}</span>
        <span className={"sec"}>{data.runA.strategy}</span>
        <span className={"mono mut"}>{data.runA.latency}</span>
        <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"m6 9 6 6 6-6"} />
        </svg>
      </div>
      <span className={"mut"}>{data.toolbar.display}</span>
      <span className={"xs mut"}>{data.toolbar.runB}</span>
      <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "32px", "padding": "0 10px", "border": "1px solid #2f353e", "borderRadius": "4px", "background": "#13161B"}}>
        <i className={"ab b"}>{data.runB.badge}</i>
        <span className={"mono"}>{data.runB.id}</span>
        <span className={"sec"}>{data.runB.strategy}</span>
        <span className={"mono mut"}>{data.runB.latency}</span>
        <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
          <path d={"m6 9 6 6 6-6"} />
        </svg>
      </div>
      <span className={"btn pri"} style={{"height": "30px"}}>{data.toolbar.compare}</span>
      <span className={"btn"} style={{"height": "30px"}}>{data.toolbar.saveComparison}</span>
      <span className={"sp"} style={{"flex": "1"}} />
      <span className={"chip"} style={{"borderColor": "#1f6b52", "color": "#34B88A"}}>{data.toolbar.controlledComparison1Of31}</span>
      <span className={"chip"}>{data.toolbar.sameStrategyV3}</span>
      <span className={"chip"}>{data.toolbar.sameDatasetV14}</span>
      <span className={"chip"}>{data.toolbar.sameSeed42}</span>
    </div>
    <div className={"g1"} style={{"flex": "1", "minHeight": "1210px", "gridTemplateColumns": "1fr 372px", "gridTemplateRows": "312px 342px 1fr"}}>
      <div style={{"display": "grid", "gridTemplateColumns": "1fr 1.05fr", "gap": "1px", "background": "#282D35", "minHeight": "0"}}>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.configDiff.configurationDiff}</span>
            <span className={"mt"}>{data.configDiff.changedOnly}</span>
            <span className={"sp"} />
            <button className={"btn sm " + (!showAll ? "on" : "")} onClick={() => setShowAll(false)}>{data.configDiff.changed}</button>
            <button className={"btn sm " + (showAll ? "on" : "")} onClick={() => setShowAll(true)}>{data.configDiff.allParameters}</button>
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
              <div style={{"display": "flex", "borderBottom": "1px solid #282D35", "background": "#101216"}}>
                <div style={{"flex": "1", "padding": "5px 10px"}} className={"xs"}>
                  <i className={"ab a"}>{data.configDiff.a}</i>
                  {" "}
                  <span className={"mono"}>{data.configDiff.run0a41}</span>
                </div>
                <div style={{"flex": "1", "padding": "5px 10px", "borderLeft": "1px solid #282D35"}} className={"xs"}>
                  <i className={"ab b"}>{data.configDiff.b}</i>
                  {" "}
                  <span className={"mono"}>{data.configDiff.run0a42}</span>
                </div>
              </div>
              <div style={{"padding": "4px 10px"}} className={"mono xs mut"}>{data.configDiff.execution}</div>
              <div className={"diff"} style={{"display": "grid", "gridTemplateColumns": "1fr 1fr"}}>
                <div>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{data.configDiff.value24}</span>
                    <span style={{"flex": "1", "paddingLeft": "4px"}}>{data.configDiff.executionFeePerShare0}</span>
                  </div>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{data.configDiff.value25}</span>
                    <span style={{"flex": "1", "paddingLeft": "4px"}}>{data.configDiff.executionFeeMin035}</span>
                  </div>
                  <div className={"rm"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{data.configDiff.value26}</span>
                    <span style={{"flex": "1", "paddingLeft": "4px"}}>
                      {data.configDiff.executionLatencyMs}
                      <b>{data.configDiff.value0}</b>
                    </span>
                  </div>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{data.configDiff.value27}</span>
                    <span style={{"flex": "1", "paddingLeft": "4px"}}>{data.configDiff.executionSlippageNone}</span>
                  </div>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{data.configDiff.value28}</span>
                    <span style={{"flex": "1", "paddingLeft": "4px"}}>{data.configDiff.executionPartialFillsTrue}</span>
                  </div>
                </div>
                <div style={{"borderLeft": "1px solid #282D35"}}>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{data.configDiff.value24}</span>
                    <span style={{"flex": "1", "paddingLeft": "4px"}}>{data.configDiff.executionFeePerShare0}</span>
                  </div>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{data.configDiff.value25}</span>
                    <span style={{"flex": "1", "paddingLeft": "4px"}}>{data.configDiff.executionFeeMin035}</span>
                  </div>
                  <div className={"ad"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{data.configDiff.value26}</span>
                    <span style={{"flex": "1", "paddingLeft": "4px"}}>
                      {data.configDiff.executionLatencyMs2}
                      <b>{data.configDiff.value250}</b>
                    </span>
                  </div>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{data.configDiff.value27}</span>
                    <span style={{"flex": "1", "paddingLeft": "4px"}}>{data.configDiff.executionSlippageNone}</span>
                  </div>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{data.configDiff.value28}</span>
                    <span style={{"flex": "1", "paddingLeft": "4px"}}>{data.configDiff.executionPartialFillsTrue}</span>
                  </div>
                </div>
              </div>
              <div className={"sec xs"} style={{"padding": "5px 10px", "background": "#101216", "borderTop": "1px solid #1e232a", "borderBottom": "1px solid #1e232a"}}>{data.configDiff.value30UnchangedParametersHiddenStrategy}</div>
              {showAll && <>
<div className={"diff"} style={{"padding": "4px 0", "borderTop": "1px solid #1e232a"}}>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{" "}</span>
                    <span style={{"paddingLeft": "4px"}}>{data.configDiff.strategyNameMaCrossV3}</span>
                  </div>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{" "}</span>
                    <span style={{"paddingLeft": "4px"}}>{data.configDiff.strategyVersionV3}</span>
                  </div>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{" "}</span>
                    <span style={{"paddingLeft": "4px"}}>{data.configDiff.datasetUsEqL1V14}</span>
                  </div>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{" "}</span>
                    <span style={{"paddingLeft": "4px"}}>{data.configDiff.instrumentsAAPLMSFTNVDA}</span>
                  </div>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{" "}</span>
                    <span style={{"paddingLeft": "4px"}}>{data.configDiff.riskProfileConservative}</span>
                  </div>
                  <div className={"ctxl"} style={{"display": "flex"}}>
                    <span style={{"width": "30px", "textAlign": "right", "paddingRight": "8px", "color": "#4f5865"}}>{" "}</span>
                    <span style={{"paddingLeft": "4px"}}>{data.configDiff.seed42}</span>
                  </div>
                </div>
</>}
            </div>
          </div>
        </section>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.metricComparison.performanceComparison}</span>
            <span className={"mt"}>{data.metricComparison.bA}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"display": "flex", "flexDirection": "column", "height": "100%"}}>
              <table className={"t dn"}>
                <colgroup>
                  <col style={{"width": ""}} />
                  <col style={{"width": "92px"}} />
                  <col style={{"width": "92px"}} />
                  <col style={{"width": "86px"}} />
                </colgroup>
                <thead>
                  <tr>
                    <th className={""}>{data.metricComparison.metric}</th>
                    <th className={"r"}>{data.metricComparison.aRun0a41}</th>
                    <th className={"r"}>{data.metricComparison.bRun0a42}</th>
                    <th className={"r"}>{data.metricComparison.bA2}</th>
                  </tr>
                </thead>
                <tbody>
                  {data.metricComparison.rows.map(row => (
                    <tr key={row.label}>
                      <td className="">{row.label}</td>
                      <td className="r mono"><span>{row.runA}</span></td>
                      <td className="r mono"><span>{row.runB}</span></td>
                      <td className="r mono"><span className={row.deltaClass}>{row.delta}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{"padding": "8px 12px", "borderTop": "1px solid #282D35"}}>
                <div className={"hd"}>{data.metricComparison.executionCostSharesNotFilled}</div>
                <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "20px"}}>
                  <i className={"ab a"}>{data.metricComparison.a}</i>
                  <div style={{"flex": "1", "height": "8px", "background": "#1b2029"}}>
                    <div style={{"width": "3%", "height": "100%", "background": "#6B9EFF"}} />
                  </div>
                  <span className={"mono xs"} style={{"width": "84px", "textAlign": "right"}}>{data.metricComparison.value2310Sh}</span>
                </div>
                <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "20px"}}>
                  <i className={"ab b"}>{data.metricComparison.b}</i>
                  <div style={{"flex": "1", "height": "8px", "background": "#1b2029"}}>
                    <div style={{"width": "21%", "height": "100%", "background": "#C4A7F5"}} />
                  </div>
                  <span className={"mono xs"} style={{"width": "84px", "textAlign": "right"}}>{data.metricComparison.value16102Sh}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div style={{"minHeight": "0"}}>
        <section className={"p"} style={{"height": "100%", "borderTop": "2px solid #D6A454"}}>
          <div className={"ph"}>
            <span>{data.firstDivergence.firstDivergenceInspector}</span>
            <span className={"sp"} />
            <span className={"tag dly"}>{data.firstDivergence.rootCAUSECANDIDATE}</span>
          </div>
          <div className={"pb"}>
            <div style={{"padding": "12px 14px", "borderBottom": "1px solid #282D35"}}>
              <div className={"xs mut"}>{data.firstDivergence.firstDivergentOrder}</div>
              <div style={{"display": "flex", "alignItems": "baseline", "gap": "10px", "marginTop": "2px"}}>
                <a className={"mono acc"} style={{"fontSize": "15px", "fontWeight": "600"}} href={"/orders"}>{data.firstDivergence.ord7f3a}</a>
                <span className={"mono sec"}>{data.firstDivergence.buyAAPLLMT21433}</span>
              </div>
              <div style={{"display": "flex", "alignItems": "baseline", "gap": "12px", "marginTop": "10px"}}>
                <span className={"mono"} style={{"fontSize": "30px", "fontWeight": "500", "letterSpacing": "-.02em"}}>
                  <span className={"acc"}>{data.firstDivergence.value100}</span>
                  {" "}
                  <span className={"mut"} style={{"fontSize": "18px"}}>{data.firstDivergence.display}</span>
                  {" "}
                  <span className={"bc"}>{data.firstDivergence.value40}</span>
                </span>
                <span className={"xs mut"}>
                  {data.firstDivergence.sharesFilled}
                  <br />
                  {data.firstDivergence.aBRequested100}
                </span>
              </div>
              <div style={{"display": "grid", "gridTemplateColumns": "1fr 1fr", "gap": "6px", "marginTop": "10px"}}>
                <div style={{"height": "10px", "background": "#1b2029"}}>
                  <div style={{"width": "100%", "height": "100%", "background": "#6B9EFF"}} />
                </div>
                <div style={{"height": "10px", "background": "#1b2029"}}>
                  <div style={{"width": "40%", "height": "100%", "background": "#C4A7F5"}} />
                </div>
              </div>
            </div>
            <div style={{"padding": "10px 14px"}}>
              <div className={"kv "}>
                <div>{data.firstDivergence.orderIndex}</div>
                <div>{data.firstDivergence.value38Of412}</div>
                <div>{data.firstDivergence.submittedBoth}</div>
                <div>{data.firstDivergence.value143207412}</div>
                <div>{data.firstDivergence.arrivedA}</div>
                <div>{data.firstDivergence.value1432074120}</div>
                <div>{data.firstDivergence.arrivedB}</div>
                <div>{data.firstDivergence.value143207662250}</div>
                <div>{data.firstDivergence.liquidityAtSubmit}</div>
                <div>{data.firstDivergence.value100Sh}</div>
                <div>{data.firstDivergence.liquidityAtArrivalA}</div>
                <div>{data.firstDivergence.value100Sh}</div>
                <div>{data.firstDivergence.liquidityAtArrivalB}</div>
                <div>
                  <span className={"wrn"}>{data.firstDivergence.value40Sh}</span>
                </div>
                <div>{data.firstDivergence.remainingB}</div>
                <div>{data.firstDivergence.value60ExpiredIOC}</div>
              </div>
            </div>
            <div style={{"padding": "10px 14px"}}>
              <div className={"hd"}>{data.firstDivergence.relevantMarketEvents}</div>
              <div style={{"display": "flex", "gap": "8px", "fontSize": "12px", "marginBottom": "3px"}}>
                <span className={"mono mut"} style={{"width": "90px"}}>{data.firstDivergence.value07412}</span>
                <span>{data.firstDivergence.quoteAsk21432100}</span>
              </div>
              <div style={{"display": "flex", "gap": "8px", "fontSize": "12px", "marginBottom": "3px"}}>
                <span className={"mono mut"} style={{"width": "90px"}}>{data.firstDivergence.value07511}</span>
                <span>{data.firstDivergence.trade6021432Other}</span>
              </div>
              <div style={{"display": "flex", "gap": "8px", "fontSize": "12px", "marginBottom": "3px"}}>
                <span className={"mono mut"} style={{"width": "90px"}}>{data.firstDivergence.value07512}</span>
                <span>{data.firstDivergence.quoteAsk2143240}</span>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div style={{"gridColumn": "1", "minHeight": "0"}}>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.overlaidSeries.equityAndDrawdownOverlaid}</span>
            <span className={"mt"}>{data.overlaidSeries.orders137Identical}</span>
            <span className={"sp"} />
            <span className={"xs"}>
              <i className={"ab a"}>{data.overlaidSeries.a}</i>
              {data.overlaidSeries.value0Ms}
            </span>
            <span className={"xs"}>
              <i className={"ab b"}>{data.overlaidSeries.b}</i>
              {data.overlaidSeries.value250Ms}
              <span className={"mut"}>{data.overlaidSeries.display}</span>
            </span>
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"display": "grid", "gridTemplateRows": "1fr 92px", "height": "100%", "padding": "2px 8px"}}>
              <div>
                <div className={"chart"} style={{"height": "100%"}}>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.7999999999999986 - 6px)"}}>{data.overlaidSeries.value09997M}</span>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.6000000000000008 - 6px)"}}>{data.overlaidSeries.value10064M}</span>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.39999999999999925 - 6px)"}}>{data.overlaidSeries.value10130M}</span>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.2000000000000014 - 6px)"}}>{data.overlaidSeries.value10197M}</span>
                  <div className={"plot"} style={{"left": "0", "right": "46px", "top": "6px", "bottom": "16px"}}>
                    <svg viewBox={"0 0 1000 300"} preserveAspectRatio={"none"}>
                      <line x1={"0"} x2={"1000"} y1={"75.0"} y2={"75.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line x1={"0"} x2={"1000"} y1={"150.0"} y2={"150.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line x1={"0"} x2={"1000"} y1={"225.0"} y2={"225.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"300"} x1={"200.0"} x2={"200.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"300"} x1={"400.0"} x2={"400.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"300"} x1={"600.0"} x2={"600.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"300"} x1={"800.0"} x2={"800.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <path d={data.overlaidSeries.path} fill={"none"} stroke={"#6B9EFF"} strokeWidth={"1.6"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                      <path d={data.overlaidSeries.path2} fill={"none"} stroke={"#C4A7F5"} strokeWidth={"1.5"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} stroke-dasharray={"5 3"} />
                    </svg>
                    <div style={{"position": "absolute", "left": "7.000000000000001%", "top": "0", "bottom": "0", "borderLeft": "1px dashed #D6A454"}} />
                    <div className={"xs wrn"} style={{"position": "absolute", "left": "7.800000000000001%", "top": "4px", "background": "#13161B", "padding": "0 4px"}}>{data.overlaidSeries.firstDivergenceOrd7f3a}</div>
                  </div>
                </div>
              </div>
              <div>
                <div className={"chart"} style={{"height": "100%"}}>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.22724482326197482 - 6px)"}}>{data.overlaidSeries.value025}</span>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.45448964652394974 - 6px)"}}>{data.overlaidSeries.value050}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0)", "transform": "translateX(-0%)"}}>{data.overlaidSeries.value0706}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.2)", "transform": "translateX(-50%)"}}>{data.overlaidSeries.value0707}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.4)", "transform": "translateX(-50%)"}}>{data.overlaidSeries.value0709}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.6)", "transform": "translateX(-50%)"}}>{data.overlaidSeries.value0710}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.8)", "transform": "translateX(-50%)"}}>{data.overlaidSeries.value0713}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 1)", "transform": "translateX(-100%)"}}>{data.overlaidSeries.value0714}</span>
                  <div className={"plot"} style={{"left": "0", "right": "46px", "top": "6px", "bottom": "16px"}}>
                    <svg viewBox={"0 0 1000 100"} preserveAspectRatio={"none"}>
                      <line x1={"0"} x2={"1000"} y1={"33.0"} y2={"33.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line x1={"0"} x2={"1000"} y1={"66.0"} y2={"66.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"100"} x1={"200.0"} x2={"200.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"100"} x1={"400.0"} x2={"400.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"100"} x1={"600.0"} x2={"600.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"100"} x1={"800.0"} x2={"800.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <path d={data.overlaidSeries.path3} fill={"#6B9EFF"} fillOpacity={".10"} stroke={"none"} />
                      <path d={data.overlaidSeries.path4} fill={"none"} stroke={"#6B9EFF"} strokeWidth={"1.2"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                      <path d={data.overlaidSeries.path5} fill={"#C4A7F5"} fillOpacity={".10"} stroke={"none"} />
                      <path d={data.overlaidSeries.path6} fill={"none"} stroke={"#C4A7F5"} strokeWidth={"1.2"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} stroke-dasharray={"5 3"} />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div style={{"minHeight": "0"}}>
        <div className={"p"} style={{"height": "100%", "display": "flex", "flexDirection": "column"}}>
          <div className={"ph"}>
            <span>{data.runPerformanceSummary.runPerformance}</span>
            <span className={"mt"}>{data.runPerformanceSummary.compact}</span>
          </div>
          <div className={"pad"} style={{"fontSize": "12px"}}>
            <div className={"kv "}>
              <div>{data.runPerformanceSummary.returnAB}</div>
              <div>
                <span className={"acc"}>{data.runPerformanceSummary.value184}</span>
                {data.runPerformanceSummary.display}
                <span className={"bc"}>{data.runPerformanceSummary.value110}</span>
              </div>
              <div>{data.runPerformanceSummary.sharpeAB}</div>
              <div>{data.runPerformanceSummary.value212131}</div>
              <div>{data.runPerformanceSummary.drawdownAB}</div>
              <div>{data.runPerformanceSummary.value068079}</div>
              <div>{data.runPerformanceSummary.fillRateAB}</div>
              <div>{data.runPerformanceSummary.value971786}</div>
              <div>{data.runPerformanceSummary.divergentOrders}</div>
              <div>{data.runPerformanceSummary.value61Of412}</div>
              <div>{data.runPerformanceSummary.missedQty}</div>
              <div>{data.runPerformanceSummary.value13792Sh}</div>
            </div>
          </div>
        </div>
      </div>
      <div style={{"gridColumn": "1", "minHeight": "0"}}>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.timeline.synchronizedEventTimelines}</span>
            <span className={"mt"}>{data.timeline.ord7f3a143207}</span>
            <span className={"sp"} />
            <span className={"xs mut mono"}>{data.timeline.qQuoteLLiquidityD}</span>
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"position": "absolute", "inset": "0", "overflow": "auto"}}>
              <div style={{"display": "flex", "height": "26px", "borderBottom": "1px solid #282D35", "background": "#101216"}}>
                <span className={"xs mut"} style={{"width": "78px", "flex": "none", "padding": "6px 0 0 10px"}}>{data.timeline.simT}</span>
                <div style={{"flex": "1", "position": "relative"}}>
                  <span className={"mono xs mut"} style={{"position": "absolute", "left": "0.0%", "top": "6px", "transform": "translateX(0)"}}>{data.timeline.value0Ms}</span>
                  <i style={{"position": "absolute", "left": "0.0%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
                  <span className={"mono xs mut"} style={{"position": "absolute", "left": "33.3%", "top": "6px", "transform": "translateX(-50%)"}}>{data.timeline.value99Ms}</span>
                  <i style={{"position": "absolute", "left": "33.3%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
                  <span className={"mono xs mut"} style={{"position": "absolute", "left": "66.7%", "top": "6px", "transform": "translateX(-50%)"}}>{data.timeline.value200Ms}</span>
                  <i style={{"position": "absolute", "left": "66.7%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
                  <span className={"mono xs mut"} style={{"position": "absolute", "left": "100.0%", "top": "6px", "transform": "translateX(-100%)"}}>{data.timeline.value300Ms}</span>
                  <i style={{"position": "absolute", "left": "100.0%", "top": "0", "bottom": "0", "borderLeft": "1px solid #1d2229"}} />
                </div>
              </div>
              <div style={{"background": "#16191f", "padding": "3px 10px", "fontSize": "11px"}} className={"b"}>
                <i className={"ab a"}>{data.timeline.a}</i>
                {" "}
                <span className={"mono"}>{data.timeline.run0a41}</span>
                {" "}
                <span className={"mut"}>{data.timeline.latency0Ms}</span>
              </div>
              <div style={{"display": "flex", "height": "24px", "borderBottom": "1px solid #1b1f25"}}>
                <span className={"xs mut"} style={{"width": "78px", "flex": "none", "padding": "5px 0 0 10px"}}>{data.timeline.market}</span>
                <div style={{"flex": "1", "position": "relative"}}>
                  <EventMarker event={data.timeline.events.a1} selected={selectedId === data.timeline.events.a1.id} select={setSelectedId} />
                </div>
              </div>
              <div style={{"display": "flex", "height": "24px", "borderBottom": "1px solid #1b1f25"}}>
                <span className={"xs mut"} style={{"width": "78px", "flex": "none", "padding": "5px 0 0 10px"}}>{data.timeline.strategy}</span>
                <div style={{"flex": "1", "position": "relative"}}>
                  <EventMarker event={data.timeline.events.a2} selected={selectedId === data.timeline.events.a2.id} select={setSelectedId} />
                </div>
              </div>
              <div style={{"display": "flex", "height": "24px", "borderBottom": "1px solid #1b1f25"}}>
                <span className={"xs mut"} style={{"width": "78px", "flex": "none", "padding": "5px 0 0 10px"}}>{data.timeline.order}</span>
                <div style={{"flex": "1", "position": "relative"}}>
                  <EventMarker event={data.timeline.events.a3} selected={selectedId === data.timeline.events.a3.id} select={setSelectedId} />
                  <EventMarker event={data.timeline.events.a4} selected={selectedId === data.timeline.events.a4.id} select={setSelectedId} />
                </div>
              </div>
              <div style={{"display": "flex", "height": "24px", "borderBottom": "1px solid #1b1f25"}}>
                <span className={"xs mut"} style={{"width": "78px", "flex": "none", "padding": "5px 0 0 10px"}}>{data.timeline.execution}</span>
                <div style={{"flex": "1", "position": "relative"}}>
                  <EventMarker event={data.timeline.events.a5} selected={selectedId === data.timeline.events.a5.id} select={setSelectedId} />
                </div>
              </div>
              <div style={{"background": "#16191f", "padding": "3px 10px", "fontSize": "11px"}} className={"b"}>
                <i className={"ab b"}>{data.timeline.b}</i>
                {" "}
                <span className={"mono"}>{data.timeline.run0a42}</span>
                {" "}
                <span className={"mut"}>{data.timeline.latency250Ms}</span>
              </div>
              <div style={{"display": "flex", "height": "24px", "borderBottom": "1px solid #1b1f25"}}>
                <span className={"xs mut"} style={{"width": "78px", "flex": "none", "padding": "5px 0 0 10px"}}>{data.timeline.market}</span>
                <div style={{"flex": "1", "position": "relative"}}>
                  <div style={{"position": "absolute", "left": "0", "width": "33.3%", "top": "12px", "bottom": "3px", "background": "rgba(214,164,84,.0)", "borderBottom": "2px solid #4f5865"}} />
                  <div style={{"position": "absolute", "left": "33.3%", "right": "0", "top": "12px", "bottom": "3px", "borderBottom": "2px solid #D6A454"}} />
                  <span className={"mono xs mut"} style={{"position": "absolute", "left": "1%", "top": "1px"}}>{data.timeline.ask100}</span>
                  <span className={"mono xs wrn"} style={{"position": "absolute", "left": "35%", "top": "1px"}}>{data.timeline.ask40}</span>
                  <EventMarker event={data.timeline.events.b1} selected={selectedId === data.timeline.events.b1.id} select={setSelectedId} />
                  <EventMarker event={data.timeline.events.b4} selected={selectedId === data.timeline.events.b4.id} select={setSelectedId} />
                </div>
              </div>
              <div style={{"display": "flex", "height": "24px", "borderBottom": "1px solid #1b1f25"}}>
                <span className={"xs mut"} style={{"width": "78px", "flex": "none", "padding": "5px 0 0 10px"}}>{data.timeline.strategy}</span>
                <div style={{"flex": "1", "position": "relative"}}>
                  <EventMarker event={data.timeline.events.b2} selected={selectedId === data.timeline.events.b2.id} select={setSelectedId} />
                </div>
              </div>
              <div style={{"display": "flex", "height": "24px", "borderBottom": "1px solid #1b1f25"}}>
                <span className={"xs mut"} style={{"width": "78px", "flex": "none", "padding": "5px 0 0 10px"}}>{data.timeline.order}</span>
                <div style={{"flex": "1", "position": "relative"}}>
                  <div className={"hatch"} style={{"position": "absolute", "left": "0", "width": "83.3%", "top": "8px", "height": "8px", "border": "1px solid #4f5865"}} />
                  <span className={"mono xs sec"} style={{"position": "absolute", "left": "30%", "top": "-1px", "background": "#13161B", "padding": "0 4px", "lineHeight": "11px"}}>{data.timeline.inTransit250Ms}</span>
                  <EventMarker event={data.timeline.events.b3} selected={selectedId === data.timeline.events.b3.id} select={setSelectedId} />
                  <EventMarker event={data.timeline.events.b5} selected={selectedId === data.timeline.events.b5.id} select={setSelectedId} />
                </div>
              </div>
              <div style={{"display": "flex", "height": "24px", "borderBottom": "1px solid #1b1f25"}}>
                <span className={"xs mut"} style={{"width": "78px", "flex": "none", "padding": "5px 0 0 10px"}}>{data.timeline.execution}</span>
                <div style={{"flex": "1", "position": "relative"}}>
                  <EventMarker event={data.timeline.events.b6} selected={selectedId === data.timeline.events.b6.id} select={setSelectedId} />
                  <EventMarker event={data.timeline.events.b7} selected={selectedId === data.timeline.events.b7.id} select={setSelectedId} />
                </div>
              </div>
              <div style={{"display": "grid", "gridTemplateColumns": "1fr 1fr", "borderTop": "1px solid #282D35", "marginTop": "6px"}}>
                <div style={{"borderRight": "1px solid #282D35"}}>
                  <div className={"hd"} style={{"padding": "8px 10px 2px"}}>{data.timeline.runAEvents}</div>
                  <EventRow event={data.timeline.events.a1} selected={selectedId === data.timeline.events.a1.id} select={setSelectedId} />
                  <EventRow event={data.timeline.events.a2} selected={selectedId === data.timeline.events.a2.id} select={setSelectedId} />
                  <EventRow event={data.timeline.events.a3} selected={selectedId === data.timeline.events.a3.id} select={setSelectedId} />
                  <EventRow event={data.timeline.events.a4} selected={selectedId === data.timeline.events.a4.id} select={setSelectedId} />
                  <EventRow event={data.timeline.events.a5} selected={selectedId === data.timeline.events.a5.id} select={setSelectedId} />
                </div>
                <div>
                  <div className={"hd"} style={{"padding": "8px 10px 2px"}}>{data.timeline.runBEvents}</div>
                  <EventRow event={data.timeline.events.b1} selected={selectedId === data.timeline.events.b1.id} select={setSelectedId} />
                  <EventRow event={data.timeline.events.b2} selected={selectedId === data.timeline.events.b2.id} select={setSelectedId} />
                  <EventRow event={data.timeline.events.b3} selected={selectedId === data.timeline.events.b3.id} select={setSelectedId} />
                  <EventRow event={data.timeline.events.b4} selected={selectedId === data.timeline.events.b4.id} select={setSelectedId} />
                  <EventRow event={data.timeline.events.b5} selected={selectedId === data.timeline.events.b5.id} select={setSelectedId} />
                  <EventRow event={data.timeline.events.b6} selected={selectedId === data.timeline.events.b6.id} select={setSelectedId} />
                  <EventRow event={data.timeline.events.b7} selected={selectedId === data.timeline.events.b7.id} select={setSelectedId} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div style={{"minHeight": "0"}}>
        <section className={"p"} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.evidence.evidenceInspector}</span>
            <span className={"mt"}>{data.evidence.selectedEvent}</span>
          </div>
          <div className={"pb"} style={{"position": "relative", "flex": "none", "height": "222px", "overflow": "auto"}}>
            <EventInspector key={selectedId} event={data.timeline.events[selectedId]} />
            
            
            
            
            
            
            
            
            
            
            
          </div>
          <div style={{"padding": "10px 12px", "borderTop": "1px solid #282D35", "background": "#101216"}}>
            <div className={"hd"}>{data.evidence.explanationFromRecordedEvents}</div>
            <div style={{"fontSize": "12px", "lineHeight": "1.55"}} className={"sec"}>
              {data.evidence.theOnlyDifferingParameterIs}
              <span className={"mono"}>{data.evidence.executionLatencyMs}</span>
              {data.evidence.inRunBTheOrder}
              <span className={"mono acc"}>{data.evidence.e1}</span>
              {data.evidence.seq88214030}
              <span className={"mono acc"}>{data.evidence.e2}</span>
              {data.evidence.ord7f3aLifecycle}
              <span className={"mono acc"}>{data.evidence.e3}</span>
              {data.evidence.matchingAtArrivalThisExplains}
            </div>
            <div style={{"display": "flex", "gap": "5px", "flexWrap": "wrap", "marginTop": "10px"}}>
              <a className={"btn sm"} href={"/exchange"}>
                <svg width={"11"} height={"11"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                  <path d={"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"} />
                </svg>
                {data.evidence.exchange}
              </a>
              <a className={"btn sm"} href={"/orders"}>{data.evidence.orderDetails}</a>
              <a className={"btn sm"} href={"/replay"}>{data.evidence.replay}</a>
              <a className={"btn sm"} href={"/portfolio"}>{data.evidence.portfolio}</a>
              <a className={"btn sm"} href={"/ai-research"}>{data.evidence.aiResearch}</a>
            </div>
            <a className={"btn pri"} style={{"marginTop": "8px", "width": "100%", "justifyContent": "center"}} href={"/ai-research"}>
              <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <circle cx={"6"} cy={"5"} r={"2"} />
                <circle cx={"6"} cy={"19"} r={"2"} />
                <circle cx={"18"} cy={"9"} r={"2"} />
                <path d={"M6 7v10M18 11c0 4-6 3-12 6"} />
              </svg>
              {data.evidence.createControlledExperiment}
            </a>
          </div>
        </section>
      </div>
    </div>
  </main>;
}
