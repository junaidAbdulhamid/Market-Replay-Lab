"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Chart } from "./chart";
import { MarketExplorer } from "./market";
import { Analytics, EventTable, FilledOrders, metric, Orders, PortfolioView, ReplayView, RiskView } from "./results";
import { api, label, type Comparison, type Dataset, type Point, type Run, type RunConfig, type Strategy } from "./types";

import { OptimizationView } from "./optimization";
import { researchRoutes } from "./research-session";
import { WorkspaceNav, type Workspace } from "./workspace-nav";

function PythonSource({ source }: { source: string }) {
  return <pre className="source-list"><code>{source.trimEnd().split("\n").map((line, row) => (
    <span className="source-line" key={row}><span className="line-number" aria-hidden="true">{row + 1}</span>
      {line.split(/(\b(?:class|def|if|return|for|in|and|or|not|else|None|pass)\b|"[^"]*")/g).map((token, index) => index % 2
        ? <span key={index} className={token.startsWith('"') ? "code-string" : "code-keyword"}>{token}</span>
        : token)}
    </span>
  ))}</code></pre>;
}

function strategyIssue(strategy: Strategy | undefined, values: Record<string, number>) {
  if (!strategy) return "Select an available strategy.";
  for (const [key, { min, max }] of Object.entries(strategy.limits)) {
    if (!Number.isInteger(values[key]) || values[key] < min || values[key] > max)
      return `${label(key)} must be a whole number between ${min} and ${max}.`;
  }
  return values.short >= values.long ? "Short window must be below long window." : "";
}

function StrategyStudio({ catalog, selected, select, configure, values, openBacktest, run, runs, selectRun }: {
  catalog: Strategy[]; selected: string; select: (value: string) => void;
  configure: (key: string, value: number) => void; values: Record<string, number>; openBacktest: () => void; run: Run | null; runs: Run[]; selectRun: (id: string) => void;
}) {
  const strategy = catalog.find(item => item.id === selected);
  const issue = strategyIssue(strategy, values);
  const matching = runs.filter(item => item.status === "completed" && item.config.strategy === selected);
  const selectedRun = run && matching.some(item => item.id === run.id) ? run : null;
  const logs = selectedRun ? selectedRun.result?.events.filter(event =>
    event.kind === "decision" || event.kind === "risk").slice(-30) : undefined;
  return <><h1>Strategy Studio</h1><div className="studio">
    <section><h2>Strategies</h2>{catalog.map(item => <button key={item.id} className="watch" aria-pressed={item.id === selected}
      onClick={() => select(item.id)}>{item.name}</button>)}</section>
    <section className="studio-editor"><h2>Trusted Python source</h2>{strategy ? <><p>{strategy.name} · Version {strategy.version}</p>
      <PythonSource source={strategy.source} /></> : <p>No strategy available.</p>}</section>
    <section><h2>Parameters</h2><div className="field-stack">
      {Object.entries(strategy?.limits ?? {}).map(([key, { min, max }]) => <label key={key}>{label(key)}
        <input type="number" min={min} max={max} step={1} value={Number.isFinite(values[key]) ? values[key] : ""}
          onChange={e => configure(key, e.target.valueAsNumber)} />
      </label>)}
      {issue && <p role="alert">{issue}</p>}
      <button disabled={Boolean(issue)} onClick={openBacktest}>Configure backtest</button>
      <small>Strategy version history · {strategy?.version ?? "Unavailable"}</small>
    </div></section>
  </div><section><div className="panel-head"><h2>Strategy logs</h2>
    <label>Completed strategy run<select value={selectedRun?.id ?? ""} onChange={e => selectRun(e.target.value)}>
      <option value="">Select completed run</option>
      {matching.map(item => <option key={item.id} value={item.id}>{item.id.slice(0, 12)} · v{item.config.strategy_version}</option>)}
    </select></label></div>
    {logs?.length ? <EventTable events={logs} /> : <p>{selectedRun ? "This run recorded no decisions or risk events." :
      "Select a completed run of this strategy to inspect recorded decisions and risk events."}</p>}
  </section></>;
}

