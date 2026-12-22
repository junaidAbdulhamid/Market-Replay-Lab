"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { readContext, withContext, type ResearchContext } from "./context";
import { api, type Dataset, type Run } from "./types";
import { OnboardingProvider, useOnboarding } from "./onboarding/core";
import { TourOverlay } from "./onboarding/tour";
import { Welcome } from "./onboarding/welcome";
import { CopilotPanel } from "./onboarding/copilot";

export const pageGroups = [
  { label: "Research", pages: [
    ["Market Data", "/market-data"], ["Strategy Studio", "/strategy-studio"], ["Backtesting", "/backtesting"],
    ["Analytics", "/analytics"], ["Experiments", "/experiments"], ["Optimization", "/optimization"]] },
  { label: "Execution", pages: [["Replay", "/replay"], ["Exchange", "/exchange"], ["Orders", "/orders"]] },
  { label: "Account", pages: [["Portfolio", "/portfolio"], ["Risk Center", "/risk"]] },
  { label: "Intelligence", pages: [["ML Research", "/ml-research"], ["AI Research", "/ai-research"]] },
  { label: "System", pages: [["Home", "/"], ["Learning Center", "/learn"], ["System Health", "/system-health"], ["Settings", "/settings"]] },
] as const;

type PaletteEntry = { group: string; label: string; meta: string; href: string };

function Logo() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 15H9.5" stroke="#E5E7EB" strokeWidth="2" /><path d="M9.5 15H21.5" stroke="#626B78" strokeWidth="2" />
    <path d="M9.5 15 13.5 7.5H21.5" stroke="#6B9EFF" strokeWidth="2" />
    <circle cx="9.5" cy="15" r="2" fill="#0C0E12" stroke="#E5E7EB" strokeWidth="1.6" />
  </svg>;
}

function ContextChip({ context }: { context: ResearchContext }) {
  if (!context.run && !context.dataset) return <span data-tour-id="context-chip" className="exp mut" title="Select a dataset or run to carry it across pages">No dataset or run selected</span>;
  return <span data-tour-id="context-chip" className="exp" aria-label="Selected research context">
    {context.dataset && <span title={context.dataset}>Dataset <b className="mono">{context.dataset.slice(0, 10)}</b></span>}
    {context.dataset && context.run && <i className="vs">·</i>}
    {context.run && <a href={withContext("/backtesting", context)} title={context.run}>Run <b className="mono">{context.run.slice(0, 10)}</b></a>}
  </span>;
}

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  return <OnboardingProvider><Shell title={title}>{children}</Shell></OnboardingProvider>;
}

