"use client";

import { useEffect, useState } from "react";
import { api, type Market, type Run } from "./types";

export function ResearchEvidence({ mode }: { mode: "ml-research" | "ai-research" }) {
  const [runs, setRuns] = useState<Run[]>([]);
  const [selected, select] = useState("");
  const [evidence, setEvidence] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    api<Run[]>("backtests").then(rows => {
      const complete = rows.filter(row => row.status === "completed");
      setRuns(complete);
      const preferred = new URLSearchParams(location.search).get("run") ?? sessionStorage.getItem("research.run");
      select(complete.find(row => row.id === preferred)?.id ?? complete[0]?.id ?? "");
    }).catch(e => setError(e.message));
  }, []);
  useEffect(() => {
    let active = true;
    setEvidence(""); setError("");
    const run = runs.find(row => row.id === selected);
    if (!run) return;
    async function inspect(run: Run) {
      if (mode === "ai-research") {
        const detail = await api<Run>("backtests/" + run.id);
        const orders = detail.result?.orders ?? [];
        const fills = orders.flatMap(o => o.fills);
        return orders.length + " simulated orders produced " + fills.length + " fills. " +
          (fills[0] ? "First fill: " + fills[0].order_id + ", " + fills[0].quantity + " shares at $" + (fills[0].price_cents / 100).toFixed(2) + " at " + new Date(fills[0].time_ms).toISOString() : "");
      }
      const c = run.config;
      const bars = await api<Market[]>("datasets/" + c.dataset_id + "/events?" + new URLSearchParams({
        symbol:c.symbols[0], start:String(c.start_ms), end:String(c.end_ms), kind:"bar", limit:"10000"
      }));
      let hits = 0, samples = 0;
      for (let i = 2; i < bars.length; i++) {
        const previous = Math.sign(bars[i-1].close - bars[i-2].close);
        const actual = Math.sign(bars[i].close - bars[i-1].close);
        if (!previous || !actual) continue;
        samples++; if (previous === actual) hits++;
      }
      return c.symbols[0] + " persistence baseline, first " + bars.length + " bars. " +
        (samples ? hits + " correct next-bar directions across " + samples + " non-flat observations (" + (100*hits/samples).toFixed(1) + "%)." : "Insufficient directional observations.");
    }
    inspect(run).then(text => { if (active) setEvidence(text); }).catch(e => { if (active) setError(e.message); });
    return () => { active = false; };
  }, [selected, runs, mode]);
  const run = runs.find(row => row.id === selected);
  return <main className="main"><div className="bar"><strong>{mode === "ai-research" ? "Run evidence" : "Historical prediction baseline"}</strong></div><section className="pad">
    <label>Completed run <select value={selected} onChange={e => {select(e.target.value); sessionStorage.setItem("research.run",e.target.value); const url=new URL(location.href); url.searchParams.set("run",e.target.value); history.replaceState(null,"",url);}}>{runs.map(row => <option key={row.id} value={row.id}>{row.config.strategy} · {row.id.slice(0,12)}</option>)}</select></label>
    {run && <p>Dataset <code>{run.config.dataset_id}</code></p>}
    <p role="status">{error || evidence || (selected ? "Loading evidence…" : "No completed runs available.")}</p>
    {run && <a className="btn" href={"/replay?run="+selected}>Inspect replay</a>}
  </section></main>;
}
