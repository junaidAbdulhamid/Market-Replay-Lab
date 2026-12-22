"use client";

import { useEffect, useState } from "react";
import { api } from "../types";
import { tourStatus, useOnboarding, type Level, type Registry, type State, type Topic, type Tour } from "./core";

function TourRow({ tour, state, recommended }: { tour: Tour; state: State | null; recommended?: boolean }) {
  const onboarding = useOnboarding()!;
  const status = tourStatus(state, tour);
  const started = status.label !== "Not started";
  return <tr data-tour-row={tour.id}>
    <td><b>{tour.title}</b>{recommended && <span className="tag">Recommended</span>}<div className="mut">{tour.summary}</div></td>
    <td className="mono">{tour.minutes} min · {tour.steps.length} steps</td>
    <td><span className={status.label === "Completed" ? "tag ok" : "tag"}>{status.label}</span>
      {status.label === "In progress" || status.label === "Paused" ? <div className="mut mono">{status.done} / {tour.steps.length} verified</div> : null}</td>
    <td><div className="learn-buttons">
      {status.label === "Completed" ? <button className="btn" onClick={() => onboarding.start(tour.id, { restart: true })}>Restart</button> : <>
        <button className="btn pri" onClick={() => onboarding.start(tour.id, recommended ? { from: "recommendation" } : {})}>{started ? "Resume" : "Start"}</button>
        {started && <button className="btn" onClick={() => onboarding.start(tour.id, { restart: true })}>Restart</button>}</>}
    </div></td>
  </tr>;
}

function checklist(registry: Registry, state: State | null) {
  return registry.checklist.map(item => {
    const [tourId, stepId] = item.step.split("/");
    const progress = state?.tours[tourId];
    return { ...item, done: Boolean(progress?.completed_steps.includes(stepId)) };
  });
}

export function LearningCenter() {
  const onboarding = useOnboarding();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<(Topic & { type: string })[] | null>(null);
  useEffect(() => {
    if (!query.trim()) { setResults(null); return; }
    const timer = window.setTimeout(() => {
      api<(Topic & { type: string })[]>("onboarding/help?q=" + encodeURIComponent(query)).then(setResults).catch(() => setResults([]));
    }, 200);
    return () => window.clearTimeout(timer);
  }, [query]);
  if (!onboarding) return null;
  const { registry, state } = onboarding;
  if (!registry || !state) return <main className="main learn"><p role="status">{onboarding.error || "Loading the Learning Center…"}</p></main>;
  const level = state.level ?? "beginner";
  const recommended = registry.levels[level].recommended;
  const items = checklist(registry, state);
  const tours = Object.fromEntries(registry.tours.map(tour => [tour.id, tour]));
  const completed = registry.tours.filter(tour => state.tours[tour.id]?.completed).length;
  const inProgress = registry.tours.filter(tour => ["In progress", "Paused"].includes(tourStatus(state, tour).label));
  const technical = level !== "beginner";
  return <main className="main learn">
    <div className="bar"><strong data-tour-id="page-heading">Learning Center</strong><span className="sp" />
      <span className="mut">{completed} of {registry.tours.length} tutorials completed</span>
      <button className="btn" onClick={() => onboarding.openCopilot()}>Ask Copilot</button></div>
    <div className="learn-grid">
      <section className="p" data-tour-id="learn-checklist"><div className="ph">Getting started</div><div className="pb">
        <ol className="learn-check">{items.map(item => <li key={item.id} className={item.done ? "done" : undefined}>
          <span aria-hidden="true">{item.done ? "✓" : "○"}</span>{item.title}<span className="sr-only">{item.done ? " (verified)" : " (not yet)"}</span></li>)}</ol>
        <p className="mut">Items are checked only when the tutorial verified them in the application.</p>
        <button className="btn pri" onClick={() => onboarding.start("first-experiment", { from: "recommendation" })}>
          {tourStatus(state, tours["first-experiment"]).label === "Not started" ? "Start your first experiment" :
            tourStatus(state, tours["first-experiment"]).label === "Completed" ? "Run it again" : "Resume your first experiment"}</button>
      </div></section>
      <section className="p"><div className="ph">Your learning profile</div><div className="pb">
        <label>Experience level <select value={level} onChange={event => void onboarding.update({ level: event.target.value as Level })}>
          {(Object.entries(registry.levels) as [Level, { title: string; description: string }][]).map(([id, item]) =>
            <option key={id} value={id}>{item.title} · {item.description}</option>)}</select></label>
        <p className="mut">{technical ? "Explanations focus on execution assumptions, provenance and methodology." : "Explanations use plain English first."}</p>
        {onboarding.recommendation?.tour_id && <p>Next: <b>{tours[onboarding.recommendation.tour_id]?.title}</b> · <span className="mut">{onboarding.recommendation.reason}</span></p>}
        {inProgress.length > 0 && <p>In progress: {inProgress.map(tour => tour.title).join(", ")}</p>}
      </div></section>
    </div>
    <section className="p" data-tour-id="learn-search"><div className="ph">Search help</div><div className="pb">
      <input className="learn-input" type="search" placeholder="e.g. partial fill, drawdown, connect real data" value={query}
        onChange={event => setQuery(event.target.value)} aria-label="Search help topics" />
      {results && (results.length ? <ul className="learn-results">{results.map(item => <li key={item.type + item.id}>
        <b>{item.title}</b> <span className="tag">{item.type}</span>
        <p>{item.plain}{technical && item.technical ? " " + item.technical : ""}</p>
        <div className="learn-buttons">
          {item.tour && <button className="btn" onClick={() => onboarding.start(item.tour!)}>Start tutorial</button>}
          <button className="btn" onClick={() => onboarding.openCopilot(item.title)}>Ask Copilot</button></div>
      </li>)}</ul> : <p className="mut">No help topic matches. Try different words, or ask Copilot.</p>)}
    </div></section>
    <div data-tour-id="learn-paths">
      {registry.paths.map(path => <section key={path.id} className="p"><div className="ph">{path.title}</div><div className="pb">
        <table className="t learn-table"><tbody>
          {path.tours.map(id => <TourRow key={id} tour={tours[id]} state={state} recommended={recommended.includes(id)} />)}
          {(path.unavailable ?? []).map(id => <tr key={id}><td><b>{registry.pages[id].title}</b><div className="mut">{registry.pages[id].summary}</div></td>
            <td /><td><span className="tag">Not available</span></td><td /></tr>)}
        </tbody></table></div></section>)}
      <section className="p"><div className="ph">Overview</div><div className="pb"><table className="t learn-table"><tbody>
        <TourRow tour={tours["quick-tour"]} state={state} recommended={recommended.includes("quick-tour")} /></tbody></table></div></section>
    </div>
  </main>;
}

