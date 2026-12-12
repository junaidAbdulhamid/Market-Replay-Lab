"use client";

import { Fragment, useState } from "react";
import type { ParameterRange, SearchData, SensitivityGrid, TrialResults, WorkerSlot } from "../../src/data/optimization";

function SensitivityCells({ data }: { data: SensitivityGrid }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "34px repeat(8,1fr)", gap: "2px", padding: "8px 10px 0" }}>
      <span />
      {data.xValues.map(x => <span key={x} className="mono xs mut" style={{ textAlign: "center" }}>{x}</span>)}
      {data.rows.map(row => (
        <Fragment key={row.y}>
          <span className="mono xs mut" style={{ textAlign: "right", paddingRight: "4px", alignSelf: "center" }}>{row.y}</span>
          {row.cells.map((cell, index) => cell === null ? (
            <div key={data.xValues[index]} className="hatch" style={{ height: "21px" }} />
          ) : (
            <div key={data.xValues[index]} style={{ height: "21px", background: `rgba(107,158,255,${cell.alpha})`,
              outline: cell.best ? "1.5px solid #E5E7EB" : undefined, outlineOffset: cell.best ? "-1px" : undefined,
              display: "flex", alignItems: "center", justifyContent: "center", font: "10px IBM Plex Mono,monospace" }}>
              {cell.display}
            </div>
          ))}
        </Fragment>
      ))}
    </div>
  );
}

function RangeRows({ ranges }: { ranges: ParameterRange[] }) {
  return (
    <tbody>
      {ranges.map(range => (
        <tr key={range.param}>
          <td className="mono">{range.param}</td>
          <td className="r"><input className="in m" defaultValue={range.min} style={{ width: "44px", textAlign: "right" }} aria-label={range.minLabel} /></td>
          <td className="r"><input className="in m" defaultValue={range.max} style={{ width: "44px", textAlign: "right" }} aria-label={range.maxLabel} /></td>
          <td className="r mono sec">{range.step}</td>
        </tr>
      ))}
    </tbody>
  );
}

function TrialRows({ data }: { data: TrialResults }) {
  return (
    <tbody>
      {data.rows.map(trial => (
        <tr key={trial.id} className={trial.selected ? "on" : undefined}>
          <td className=""><a className="mono acc" href={data.backtestingHref}>{trial.id}</a></td>
          <td className=""><span className="mono sec">{trial.parameters}</span></td>
          <td className="r mono">{trial.objective ?? data.missingValue}</td>
          <td className="r mono">{trial.returnIs ?? data.missingValue}</td>
          <td className="r mono">{trial.maxDrawdown ?? data.missingValue}</td>
          <td className="r mono">{trial.validationSharpe ?? data.missingValue}</td>
          <td className=""><span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><i className={trial.statusDot} />{trial.status}</span></td>
          <td className="r mono">{trial.duration ?? data.missingValue}</td>
        </tr>
      ))}
    </tbody>
  );
}

function WorkerSlots({ slots }: { slots: WorkerSlot[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "4px" }}>
      {slots.map(slot => (
        <div key={slot.id} style={{ border: "1px solid #2a303a", borderRadius: "3px", padding: "3px 5px", background: slot.background }}>
          <div className="mono" style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "10.5px" }}><i className={slot.dotClass} />{slot.id}</div>
          <div className={slot.assignmentClass}>{slot.assignment}</div>
        </div>
      ))}
    </div>
  );
}

export function OptimizationBreadcrumb({ data }: { data: SearchData }) {
  return <div className={"crumb"}>
    <span>{data.breadcrumb.research}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <span>{data.breadcrumb.optimization}</span>
    <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
      <path d={"m9 6 6 6-6 6"} />
    </svg>
    <b>{data.breadcrumb.opt0032}</b>
  </div>;
}

