"use client";

import { useEffect, useState } from "react";
import { api, type Run } from "./types";
import type { Workspace } from "./workspace-nav";

export const researchRoutes = {
  "Market Data": "/market-data", "Strategy Studio": "/strategy-studio", Backtesting: "/backtesting",
  Analytics: "/analytics", Experiments: "/experiments", Optimization: "/optimization",
  Replay: "/replay", Exchange: "/exchange", Orders: "/orders", Portfolio: "/portfolio", "Risk Center": "/risk",
} satisfies Record<Workspace, string>;

export function ResearchActivity({ home }: { home: boolean }) {
  const [runs, setRuns] = useState<Run[]>([]);
  const [status, setStatus] = useState("Loading saved runs…");
  useEffect(() => {
    let active = true;
    api<Run[]>("backtests").then(records => {
      if (active) { setRuns(records); setStatus(records.length ? "" : "No saved runs yet."); }
    }).catch(error => { if (active) setStatus(error.message); });
    return () => { active = false; };
  }, []);
  return <main className="main"><div className="bar"><strong>{home ? "Home" : "Workspace Overview"}</strong><span className="sp" />
    <a className="btn" href="/backtesting">Configure backtest</a></div>
    <section className="p"><div className="ph">Saved paper runs</div>
      <div className="pb">{status && <p role="status">{status}</p>}
      <table className="t"><thead><tr><th>Run</th><th>Strategy</th><th>Status</th></tr></thead><tbody>
        {runs.map(run => <tr key={run.id}><td><a className="acc mono" href={'/experiments/' + encodeURIComponent(run.id)}>{run.id}</a></td>
          <td>{run.config.strategy}</td><td>{run.status}</td></tr>)}
      </tbody></table></div></section>

  </main>;
}