function BacktestForm({ datasets, strategy, parameters, submit, rememberDataset }: {
  rememberDataset: boolean; datasets: Dataset[]; strategy: Strategy | undefined; parameters: Record<string, number>; submit: (config: RunConfig) => Promise<void>;
}) {
  const [datasetId, setDatasetId] = useState(() => rememberDataset ? sessionStorage.getItem("research.dataset") ?? "" : "");
  const dataset = datasets.find(item => item.id === datasetId) ?? datasets[0];
  const [symbols, setSymbols] = useState<string[] | null>(null);
  const [pending, setPending] = useState(false);
  const selected = symbols ?? dataset?.symbols ?? [];
  const fields = [
    ["Capital (cents)", "capital_cents", 10_000_000], ["Latency (ms)", "latency_ms", 0],
    ["Fee per share (cents)", "fee_cents", 0], ["Slippage per share (cents)", "slippage_cents", 0],
    ["Max order shares", "max_order_quantity", 1000], ["Max order value (cents)", "max_order_value_cents", 1_000_000],
    ["Max position shares", "max_position_quantity", 1000], ["Max exposure (bps)", "max_exposure_bps", 10_000],
    ["Daily loss (bps)", "daily_loss_bps", 1000], ["Drawdown (bps)", "drawdown_bps", 2000],
    ["Max quote age (ms)", "stale_ms", 120_000],
  ] as const;
  async function run(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dataset || !strategy || strategyIssue(strategy, parameters)) return;
    const form = new FormData(event.currentTarget);
    const values = Object.fromEntries(fields.map(([, name]) => [name, Number(form.get(name))]));
    const from = String(form.get("start"));
    const to = String(form.get("end"));
    const start = Math.max(dataset.start_ms, new Date(from + "Z").getTime());
    const end = Math.min(dataset.end_ms, new Date(to + "Z").getTime() + 59_999);
    setPending(true);
    try {
      await submit({ ...parameters, ...values, strategy: strategy.id, strategy_version: strategy.version, dataset_id: dataset.id,
        symbols: selected, start_ms: start, end_ms: end, stop_at_ms: null,
        benchmark: String(form.get("benchmark")) || null } as RunConfig);
    } finally {
      setPending(false);
    }
  }
  return <section><h2>Run configuration</h2>
    {dataset ? <form className="config" onSubmit={run} key={dataset.id}>
      <label>Run dataset<select value={dataset.id} onChange={e => { setDatasetId(e.target.value); if (rememberDataset) sessionStorage.setItem("research.dataset", e.target.value); setSymbols(null); }}>
        {datasets.map(item => <option key={item.id} value={item.id}>{item.provenance.provider} · {item.id.slice(0, 8)}</option>)}
      </select></label>
      <fieldset><legend>Instruments</legend>{dataset.symbols.map(symbol => <label key={symbol} className="check">
        <input type="checkbox" checked={selected.includes(symbol)} onChange={e =>
          setSymbols(e.target.checked ? [...selected, symbol] : selected.filter(item => item !== symbol))} />{symbol}
      </label>)}</fieldset>
      <label>Start UTC<input type="datetime-local" name="start" required defaultValue={new Date(dataset.start_ms).toISOString().slice(0, 16)} /></label>
      <label>End UTC<input type="datetime-local" name="end" required defaultValue={new Date(dataset.end_ms).toISOString().slice(0, 16)} /></label>
      <label>Benchmark<select name="benchmark"><option value="">None</option>{selected.map(symbol => <option key={symbol}>{symbol}</option>)}</select></label>
      {fields.slice(0, 4).map(([title, name, value]) => <label key={name}>{title}<input name={name} type="number" min={name === "capital_cents" ? 1 : 0} defaultValue={value} required /></label>)}
      <details><summary>Risk limits</summary><div className="field-stack">
        {fields.slice(4).map(([title, name, value]) => <label key={name}>{title}<input name={name} type="number" min={1} defaultValue={value} required /></label>)}
      </div></details>
      <p>{strategy?.name ?? "Select a strategy"} · {parameters.quantity} shares</p>
      <button className="primary" disabled={pending || !selected.length || Boolean(strategyIssue(strategy, parameters))}>Run backtest</button>
    </form> : <p>A dataset is required.</p>}
  </section>;
}