export function OptimizationPanels({ data }: { data: SearchData }) {
  const [algorithm, setAlgorithm] = useState(data.searchConfig.initialAlgorithm);
  return <main className={"main"}>
    <div className={"bar"}>
      <span className={"ttl"}>{data.header.strategyOptimization}</span>
      <span className={"sp"} />
      <span className={"chip"}>
        <i className={"dot b"} />
        {data.searchProgress.running91120Trials}
      </span>
      <div style={{"width": "160px"}}>
        <div className={"prog"}>
          <i style={{"width": data.searchProgress.fillWidth}} />
        </div>
      </div>
      <span className={"xs mut mono"}>{data.searchProgress.value004112Elapsed}</span>
    </div>
    <div className={"g1"} style={{"flex": "1", "gridTemplateColumns": "262px 1fr"}}>
      <div className={"p"} style={{"height": "100%"}}>
        <div className={"ph"}>
          <span>{data.searchConfig.searchConfiguration}</span>
          <span className={"mt"}>{data.searchConfig.opt0032}</span>
        </div>
        <div className={"pb"}>
          <div style={{"padding": "10px 12px", "borderBottom": "1px solid #282D35"}}>
            <div className={"hd"}>{data.searchConfig.strategy}</div>
            <span className={"sel"} style={{"width": "100%"}}>
              <span>{data.searchConfig.maCrossV3V3}</span>
              <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                <path d={"m6 9 6 6 6-6"} />
              </svg>
            </span>
          </div>
          <div style={{"padding": "10px 12px", "borderBottom": "1px solid #282D35"}}>
            <div className={"hd"}>{data.searchConfig.searchAlgorithm}</div>
            <div style={{"display": "flex", "gap": "4px"}}>
              <button className={"btn sm " + (algorithm === "gr" ? "on" : "")} onClick={() => setAlgorithm("gr")}>{data.searchConfig.grid}</button>
              <button className={"btn sm " + (algorithm === "ba" ? "on" : "")} onClick={() => setAlgorithm("ba")}>{data.searchConfig.bayesianTPE}</button>
            </div>
            <div className={"xs mut"} style={{"marginTop": "6px"}}>
              {algorithm === "gr" && <>
<span>{data.searchConfig.exhaustive883192}</span>
</>}
              {algorithm === "ba" && <>
<span>{data.searchConfig.sequentialModelBasedSeededUp}</span>
</>}
            </div>
          </div>
          <div style={{"padding": "10px 12px", "borderBottom": "1px solid #282D35"}}>
            <div className={"hd"}>{data.searchConfig.parameterRanges}</div>
            <table className={"t dn"}>
              <thead>
                <tr>
                  <th>{data.searchConfig.param}</th>
                  <th className={"r"}>{data.searchConfig.min}</th>
                  <th className={"r"}>{data.searchConfig.max}</th>
                  <th className={"r"}>{data.searchConfig.step}</th>
                </tr>
              </thead>
              <RangeRows ranges={data.searchConfig.ranges} />
            </table>
          </div>
          <div style={{"padding": "10px 12px", "borderBottom": "1px solid #282D35"}}>
            <div className={"hd"}>{data.searchConfig.objectiveBudget}</div>
            <div className={"kv "}>
              <div>{data.searchConfig.objective}</div>
              <div>{data.searchConfig.sharpeValidation}</div>
              <div>{data.searchConfig.trials}</div>
              <div>{data.searchConfig.value120}</div>
              <div>{data.searchConfig.concurrency}</div>
              <div>{data.searchConfig.value8Workers}</div>
              <div>{data.searchConfig.earlyStop}</div>
              <div>{data.searchConfig.noGainIn30}</div>
            </div>
          </div>
          <div style={{"padding": "10px 12px"}}>
            <div className={"hd"}>{data.searchConfig.walkForwardValidation}</div>
            <div className={"kv "}>
              <div>{data.searchConfig.train}</div>
              <div>{data.searchConfig.value202501202512}</div>
              <div>{data.searchConfig.validate}</div>
              <div>{data.searchConfig.value202601202606}</div>
              <div>{data.searchConfig.folds}</div>
              <div>{data.searchConfig.value4Expanding}</div>
              <div>{data.searchConfig.holdout}</div>
              <div>{data.searchConfig.value202607Untouched}</div>
            </div>
          </div>
        </div>
        <div style={{"padding": "10px 12px", "borderTop": "1px solid #282D35", "background": "#101216", "display": "flex", "gap": "6px"}}>
          <span className={"btn pri"} style={{"flex": "1", "justifyContent": "center"}}>
            <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M7 5v14l11-7z"} />
            </svg>
            {data.searchConfig.startSearch}
          </span>
          <span className={"btn"}>{data.searchConfig.save}</span>
        </div>
      </div>
      <div className={"g1"} style={{"gridTemplateColumns": "1fr 1fr 1fr", "gridTemplateRows": "214px 196px 1fr", "flex": "1", "minWidth": "0"}}>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.sensitivityGrid.parameterSensitivity}</span>
            <span className={"mt"}>{data.sensitivityGrid.sharpeOOS}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <SensitivityCells data={data.sensitivityGrid} />
            <div className={"xs mut"} style={{"padding": "4px 12px 0", "display": "flex", "justifyContent": "space-between"}}>
              <span>{data.sensitivityGrid.xFastWindowYSlow}</span>
              <span>{data.sensitivityGrid.best147}</span>
            </div>
          </div>
        </section>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.historySeries.optimizationHistory}</span>
            <span className={"mt"}>{data.historySeries.objectiveByTrialBestSo}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div style={{"padding": "4px 8px", "height": "100%"}}>
              <div className={"chart"} style={{"height": "100%"}}>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.9411764705882353 - 6px)"}}>{data.historySeries.value00}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.6470588235294117 - 6px)"}}>{data.historySeries.value05}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.3529411764705882 - 6px)"}}>{data.historySeries.value10}</span>
                <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.05882352941176461 - 6px)"}}>{data.historySeries.value15}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0)", "transform": "translateX(-0%)"}}>{data.historySeries.value0}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.5)", "transform": "translateX(-50%)"}}>{data.historySeries.trial60}</span>
                <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 1)", "transform": "translateX(-100%)"}}>{data.historySeries.value120}</span>
                <div className={"plot"} style={{"left": "0", "right": "46px", "top": "6px", "bottom": "16px"}}>
                  <svg viewBox={"0 0 1000 300"} preserveAspectRatio={"none"}>
                    <line x1={"0"} x2={"1000"} y1={"75.0"} y2={"75.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"0"} x2={"1000"} y1={"150.0"} y2={"150.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"0"} x2={"1000"} y1={"225.0"} y2={"225.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"250.0"} x2={"250.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"500.0"} x2={"500.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    <line y1={"0"} y2={"300"} x1={"750.0"} x2={"750.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                    {data.historySeries.points.map((point, index) => <rect key={index} {...point} />)}
                    <path d={data.historySeries.bestPath} fill={"none"} stroke={"#6B9EFF"} strokeWidth={"1.6"} strokeOpacity={"1"} vectorEffect={"non-scaling-stroke"} strokeLinejoin={"round"} />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={"p "} style={{"height": "100%"}}>
          <div className={"ph"}>
            <span>{data.parameterImportance.parameterImportance}</span>
            <span className={"sp"} />
          </div>
          <div className={"pb"} style={{}}>
            <div className={"pad"}>
              {data.parameterImportance.values.map(item => <div key={item.label} style={{"display": "flex", "alignItems": "center", "gap": "8px", "height": "22px"}}>
    <span className={"sec xs"} style={{"width": "104px", "flex": "none", "overflow": "hidden", "textOverflow": "ellipsis", "whiteSpace": "nowrap"}}>{item.label}</span>
    <div style={{"flex": "1", "height": "10px", "background": "#1b2029", "borderRadius": "1px"}}>
      <div style={{"width": item.width, "height": "100%", "background": "#6B9EFF"}} />
    </div>
    <span className={"mono xs"} style={{"width": "44px", "textAlign": "right"}}>{item.display}</span>
  </div>)}
              <div className={"xs mut"} style={{"marginTop": "8px"}}>{data.parameterImportance.fanovaImportance120TrialsBayesian}</div>
            </div>
          </div>
        </section>
        <div style={{"gridColumn": "1/3", "minHeight": "0"}}>
          <section className={"p "} style={{"height": "100%"}}>
            <div className={"ph"}>
              <span>{data.parallelCoordinates.parallelCoordinates}</span>
              <span className={"mt"}>{data.parallelCoordinates.value46CompletedTrialsWhiteBest}</span>
              <span className={"sp"} />
            </div>
            <div className={"pb"} style={{}}>
              <div style={{"position": "relative", "height": "100%", "padding": "22px 8px 6px"}}>
                <div style={{"position": "absolute", "left": "8px", "right": "8px", "top": "4px", "height": "16px"}}>
                  <span className={"xs mut"} style={{"position": "absolute", "left": "8.0%", "transform": "translateX(-50%)"}}>{data.parallelCoordinates.fastWindow}</span>
                  <span className={"xs mut"} style={{"position": "absolute", "left": "29.0%", "transform": "translateX(-50%)"}}>{data.parallelCoordinates.slowWindow}</span>
                  <span className={"xs mut"} style={{"position": "absolute", "left": "50.0%", "transform": "translateX(-50%)"}}>{data.parallelCoordinates.threshold}</span>
                  <span className={"xs mut"} style={{"position": "absolute", "left": "71.0%", "transform": "translateX(-50%)"}}>{data.parallelCoordinates.sizePct}</span>
                  <span className={"xs mut"} style={{"position": "absolute", "left": "92.0%", "transform": "translateX(-50%)"}}>{data.parallelCoordinates.sharpeOOS}</span>
                </div>
                <div style={{"position": "absolute", "left": "8px", "right": "8px", "top": "24px", "bottom": "6px"}}>
                  <svg viewBox={"0 0 1000 240"} preserveAspectRatio={"none"}>
                    {data.parallelCoordinates.trials.filter(trial => !trial.best).map(({ best, normalizedValues, ...path }, index) => <path key={index} {...path} />)}
                    <line x1={"80"} x2={"80"} y1={"0"} y2={"240"} stroke={"#3a414c"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"290"} x2={"290"} y1={"0"} y2={"240"} stroke={"#3a414c"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"500"} x2={"500"} y1={"0"} y2={"240"} stroke={"#3a414c"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"710"} x2={"710"} y1={"0"} y2={"240"} stroke={"#3a414c"} vectorEffect={"non-scaling-stroke"} />
                    <line x1={"920"} x2={"920"} y1={"0"} y2={"240"} stroke={"#3a414c"} vectorEffect={"non-scaling-stroke"} />
                    {data.parallelCoordinates.trials.filter(trial => trial.best).map(({ best, normalizedValues, ...path }, index) => <path key={index} {...path} />)}
                  </svg>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div style={{"minHeight": "0"}}>
          <section className={"p "} style={{"height": "100%"}}>
            <div className={"ph"}>
              <span>{data.isOos.inSampleVsOutOf}</span>
              <span className={"mt"}>{data.isOos.redISOOSOverfit}</span>
              <span className={"sp"} />
            </div>
            <div className={"pb"} style={{}}>
              <div style={{"padding": "4px 8px", "height": "100%"}}>
                <div className={"chart"} style={{"height": "100%"}}>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 1 - 6px)"}}>{data.isOos.value16}</span>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0.5 - 6px)"}}>{data.isOos.value08}</span>
                  <span className={"ax"} style={{"right": "2px", "top": "calc(6px + (100% - 22px) * 0 - 6px)"}}>{data.isOos.value0}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0)", "transform": "translateX(-0%)"}}>{data.isOos.value0}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 0.5)", "transform": "translateX(-50%)"}}>{data.isOos.inSampleSharpe}</span>
                  <span className={"ax"} style={{"bottom": "1px", "left": "calc((100% - 46px) * 1)", "transform": "translateX(-100%)"}}>{data.isOos.value24}</span>
                  <div className={"plot"} style={{"left": "0", "right": "46px", "top": "6px", "bottom": "16px"}}>
                    <svg viewBox={"0 0 1000 300"} preserveAspectRatio={"none"}>
                      <line x1={"0"} x2={"1000"} y1={"150.0"} y2={"150.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line y1={"0"} y2={"300"} x1={"500.0"} x2={"500.0"} stroke={"#1d2229"} vectorEffect={"non-scaling-stroke"} />
                      <line x1={"0"} y1={"300"} x2={"1000"} y2={"0"} stroke={"#4f5865"} strokeDasharray={"4 4"} vectorEffect={"non-scaling-stroke"} />
                      {data.isOos.points.map((point, index) => <rect key={index} {...point} />)}
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div style={{"gridColumn": "1/3", "minHeight": "0"}}>
          <section className={"p "} style={{"height": "100%"}}>
            <div className={"ph"}>
              <span>{data.trialResults.trialResults}</span>
              <span className={"mt"}>{data.trialResults.value8Of120SortedBy}</span>
              <span className={"sp"} />
              <a className={"btn sm"} href={"/backtesting"}>{data.trialResults.runSelectedInBacktesting}</a>
            </div>
            <div className={"pb"} style={{}}>
              <table className={"t dn"}>
                <colgroup>
                  <col style={{"width": "62px"}} />
                  <col style={{"width": "150px"}} />
                  <col style={{"width": "70px"}} />
                  <col style={{"width": "76px"}} />
                  <col style={{"width": "66px"}} />
                  <col style={{"width": "82px"}} />
                  <col style={{"width": "98px"}} />
                  <col style={{"width": "70px"}} />
                </colgroup>
                <thead>
                  <tr>
                    <th className={""}>{data.trialResults.trial}</th>
                    <th className={""}>{data.trialResults.parameters}</th>
                    <th className={"r"}>{data.trialResults.objective}</th>
                    <th className={"r"}>{data.trialResults.returnIS}</th>
                    <th className={"r"}>{data.trialResults.maxDD}</th>
                    <th className={"r"}>{data.trialResults.validSharpe}</th>
                    <th className={""}>{data.trialResults.status}</th>
                    <th className={"r"}>{data.trialResults.duration}</th>
                  </tr>
                </thead>
                <TrialRows data={data.trialResults} />
              </table>
            </div>
          </section>
        </div>
        <div style={{"minHeight": "0"}}>
          <section className={"p "} style={{"height": "100%"}}>
            <div className={"ph"}>
              <span>{data.execution.execution}</span>
              <span className={"mt"}>{data.execution.rayCluster8Slots}</span>
              <span className={"sp"} />
              <span className={"btn dng sm"}>{data.execution.cancelSearch}</span>
            </div>
            <div className={"pb"} style={{}}>
              <div className={"pad"}>
                <WorkerSlots slots={data.execution.slots} />
                <div className={"hr"} />
                <div className={"kv "}>
                  <div>{data.execution.activeWorkers}</div>
                  <div>{data.execution.value68}</div>
                  <div>{data.execution.queuedTrials}</div>
                  <div>{data.execution.value24}</div>
                  <div>{data.execution.completed}</div>
                  <div>{data.execution.value70}</div>
                  <div>{data.execution.failed}</div>
                  <div>
                    <span className={"neg"}>{data.execution.value1}</span>
                  </div>
                </div>
                <div className={"hr"} />
                <div className={"xs mut"}>{data.execution.cpu71}</div>
                <div className={"prog"} style={{"margin": "3px 0 7px"}}>
                  <i style={{"width": data.execution.fillWidth}} />
                </div>
                <div className={"xs mut"}>{data.execution.memory58}</div>
                <div className={"prog"} style={{"margin": "3px 0"}}>
                  <i style={{"width": data.execution.fillWidth2}} />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </main>;
}
