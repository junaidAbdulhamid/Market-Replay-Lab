"use client";

import { useEffect, useState } from "react";
import { api, type Dataset } from "./types";

interface ProviderStatus {
  provider: string; configured: boolean; entitlement: string; supported_types: string[];
  storage: { datasets: number; bytes: number };
  recent: { id: string; status: string; pages: number; records: number; error: string | null; updated_at: string }[];
}

export function ProviderConsole({ settings }: { settings: boolean }) {
  const [report, setReport] = useState<ProviderStatus>();
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [error, setError] = useState("");
  const [feed, setFeed] = useState("iex");
  const [dataset, setDataset] = useState("");
  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    setFeed(localStorage.getItem("research.feed") ?? "iex");
    setDataset(sessionStorage.getItem("research.dataset") ?? "");
    async function load() {
      try {
        const [status, catalog] = await Promise.all([api<ProviderStatus>("datasets/provider-status"), api<Dataset[]>("datasets")]);
        if (active) { setReport(status); setDatasets(catalog); setError(""); }
      } catch (failure) { if (active) setError((failure as Error).message); }
      if (active && !settings) timer = setTimeout(load, 5000);
    }
    void load();
    return () => { active = false; clearTimeout(timer); };
  }, [settings]);
  return <main className="main"><div className="bar"><strong>{settings ? "Market data settings" : "Market data health"}</strong></div>
    {error && <p role="alert">{error}</p>}
    {!report && !error && <p role="status">Loading provider status…</p>}
    {report && <section className="p"><div className="ph">{report.provider}</div>
      <div className="pb" style={{ padding: 16 }}><p>Credentials {report.configured ? "configured" : "missing"} · Feed entitlement {report.entitlement}</p>
      {settings ? <>
        <label>Default import feed <select value={feed} onChange={e => {setFeed(e.target.value); localStorage.setItem("research.feed", e.target.value);}}>
          <option value="iex">IEX</option><option value="sip">SIP</option></select></label>
        <p><label>Dataset for this tab <select value={dataset} onChange={e => {setDataset(e.target.value); sessionStorage.setItem("research.dataset", e.target.value);}}>
          <option value="">Default available dataset</option>
          {datasets.map(record => <option key={record.id} value={record.id}>{record.symbols.join(", ")} · {record.provenance.mode} · {record.id.slice(0,12)}</option>)}
        </select></label></p>
        <p>Historical event types · {report.supported_types.join(", ")}</p><a className="btn" href="/market-data">Open Market Data Explorer</a>
      </> : <>
        <p>{report.storage.datasets} registered file manifests · {Number(report.storage.bytes).toLocaleString()} bytes</p>
        <h3>Recent imports</h3>
        {report.recent.length ? <table className="t"><thead><tr>{["Job","Status","Pages","Records","Last update","Error"].map(label => <th key={label}>{label}</th>)}</tr></thead>
          <tbody>{report.recent.map(job => <tr key={job.id}><td>{job.id.slice(0,12)}</td><td>{job.status}</td><td>{job.pages}</td><td>{job.records}</td><td>{job.updated_at}</td><td>{job.error ?? "—"}</td></tr>)}</tbody></table> : <p>No historical imports recorded.</p>}
      </>}
      </div></section>}
  </main>;
}
