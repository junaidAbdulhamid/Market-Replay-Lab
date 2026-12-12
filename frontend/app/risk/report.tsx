"use client";
import { useState } from "react";
import { AccountTable } from "../components/account-table";
import { OverviewShell } from "../(overview)/overview";
import { type RiskData, getRiskSource } from "../../src/data/risk";

export function RiskReport({ data }: { data: RiskData }) {
  const [modal, setModal] = useState(false);
  const [typed, setTyped] = useState("");
  const [stopped, setStopped] = useState(false);
  const openModal = () => { setTyped(""); setModal(true); };
  const closeModal = () => setModal(false);
  const onTyped = (event: React.ChangeEvent<HTMLInputElement>) => setTyped(event.target.value);
  const confirmCls = typed === "STOP" ? "btn dng" : "btn dng dis";
  async function doStop() {
    if (typed !== "STOP") return;
    await getRiskSource().emergencyStop(data.accountId);
    setModal(false);
    setStopped(true);
  }
  return <OverviewShell page="risk" breadcrumb={<div className={"crumb"}>
  <span>{data.copy.account}</span>
  <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
    <path d={"m9 6 6 6-6 6"} />
  </svg>
  <span>{data.copy.riskCenter}</span>
  <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
    <path d={"m9 6 6 6-6 6"} />
  </svg>
  <b>{data.copy.paperMain}</b>
</div>} panels={<>
<main className={"main"}>
  <div className={"bar"}>
    <span className={"ttl"}>{data.copy.riskCenter}</span>
    <span className={"sp"} />
    <span className={"chip"}>
      <i className={"dot g"} />
      {data.copy.engineHealthy}
    </span>
    <a className={"btn"} href={"/paper-trading"}>{data.copy.paperTrading}</a>
  </div>
  <div style={{"display": "flex", "background": "#13161B", "borderBottom": "1px solid #282D35", "flex": "none"}}>
    <div style={{"flex": "1", "padding": "10px 14px", "borderRight": "1px solid #1e232a"}}>
      <div className={"xs mut"}>{data.copy.grossExposure}</div>
      <div className={"mono"} style={{"fontSize": "15px", "margin": "2px 0 6px"}}>{data.copy.value384Of80}</div>
      <div className={"prog"}>
        <i style={{"width": "48%", "background": "#6B9EFF"}} />
      </div>
    </div>
    <div style={{"flex": "1", "padding": "10px 14px", "borderRight": "1px solid #1e232a"}}>
      <div className={"xs mut"}>{data.copy.netExposure}</div>
      <div className={"mono"} style={{"fontSize": "15px", "margin": "2px 0 6px"}}>{data.copy.value213Of40}</div>
      <div className={"prog"}>
        <i style={{"width": "53%", "background": "#6B9EFF"}} />
      </div>
    </div>
    <div style={{"flex": "1", "padding": "10px 14px", "borderRight": "1px solid #1e232a"}}>
      <div className={"xs mut"}>{data.copy.dailyLoss}</div>
      <div className={"mono"} style={{"fontSize": "15px", "margin": "2px 0 6px"}}>{data.copy.value1204Of5000}</div>
      <div className={"prog"}>
        <i style={{"width": "48%", "background": "#6B9EFF"}} />
      </div>
    </div>
    <div style={{"flex": "1", "padding": "10px 14px", "borderRight": "1px solid #1e232a"}}>
      <div className={"xs mut"}>{data.copy.drawdown}</div>
      <div className={"mono"} style={{"fontSize": "15px", "margin": "2px 0 6px"}}>{data.copy.value079Of30}</div>
      <div className={"prog"}>
        <i style={{"width": "26%", "background": "#6B9EFF"}} />
      </div>
    </div>
    <div style={{"flex": "1", "padding": "10px 14px", "borderRight": "1px solid #1e232a"}}>
      <div className={"xs mut"}>{data.copy.orderRate}</div>
      <div className={"mono"} style={{"fontSize": "15px", "margin": "2px 0 6px"}}>{data.copy.value2Of2500Ms}</div>
      <div className={"prog"}>
        <i style={{"width": "100%", "background": "#E06C75"}} />
      </div>
    </div>
    <div style={{"flex": "1", "padding": "10px 14px", "borderRight": "1px solid #1e232a"}}>
      <div className={"xs mut"}>{data.copy.maxPosition}</div>
      <div className={"mono"} style={{"fontSize": "15px", "margin": "2px 0 6px"}}>{data.copy.aapl248Of30}</div>
      <div className={"prog"}>
        <i style={{"width": "83%", "background": "#D6A454"}} />
      </div>
    </div>
  </div>
  <div className={"g1"} style={{"flex": "1", "gridTemplateColumns": "1fr 360px"}}>
    <div style={{"minHeight": "0"}}>
      <div className={"g1"} style={{"gridTemplateRows": "auto 1fr", "height": "100%"}}>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{data.copy.activePolicies}</span>
            <span className={"mt"}>{data.copy.value7PoliciesPaperMain}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <AccountTable table={data.tables.policies} />
          </div>
        </section>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{data.copy.riskEventHistory}</span>
            <span className={"mt"}>{data.copy.today}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <AccountTable table={data.tables.events} />
          </div>
        </section>
      </div>
    </div>
    <div style={{"minHeight": "0"}}>
      <div className={"g1"} style={{"gridTemplateRows": "auto 1fr", "height": "100%"}}>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{data.copy.emergencyControls}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div className={"pad"}>
              <div className={"xs sec"} style={{"lineHeight": "1.5", "marginBottom": "10px"}}>{data.copy.controlsActOnThePaperTrading}</div>
              <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
                <div style={{"display": "flex", "alignItems": "center", "gap": "8px"}}>
                  <span className={"btn"} style={{"flex": "none", "width": "150px", "justifyContent": "center"}}>
                    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                      <path d={"M8 5v14M16 5v14"} />
                    </svg>
                    {data.copy.pauseStrategies}
                  </span>
                  <span className={"xs mut"}>{data.copy.stopsNewDecisionsWorkingOrdersStay}</span>
                </div>
                <div style={{"display": "flex", "alignItems": "center", "gap": "8px"}}>
                  <span className={"btn"} style={{"flex": "none", "width": "150px", "justifyContent": "center"}}>{data.copy.cancelOpenOrders}</span>
                  <span className={"xs mut"}>{data.copy.value1WorkingOrderOrd7F3C}</span>
                </div>
                <div style={{"display": "flex", "alignItems": "center", "gap": "8px"}}>
                  <button className={"btn dng"} style={{"flex": "none", "width": "150px", "justifyContent": "center"}} onClick={openModal}>
                    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                      <rect x={"6"} y={"6"} width={"12"} height={"12"} rx={"1"} />
                    </svg>
                    {data.copy.emergencyStop}
                  </button>
                  <span className={"xs mut"}>{data.copy.pauseCancelAndHaltNeedsConfirmation}</span>
                </div>
              </div>
              {stopped && <>
<div style={{"marginTop": "12px", "padding": "8px 10px", "border": "1px solid #6e343a", "background": "#1d1214", "color": "#E06C75", "fontSize": "12px"}}>{data.copy.emergencyStopEngagedInThePrototype}</div>
</>}
            </div>
          </div>
        </section>
        <section className={"p "} style={{}}>
          <div className={"ph"}>
            <span>{data.copy.utilizationOverTheSession}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div className={"pad"}>
              <div className={"xs"} style={{"marginBottom": "4px"}}>{data.copy.grossExposure2}</div>
              <span style={{"display": "inline-block", "width": "300px", "height": "40px", "verticalAlign": "middle"}}>
                <svg viewBox={"0 0 300 40"} preserveAspectRatio={"none"}>
                  <path d={data.series[0].path} fill={"none"} stroke={"#6B9EFF"} strokeWidth={"1.2"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                </svg>
              </span>
              <div className={"xs"} style={{"margin": "10px"}}>{data.copy.dailyLossOfLimit}</div>
              <span style={{"display": "inline-block", "width": "300px", "height": "40px", "verticalAlign": "middle"}}>
                <svg viewBox={"0 0 300 40"} preserveAspectRatio={"none"}>
                  <path d={data.series[1].path} fill={"none"} stroke={"#D6A454"} strokeWidth={"1.2"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                </svg>
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</main>
{modal && <>
<div className={"scrim"} onClick={closeModal} />
<div style={{"position": "absolute", "left": "50%", "top": "50%", "transform": "translate(-50%,-50%)", "width": "520px", "background": "#13161B", "border": "1px solid #3a414c", "borderRadius": "6px", "zIndex": "60", "boxShadow": "0 12px 40px rgba(0,0,0,.5)"}}>
    <div style={{"padding": "14px 16px", "borderBottom": "1px solid #282D35", "fontWeight": "600", "display": "flex", "gap": "8px", "alignItems": "center", "color": "#E06C75"}}>
      <svg width={"15"} height={"15"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
        <path d={"M12 4 2.5 20h19zM12 10v5M12 17.5v.5"} />
      </svg>
      {data.copy.confirmEmergencyStop}
    </div>
    <div style={{"padding": "14px 16px", "fontSize": "12.5px", "lineHeight": "1.55"}} className={"sec"}>
      {data.copy.thisWillInThePaperEngine}
      <div style={{"margin": "10px 0", "border": "1px solid #282D35", "borderRadius": "4px"}}>
        <div style={{"padding": "7px 10px", "borderBottom": "1px solid #1e232a", "display": "flex", "justifyContent": "space-between"}}>
          <span>{data.copy.haltDeployments}</span>
          <span className={"mono"}>{data.copy.value3MaCrossV3MeanRev}</span>
        </div>
        <div style={{"padding": "7px 10px", "borderBottom": "1px solid #1e232a", "display": "flex", "justifyContent": "space-between"}}>
          <span>{data.copy.cancelWorkingOrders}</span>
          <span className={"mono"}>{data.copy.value1Ord7F3C}</span>
        </div>
        <div style={{"padding": "7px 10px", "display": "flex", "justifyContent": "space-between"}}>
          <span>{data.copy.positions}</span>
          <span className={"mono"}>{data.copy.keptNotFlattened}</span>
        </div>
      </div>
      {data.copy.itDoesNotAffectSavedExperiments}
      <b className={"mono"} style={{"color": "#E5E7EB"}}>{data.copy.stop}</b>
      {data.copy.toContinue}
      <input className={"in m"} style={{"width": "100%", "marginTop": "8px", "height": "30px"}} placeholder={"STOP"} value={typed} onChange={onTyped} aria-label={"Type STOP to confirm"} />
    </div>
    <div style={{"padding": "10px 16px", "borderTop": "1px solid #282D35", "display": "flex", "gap": "8px", "justifyContent": "flex-end"}}>
      <button className={"btn"} onClick={closeModal}>{data.copy.cancel}</button>
      <button className={confirmCls} onClick={doStop}>{data.copy.engageEmergencyStop}</button>
    </div>
  </div>
</>}
</>} />;
}
