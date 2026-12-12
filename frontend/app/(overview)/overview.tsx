"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ContextPanel, OverviewPanels, Palette, StatusBar, TopBar, WorkspaceRail } from "./overview-markup";
import { BacktestingPanels, BacktestingBreadcrumb } from "./backtesting-markup";
import { StrategyStudioPanels, StrategyStudioBreadcrumb } from "./strategy-studio-markup";
import { MarketDataPanels } from "./market-data-markup";
import { paletteItems, shellContext, shellStatus, type ResearchPage } from "../../src/data/shell";

export function OverviewShell({ placeholder = false, page = "overview", breadcrumb, panels }: { placeholder?: boolean; page?: "overview" | ResearchPage; breadcrumb?: ReactNode; panels?: ReactNode }) {
  const strategy = page === "strategy-studio";
  const backtesting = page === "backtesting";
  const research = page !== "overview";
  const [navOpen, setNavOpen] = useState(!strategy && !backtesting && page !== "experiments");
  const [palOpen, setPalOpen] = useState(false);
  const [q, setQuery] = useState("");
  const items = useMemo(() => paletteItems.filter(item =>
    `${item.l} ${item.g}`.toLowerCase().includes(q.toLowerCase())).slice(0, 9), [q]);

  const closePal = () => { setPalOpen(false); setQuery(""); };
  const toggleNav = () => setNavOpen(open => !open);
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key === "Escape") closePal();
      if (!event.metaKey && !event.ctrlKey) return;
      if (event.key.toLowerCase() === "k") { event.preventDefault(); setPalOpen(true); }
      if (event.key.toLowerCase() === "b") { event.preventDefault(); toggleNav(); }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  return <>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap" />
    <link rel="stylesheet" href="/styles.css" />
    <div className="app">
      <TopBar research={research} currentBreadcrumb={breadcrumb ?? (backtesting ? <BacktestingBreadcrumb /> : strategy ? <StrategyStudioBreadcrumb /> : undefined)} openPal={() => setPalOpen(true)} />
      <div className="body">
        <WorkspaceRail research={research} toggleNav={toggleNav} />
        {navOpen && <ContextPanel research={research} active={research ? page : undefined} data={shellContext} toggleNav={toggleNav} />}
        {placeholder ? <main className="main" /> : panels ?? (backtesting ? <BacktestingPanels /> : strategy ? <StrategyStudioPanels /> : research ? <MarketDataPanels /> : <OverviewPanels />)}
      </div>
      <StatusBar data={shellStatus} />
      {palOpen && <Palette closePal={closePal} q={q} onQ={event => setQuery(event.target.value)} items={items} />}
    </div>
  </>;
}
