"use client";

/**
 * The tour overlay: spotlight, tooltip, transitions and recovery. It never blocks the page: the
 * spotlight ignores pointer events, the tooltip can always Pause or Exit, and missing targets,
 * unmet prerequisites and pages the user wandered off to each get a small, explicit card.
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { target, track, useCondition, useOnboarding, type Step, type Tour } from "./core";

const WAIT_MS = 6000;
const GAP = 12;

type Box = { top: number; left: number; width: number; height: number };

function useTargetBox(id: string | null, active: boolean) {
  const [box, setBox] = useState<Box | null>(null);
  const [missing, setMissing] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    setBox(null); setMissing(false);
    if (!id || !active) return;
    let live = true;
    let scrolled = false;
    const started = Date.now();
    let frame = 0;
    const measure = () => {
      if (!live) return;
      const element = target(id);
      if (element && element.getClientRects().length) {
        if (!scrolled) {
          scrolled = true;
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          element.scrollIntoView({ block: "center", inline: "nearest", behavior: reduce ? "auto" : "smooth" });
        }
        const rect = element.getBoundingClientRect();
        setBox(previous => previous && Math.abs(previous.top - rect.top) < .5 && Math.abs(previous.left - rect.left) < .5 &&
          Math.abs(previous.width - rect.width) < .5 && Math.abs(previous.height - rect.height) < .5 ? previous
          : { top: rect.top, left: rect.left, width: rect.width, height: rect.height });
        setMissing(false);
      } else if (Date.now() - started > WAIT_MS) {
        setMissing(true);
        setBox(null);
      }
    };
    // Re-measure continuously: targets render asynchronously, panels expand, the viewport resizes or scrolls.
    const loop = () => { measure(); frame = window.setTimeout(loop, 150); };
    loop();
    // Panels opening beside the page (Copilot) resize the page container without a window resize: follow them at once.
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => measure());
    const page = document.querySelector("main");
    if (observer && page) observer.observe(page);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => { live = false; window.clearTimeout(frame); observer?.disconnect(); window.removeEventListener("resize", measure); window.removeEventListener("scroll", measure, true); };
  }, [id, active, attempt]);
  return { box, missing, retry: () => setAttempt(value => value + 1) };
}

function place(box: Box | null, placement: Step["placement"], card: { width: number; height: number }) {
  const width = window.innerWidth, height = window.innerHeight;
  if (!box) return { top: Math.max(GAP, height - card.height - 48), left: Math.max(GAP, width - card.width - 24) };
  const order = [placement ?? "bottom", "bottom", "top", "right", "left"] as const;
  for (const side of order) {
    const top = side === "bottom" ? box.top + box.height + GAP : side === "top" ? box.top - card.height - GAP : box.top + box.height / 2 - card.height / 2;
    const left = side === "right" ? box.left + box.width + GAP : side === "left" ? box.left - card.width - GAP : box.left + box.width / 2 - card.width / 2;
    const fits = side === "bottom" ? top + card.height < height - GAP : side === "top" ? top > GAP :
      side === "right" ? left + card.width < width - GAP : left > GAP;
    if (fits) return { top: Math.min(Math.max(GAP, top), height - card.height - GAP), left: Math.min(Math.max(GAP, left), width - card.width - GAP) };
  }
  return { top: Math.max(GAP, height - card.height - 48), left: Math.max(GAP, width - card.width - 24) };
}

const PREREQUISITES: Record<string, string> = {
  tutorial_dataset: "This step uses the tutorial dataset. Create it in the Select dataset step, or select it in the page's dataset menu.",
  run_completed: "This step needs a completed run. Choose one in Selected run, or run Your First Trading Experiment.",
  ai_configured: "AI Research is not configured on this server.",
};

export function TourOverlay() {
  const onboarding = useOnboarding();
  const state = onboarding?.state ?? null;
  const tour: Tour | undefined = state?.active_tour ? onboarding?.registry?.tours.find(item => item.id === state.active_tour) : undefined;
  const progress = tour && state ? state.tours[tour.id] : undefined;
  const index = progress ? Math.min(progress.step, tour!.steps.length - 1) : 0;
  const step = tour?.steps[index];
  const running = Boolean(tour && step && !state?.paused);
  const [path, setPath] = useState("");
  useEffect(() => setPath(location.pathname), []);
  const onRoute = Boolean(step && path === step.route);
  const prerequisite = useCondition(step?.prerequisite, state, onboarding?.aiConfigured ?? false, running && onRoute);
  const blocked = prerequisite === false;
  const complete = useCondition(step?.complete, state, onboarding?.aiConfigured ?? false, running && onRoute && !blocked);
  const fallbackTarget = blocked && step?.prerequisite?.kind === "run_completed" ? "run-select" : step?.target ?? null;
  const { box, missing, retry } = useTargetBox(running && onRoute ? fallbackTarget : null, running && onRoute);
  const card = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 340, height: 200 });
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState("");
  const technical = Boolean(state?.level && state.level !== "beginner");
  const task = step && (step.kind === "task" || step.kind === "workflow");
  const satisfied = !task || complete === true;
  const reported = useRef("");
  const shown = useRef(Date.now());

  useLayoutEffect(() => {
    const element = card.current;
    if (element && (element.offsetWidth !== size.width || element.offsetHeight !== size.height))
      setSize({ width: element.offsetWidth, height: element.offsetHeight });
  });
  useEffect(() => { shown.current = Date.now(); setActionError(""); }, [step?.id]);
  useEffect(() => {
    const key = `${tour?.id}/${step?.id}`;
    if (missing && step && reported.current !== key) { reported.current = key; track("missing_target", tour!.id, step.id, "timeout"); }
  }, [missing, step, tour]);
  useEffect(() => {
    // Informational steps move focus to the card; task steps leave it on the page so the person can act.
    if (running && onRoute && step && !task) card.current?.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
  }, [running, onRoute, step, task]);

  const next = useCallback(() => {
    if (!tour || !step || !onboarding) return;
    if (task && complete !== true) { track("validation_failure", tour.id, step.id, "not_complete"); return; }
    onboarding.goto(index + 1, "completed");
  }, [tour, step, onboarding, task, complete, index]);
  const back = useCallback(() => onboarding?.goto(index - 1), [onboarding, index]);
  const skip = useCallback(() => onboarding?.goto(index + 1, "skipped"), [onboarding, index]);

  useEffect(() => {
    if (!running) return;
    const keys = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.querySelector(".pal")) { event.preventDefault(); onboarding?.pause(); }
      if (!event.altKey) return;
      if (event.key === "ArrowRight") { event.preventDefault(); next(); }
      if (event.key === "ArrowLeft" && index > 0) { event.preventDefault(); back(); }
    };
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [running, next, back, index, onboarding]);

  if (!onboarding || !state) return null;
  const flash = onboarding.flash;

  if (state.paused && tour) return <div className={onboarding?.copilotOpen ? "tour-pill beside-copilot" : "tour-pill"} role="status">
    <span>{tour.title} paused · step {index + 1} of {tour.steps.length}</span>
    <button className="btn pri" onClick={onboarding.resume}>Resume</button>
    <button className="btn" onClick={onboarding.exit} aria-label="Exit tour">Exit</button>
  </div>;

  if (!running || !tour || !step) return flash ? <Flash id={flash} /> : null;

  const position = place(onRoute && !missing ? box : null, step.placement, size);
  const label = `Step ${index + 1} of ${tour.steps.length}`;
  const body = technical && step.technical ? step.technical : step.plain;
  const action = step.action === "create_tutorial_dataset" && complete !== true;

  return <>
    {onRoute && box && !missing && <div className="tour-spot" aria-hidden="true"
      style={{ top: box.top - 4, left: box.left - 4, width: box.width + 8, height: box.height + 8 }} />}
    <div ref={card} className="tour-card" role="dialog" aria-modal="false" aria-labelledby="tour-title" aria-describedby="tour-body"
      data-tour-step={`${tour.id}/${step.id}`} style={{ top: position.top, left: position.left }}>
      <div className="tour-head"><span className="tour-meta">{tour.title} · {label}</span>
        <button className="tour-x" onClick={onboarding.pause} aria-label="Pause tour" title="Pause (Esc)">Ⅱ</button>
        <button className="tour-x" onClick={onboarding.exit} aria-label="Exit tour" title="Exit">✕</button></div>
      <div className="tour-progress" aria-hidden="true"><i style={{ width: `${((index + (satisfied ? 1 : 0)) / tour.steps.length) * 100}%` }} /></div>
      <h2 id="tour-title" tabIndex={-1}>{step.title}</h2>
      <p className="sr-only" aria-live="polite">{label}: {step.title}</p>
      {!onRoute ? <>
        <p id="tour-body">This step is on {onboarding.registry?.pages[Object.keys(onboarding.registry.pages).find(key => onboarding.registry!.pages[key].route === step.route) ?? ""]?.title ?? step.route}.</p>
        <div className="tour-actions"><button className="btn pri" onClick={() => onboarding.goto(index)}>Go there</button>
          <button className="btn" onClick={onboarding.pause}>Pause tour</button></div>
      </> : blocked ? <>
        <p id="tour-body">{step.prerequisite && PREREQUISITES[step.prerequisite.kind]}{step.fallback ? " " + step.fallback : ""}</p>
        <div className="tour-actions">
          {index > 0 && <button className="btn" onClick={back}>Back</button>}
          <button className="btn pri" onClick={skip}>Skip step</button>
        </div>
      </> : <>
        <p id="tour-body">{body}</p>
        {missing && <p className="tour-note" role="status">{step.fallback ?? "This part of the page is not showing right now."} You can retry, or skip this step.</p>}
        {task && !missing && <p className={complete ? "tour-check done" : "tour-check"} role="status">
          {complete ? "✓ Done" : step.kind === "workflow" ? "Waiting for the application…" : "Waiting for you to do this…"}</p>}
        {actionError && <p className="tour-note" role="alert">{actionError}</p>}
        <div className="tour-actions">
          {index > 0 && <button className="btn" onClick={back}>Back</button>}
          {missing && <button className="btn" onClick={retry}>Retry</button>}
          {(missing || (task && !complete)) && <button className="btn" onClick={skip}>{step.optional ? "Skip (optional)" : "Skip step"}</button>}
          {action && <button className="btn pri" disabled={busy} onClick={async () => {
            setBusy(true);
            try { await onboarding.createTutorialDataset(); } catch (failure) { setActionError((failure as Error).message); setBusy(false); }
          }}>{busy ? "Creating…" : "Create tutorial dataset"}</button>}
          <span className="sp" />
          <button className="btn pri" onClick={next} disabled={Boolean(task && !complete)} title="Next (Alt+→)">
            {index === tour.steps.length - 1 ? "Finish" : "Next"}</button>
        </div>
        <div className="tour-foot"><button className="text-link" onClick={onboarding.skipTour}>Skip tour</button>
          <span>Alt+← → · Esc pauses</span></div>
      </>}
    </div>
  </>;
}

function Flash({ id }: { id: string }) {
  const { box, missing } = useTargetBox(id, true);
  if (missing || !box) return null;
  return <div className="tour-spot flash" aria-hidden="true" style={{ top: box.top - 4, left: box.left - 4, width: box.width + 8, height: box.height + 8 }} />;
}
