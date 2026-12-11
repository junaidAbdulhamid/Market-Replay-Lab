"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";

const groups = [
  { label: "Research", items: ["Market Data", "Strategy Studio", "Backtesting", "Analytics", "Experiments", "Optimization"] },
  { label: "Execution", items: ["Replay", "Exchange", "Orders"] },
  { label: "Account", items: ["Portfolio", "Risk Center"] },
] as const;

export type Workspace = typeof groups[number]["items"][number];
const icons: Record<Workspace, string> = {
  "Market Data": "M4 16V9m0 4h3m3 7V4m0 4h3m3 8V6m0 5h3",
  "Strategy Studio": "m8 6-5 6 5 6m8-12 5 6-5 6m-2-14-4 16",
  Backtesting: "M5 3h12l2 2v16H5zm4 13v-4m3 4V9m3 7v-6",
  Analytics: "M4 19V5m0 14h16M8 14l4-5 3 3 5-6",
  Experiments: "M4 5h6m4 0h6M7 5v6l-3 4v4h6v-4l-3-4m10-6v6l-3 4v4h6v-4l-3-4",
  Optimization: "M4 20V5m0 15h16M8 16l4-6 4 2 4-7m-4 0h4v4",
  Replay: "M4 12a8 8 0 1 1 3 6m-3-2v-5h5m2-3 5 4-5 4z",
  Exchange: "M4 8h16m-4-4 4 4-4 4M20 16H4m4-4-4 4 4 4",
  Orders: "M9 6h11M9 12h11M9 18h11M4 6h1m-1 6h1m-1 6h1",
  Portfolio: "M4 8h16v12H4zM9 8V4h6v4M4 13h16m-9 0v2h2v-2",
  "Risk Center": "m12 3 7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zm0 5v5m0 3h.01",
};

function Icon({ path }: { path: string }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>;
}

export function WorkspaceNav({ view, select, compact, toggle }: {
  view: Workspace; select: (view: Workspace) => void; compact: boolean; toggle: () => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [marker, setMarker] = useState<{ x: number; y: number; width: number; height: number }>();
  useLayoutEffect(() => {
    const list = track.current;
    if (!list) return;
    const active = list.querySelector<HTMLButtonElement>("[aria-current]");
    if (!active) return;
    const measure = () => {
      const item = active.getBoundingClientRect();
      const bounds = list.getBoundingClientRect();
      setMarker({ x: item.left - bounds.left, y: item.top - bounds.top, width: item.width, height: item.height });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    observer.observe(active);
    return () => observer.disconnect();
  }, [view]);

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>) {
    const buttons = Array.from(track.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
    const directions: Record<string, number> = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 };
    const offset = directions[event.key];
    if (!offset) return;
    event.preventDefault();
    buttons[(buttons.indexOf(event.currentTarget) + offset + buttons.length) % buttons.length]?.focus();
  }

  return <nav className="workspace-nav" aria-label="Workspace">
    <div className="rail-header"><div className="rail-brand"><Icon path="m3 18 6-7 4 4 7-10m-5 0h5v5M6 21v-3m5 3v-3m5 3v-6" /><span><strong>Market Replay Lab</strong><small>Quantitative trading research</small></span></div>
      <button type="button" className="rail-toggle" onClick={toggle} aria-label={compact ? "Expand navigation" : "Collapse navigation"}
        aria-expanded={!compact}><Icon path={compact ? "M4 5h16v14H4zm5 0v14m3-10 3 3-3 3" : "M4 5h16v14H4zm5 0v14m6-10-3 3 3 3"} /></button>
    </div>
    <div className="rail-paper"><i aria-hidden="true" /><span><strong>Paper mode</strong><small>Simulated trading environment</small></span></div>
    <div className="rail-scroll"><div className="rail-track" ref={track}>
      <span aria-hidden="true" className="rail-marker" style={marker ? {
        transform: `translate(${marker.x}px, ${marker.y}px)`, width: marker.width, height: marker.height,
      } : undefined} />
      {groups.map(group => <div className="rail-group" key={group.label}>
        <div className="rail-group-label">{group.label}</div>
        {group.items.map(item => <button type="button" className="rail-item" key={item} title={compact ? item : undefined}
          aria-label={item} aria-current={view === item ? "page" : undefined}
          onKeyDown={moveFocus} onClick={() => select(item)}>
          <Icon path={icons[item]} /><span>{item}</span>
        </button>)}
      </div>)}
    </div></div>
    <svg className="rail-mesh" aria-hidden="true" viewBox="0 0 320 110" preserveAspectRatio="none" fill="none">
      {Array.from({ length: 15 }, (_, row) => <path key={row}
        d={`M-10 ${94 + row * 2} C62 ${96 + row * 2}, 75 ${12 + row * 4}, 132 ${51 + row * 2}
          S201 ${60 + row * 3}, 234 ${30 + row * 3} S287 ${63 + row * 3}, 330 ${42 + row * 4}`}
        stroke="currentColor" opacity={0.54 - row * 0.024} />)}
    </svg>
    <Link className="rail-demo" href="/fixture" aria-label="Synthetic demo" title={compact ? "Synthetic demo" : undefined}>
      <Icon path="M4 17h4l3-10 4 6h5m-4-4 4 4-4 4" /><span>Synthetic demo</span>
    </Link>
  </nav>;
}
