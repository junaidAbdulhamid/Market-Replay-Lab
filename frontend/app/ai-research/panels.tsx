"use client";
import { Fragment, useState } from "react";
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
 const [approval,setApproval] = useState<"pending"|"approved"|"rejected">(data.proposal.approval);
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
{data.sessions.map(session => <div key={session.id} style={{padding:"8px 12px",borderBottom:"1px solid #1e232a",...(session.selected && {background:"#1a2130",boxShadow:"inset 2px 0 0 #6B9EFF"})}}><div style={{fontSize:"12.5px"}}>{session.title}</div><div className="xs mut">{session.subtitle}</div></div>)}
          <div className={"hd"} style={{"margin": "14px 12px 0"}}>{data.copy["suggested"]}</div>
{data.prompts.map(item => (
          <div key={item.text} style={{"padding": "6px 10px", "border": "1px solid #282D35", "borderRadius": "4px", "margin": "6px 12px 0", "fontSize": "12px"}} className={"sec"}>{item.text}</div>
))}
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
{data.answer.map((part,i) => part.type === "text" ? part.text : part.type === "link" ? <a key={i} className="acc mono" href={part.href}>{part.text}</a> : <span key={i} className="chip mono">{part.text}</span>)}
            </div>
            <div style={{"margin": "14px 0", "maxWidth": "760px", "border": "1px solid #282D35", "borderRadius": "4px"}}>
              <table className={"t dn"}>
                <thead>
<tr>{data.comparison.headers.map((header,i) => <th key={header} className={i ? "r" : ""}>{header}</th>)}</tr>
                </thead>
                <tbody>
{data.comparison.rows.map(row => <tr key={row.label}><td>{row.label}</td><td className="r mono">{row.a}</td><td className="r mono">{row.b}</td><td className="r mono"><span className={row.style}>{row.delta}</span></td></tr>)}
                </tbody>
              </table>
            </div>
            <div className={"hd"}>{data.copy["evidence"]}</div>
            <div style={{"display": "grid", "gridTemplateColumns": "repeat(3,1fr)", "gap": "8px", "maxWidth": "760px"}}>
{data.evidence.map(item => (              <div key={item.id} style={{"border": "1px solid #282D35", "borderRadius": "4px", "padding": "8px 10px", "fontSize": "11.5px"}}>
                <div className={"mono acc"}>{item.id + " · " + item.kind}</div>
                <div className={"sec"} style={{"marginTop": "3px"}}>{item.text}</div>
                <div className={"mono xs mut"} style={{"marginTop": "4px"}}>{item.source}</div>
              </div>
))}
            </div>
            <div className={"hd"} style={{"marginTop": "16px"}}>{data.copy["proposedControlledExperiment"]}</div>
            <div style={{"maxWidth": "760px", "border": "1px solid #34476b", "background": "#161c28", "borderRadius": "4px", "padding": "10px 12px", "fontSize": "12.5px"}}>
              <div style={{"display": "flex", "gap": "8px", "alignItems": "center"}}>
                <b>{data.proposal.title}</b>
                <span className={"sp"} style={{"flex": "1"}} />
                <span className={"mono xs mut"}>{data.copy.approvalPrefix + data.proposal.tool}</span>
              </div>
              <div className={"sec"} style={{"margin": "4px 0 8px"}}>{data.proposal.description}</div>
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
{data.plan.map(item => (
              <div key={item.label} style={{"display": "flex", "gap": "8px", "fontSize": "12px", "height": "22px", "alignItems": "center"}}>
                <i className={"dot g"} />
                <span>{item.label}</span>
              </div>
))}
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
                {data.tools.map(call => <tr key={call.index}><td>{call.index}</td><td><span className="mono">{call.tool}</span></td><td>{call.args}</td><td>{call.state === "needs_approval" ? <span className="wrn">{call.result}</span> : call.result}</td></tr>)}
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
                {data.permissions.map(p => <Fragment key={p.label}><div>{p.label}</div><div><span className={{allowed:"pos",asks_first:"wrn",not_available:"neg"}[p.state]}>{p.display}</span></div></Fragment>)}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</main>;
}
