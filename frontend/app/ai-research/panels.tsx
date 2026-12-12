"use client";
import { useState } from "react";
import type { AiResearchSession } from "../../src/data/aiResearch";
type Props = { data: AiResearchSession };
export function Breadcrumb({data}: Props) { return <div className={"crumb"}>
  <span>{data.copy["intelligence"]}</span>
  <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
    <path d={"m9 6 6 6-6 6"} />
  </svg>
  <span>{data.copy["aiResearch"]}</span>
  <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
    <path d={"m9 6 6 6-6 6"} />
  </svg>
  <b>{data.copy["whyFewerFillsAt250"]}</b>
</div>; }
export function Panels({data}: Props) {
 const [approval,setApproval] = useState<"pending"|"approved"|"rejected">("pending");
 return <main className={"main"}>
  <div className={"bar"}>
    <span className={"ttl"}>{data.copy["aiResearch"]}</span>
    <span className={"sp"} />
    <span className={"chip"}>{data.copy["baselineNoAiComparisonOn"]}</span>
  </div>
  <div className={"g1"} style={{"flex": "1", "gridTemplateColumns": "250px 1fr 400px"}}>
    <div style={{"minHeight": "0"}}>
      <section className={"p "} style={{"height": "100%"}}>
        <div className={"ph"}>
          <span>{data.copy["sessions"]}</span>
          <span className={"mt"}>{data.copy["3"]}</span>
          <span className={"sp"} />
        </div>
        <div className={"pb"} style={{}}>
          <div style={{"padding": "8px 12px", "borderBottom": "1px solid #1e232a", "background": "#1a2130", "boxShadow": "inset 2px 0 0 #6B9EFF"}}>
            <div style={{"fontSize": "12.5px"}}>{data.copy["whyFewerFillsAt250"]}</div>
            <div className={"xs mut"}>{data.copy["run0A41VsRun0A42"]}</div>
          </div>
          <div style={{"padding": "8px 12px", "borderBottom": "1px solid #1e232a"}}>
            <div style={{"fontSize": "12.5px"}}>{data.copy["isTheSharpeDropSignificant"]}</div>
            <div className={"xs mut"}>{data.copy["run0A3DYesterday"]}</div>
          </div>
          <div style={{"padding": "8px 12px", "borderBottom": "1px solid #1e232a"}}>
            <div style={{"fontSize": "12.5px"}}>{data.copy["whichParamsDriveTurnover"]}</div>
            <div className={"xs mut"}>{data.copy["opt019Jul11"]}</div>
          </div>
          <div className={"hd"} style={{"margin": "14px 12px 0"}}>{data.copy["suggested"]}</div>
          <div style={{"padding": "6px 10px", "border": "1px solid #282D35", "borderRadius": "4px", "margin": "6px 12px 0", "fontSize": "12px"}} className={"sec"}>{data.copy["whatChangesIfLatencyIs"]}</div>
          <div style={{"padding": "6px 10px", "border": "1px solid #282D35", "borderRadius": "4px", "margin": "6px 12px 0", "fontSize": "12px"}} className={"sec"}>{data.copy["listOrdersThatDivergedAfter"]}</div>
          <div style={{"padding": "6px 10px", "border": "1px solid #282D35", "borderRadius": "4px", "margin": "6px 12px 0", "fontSize": "12px"}} className={"sec"}>{data.copy["compareToANoAi"]}</div>
        </div>
      </section>
    </div>
    <div style={{"minHeight": "0"}}>
      <section className={"p"} style={{"height": "100%", "display": "flex", "flexDirection": "column"}}>
        <div className={"ph"}>
          <span>{data.copy["whyFewerFillsAt250"]}</span>
          <span className={"mt"}>{data.copy["run0A41Run0A42"]}</span>
        </div>
        <div className={"pb"} style={{"flex": "1"}}>
          <div style={{"padding": "14px 18px", "overflow": "auto", "height": "100%"}}>
            <div style={{"display": "flex", "justifyContent": "flex-end"}}>
              <div style={{"maxWidth": "70%", "padding": "8px 12px", "background": "#191D23", "border": "1px solid #282D35", "borderRadius": "6px", "fontSize": "13px"}}>{data.copy["whyDoesRun0A42Have"]}</div>
            </div>
            <div style={{"marginTop": "16px", "fontSize": "13px", "lineHeight": "1.65", "maxWidth": "760px"}}>
              <div className={"xs mut"} style={{"marginBottom": "6px"}}>{data.copy["answerGroundedIn5Tool"]}</div>
              {data.copy["theOnlyConfigurationDifferenceIs"]}
              <a className={"acc mono"} href={"/exchange"}>{data.copy["ord7F3A"]}</a>
              {data.copy["inBTheOrderArrives"]}
              <span className={"chip mono"}>{data.copy["e1"]}</span>
              <span className={"chip mono"}>{data.copy["e2"]}</span>
              {data.copy["ofThe31DivergentOrders"]}
              <span className={"chip mono"}>{data.copy["e3"]}</span>
              {data.copy["thisExplainsTheFillRate"]}
            </div>
            <div style={{"margin": "14px 0", "maxWidth": "760px", "border": "1px solid #282D35", "borderRadius": "4px"}}>
              <table className={"t dn"}>
                <thead>
                  <tr>
                    <th className={""} />
                    <th className={"r"}>{data.copy["runA0Ms"]}</th>
                    <th className={"r"}>{data.copy["runB250Ms"]}</th>
                    <th className={"r"}>{data.copy["symbol"]}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={""}>{data.copy["fillRate"]}</td>
                    <td className={"r mono"}>{data.copy["971"]}</td>
                    <td className={"r mono"}>{data.copy["786"]}</td>
                    <td className={"r mono"}>
                      <span className={"neg"}>{data.copy["185Pp"]}</span>
                    </td>
                  </tr>
                  <tr>
                    <td className={""}>{data.copy["totalReturn"]}</td>
                    <td className={"r mono"}>{data.copy["184"]}</td>
                    <td className={"r mono"}>{data.copy["110"]}</td>
                    <td className={"r mono"}>
                      <span className={"neg"}>{data.copy["074Pp"]}</span>
                    </td>
                  </tr>
                  <tr>
                    <td className={""}>{data.copy["divergentOrders"]}</td>
                    <td className={"r mono"}>{data.copy["symbolText"]}</td>
                    <td className={"r mono"}>{data.copy["31Of412"]}</td>
                    <td className={"r mono"} />
                  </tr>
                </tbody>
              </table>
            </div>
            <div className={"hd"}>{data.copy["evidence"]}</div>
            <div style={{"display": "grid", "gridTemplateColumns": "repeat(3,1fr)", "gap": "8px", "maxWidth": "760px"}}>
              <div style={{"border": "1px solid #282D35", "borderRadius": "4px", "padding": "8px 10px", "fontSize": "11.5px"}}>
                <div className={"mono acc"}>{data.copy["e1OrderEvent"]}</div>
                <div className={"sec"} style={{"marginTop": "3px"}}>{data.copy["ord7F3AArrivalBAsk"]}</div>
                <div className={"mono xs mut"} style={{"marginTop": "4px"}}>{data.copy["run0A42143207"]}</div>
              </div>
              <div style={{"border": "1px solid #282D35", "borderRadius": "4px", "padding": "8px 10px", "fontSize": "11.5px"}}>
                <div className={"mono acc"}>{data.copy["e2MarketEvent"]}</div>
                <div className={"sec"} style={{"marginTop": "3px"}}>{data.copy["trade6021432"]}</div>
                <div className={"mono xs mut"} style={{"marginTop": "4px"}}>{data.copy["usEqL1V1407"]}</div>
              </div>
              <div style={{"border": "1px solid #282D35", "borderRadius": "4px", "padding": "8px 10px", "fontSize": "11.5px"}}>
                <div className={"mono acc"}>{data.copy["e3CompareRuns"]}</div>
                <div className={"sec"} style={{"marginTop": "3px"}}>{data.copy["24Of31SamePattern"]}</div>
                <div className={"mono xs mut"} style={{"marginTop": "4px"}}>{data.copy["toolCall3"]}</div>
              </div>
            </div>
            <div className={"hd"} style={{"marginTop": "16px"}}>{data.copy["proposedControlledExperiment"]}</div>
            <div style={{"maxWidth": "760px", "border": "1px solid #34476b", "background": "#161c28", "borderRadius": "4px", "padding": "10px 12px", "fontSize": "12.5px"}}>
              <div style={{"display": "flex", "gap": "8px", "alignItems": "center"}}>
                <b>{data.copy["sweepLatency050100"]}</b>
                <span className={"sp"} style={{"flex": "1"}} />
                <span className={"mono xs mut"}>{data.copy["needsApprovalSubmitBacktest"]}</span>
              </div>
              <div className={"sec"} style={{"margin": "4px 0 8px"}}>{data.copy["3NewBacktestsSameSeed"]}</div>
              {approval === "pending" && <>
<div style={{"position": "static"}}>
                  <div style={{"display": "flex", "gap": "6px"}}>
                    <button className={"btn sm pri"} onClick={() => setApproval("approved")}>{data.copy["approveAndSubmit"]}</button>
                    <button className={"btn sm"} onClick={() => setApproval("rejected")}>{data.copy["reject"]}</button>
                  </div>
                </div>
</>}
              {approval === "approved" && <>
<div style={{"position": "static"}}>
                  <div className={"pos"} style={{"fontSize": "12px"}}>{data.copy["approved3BacktestsQueuedPrototype"]}</div>
                </div>
</>}
              {approval === "rejected" && <>
<div style={{"position": "static"}}>
                  <div className={"mut"} style={{"fontSize": "12px"}}>{data.copy["rejectedNothingWasSubmitted"]}</div>
                </div>
</>}
            </div>
          </div>
        </div>
        <div style={{"padding": "8px 12px", "borderTop": "1px solid #282D35", "display": "flex", "gap": "8px", "alignItems": "center", "background": "#101216"}}>
          <div className={"in"} style={{"flex": "1", "height": "30px", "display": "flex", "alignItems": "center", "color": "#7A8391"}}>{data.copy["askAboutRunsOrdersEvents"]}</div>
          <span className={"btn pri"} style={{"height": "30px"}}>{data.copy["ask"]}</span>
        </div>
        <div style={{"padding": "0 12px 6px", "fontSize": "10.5px", "background": "#101216"}} className={"mut"}>{data.copy["prototypeComposerNotConnectedTo"]}</div>
      </section>
    </div>
    <div style={{"minHeight": "0"}}>
      <div className={"g1"} style={{"gridTemplateRows": "auto auto 1fr", "height": "100%"}}>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{data.copy["plan"]}</span>
            <span className={"mt"}>{data.copy["5Steps"]}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div className={"pad"}>
              <div style={{"display": "flex", "gap": "8px", "fontSize": "12px", "height": "22px", "alignItems": "center"}}>
                <i className={"dot g"} />
                <span>{data.copy["resolveRunPair"]}</span>
              </div>
              <div style={{"display": "flex", "gap": "8px", "fontSize": "12px", "height": "22px", "alignItems": "center"}}>
                <i className={"dot g"} />
                <span>{data.copy["compareHeadlineMetrics"]}</span>
              </div>
              <div style={{"display": "flex", "gap": "8px", "fontSize": "12px", "height": "22px", "alignItems": "center"}}>
                <i className={"dot g"} />
                <span>{data.copy["findFirstDivergentOrder"]}</span>
              </div>
              <div style={{"display": "flex", "gap": "8px", "fontSize": "12px", "height": "22px", "alignItems": "center"}}>
                <i className={"dot g"} />
                <span>{data.copy["inspectOrderAndBookState"]}</span>
              </div>
              <div style={{"display": "flex", "gap": "8px", "fontSize": "12px", "height": "22px", "alignItems": "center"}}>
                <i className={"dot g"} />
                <span>{data.copy["countSimilarDivergences"]}</span>
              </div>
            </div>
          </div>
        </section>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{data.copy["toolCallLedger"]}</span>
            <span className={"mt"}>{data.copy["loggedCalls"]}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <table className={"t dn"}>
              <thead>
                <tr>
                  <th className={""}>{data.copy["symbolTextText"]}</th>
                  <th className={""}>{data.copy["tool"]}</th>
                  <th className={""}>{data.copy["args"]}</th>
                  <th className={""}>{data.copy["result"]}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={""}>{data.copy["1"]}</td>
                  <td className={""}>
                    <span className={"mono"}>{data.copy["getExperiment"]}</span>
                  </td>
                  <td className={""}>{data.copy["run0A42"]}</td>
                  <td className={""}>{data.copy["ok"]}</td>
                </tr>
                <tr>
                  <td className={""}>{data.copy["2"]}</td>
                  <td className={""}>
                    <span className={"mono"}>{data.copy["compareRuns"]}</span>
                  </td>
                  <td className={""}>{data.copy["a41A42"]}</td>
                  <td className={""}>{data.copy["ok"]}</td>
                </tr>
                <tr>
                  <td className={""}>{data.copy["3"]}</td>
                  <td className={""}>
                    <span className={"mono"}>{data.copy["inspectOrder"]}</span>
                  </td>
                  <td className={""}>{data.copy["ord7F3A"]}</td>
                  <td className={""}>{data.copy["ok"]}</td>
                </tr>
                <tr>
                  <td className={""}>{data.copy["4"]}</td>
                  <td className={""}>
                    <span className={"mono"}>{data.copy["getEventHistory"]}</span>
                  </td>
                  <td className={""}>{data.copy["ord7F3A"]}</td>
                  <td className={""}>{data.copy["18Events"]}</td>
                </tr>
                <tr>
                  <td className={""}>{data.copy["5"]}</td>
                  <td className={""}>
                    <span className={"mono"}>{data.copy["submitBacktest"]}</span>
                  </td>
                  <td className={""}>{data.copy["latencySweep"]}</td>
                  <td className={""}>
                    <span className={"wrn"}>{data.copy["needsApproval"]}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{data.copy["evidenceBoundaryAndPermissions"]}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div className={"pad"}>
              <div className={"xs sec"} style={{"lineHeight": "1.55"}}>{data.copy["theAgentReadsResultsThrough"]}</div>
              <div className={"hr"} />
              <div className={"kv "}>
                <div>{data.copy["readExperiments"]}</div>
                <div>
                  <span className={"pos"}>{data.copy["allowed"]}</span>
                </div>
                <div>{data.copy["readOrdersAndEvents"]}</div>
                <div>
                  <span className={"pos"}>{data.copy["allowed"]}</span>
                </div>
                <div>{data.copy["submitBacktest"]}</div>
                <div>
                  <span className={"wrn"}>{data.copy["asksFirst"]}</span>
                </div>
                <div>{data.copy["placePaperOrders"]}</div>
                <div>
                  <span className={"neg"}>{data.copy["notAvailable"]}</span>
                </div>
                <div>{data.copy["editStrategyCode"]}</div>
                <div>
                  <span className={"neg"}>{data.copy["notAvailable"]}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</main>;
}
