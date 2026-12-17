/**
 * The selected dataset, run and model live in the URL (?dataset=…&run=…&model=…) so every page, reload
 * and shared link identifies the same research context. Nothing about the selection is kept in browser storage.
 */
export type ResearchContext = { run?: string; dataset?: string; model?: string };

const KEYS = ["run", "dataset", "model"] as const;

export function readContext(): ResearchContext {
  if (typeof window === "undefined") return {};
  const query = new URLSearchParams(window.location.search);
  return { run: query.get("run") ?? undefined, dataset: query.get("dataset") ?? undefined, model: query.get("model") ?? undefined };
}

export function writeContext(next: { run?: string | null; dataset?: string | null; model?: string | null }) {
  const url = new URL(window.location.href);
  for (const key of KEYS) {
    if (!(key in next)) continue;
    const value = next[key];
    if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
  }
  history.replaceState(null, "", url);
  window.dispatchEvent(new Event("research-context"));
}

/** Adds the current context to an internal link, keeping any query the link already has. */
export function withContext(href: string, context: ResearchContext = readContext()) {
  const url = new URL(href, "http://local");
  for (const key of KEYS) if (context[key] && !url.searchParams.has(key)) url.searchParams.set(key, context[key]!);
  return url.pathname + (url.search || "");
}
