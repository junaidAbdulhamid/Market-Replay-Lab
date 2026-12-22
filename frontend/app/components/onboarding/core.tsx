"use client";

/**
 * Onboarding state and the deterministic parts of the tour engine: the registry (served by the API),
 * per-account progress (persisted on the server), step transitions and completion checks.
 *
 * Completion is never inferred from a click. Each condition reads real application state: the URL
 * selection, the value or state a component renders on a registered `data-tour-id` element, or an API
 * response (run status, run list, conversations).
 */

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { readContext, withContext } from "../context";
import { api, type Run } from "../types";

export type Condition = { kind: string; target?: string; equals?: number; in?: string[]; status?: string;
  tutorial?: boolean; latency_ms?: number; latencies?: number[] };
export type Step = { id: string; route: string; target: string; placement?: "top" | "bottom" | "left" | "right"; title: string;
  plain: string; technical?: string; kind?: "info" | "task" | "workflow"; complete?: Condition; prerequisite?: Condition;
  action?: "create_tutorial_dataset"; optional?: boolean; fallback?: string };
export type Tour = { id: string; version: number; title: string; minutes: number; kind?: string; page?: string; summary: string; steps: Step[] };
export type Page = { route: string | null; title: string; summary: string; capabilities: string[]; unavailable?: boolean };
export type Topic = { id: string; title: string; plain: string; technical?: string; page?: string; tour?: string; metric?: string; keywords: string[] };
export type Registry = {
  version: number; pages: Record<string, Page>; targets: Record<string, { page: string; label: string }>;
  paths: { id: string; title: string; tours: string[]; unavailable?: string[] }[];
  levels: Record<Level, { title: string; description: string; recommended: string[] }>;
  checklist: { id: string; title: string; step: string }[]; tours: Tour[];
  metrics: Record<string, { title: string; plain: string; technical: string }>; topics: Topic[];
};
export type Level = "beginner" | "developer" | "quant" | "ml";
export type TourProgress = { version: number; step: number; completed_steps: string[]; skipped_steps: string[]; completed: boolean };
export type State = {
  schema_version: number; introduced: boolean; welcome_dismissed: boolean; level: Level | null; active_tour: string | null;
  paused: boolean; tours: Record<string, TourProgress>; last_tour: string | null; tutorial_dataset: string | null;
};
type StateResponse = { state: State; recommendation: { tour_id: string | null; reason: string }; ai_configured: boolean };
export type Action = { type: "start_tour"; tour_id: string } | { type: "open_page"; page_id: string } | { type: "highlight"; target_id: string };

export const target = (id: string) => document.querySelector<HTMLElement>(`[data-tour-id="${CSS.escape(id)}"]`);
const visible = (element: HTMLElement | null) => Boolean(element && element.getClientRects().length);

export function track(kind: string, tour?: string | null, step?: string | null, code?: string, duration?: number) {
  void fetch("/api/lab/onboarding/events", { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, tour_id: tour ?? null, step_id: step ?? null, code: code ?? null, duration_ms: duration ?? null }) })
    .catch(() => undefined);
}

