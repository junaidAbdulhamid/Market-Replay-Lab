"use client";

import type { MlResearchData } from "../../src/data/mlResearch";

export function MlResearchBreadcrumb({ data }: { data: MlResearchData }) {
  return <div className="crumb"><span>Intelligence</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg><span>{data.page.title}</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg><b>{data.modelId}</b></div>;
}

export function MlResearchPanels({ data }: { data: MlResearchData }) {
  const stateDot = { stable: "g", shifting: "y", drifted: "r" } as const;
  const copy = data.copy;
  return <main className="main">
    <div className="bar"><span className="ttl">{data.page.title}</span><span className="sp" /><span className="chip">{data.page.disclaimer}</span><span className="btn">{data.page.newExperiment}</span></div>
    <div className="g1" style={{ flex: 1, gridTemplateColumns: data.geometry.gridColumns }}>
      <div style={{ minHeight: 0 }}><div className="g1" style={{ gridTemplateColumns: data.geometry.leftGridColumns, gridTemplateRows: data.geometry.leftGridRows, height: "100%" }}>
        <div style={{ gridColumn: data.geometry.registrySpan }}><section className="p "><div className="ph"><span>{copy.registryTitle}</span><span className="mt">{data.registryCount}</span><span className="sp" /></div>
          <div className="pb"><table className="t dn"><thead><tr>{copy.registryColumns.map(label => <th key={label}>{label}</th>)}</tr></thead>
            <tbody>{data.registry.map((model, index) => <tr key={`${model.model}-${model.version}`}><td><span className={index === 0 ? "mono acc" : "mono"}>{model.model}</span></td><td>{model.version}</td><td><span className={model.stage === "candidate" ? "chip on" : "chip"}>{model.stage}</span></td><td>{model.dataset}</td><td>{model.trained}</td><td>{model.usedBy ?? copy.emptyValue}</td></tr>)}</tbody>
          </table></div></section></div>
        <section className="p "><div className="ph"><span>{copy.importanceTitle}</span><span className="mt">{data.modelId}</span><span className="sp" /></div><div className="pb"><div className="pad">
          {data.importance.map(item => <div key={item.feature} style={{ display:"flex",alignItems:"center",gap:8,height:copy.rowHeight }}><span className="sec xs" style={{ width:copy.leftImportanceWidth,flex:copy.leftImportanceFlex,overflow:copy.clippedOverflow,textOverflow:"ellipsis",whiteSpace:copy.nowrap }}>{item.feature}</span><div style={{flex:1,height:copy.trackHeight,background:data.geometry.importanceTrack,borderRadius:copy.trackRadius}}><div style={{width:`${item.width}.0%`,height:"100%",background:data.geometry.importanceFill}} /></div><span className="mono xs" style={{width:copy.scoreWidth,textAlign:"right"}}>{item.score}</span></div>)}
        </div></div></section>
        <section className="p "><div className="ph"><span>{copy.driftTitle}</span><span className="mt">{data.driftLabel}</span><span className="sp" /></div><div className="pb"><table className="t dn"><thead><tr>{copy.driftColumns.map((label,index)=><th key={label} className={index === 1 ? "r" : ""}>{label}</th>)}</tr></thead><tbody>
          {data.drift.map(item => <tr key={item.feature}><td>{item.feature}</td><td className="r mono">{item.psi}</td><td><i className={`dot ${stateDot[item.state]}`} /> {item.state}</td></tr>)}
        </tbody></table></div></section>
        <section className="p "><div className="ph"><span>{copy.calibrationTitle}</span><span className="mt">{data.calibrationLabel}</span><span className="sp" /></div><div className="pb"><div className="pad"><div className="xs mut" style={{marginBottom:copy.captionMarginBottom}}>{copy.calibrationDescription}</div>
          <svg viewBox={data.geometry.calibrationViewBox} preserveAspectRatio={copy.nowrap}>{data.bins.map((bin,index)=><rect key={index} x={bin.x.toFixed(1)} y={bin.y.toFixed(1)} width={bin.width.toFixed(1)} height={bin.height.toFixed(1)} fill={data.geometry.importanceFill} fillOpacity={copy.calibrationBarOpacity} />)}</svg>
        </div></div></section>
      </div></div>
      <div style={{minHeight:0}}><div className="g1" style={{gridTemplateRows:data.geometry.rightGridRows,height:"100%"}}>
        <section className="p "><div className="ph"><span>{data.page.accuracyTitle}</span><span className="sp" /></div><div className="pb"><div className="pad"><div className="kv " style={{gridTemplateColumns:`${copy.metricLabelWidth} 1fr`,columnGap:copy.metricColumnGap,rowGap:copy.metricRowGap,fontSize:copy.metricFontSize}}>{data.offline.metrics.map(metric=><span key={metric.label} style={{display:"contents"}}><div>{metric.label}</div><div>{metric.value}</div></span>)}</div><div className="hr" /><div className="xs mut" style={{lineHeight:copy.evidenceLineHeight}}>{data.offline.note}</div></div></div></section>
        <section className="p "><div className="ph"><span>{data.page.tradingTitle}</span><span className="sp" /></div><div className="pb"><div className="pad"><div className="kv " style={{gridTemplateColumns:`${copy.metricLabelWidth} 1fr`,columnGap:copy.metricColumnGap,rowGap:copy.metricRowGap,fontSize:copy.metricFontSize}}>{data.trading.metrics.map(metric=><span key={metric.label} style={{display:"contents"}}><div>{metric.label}</div><div>{metric.label === copy.runMetric ? <a className="acc mono" href={data.trading.href}>{data.trading.runId}</a> : metric.value}</div></span>)}</div><div className="hr" /><div className="xs mut" style={{lineHeight:copy.evidenceLineHeight}}>{data.trading.note}</div></div></div></section>
      </div></div>
    </div>
  </main>;
}
