"use client";

import { useEffect, useState } from "react";
import { api, type ReplayEvent } from "./types";

/** An event from a run's log, addressed by its position in that log. */
export type LoggedEvent = ReplayEvent & { index: number };
export type EventPage = { total: number; events: LoggedEvent[] };
export type EventSummary = { total: number; kinds: string[]; symbols: string[] };

/**
 * Fetches `path` (relative to /api/lab/) whenever it changes; null fetches nothing.
 * The last value stays available while a new path loads, and `fresh` says whether it belongs to `path`.
 */
export function useServer<T>(path: string | null, delayMs = 0) {
  const [state, setState] = useState<{ path: string; value?: T; error?: string } | null>(null);
  useEffect(() => {
    if (!path) return;
    let live = true;
    const timer = window.setTimeout(() => {
      api<T>(path).then(value => { if (live) setState({ path, value }); })
        .catch((failure: Error) => { if (live) setState({ path, error: failure.message }); });
    }, delayMs);
    return () => { live = false; window.clearTimeout(timer); };
  }, [path, delayMs]);
  const fresh = Boolean(path) && state?.path === path;
  return { value: state?.value, error: fresh ? state?.error : undefined, fresh };
}

export const eventsPath = (runId: string, query: Record<string, string | number | boolean | undefined>) => {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) if (value !== undefined) params.set(key, String(value));
  return `backtests/${runId}/events?${params}`;
};

const BEFORE = 1500;
const AFTER = 500;
const MARGIN = 100;

/**
 * Keeps a window of the run's log loaded around `position`, so replays of millions of events
 * hold at most a couple of thousand in the browser. A new window is requested only when
 * `position` comes within MARGIN events of the loaded window's edge.
 */
export function useEventWindow(runId: string, position: number, total: number, enabled: boolean) {
  const [loaded, setLoaded] = useState<{ offset: number; events: LoggedEvent[] } | null>(null);
  const [error, setError] = useState("");
  const end = loaded ? loaded.offset + loaded.events.length : 0;
  const comfortable = loaded !== null &&
    position >= (loaded.offset === 0 ? 0 : loaded.offset + MARGIN) &&
    position <= (end >= total ? total - 1 : end - 1 - MARGIN);
  const wanted = !enabled || comfortable ? null : Math.max(0, position - BEFORE);
  useEffect(() => {
    if (wanted === null) return;
    let live = true;
    api<EventPage>(eventsPath(runId, { offset: wanted, limit: BEFORE + AFTER }))
      .then(page => { if (live) { setLoaded({ offset: wanted, events: page.events }); setError(""); } })
      .catch((failure: Error) => { if (live) setError(failure.message); });
    return () => { live = false; };
  }, [runId, wanted]);
  return { loaded, error };
}