async function put(path: string, body: unknown): Promise<StateResponse> {
  // keepalive lets the save finish even when the person navigates away right after a step.
  const response = await fetch("/api/lab/" + path, { method: "PUT", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!response.ok) throw new Error(`Could not save onboarding progress (HTTP ${response.status})`);
  return response.json();
}

/** Reads a condition against the live application. Results that need the API are cached briefly. */
export function useCondition(condition: Condition | undefined, state: State | null, aiConfigured: boolean, enabled: boolean) {
  const [met, setMet] = useState<boolean | null>(condition ? null : true);
  const key = JSON.stringify(condition ?? null);
  useEffect(() => {
    if (!condition || !enabled) { setMet(condition ? null : true); return; }
    let live = true;
    let timer: number;
    const dataset = state?.tutorial_dataset;
    async function check(): Promise<boolean> {
      const c = condition!;
      const element = c.target ? target(c.target) : null;
      const context = readContext();
      switch (c.kind) {
        case "tutorial_dataset": return Boolean(dataset && context.dataset === dataset);
        case "pressed": return element?.getAttribute("aria-pressed") === "true";
        case "value": return element instanceof HTMLInputElement && element.value !== "" && Number(element.value) === c.equals;
        case "visible": return visible(element);
        case "state": return Boolean(element && c.in?.includes(element.dataset.tourState ?? ""));
        case "ai_configured": return aiConfigured;
        case "run_completed": case "run": {
          if (!context.run) return false;
          const run = await api<Run>("backtests/" + context.run).catch(() => null);
          if (!run) return false;
          if (c.tutorial && run.config.dataset_id !== dataset) return false;
          if (c.latency_ms !== undefined && run.config.latency_ms !== c.latency_ms) return false;
          return c.kind === "run_completed" || c.status === "completed" ? run.status === "completed" : true;
        }
        case "tutorial_runs": {
          const runs = await api<Run[]>("backtests").catch(() => []);
          const done = new Set(runs.filter(run => run.status === "completed" && run.config.dataset_id === dataset).map(run => run.config.latency_ms));
          return Boolean(dataset) && (c.latencies ?? []).every(latency => done.has(latency));
        }
        case "assistant_question": {
          const list = await api<{ id: string }[]>("assistant/conversations").catch(() => []);
          for (const item of list.slice(0, 3)) {
            const conversation = await api<{ messages: { role: string }[] }>("assistant/conversations/" + item.id).catch(() => null);
            if (conversation?.messages.some(message => message.role === "user")) return true;
          }
          return false;
        }
        default: return false;
      }
    }
    const remote = ["run", "run_completed", "tutorial_runs", "assistant_question"].includes(condition.kind);
    async function poll() {
      const result = await check().catch(() => false);
      if (!live) return;
      setMet(result);
      timer = window.setTimeout(poll, remote ? (condition!.kind === "assistant_question" ? 3000 : 1200) : 400);
    }
    void poll();
    return () => { live = false; window.clearTimeout(timer); };
  }, [key, enabled, state?.tutorial_dataset, aiConfigured]); // eslint-disable-line react-hooks/exhaustive-deps
  return met;
}

type Onboarding = {
  registry: Registry | null; state: State | null; aiConfigured: boolean; recommendation: StateResponse["recommendation"] | null;
  error: string; pageId: string | null; copilotOpen: boolean; copilotDraft: string;
  update: (change: Partial<State>) => Promise<void>;
  start: (tourId: string, options?: { restart?: boolean; from?: string }) => void;
  goto: (index: number, mark?: "completed" | "skipped") => void;
  pause: () => void; resume: () => void; exit: () => void; skipTour: () => void; reset: () => Promise<void>;
  createTutorialDataset: () => Promise<void>; runAction: (action: Action) => boolean;
  openCopilot: (question?: string) => void; closeCopilot: () => void; flash: string | null;
};

const OnboardingContext = createContext<Onboarding | null>(null);
export const useOnboarding = () => useContext(OnboardingContext);

export function pageForPath(registry: Registry | null, path: string) {
  if (!registry) return null;
  return Object.entries(registry.pages).find(([, page]) => page.route === path)?.[0] ?? null;
}

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [registry, setRegistry] = useState<Registry | null>(null);
  const [state, setState] = useState<State | null>(null);
  const [aiConfigured, setAiConfigured] = useState(false);
  const [recommendation, setRecommendation] = useState<StateResponse["recommendation"] | null>(null);
  const [error, setError] = useState("");
  const [path, setPath] = useState("");
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [copilotDraft, setCopilotDraft] = useState("");
  const [flash, setFlash] = useState<string | null>(null);
  const latest = useRef<State | null>(null);

  useEffect(() => {
    setPath(location.pathname);
    setCopilotOpen(sessionStorage.getItem("copilot.open") === "1");
    // Onboarding failures never block the application: without the registry the tours simply do not run.
    Promise.all([api<Registry>("onboarding/registry"), api<StateResponse>("onboarding/state")])
      .then(([loaded, response]) => {
        setRegistry(loaded);
        latest.current = response.state;
        setState(response.state);
        setAiConfigured(response.ai_configured);
        setRecommendation(response.recommendation);
        const pending = sessionStorage.getItem("onboarding.highlight");
        if (pending && loaded.targets[pending]) { sessionStorage.removeItem("onboarding.highlight"); setFlash(pending); }
      }).catch(failure => setError((failure as Error).message));
  }, []);

  useEffect(() => {
    if (!flash) return;
    const timer = window.setTimeout(() => setFlash(null), 4000);
    return () => window.clearTimeout(timer);
  }, [flash]);

  const update = useCallback(async (change: Partial<State>) => {
    if (!latest.current) return;
    const next = { ...latest.current, ...change };
    latest.current = next;
    setState(next);
    try {
      const saved = await put("onboarding/state", next);
      setRecommendation(saved.recommendation);
      setError("");
    } catch (failure) {
      setError((failure as Error).message);
    }
  }, []);

  const tourById = useCallback((id: string) => registry?.tours.find(item => item.id === id), [registry]);

  const navigateTo = useCallback((route: string) => {
    if (location.pathname !== route) location.assign(withContext(route));
  }, []);

  const start = useCallback((tourId: string, options: { restart?: boolean; from?: string } = {}) => {
    const tour = tourById(tourId);
    const current = latest.current;
    if (!tour || !current) return;
    const existing = current.tours[tourId];
    // An unfinished tour resumes where it stopped; a restart or a finished tour starts again from step one.
    // A tour once completed stays completed, so a replay never undoes earlier verified progress.
    const progress: TourProgress = !options.restart && existing && !existing.completed ? existing
      : { version: tour.version, step: 0, completed_steps: [], skipped_steps: [], completed: existing?.completed ?? false };
    track("tour_start", tourId);
    if (options.from === "recommendation") track("recommendation_followed", tourId);
    const step = tour.steps[Math.min(progress.step, tour.steps.length - 1)];
    void update({ active_tour: tourId, last_tour: tourId, paused: false, introduced: true,
      tours: { ...current.tours, [tourId]: progress } }).then(() => navigateTo(step.route));
  }, [tourById, update, navigateTo]);

  const goto = useCallback((index: number, mark?: "completed" | "skipped") => {
    const current = latest.current;
    if (!current?.active_tour) return;
    const tour = tourById(current.active_tour);
    if (!tour) return;
    const progress = current.tours[tour.id];
    const step = tour.steps[progress.step];
    const completed = mark === "completed" && !progress.completed_steps.includes(step.id) ? [...progress.completed_steps, step.id] : progress.completed_steps;
    const skipped = mark === "skipped" && !progress.skipped_steps.includes(step.id) ? [...progress.skipped_steps, step.id] : progress.skipped_steps;
    if (mark) track(mark === "completed" ? "step_complete" : "step_skip", tour.id, step.id);
    if (index >= tour.steps.length) {
      track("tour_complete", tour.id);
      void update({ active_tour: null, paused: false, tours: { ...current.tours, [tour.id]: { ...progress, step: 0, completed_steps: completed, skipped_steps: skipped, completed: true } } });
      return;
    }
    const next = tour.steps[Math.max(0, index)];
    void update({ tours: { ...current.tours, [tour.id]: { ...progress, step: Math.max(0, index), completed_steps: completed, skipped_steps: skipped } } })
      .then(() => navigateTo(next.route));
  }, [tourById, update, navigateTo]);

  const value = useMemo<Onboarding>(() => ({
    registry, state, aiConfigured, recommendation, error, copilotOpen, copilotDraft, flash,
    pageId: pageForPath(registry, path),
    update, start, goto,
    pause: () => void update({ paused: true }),
    resume: () => {
      const current = latest.current;
      const tour = current?.active_tour ? tourById(current.active_tour) : undefined;
      void update({ paused: false }).then(() => tour && navigateTo(tour.steps[current!.tours[tour.id].step].route));
    },
    exit: () => {
      const current = latest.current;
      if (current?.active_tour) track("tour_exit", current.active_tour, tourById(current.active_tour)?.steps[current.tours[current.active_tour]?.step ?? 0]?.id);
      void update({ active_tour: null, paused: false });
    },
    skipTour: () => {
      const current = latest.current;
      if (current?.active_tour) track("tour_exit", current.active_tour, null, "skipped");
      void update({ active_tour: null, paused: false });
    },
    reset: async () => {
      const response = await api<StateResponse>("onboarding/reset", {});
      latest.current = response.state;
      setState(response.state);
      setRecommendation(response.recommendation);
    },
    createTutorialDataset: async () => {
      const dataset = await api<{ id: string }>("onboarding/tutorial-dataset", {});
      if (latest.current) latest.current = { ...latest.current, tutorial_dataset: dataset.id };
      setState(latest.current);
      location.assign(withContext(location.pathname, { ...readContext(), dataset: dataset.id }));
    },
    runAction: (action: Action) => {
      // Actions from the Copilot are re-validated here against the registry before anything happens.
      if (!registry) return false;
      if (action.type === "start_tour") {
        if (!registry.tours.some(item => item.id === action.tour_id)) return false;
        start(action.tour_id);
        return true;
      }
      if (action.type === "open_page") {
        const page = registry.pages[action.page_id];
        if (!page?.route) return false;
        navigateTo(page.route);
        return true;
      }
      const entry = registry.targets[action.target_id];
      if (!entry) return false;
      const here = pageForPath(registry, location.pathname);
      if (entry.page === "*" || entry.page === here) { setFlash(action.target_id); return true; }
      const page = registry.pages[entry.page];
      if (!page?.route) return false;
      sessionStorage.setItem("onboarding.highlight", action.target_id);
      navigateTo(page.route);
      return true;
    },
    openCopilot: (question?: string) => { setCopilotDraft(question ?? ""); setCopilotOpen(true); sessionStorage.setItem("copilot.open", "1"); },
    closeCopilot: () => { setCopilotOpen(false); sessionStorage.removeItem("copilot.open"); },
  }), [registry, state, aiConfigured, recommendation, error, copilotOpen, copilotDraft, flash, path, update, start, goto, tourById, navigateTo]);

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function tourStatus(state: State | null, tour: Tour) {
  const progress = state?.tours[tour.id];
  if (state?.active_tour === tour.id) return { label: state.paused ? "Paused" : "In progress", done: progress?.completed_steps.length ?? 0 };
  if (progress?.completed) return { label: "Completed", done: tour.steps.length };
  if (progress && (progress.step > 0 || progress.completed_steps.length)) return { label: "In progress", done: progress.completed_steps.length };
  return { label: "Not started", done: 0 };
}