export function LearningPreferences() {
  const onboarding = useOnboarding();
  const [confirm, setConfirm] = useState(false);
  if (!onboarding?.registry || !onboarding.state) return null;
  const { registry, state } = onboarding;
  return <section className="p" data-tour-id="learning-preferences"><div className="ph">Learning preferences</div>
    <div className="pb" style={{ padding: 16 }}>
      <label>Experience level <select value={state.level ?? ""} onChange={event => void onboarding.update({ level: (event.target.value || null) as Level | null })}>
        <option value="">Not set</option>
        {(Object.entries(registry.levels) as [Level, { title: string }][]).map(([id, item]) => <option key={id} value={id}>{item.title}</option>)}</select></label>
      <p><button className="btn" onClick={() => void onboarding.update({ introduced: false, welcome_dismissed: false, active_tour: null })}>Show the welcome screen again</button></p>
      {confirm ? <p role="alert">Reset all tutorial progress? Your datasets and runs are not affected.
        <button className="btn" onClick={() => { setConfirm(false); void onboarding.reset(); }}>Reset progress</button>
        <button className="btn" onClick={() => setConfirm(false)}>Cancel</button></p>
        : <p><button className="btn" onClick={() => setConfirm(true)}>Reset tutorial progress…</button></p>}
    </div></section>;
}

type Metrics = { days: number; counts: Record<string, number>; tours: { tour_id: string; starts: number; completions: number; steps_completed: number; steps_skipped: number }[];
  abandonment: { tour_id: string; step_id: string | null; n: number }[]; problems: { kind: string; code: string | null; n: number }[];
  copilot_latency_ms: { answers: number; p50: number | null; p95: number | null }; recommendations_followed: number };

export function OnboardingMetrics() {
  const [metrics, setMetrics] = useState<Metrics>();
  const [error, setError] = useState("");
  useEffect(() => { api<Metrics>("onboarding/metrics").then(setMetrics).catch(failure => setError((failure as Error).message)); }, []);
  return <section className="p" data-tour-id="onboarding-metrics"><div className="ph">Onboarding · last 30 days (anonymous)</div>
    <div className="pb" style={{ padding: 16 }}>
      {error && <p role="alert">{error}</p>}
      {!metrics && !error && <p role="status">Loading onboarding metrics…</p>}
      {metrics && <>
        <p className="mono">{["tour_start", "tour_complete", "tour_exit", "missing_target", "validation_failure", "copilot_answer", "copilot_fallback", "copilot_tool_failure"]
          .map(kind => `${kind.replace(/_/g, " ")} ${metrics.counts[kind] ?? 0}`).join(" · ")}</p>
        <p className="mono">Copilot latency · {metrics.copilot_latency_ms.answers} answers · p50 {metrics.copilot_latency_ms.p50 === null ? "—" : Math.round(metrics.copilot_latency_ms.p50) + " ms"}
          · p95 {metrics.copilot_latency_ms.p95 === null ? "—" : Math.round(metrics.copilot_latency_ms.p95) + " ms"} · recommendations followed {metrics.recommendations_followed}</p>
        {metrics.tours.length ? <table className="t"><thead><tr><th>Tour</th><th>Starts</th><th>Completions</th><th>Steps done</th><th>Steps skipped</th></tr></thead>
          <tbody>{metrics.tours.map(row => <tr key={row.tour_id}><td>{row.tour_id}</td><td>{row.starts}</td><td>{row.completions}</td><td>{row.steps_completed}</td><td>{row.steps_skipped}</td></tr>)}</tbody></table>
          : <p>No tutorial activity recorded yet.</p>}
        {metrics.abandonment.length > 0 && <p>Most common exit points: {metrics.abandonment.map(row => `${row.tour_id}/${row.step_id ?? "—"} (${row.n})`).join(", ")}</p>}
        {metrics.problems.length > 0 && <p>Problems: {metrics.problems.map(row => `${row.kind} ${row.code ?? ""} (${row.n})`).join(", ")}</p>}
      </>}
    </div></section>;
}
