"use client";

import { useEffect, useState } from "react";
import { api, timestamp, type Dataset, type Run } from "./types";
import type { Workspace } from "./workspace-nav";

export const researchRoutes = {
  "Market Data": "/market-data", "Strategy Studio": "/strategy-studio", Backtesting: "/backtesting",
  Analytics: "/analytics", Experiments: "/experiments", Optimization: "/optimization",
  Replay: "/replay", Exchange: "/exchange", Orders: "/orders", Portfolio: "/portfolio", "Risk Center": "/risk",
} satisfies Record<Workspace, string>;

const runLink = (run: Run) => `/backtesting?run=${encodeURIComponent(run.id)}&dataset=${encodeURIComponent(run.config.dataset_id)}`;

/** Home: the signed-in user's own datasets and runs, newest first. */
export function ResearchActivity() {
  const [runs, setRuns] = useState<Run[] | null>(null);
  const [datasets, setDatasets] = useState<Dataset[] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    Promise.all([api<Run[]>("backtests"), api<Dataset[]>("datasets")]).then(([runRows, datasetRows]) => {
      if (active) { setRuns(runRows); setDatasets(datasetRows); }
    }).catch(failure => { if (active) setError((failure as Error).message); });
    return () => { active = false; };
  }, []);
  const loading = !error && (runs === null || datasets === null);
  return <section className="pad home">
    <div className="bar" data-tour-id="home-actions"><strong data-tour-id="page-heading">Your research</strong><span className="sp" />
      <a className="btn" href="/market-data">Import market data</a><a className="btn pri" href="/backtesting">Configure backtest</a></div>
    {error && <p role="alert">{error}</p>}
    {loading && <p role="status">Loading your datasets and runs…</p>}
    {datasets && <section className="p" data-tour-id="home-datasets"><div className="ph">Datasets ({datasets.length})</div><div className="pb">
      {datasets.length ? <table className="t"><thead><tr><th>Instruments</th><th>Source</th><th>Coverage (UTC)</th><th>Events</th><th>Dataset</th></tr></thead>
        <tbody>{datasets.map(item => <tr key={item.id}><td>{item.symbols.join(", ")}</td>
          <td>{item.provenance.provider} · {item.provenance.feed ?? item.provenance.mode}</td>
          <td className="mono">{timestamp(item.start_ms)} – {timestamp(item.end_ms)}</td>
          <td className="mono">{item.quality.events.toLocaleString()}</td>
          <td><a className="acc mono" href={`/market-data?dataset=${item.id}`}>{item.id.slice(0, 12)}</a></td></tr>)}</tbody></table>
        : <p>No datasets yet. Import historical data from Market Data to begin.</p>}</div></section>}
    {runs && <section className="p" data-tour-id="home-runs"><div className="ph">Backtests ({runs.length})</div><div className="pb">
      {runs.length ? <table className="t"><thead><tr><th>Run</th><th>Strategy</th><th>Instruments</th><th>Latency</th><th>Status</th></tr></thead>
        <tbody>{runs.map(run => <tr key={run.id}><td><a className="acc mono" href={runLink(run)}>{run.id.slice(0, 12)}</a></td>
          <td>{run.config.strategy}</td><td>{run.config.symbols.join(", ")}</td><td className="mono">{run.config.latency_ms} ms</td>
          <td>{run.status}{run.status === "running" ? ` · ${run.progress}%` : ""}</td></tr>)}</tbody></table>
        : <p>No backtests yet.</p>}</div></section>}
  </section>;
}
