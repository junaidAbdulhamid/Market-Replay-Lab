export type Dataset = {
  id: string; symbols: string[]; start_ms: number; end_ms: number;
  provenance: Record<string, string | number>;
  quality: { events: number; duplicates: number; invalid: number; bar_gaps: Record<string, number>; gap_definition: string };
};

export type Market = {
  time_ms: number; sequence: number; symbol: string; kind: string; size: number;
  open: number; high: number; low: number; close: number;
  bid: number; ask: number; bid_size: number; ask_size: number;
};

export type Strategy = {
  id: string; name: string; version: string; source: string; defaults: Record<string, number>; limits: Record<string, { min: number; max: number }>;
  /** Model-backed strategies score bars with a trained model from ML Research. */
  requires_model?: boolean;
};

export type ClassificationMetrics = { rows: number; base_rate: number; accuracy: number; auc: number | null; log_loss: number; brier: number };

export type ModelEvaluation = {
  feature_version: string; features: string[]; best_iteration: number;
  splits: Record<"train" | "validation" | "test", { rows: number; start_ms: number; end_ms: number }> & { purged: number };
  metrics: Record<"train" | "validation" | "test", ClassificationMetrics>;
  calibration: { low: number; high: number; count: number; predicted: number; observed: number }[];
  importance: { feature: string; gain: number }[];
  predictions: { edges: number[]; counts: number[] };
  drift: { feature: string; psi: number | null }[];
};

export type ModelConfig = {
  name: string; dataset_id: string; symbols: string[]; start_ms: number; end_ms: number;
  horizon: number; n_estimators: number; max_depth: number; learning_rate: number;
};

export type Model = {
  id: string; name: string; config: ModelConfig; status: string; error: string | null;
  created_at: string; completed_at: string | null; evaluation?: ModelEvaluation | null; test?: ClassificationMetrics | null;
};

export type RunConfig = {
  engine_version?: string;
  dataset_id: string; symbols: string[]; start_ms: number; end_ms: number; strategy: string;
  strategy_version: string; short: number; long: number; threshold_bps: number; quantity: number;
  capital_cents: number; latency_ms: number; fee_cents: number; slippage_cents: number;
  benchmark: string | null;
  max_order_quantity: number; max_order_value_cents: number; max_position_quantity: number;
  max_exposure_bps: number; daily_loss_bps: number; drawdown_bps: number; stale_ms: number; stop_at_ms: number | null;
  model_id?: string | null;
};

export type Fill = {
  time_ms: number; quantity: number; price_cents: number; fee_cents: number;
  latency_ms: number; slippage_cents: number; order_id: string;
};

export type Order = {
  id: string; symbol: string; side: string; quantity: number; limit_cents: number; status: string;
  fills: Fill[]; history: [number, string][]; reason?: string; submitted_ms: number; realized_cents: number | null;
};

export type ReplayEvent = {
  time_ms: number; kind: string; symbol?: string; order_id?: string; reason?: string;
  size?: number; bid?: number; ask?: number; bid_size?: number; ask_size?: number;
  close?: number; quantity?: number; price_cents?: number; side?: string;
};

export type Point = {
  time_ms: number; equity_cents: number; drawdown: number; benchmark_return: number | null;
  cash_cents: number; buying_power_cents: number; reserved_cents: number; realized_cents: number; unrealized_cents: number;
};

export type Result = {
  orders: Order[]; curve: Point[];
  /** Entries in the run's event log, served in pages from /backtests/{id}/events. */
  event_count?: number; market_events?: number;
  positions: Record<string, { quantity: number; basis_cents: number; mark_cents: number }>;
  metrics: Record<string, number | null | number[] | { month: string; return: number }[]>;
  risk?: Record<string, number>;
};

export type Run = { id: string; status: string; progress: number; error: string | null; config: RunConfig; result?: Result | null };

export type Divergence = {
  id: string; a: Order | null; b: Order | null; evidence_a: ReplayEvent[]; evidence_b: ReplayEvent[];
};

export type Comparison = {
  alignment: string;
  config_changes: Record<string, { a: unknown; b: unknown }>;
  metric_changes: Record<string, { a: number | null; b: number | null }>;
  first_decision: Pick<Divergence, "id" | "a" | "b"> | null;
  first_order: Divergence | null;
};

export const cash = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value / 100);
export const percentage = (value: number) => new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 2 }).format(value);
export const timestamp = (value: number) => new Date(value).toISOString().replace("T", " ").replace(".000Z", "Z");
export const label = (value: string) => value.replaceAll("_", " ");

export async function api<T>(path: string, body?: unknown): Promise<T> {
  const response = await fetch("/api/lab/" + path, body === undefined ? undefined : {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
  if (response.status === 401 && typeof window !== "undefined") {
    window.location.assign("/login?next=" + encodeURIComponent(location.pathname + location.search));
    throw new Error("Sign in to continue");
  }
  const text = await response.text();
  let result: { detail?: unknown } | null = null;
  try { result = text ? JSON.parse(text) : null; } catch { /* handled below */ }
  if (!response.ok) {
    const detail = result?.detail;
    throw new Error(typeof detail === "string" ? detail :
      Array.isArray(detail) ? detail.map(item => item.msg).join(". ") : `Request failed (HTTP ${response.status})`);
  }
  if (result === null && text) throw new Error("The API returned an unreadable response");
  return result as T;
}
