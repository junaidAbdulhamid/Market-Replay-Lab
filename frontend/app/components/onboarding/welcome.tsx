"use client";

import { useEffect, useRef, useState } from "react";
import { useOnboarding, type Level } from "./core";

/** Shown once per account: after any choice, including closing it, it does not return on its own. */
export function Welcome() {
  const onboarding = useOnboarding();
  const [level, setLevel] = useState<Level | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const state = onboarding?.state;
  const show = Boolean(onboarding?.registry && state && !state.introduced && !state.welcome_dismissed && !state.active_tour);
  useEffect(() => { if (show) dialog.current?.querySelector<HTMLElement>("h2")?.focus(); }, [show]);
  if (!show || !onboarding) return null;
  const levels = onboarding.registry!.levels;
  const choose = (tour: string | null) => {
    if (tour) {
      void onboarding.update({ introduced: true, level: level ?? state!.level }).then(() => onboarding.start(tour));
    } else {
      void onboarding.update({ introduced: true, welcome_dismissed: true, level: level ?? state!.level });
    }
  };
  return <div ref={dialog} className="welcome" role="dialog" aria-modal="false" aria-labelledby="welcome-title"
    onKeyDown={event => { if (event.key === "Escape") choose(null); }}>
    <div className="welcome-head"><h2 id="welcome-title" tabIndex={-1}>Welcome to Market Replay Lab</h2>
      <button className="tour-x" aria-label="Close and explore independently" onClick={() => choose(null)}>✕</button></div>
    <p>A flight simulator for algorithmic trading systems. You can:</p>
    <ul>
      <li>research trading strategies on recorded market data,</li>
      <li>replay historical market conditions event by event,</li>
      <li>see how simulated orders would have been filled,</li>
      <li>compare experiments to find exactly where results diverge,</li>
      <li>ask AI to investigate your recorded execution results.</li>
    </ul>
    <p className="welcome-paper">Paper only. No real-money orders are ever sent.</p>
    <fieldset className="welcome-level"><legend>Your background (optional)</legend>
      {(Object.entries(levels) as [Level, { title: string; description: string }][]).map(([id, item]) =>
        <label key={id} className={level === id ? "on" : undefined}><input type="radio" name="level" value={id} checked={level === id}
          onChange={() => setLevel(id)} /><b>{item.title}</b><small>{item.description}</small></label>)}
    </fieldset>
    <div className="welcome-options">
      <button className="btn pri" onClick={() => choose("quick-tour")}><b>Quick tour</b><small>About 3 minutes</small></button>
      <button className="btn pri" onClick={() => choose("first-experiment")}><b>Interactive tutorial</b><small>About 12 minutes · your first experiment</small></button>
      <button className="btn" onClick={() => choose(null)}><b>Explore independently</b><small>Tutorials stay in the Learning Center</small></button>
    </div>
  </div>;
}