function ComparisonView({ runs, rerun }: { runs: Run[]; rerun: (config: RunConfig) => void }) {
  const finished = runs.filter(run => run.status === "completed");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [data, setData] = useState<{ comparison: Comparison; a: Run; b: Run } | null>(null);
  const [error, setError] = useState("");
  const [latency, setLatency] = useState(250);
  const [loading, setLoading] = useState(false);
  const [cursor, setCursor] = useState(0);
  const [zoom, setZoom] = useState(false);
  const curves = useMemo(() => data ? [
    { name: "Run A", points: data.a.result!.curve, value: (point: Point) => point.equity_cents / 100 },
    { name: "Run B", points: data.b.result!.curve, value: (point: Point) => point.equity_cents / 100 },
  ] : [], [data]);
  const times = useMemo(() => data ? [...new Set([...data.a.result!.events, ...data.b.result!.events]
    .map(event => event.time_ms))].sort((first, second) => first - second) : [], [data]);

  async function load() {
    setLoading(true);
    setData(null);
    setError("");
    setZoom(false);
    try {
      const [comparison, first, second] = await Promise.all([
        api<Comparison>(`backtests/compare?a=${a}&b=${b}`), api<Run>("backtests/" + a), api<Run>("backtests/" + b),
      ]);
      setData({ comparison, a: first, b: second });
      setCursor(0);
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setLoading(false);
    }
  }

  const order = data?.comparison.first_order;
  return <><div className="workspace-title"><h1>Experiment Comparison</h1><Link href="/fixture">Synthetic latency demo ↗</Link></div>
    {finished.length < 2 && <p>Complete two backtests to compare them.</p>}
    <div className="toolbar">{[["Run A", a, setA], ["Run B", b, setB]].map(([title, value, setter]) =>
      <label key={String(title)}>{String(title)}<select value={String(value)} disabled={loading} onChange={e => {
        (setter as (value: string) => void)(e.target.value);
        setData(null);
        setError("");
      }}>
        <option value="">Select run</option>{finished.map(run => <option key={run.id} value={run.id}>{run.id.slice(0, 8)} · {run.config.latency_ms} ms</option>)}
      </select></label>)}
      <button className="primary" disabled={!a || !b || a === b || loading} onClick={load}>Compare completed runs</button>
    </div>
    {error && <p role="alert">{error}</p>}
    {data && <>
      <section><h2>Equity comparison</h2><Chart curves={curves} title="Run A and Run B equity" /></section>
      <section><h2>First divergence</h2>
        <p>Decision · {data.comparison.first_decision?.id ?? "None identified"} · Alignment by {data.comparison.alignment}</p>
        {order ? <><p>First divergent order · <strong>{order.id}</strong></p>
          <div className="split">
            {[order.a, order.b].map((value, index) => <p key={index}>
              Run {index === 0 ? "A" : "B"} · {value ? `${label(value.status)} · ${value.fills.reduce((sum, fill) => sum + fill.quantity, 0)} / ${value.quantity} shares` : "No corresponding order"}
              {value?.reason && ` · ${value.reason}`}
            </p>)}
          </div>
          <button onClick={() => setZoom(!zoom)}>{zoom ? "Hide evidence" : "Inspect divergence evidence"}</button>
          {zoom && <div className="split">
            <div><h3>Run A evidence</h3><EventTable events={order.evidence_a} /></div>
            <div><h3>Run B evidence</h3><EventTable events={order.evidence_b} /></div>
          </div>}
        </> : <p>No divergent order identified by the alignment rules.</p>}
      </section>
      <section><h2>Synchronized event timelines</h2>
        <input className="seek" type="range" aria-label="Comparison timeline" value={cursor} min={0} max={times.length - 1}
          onChange={event => setCursor(Number(event.target.value))} />
        <div className="split">
          <div><h3>Run A timeline</h3><EventTable events={data.a.result!.events.filter(event => event.time_ms <= times[cursor]).slice(-12)} /></div>
          <div><h3>Run B timeline</h3><EventTable events={data.b.result!.events.filter(event => event.time_ms <= times[cursor]).slice(-12)} /></div>
        </div>
      </section>
      <section><h2>Changed settings and metrics</h2><div className="table-scroll"><table><thead><tr><th>Field</th><th>Run A</th><th>Run B</th></tr></thead>
        <tbody>{Object.entries(data.comparison.config_changes).map(([key, value]) => <tr key={key}><td>{label(key)}</td>
          <td>{JSON.stringify(value.a)}</td><td>{JSON.stringify(value.b)}</td></tr>)}
        {Object.entries(data.comparison.metric_changes).map(([key, value]) => <tr key={key}><td>{label(key)}</td>
          <td>{metric(key, value.a)}</td><td>{metric(key, value.b)}</td></tr>)}</tbody></table></div>
        <form className="toolbar" onSubmit={event => { event.preventDefault(); rerun({ ...data.a.config, latency_ms: latency }); }}>
          <label>New Run A latency (ms)<input type="number" min={0} max={3_600_000} value={latency} required onChange={e => setLatency(Number(e.target.value))} /></label>
          <button disabled={latency === data.a.config.latency_ms}>Run controlled experiment</button>
        </form>
      </section>
    </>}
  </>;
}

