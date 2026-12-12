"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import WorkspaceApp from "../components/workspace-app";
import { ResearchActivity, researchRoutes } from "../components/research-session";
import type { Workspace } from "../components/workspace-nav";
import { ContextPanel, OverviewPanels, Palette, StatusBar, TopBar, WorkspaceRail } from "./overview-markup";
import { BacktestingPanels, BacktestingBreadcrumb } from "./backtesting-markup";
import { StrategyStudioPanels, StrategyStudioBreadcrumb } from "./strategy-studio-markup";
import { MarketDataPanels } from "./market-data-markup";
import { exchangeStatus, paletteItems, replayStatus, shellContext, shellStatus, workspaceNavigation, type ResearchPage } from "../../src/data/shell";

export function OverviewShell({ operationalTitle, runId, placeholder = false, page = "overview", breadcrumb, panels, renderPanels }: { operationalTitle?: string; runId?: string; placeholder?: boolean; page?: "overview" | "home" | "replay" | "exchange" | "orders" | "portfolio" | "risk" | ResearchPage; breadcrumb?: ReactNode; panels?: ReactNode; renderPanels?: (openPalette: () => void) => ReactNode }) {
  const intelligence = page === "ml-research" || page === "ai-research";
  const [reference, setReference] = useState<boolean | null>(null);
  useEffect(() => {
    const preview = intelligence || (!runId && sessionStorage.getItem("research.mode") === "reference");
    setReference(preview);
    if (!preview) setNavOpen(true);
  }, [runId, intelligence]);
  const engine = !!operationalTitle || (!placeholder && reference === false);
  const workspace = (Object.keys(researchRoutes) as Workspace[]).find(key => researchRoutes[key] === "/" + page);
  const strategy = page === "strategy-studio";
  const backtesting = page === "backtesting";
  const execution = page === "replay" || page === "exchange" || page === "orders";
  const account = page === "portfolio" || page === "risk";
  const home = page === "home";
  const research = page !== "overview" && !home && !execution && !account;
  const [navOpen, setNavOpen] = useState(!intelligence && page !== "risk" && !home && !execution && !strategy && !backtesting && page !== "experiments");
  const [palOpen, setPalOpen] = useState(false);
  const [q, setQuery] = useState("");
  const items = useMemo(() => paletteItems.filter(item => (!engine || item.g === "Page") &&
    `${item.l} ${item.g}`.toLowerCase().includes(q.toLowerCase())).slice(0, 9), [q, engine]);

  const openPalette = () => setPalOpen(true);
  const closePal = () => { setPalOpen(false); setQuery(""); };
  const toggleNav = () => setNavOpen(open => !open);
  useEffect(() => {
    let jumpStartedAt = 0;
    const jumpPages = home ? workspaceNavigation.flatMap(workspace => workspace.pages) : [];
    function shortcut(event: KeyboardEvent) {
      if (event.key === "Escape") closePal();
      if (!event.metaKey && !event.ctrlKey) {
        if (!home || event.altKey || event.shiftKey || event.repeat ||
            (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable=true]"))) return;
        const now = Date.now();
        if (jumpStartedAt && now - jumpStartedAt < 1000) {
          jumpStartedAt = 0;
          const match = jumpPages.find(page => page.shortcut.toLowerCase() === `g ${event.key.toLowerCase()}`);
          if (match) { event.preventDefault(); window.location.assign(match.href); return; }
        }
        if (event.key.toLowerCase() === "g") jumpStartedAt = now;
        return;
      }
      if (event.key.toLowerCase() === "k") { event.preventDefault(); setPalOpen(true); }
      if (event.key.toLowerCase() === "b") { event.preventDefault(); toggleNav(); }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [home]);

  return <>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap" />
    <link rel="stylesheet" href="/styles.css" />
    <div className="app">
      <TopBar modeSwitch={placeholder || operationalTitle || intelligence ? undefined : <button className="btn" onClick={() => {
        sessionStorage.setItem("research.mode", reference ? "engine" : "reference");
        setReference(!reference);
      }}>{reference ? "Open paper workspace" : "Reference preview"}</button>} engine={engine} research={research} currentBreadcrumb={engine ? <div className="crumb"><b>{operationalTitle ?? workspace ?? (home ? "Home" : "Workspace Overview")}</b></div> : breadcrumb ?? (backtesting ? <BacktestingBreadcrumb /> : strategy ? <StrategyStudioBreadcrumb /> : undefined)} openPal={openPalette} />
      <div className="body">
        <WorkspaceRail account={account} research={research} execution={execution} intelligence={intelligence} toggleNav={toggleNav} />
        {engine && navOpen && <aside className="ctx"><div className="ctxh">Paper workspace</div>{Object.entries(researchRoutes).map(([label, href]) =>
          <a className={label === workspace ? "ni on" : "ni"} href={href} key={href}>{label}</a>)}</aside>}
        {!engine && navOpen && <ContextPanel account={account ? page : undefined} intelligence={intelligence} research={research} execution={execution ? page : undefined} active={research ? page : undefined} data={shellContext} toggleNav={toggleNav} />}
        {operationalTitle ? panels : engine ? (workspace ? <WorkspaceApp embedded initialWorkspace={workspace} runId={runId} /> : <ResearchActivity home={home} />) : reference === null || placeholder ? <main className="main" /> : renderPanels?.(openPalette) ?? panels ?? (backtesting ? <BacktestingPanels /> : strategy ? <StrategyStudioPanels /> : research ? <MarketDataPanels /> : <OverviewPanels />)}
      </div>
      {engine ? <footer className="status">Historical simulation · Paper only</footer> : <StatusBar data={page === "replay" ? replayStatus : page === "exchange" ? exchangeStatus : shellStatus} />}
      {palOpen && <Palette closePal={closePal} q={q} onQ={event => setQuery(event.target.value)} items={items} />}
    </div>
  </>;
}