function Shell({ title, children }: { title: string; children: ReactNode }) {
  const onboarding = useOnboarding();
  const [path, setPath] = useState("");
  const [context, setContext] = useState<ResearchContext>({});
  const [email, setEmail] = useState("");
  const [navOpen, setNavOpen] = useState(true);
  const [palette, setPalette] = useState(false);
  const [query, setQuery] = useState("");
  const [records, setRecords] = useState<{ runs: Run[]; datasets: Dataset[] } | null>(null);

  useEffect(() => {
    setPath(location.pathname);
    const sync = () => setContext(readContext());
    sync();
    window.addEventListener("research-context", sync);
    window.addEventListener("popstate", sync);
    fetch("/api/auth/me").then(response => response.ok ? response.json() : null)
      .then(user => user && setEmail(user.email)).catch(() => undefined);
    return () => { window.removeEventListener("research-context", sync); window.removeEventListener("popstate", sync); };
  }, []);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key === "Escape") { setPalette(false); setQuery(""); }
      if (!(event.metaKey || event.ctrlKey)) return;
      if (event.key.toLowerCase() === "k") { event.preventDefault(); setPalette(true); }
      if (event.key.toLowerCase() === "b") { event.preventDefault(); setNavOpen(open => !open); }
      if (event.key.toLowerCase() === "j") { event.preventDefault(); onboarding?.copilotOpen ? onboarding.closeCopilot() : onboarding?.openCopilot(); }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [onboarding]);

  useEffect(() => {
    if (!palette || records) return;
    Promise.all([api<Run[]>("backtests"), api<Dataset[]>("datasets")])
      .then(([runs, datasets]) => setRecords({ runs, datasets })).catch(() => setRecords({ runs: [], datasets: [] }));
  }, [palette, records]);

  const entries = useMemo<PaletteEntry[]>(() => {
    const pages = pageGroups.flatMap(group => group.pages.map(([label, href]) =>
      ({ group: "Page", label, meta: group.label, href: withContext(href, context) })));
    const datasets = (records?.datasets ?? []).map(item => ({ group: "Dataset", label: item.symbols.join(", "),
      meta: `${item.provenance.provider} · ${item.id.slice(0, 10)}`, href: `/market-data?dataset=${item.id}` }));
    const runs = (records?.runs ?? []).map(item => ({ group: "Run", label: `${item.config.strategy} · ${item.config.symbols.join(", ")}`,
      meta: `${item.status} · ${item.id.slice(0, 10)}`, href: `/backtesting?run=${item.id}&dataset=${item.config.dataset_id}` }));
    const needle = query.toLowerCase();
    return [...pages, ...datasets, ...runs].filter(entry =>
      `${entry.group} ${entry.label} ${entry.meta}`.toLowerCase().includes(needle)).slice(0, 12);
  }, [context, query, records]);

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => undefined);
    location.assign("/login");
  }

  return <>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap" />
    <link rel="stylesheet" href="/styles.css" />
    <link rel="stylesheet" href="/onboarding.css" />
    <div className="app">
      <header className="top">
        <a className="logo" href={withContext("/", context)} aria-label="Home"><Logo /></a>
        <span className="brand">Market Replay Lab</span>
        <i className="vsep" />
        <div className="crumb"><b>{title}</b></div>
        <span className="sp" />
        <ContextChip context={context} />
        <button className="search" data-tour-id="command-palette" onClick={() => setPalette(true)} aria-label="Open command palette">
          <span>Search pages, datasets, runs…</span><span className="kbd">⌘K</span>
        </button>
        <button className="btn copilot-toggle" data-tour-id="copilot-button" aria-expanded={onboarding?.copilotOpen ?? false}
          onClick={() => onboarding?.copilotOpen ? onboarding.closeCopilot() : onboarding?.openCopilot()} title="Copilot (⌘J)">? Copilot</button>
        <span className="paper" data-tour-id="paper-badge" title="No real-money trading. Simulated fills only.">PAPER MODE</span>
        <span style={{ width: 10 }} />
        {email && <span className="mut" style={{ fontSize: 12 }} aria-label="Signed in as">{email}</span>}
        <button className="btn" style={{ margin: "0 10px" }} onClick={signOut}>Sign out</button>
      </header>
      <div className="body">
        {navOpen && <nav className="ctx" aria-label="Workspace" data-tour-id="nav-rail">
          <div style={{ overflowY: "auto", paddingBottom: 12 }}>
            {pageGroups.map(group => <div key={group.label}>
              <div className="ctxs">{group.label}</div>
              {group.pages.map(([label, href]) => <a key={href} className={path === href ? "ni on" : "ni"} aria-current={path === href ? "page" : undefined}
                href={withContext(href, context)}>{label}</a>)}
            </div>)}
          </div>
        </nav>}
        <div className="main" style={{ overflow: "auto" }}>{children}</div>
        <CopilotPanel />
      </div>
      <footer className="status"><span style={{ padding: "0 12px" }}>Historical simulation · Paper only · Selection is kept in the page URL</span></footer>
      <TourOverlay />
      <Welcome />
      {onboarding?.error && <p className="onboarding-error" role="status">Tutorials are unavailable right now: {onboarding.error}</p>}
      {palette && <>
        <div className="scrim" onClick={() => { setPalette(false); setQuery(""); }} />
        <div className="pal" role="dialog" aria-label="Command palette">
          <div className="pin"><input className="pinput" placeholder="Search pages, datasets, runs…" value={query}
            onChange={event => setQuery(event.target.value)} autoFocus /><span className="kbd">esc</span></div>
          <div className="plist">
            {entries.map(entry => <a key={entry.group + entry.href} className="pi" href={entry.href}>
              <span className="pg">{entry.group}</span><span>{entry.label}</span><span className="pm">{entry.meta}</span></a>)}
            {!entries.length && <p className="mut" style={{ padding: 8 }}>No matches.</p>}
          </div>
        </div>
      </>}
    </div>
  </>;
}