export default function WorkspaceApp({ initialWorkspace = "Market Data", embedded = false, runId }: { initialWorkspace?: Workspace; embedded?: boolean; runId?: string }) {
  const surface = useRef<HTMLElement>(null);
  const [compact, setCompact] = useState(false);
  const [view, setView] = useState<Workspace>(initialWorkspace);
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [catalog, setCatalog] = useState<Strategy[]>([]);
  const [strategy, setStrategy] = useState("moving_average");
  const [drafts, setDrafts] = useState<Record<string, Record<string, number>>>({});
  const activeStrategy = catalog.find(item => item.id === strategy);
  const params = { ...activeStrategy?.defaults, ...drafts[strategy] };
  const [runs, setRuns] = useState<Run[]>([]);
  const [selected, updateSelected] = useState(runId ?? "");
  useEffect(() => {
    if (!embedded) return;
    const query = new URLSearchParams(window.location.search);
    if (initialWorkspace === "Replay" && query.has("time") && Number.isFinite(Number(query.get("time"))))
      setStartReplay({time: Number(query.get("time")), kind: query.get("kind") ?? undefined, order: query.get("order") ?? undefined});
    if (runId) sessionStorage.setItem("research.run", runId);
    updateSelected(runId ?? query.get("run") ?? sessionStorage.getItem("research.run") ?? "");
    setStrategy(sessionStorage.getItem("research.strategy") ?? "moving_average");
    try { setDrafts(JSON.parse(sessionStorage.getItem("research.parameters") ?? "{}")); } catch { setDrafts({}); }
  }, [embedded, runId, initialWorkspace]);
  function setSelected(id: string) {
    updateSelected(id);
    if (embedded) {
      sessionStorage.setItem("research.run", id);
      const url = new URL(location.href);
      url.searchParams.set("run", id);
      history.replaceState(null, "", url);
    }
  }
  function navigate(next: Workspace) {
    if (!embedded || next === view) { setView(next); return; }
    sessionStorage.setItem("research.strategy", strategy);
    sessionStorage.setItem("research.parameters", JSON.stringify(drafts));
    window.location.assign(researchRoutes[next] + (selected ? "?run=" + encodeURIComponent(selected) : ""));
  }
  const [detail, setDetail] = useState<Run | null>(null);
  const [startReplay, setStartReplay] = useState<{ time: number; kind?: string; order?: string }>();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [report, setReport] = useState("Overview");
  const current = detail?.id === selected ? detail : null;
  const refresh = useCallback(async () => setDatasets(await api<Dataset[]>("datasets")), []);

  useEffect(() => {
    Promise.allSettled([refresh(), api<Strategy[]>("strategies").then(setCatalog), api<Run[]>("backtests").then(setRuns)])
      .then(results => {
        const failure = results.find(result => result.status === "rejected");
        if (failure?.status === "rejected") setError(failure.reason.message);
      }).finally(() => setLoading(false));
  }, [refresh]);

  useEffect(() => {
    if (!selected) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    let failures = 0;
    async function poll() {
      try {
        const run = await api<Run>("backtests/" + selected);
        if (!active) return;
        if (failures) setError("");
        failures = 0;
        setDetail(run);
        setRuns(previous => previous.some(item => item.id === run.id)
          ? previous.map(item => item.id === run.id ? { ...run, result: undefined } : item)
          : [{ ...run, result: undefined }, ...previous]);
        if (["queued", "running"].includes(run.status)) timer = setTimeout(poll, 350);
      } catch (failure) {
        if (!active) return;
        setError((failure as Error).message);
        if (++failures < 4) timer = setTimeout(poll, 500 * failures);
      }
    }
    void poll();
    return () => { active = false; clearTimeout(timer); };
  }, [selected]);

  async function submit(config: RunConfig) {
    setError("");
    try {
      const run = await api<Run>("backtests", config);
      if (run.id === selected) {
        if (["queued", "running"].includes(run.status)) {
          setSelected("");
          window.setTimeout(() => setSelected(run.id), 0);
        }
      } else setSelected(run.id);
      navigate("Backtesting");
    } catch (failure) {
      setError((failure as Error).message);
    }
  }
  async function cancel() {
    try {
      const run = await api<Run>("backtests/" + selected + "/cancel", {});
      setDetail(run);
    } catch (failure) {
      setError((failure as Error).message);
    }
  }
  function jump(time: number, kind?: string, order?: string) {
    if (embedded) {
      const query = new URLSearchParams({ time: String(time) });
      if (kind) query.set("kind", kind);
      if (order) query.set("order", order);
      window.location.assign("/replay?" + query);
    } else { setStartReplay({ time, kind, order }); setView("Replay"); }
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = surface.current?.animate(
      [{ opacity: 0.72, transform: "translateY(5px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 240, easing: "cubic-bezier(.18,.7,.25,1)" },
    );
    return () => animation?.cancel();
  }, [view]);

  return <div className={embedded ? "engine-surface" : undefined}>
        <link rel="stylesheet" href={embedded ? "/engine-style" : "/workbench.css"} />
        {!embedded && <>
        <header className="masthead">
          <strong><svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M3 20 9 9l5 8 5-11 6 5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>Market Replay Lab</strong>
          <span className="paper-mode">PAPER MODE</span>
        </header></>}
  <div className={embedded ? undefined : "shell"} data-compact={compact}>
    {!embedded && <WorkspaceNav view={view} compact={compact} toggle={() => setCompact(value => !value)}
      select={item => { setView(item); setStartReplay(undefined); }} />}
    <main ref={surface} className="workspace" data-workspace={view}>
      <div className="workspace-crumb"><span>Workspace</span><span aria-hidden="true">/</span><strong>{view}</strong></div>
      {current && <p className="dataset-provenance">Dataset {current.config.dataset_id.slice(0, 12)} · {
        datasets.find(item => item.id === current.config.dataset_id)?.provenance.mode ?? "Source unavailable"
      } · Simulated execution</p>}
      {error && <p role="alert" className="notice">{error}</p>}
      {loading && <p role="status">Loading workspace…</p>}
      {view === "Market Data" && <MarketExplorer rememberDataset={embedded} datasets={datasets} refresh={refresh} />}
      {view === "Strategy Studio" && <StrategyStudio catalog={catalog} selected={strategy} select={value => { setStrategy(value); if (embedded) sessionStorage.setItem("research.strategy", value); }}
        configure={(key, value) => {
          const next = { ...drafts, [strategy]: { ...drafts[strategy], [key]: value } };
          setDrafts(next);
          if (embedded) sessionStorage.setItem("research.parameters", JSON.stringify(next));
        }} values={params} openBacktest={() => navigate("Backtesting")} run={current} runs={runs} selectRun={setSelected} />}
      {view === "Experiments" && <ComparisonView runs={runs} rerun={submit} />}
      {view === "Optimization" && <OptimizationView runs={runs} />}
      {!["Market Data", "Strategy Studio", "Experiments", "Optimization"].includes(view) && <>
        <div className="workspace-title"><div className="workspace-heading"><h1>{view === "Backtesting" ? "Backtesting Lab" : view}</h1>
          {view === "Exchange" && <p>Simulated market with order book, execution, and fill history</p>}
          {view === "Replay" && <p>Inspect market events and execution in simulated time</p>}</div>
          <label>Selected run<select value={selected} onChange={e => setSelected(e.target.value)}>
            <option value="">Select run</option>
            {runs.map(run => <option key={run.id} value={run.id}>{run.id.slice(0, 8)} · {run.status}</option>)}
          </select></label>
        </div>
        {view === "Backtesting" && <div className="backtest-layout">
          <div><BacktestForm rememberDataset={embedded} datasets={datasets} strategy={activeStrategy} parameters={params} submit={submit} /></div>
          <div className="stack">
            {!current && <section><h2>Run results</h2><p>{selected ? "Loading run…" : "Submit a backtest or select a previous run."}</p></section>}
            {current && <section><div className="panel-head"><h2>Run status</h2><span className="badge" role="status">{current.status}</span></div>
              <p>Run {current.id.slice(0, 12)} · {label(current.config.strategy)} v{current.config.strategy_version}</p>
              {["queued", "running"].includes(current.status) && <div className="toolbar"><progress max={100} value={current.progress} aria-label="Run progress" />
                <button onClick={cancel}>Cancel backtest</button></div>}
              {current.error && <p role="alert">{current.error}</p>}
            </section>}
            {current?.result && <>
              <div className="toolbar" aria-label="Report views">
                {["Overview", "Orders", "Trades"].map(item => <button key={item} aria-pressed={item === report} onClick={() => setReport(item)}>{item}</button>)}
              </div>
              {report === "Overview" && <Analytics run={current} />}
              {report === "Orders" && <Orders result={current.result} onReplay={jump} />}
              {report === "Trades" && <FilledOrders orders={current.result.orders} />}
            </>}
          </div>
        </div>}
        {view !== "Backtesting" && !current?.result && <p>Select a completed backtest to inspect {view.toLowerCase()}.</p>}
        {current?.result && view === "Analytics" && <Analytics run={current} />}
        {current?.result && view === "Orders" && <Orders key={current.id} result={current.result} onReplay={jump} />}
        {current?.result && view === "Portfolio" && <PortfolioView key={current.id} result={current.result} />}
        {current?.result && view === "Risk Center" && <RiskView key={current.id} run={current} onReplay={jump}
          stop={time => submit({ ...current.config, stop_at_ms: time })} />}
        {current?.result && (view === "Replay" || view === "Exchange") && <ReplayView key={current.id + view + JSON.stringify(startReplay)}
          initialEvent={startReplay} result={current.result} runId={current.id} exchangeOnly={view === "Exchange"} />}
      </>}
    </main>
  </div></div>;
}
