"use client";

import { useEffect, useState, type FormEvent } from "react";
import { api, label, percentage, timestamp, type Run } from "./types";

type Fold = { start_ms: number; end_ms: number; score: number; return: number; drawdown: number };
type Evaluation = { score: number; folds: Fold[]; started_ms: number; completed_ms: number; duration_ms: number };
type Trial = { number: number; params: Record<string, number>; result: Evaluation };
type Study = {
  id: string; status: string; error: string | null; started_at: string | null; completed_at: string | null;
  config: { search: string; trials: number; workers: number; folds: number; objective: string };
  completed_trials?: number; trials?: Trial[]; active_trials?: number[];
  summary: { winner: number; holdout: Evaluation; importance: Record<string, number>; task_runtime_ms: number; trial_cpu_ms?: number;
    windows: { initial_train: number[]; holdout: number[] } } | null;
};

const scoreFormat = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 4 });
const scoreText = (value: number) => scoreFormat.format(Math.abs(value) < 0.0000005 ? 0 : value);
const colors = ["#40b7ff", "#64ebba", "#ffae67", "#b4a0ff", "#f477b0", "#ebdf81"];

function TrialHistory({ trials, choose }: { trials: Trial[]; choose: (number: number) => void }) {
  const [axis, setAxis] = useState("number");
  const [radius, setRadius] = useState(4);
  const [scale, setScale] = useState(false);
  const metric = (value: number) => scale ? Math.sign(value) * Math.log1p(Math.abs(value) * 100) : value;
  const rawX = (trial: Trial) => axis === "number" ? trial.number :
    axis === "start" ? trial.result.started_ms : trial.result.completed_ms;
  const values = trials.map(trial => metric(trial.result.score));
  const positions = trials.map(rawX);
  const low = Math.min(0, ...values);
  const high = Math.max(0, ...values);
  const padding = Math.max(0.000001, (high - low) * 0.06);
  const min = low - padding;
  const max = high + padding;
  const first = Math.min(...positions);
  const last = Math.max(...positions);
  const x = (trial: Trial) => 68 + (rawX(trial) - first) / Math.max(1, last - first) * 635;
  const y = (value: number) => 246 - (metric(value) - min) / (max - min) * 210;
  const ordered = [...trials].sort((a, b) => rawX(a) - rawX(b) || a.number - b.number);
  let best = -Infinity;
  let path = "";
  ordered.forEach((trial, index) => {
    best = Math.max(best, trial.result.score);
    path += index ? ` H${x(trial)} V${y(best)}` : `M${x(trial)} ${y(best)}`;
  });

  return <section className="optimization-history"><div className="panel-head"><h2>Trial history</h2>
    <label className="check"><input type="checkbox" checked={scale} onChange={event => setScale(event.target.checked)} /> Symmetric log scale</label></div>
    <div className="optimization-plot">
      <fieldset><legend>Horizontal axis</legend>
        {[["number", "Trial number"], ["start", "Start time"], ["complete", "Completion time"]].map(([value, name]) =>
          <label key={value}><input type="radio" name="trial-axis" value={value} checked={axis === value}
            onChange={() => setAxis(value)} />{name}</label>)}
        <label>Marker size <input type="range" min="2" max="9" value={radius} onChange={event => setRadius(Number(event.target.value))} /></label>
      </fieldset>
      {trials.length ? <div className="optimization-canvas"><svg viewBox="0 0 750 290" role="img" aria-label="Objective scores and best result by trial">
        {[0, .25, .5, .75, 1].map(fraction => {
          const value = min + fraction * (max - min);
          const display = scale ? Math.sign(value) * Math.expm1(Math.abs(value)) / 100 : value;
          const level = 246 - fraction * 210;
          return <g key={fraction}><path d={`M68 ${level}H716`} /><text x="62" y={level + 4} textAnchor="end">{scoreText(display)}</text></g>;
        })}
        <path d="M68 29V246H716" className="plot-axis" />
        <path d={path} className="best-line" />
        {trials.map(trial => <circle key={trial.number} cx={x(trial)} cy={y(trial.result.score)} r={radius} onClick={() => choose(trial.number)}>
          <title>{`Trial ${trial.number + 1} · ${scoreText(trial.result.score)}`}</title></circle>)}
        <text x="68" y="270">{axis === "number" ? first + 1 : timestamp(first).slice(11, 19)}</text>
        <text x="703" y="270" textAnchor="end">{axis === "number" ? last + 1 : timestamp(last).slice(11, 19)}</text>
      </svg><div className="plot-legend"><span>● Trial objective</span><span>━ Best so far</span></div></div> :
        <p className="execution-empty">Trial scores appear as the worker commits results.</p>}
    </div>
  </section>;
}

function FoldValues({ trials }: { trials: Trial[] }) {
  const displayed = trials.slice(0, 10);
  const scores = displayed.flatMap(trial => trial.result.folds.map(fold => fold.score));
  const low = Math.min(0, ...scores);
  const high = Math.max(low + .000001, ...scores);
  return <section><h2>Intermediate values</h2>
    {displayed.length ? <><svg className="fold-plot" viewBox="0 0 420 168" role="img" aria-label="Validation score by chronological fold">
      {[0, 1, 2, 3].map(index => <path key={index} d={`M45 ${20 + index * 40}H400`} />)}
      <text x="8" y="24">{scoreText(high)}</text><text x="8" y="144">{scoreText(low)}</text>
      {displayed.map((trial, index) => <polyline key={trial.number} stroke={colors[index % colors.length]}
        points={trial.result.folds.map((fold, offset, all) => `${48 + offset / Math.max(1, all.length - 1) * 343},${140 - (fold.score - low) / (high - low) * 120}`).join(" ")} />)}
      <text x="190" y="160">Validation fold</text>
    </svg><small>First {displayed.length} completed trials</small></> : <p>No validation folds completed.</p>}
  </section>;
}

export function OptimizationView({ runs }: { runs: Run[] }) {
  const [studies, setStudies] = useState<Study[]>([]);
  const [selected, setSelected] = useState("");
  const [detail, setDetail] = useState<Study>();
  const [baseId, setBaseId] = useState("");
  const [search, setSearch] = useState("grid");
  const [picked, setPicked] = useState<number>();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const bases = runs.filter(run => run.status === "completed" && run.config.stop_at_ms == null);
  const base = bases.find(item => item.id === baseId) ?? bases[0];
  const current = detail?.id === selected ? detail : undefined;
  const trials = current?.trials ?? [];
  const sorted = [...trials].sort((a, b) => b.result.score - a.result.score || a.number - b.number);
  const trial = trials.find(item => item.number === picked);
  const summary = current?.summary;

  useEffect(() => {
    let live = true;
    api<Study[]>("optimization").then(rows => { if (live) setStudies(rows); })
      .catch(error => { if (live) setError(error.message); });
    return () => { live = false; };
  }, []);

  useEffect(() => {
    if (!selected) return;
    let live = true;
    let timer: ReturnType<typeof setTimeout>;
    async function poll() {
      try {
        const result = await api<Study>("optimization/" + selected);
        if (!live) return;
        setDetail(result);
        setStudies(items => [result, ...items.filter(item => item.id !== result.id)]);
        if (["queued", "running"].includes(result.status)) timer = setTimeout(poll, 800);
      } catch (error) {
        if (!live) return;
        setError((error as Error).message);
        timer = setTimeout(poll, 2500);
      }
    }
    void poll();
    return () => { live = false; clearTimeout(timer); };
  }, [selected]);

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!base) return;
    const form = new FormData(event.currentTarget);
    const space = Object.fromEntries(["short", "long", "threshold_bps", "quantity"].flatMap(name => {
      const value = String(form.get(name) ?? "").trim();
      return value ? [[name, value.split(",").map(part => Number(part.trim()))]] : [];
    })) as Record<string, number[]>;
    if (!Object.keys(space).length || Object.values(space).some(values => values.some(value => !Number.isInteger(value)))) {
      setError("Enter comma-separated whole-number candidates for at least one parameter.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const created = await api<Study>("optimization", {
        base: base.config, search, workers: Number(form.get("workers")), folds: Number(form.get("folds")),
        objective: form.get("objective"), space,
        trials: search === "grid" ? Object.values(space).reduce((count, values) => count * values.length, 1) : Number(form.get("trials")),
      });
      setStudies(items => [created, ...items.filter(item => item.id !== created.id)]);
      setSelected(created.id);
      setPicked(undefined);
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return <div className="optimization-workspace"><div className="workspace-title"><h1 data-tour-id="page-heading">Strategy Optimization</h1>
    <label>Study<select value={selected} onChange={event => { setSelected(event.target.value); setPicked(undefined); setError(""); }}>
      <option value="">Select study</option>{studies.map(item => <option key={item.id} value={item.id}>{item.id.slice(0, 8)} · {item.status}</option>)}
    </select></label></div>
    {error && <p className="notice" role="alert">{error}</p>}
    <div className="optimization-layout">
      <section data-tour-id="study-setup"><h2>Study setup</h2>
        {base ? <form className="config" onSubmit={create}>
          <label>Base backtest<select value={base.id} onChange={event => setBaseId(event.target.value)}>
            {bases.map(item => <option key={item.id} value={item.id}>{item.id.slice(0, 8)} · {label(item.config.strategy)}</option>)}
          </select></label>
          <label>Search<select value={search} onChange={event => setSearch(event.target.value)}><option value="grid">Grid</option><option value="bayesian">Bayesian · TPE</option></select></label>
          <label>Objective<select name="objective"><option value="total_return">Return</option><option value="return_minus_drawdown">Return minus drawdown</option></select></label>
          <label>Worker slots<input name="workers" type="number" min="1" max="4" defaultValue="2" required /></label>
          <label>Validation folds<input name="folds" type="number" min="2" max="5" defaultValue="3" required /></label>
          {search === "bayesian" && <label>Trials<input name="trials" type="number" min="1" max="64" defaultValue="12" required /></label>}
          <fieldset key={base.id}><legend>Search candidates</legend>
            {base.config.strategy === "moving_average" && <label>Short window<input name="short" placeholder="3, 5, 7" /></label>}
            {base.config.strategy !== "ml_signal" && <label>Long window<input name="long" placeholder="12, 15, 20" /></label>}
            {base.config.strategy !== "moving_average" && <label>{base.config.strategy === "ml_signal" ? "Probability margin (bps)" : "Threshold (bps)"}
              <input name="threshold_bps" placeholder={base.config.strategy === "ml_signal" ? "200, 500, 800" : "10, 20, 40"} /></label>}
            <label>Quantity<input name="quantity" defaultValue="5, 10, 15" /></label>
          </fieldset>
          <button className="primary" disabled={submitting}>{submitting ? "Scheduling…" : "Start study"}</button>
        </form> : <p>Complete a backtest to use it as a study baseline.</p>}
      </section>
      <div className="optimization-dashboard" data-tour-id="study-results">
        {current && <section className="study-status"><div><h2>Study progress</h2><p role="status">{current.status} · {trials.length} / {current.config.trials} trials · {current.config.workers} configured slots</p>
          {current.active_trials?.length ? <small>Dispatched trials {current.active_trials.map(number => number + 1).join(", ")}</small> : null}</div>
          <progress value={trials.length} max={current.config.trials} aria-label="Study progress" />
          {["queued", "running"].includes(current.status) && <button onClick={async () => {
            try { setDetail(await api<Study>("optimization/" + current.id + "/cancel", {})); }
            catch (error) { setError((error as Error).message); }
          }}>Cancel study</button>}
          {current.error && <p role="alert">{current.error}</p>}
        </section>}
        <TrialHistory trials={trials} choose={setPicked} />
        <div className="split optimization-studies">
          <FoldValues trials={trials} />
          <section><h2>Hyperparameter importance</h2>
            {summary && Object.keys(summary.importance).length ? <ul className="importance-list">{Object.entries(summary.importance).map(([key, score]) =>
              <li key={key}><span>{label(key)}</span><meter value={score} max="1" /><strong>{percentage(score)}</strong></li>)}</ul> :
              <p>Available when completed trials have sufficient objective variation.</p>}
          </section>
        </div>
        {current && <section><h2>Ranked trials</h2>
          <div className="table-scroll"><table><thead><tr><th>Rank</th><th>Trial</th><th>Parameters</th><th>Validation score</th><th>Runtime</th></tr></thead>
            <tbody>{sorted.map((item, index) => <tr key={item.number}><td>{index + 1}</td>
              <td><button className="text-button" onClick={() => setPicked(item.number)}>Trial {item.number + 1}</button></td>
              <td>{Object.entries(item.params).map(([key, value]) => `${label(key)} ${value}`).join(" · ")}</td>
              <td>{scoreText(item.result.score)}</td><td>{item.result.duration_ms} ms</td></tr>)}</tbody></table></div>
          {trial && <div className="trial-detail"><h3>Trial {trial.number + 1} · Validation folds</h3>
            {trial.result.folds.map(fold => <p key={fold.start_ms}>{timestamp(fold.start_ms)} – {timestamp(fold.end_ms)} · {scoreText(fold.score)}</p>)}</div>}
        </section>}
        {summary && <section><h2>Final holdout</h2><p>Trial {summary.winner + 1} · Return {percentage(summary.holdout.folds[0].return)} · Drawdown {percentage(summary.holdout.folds[0].drawdown)}</p>
          <p>{timestamp(summary.windows.holdout[0])} – {timestamp(summary.windows.holdout[1])}</p>
          {current?.started_at && current.completed_at && <p>Study wall time {((Date.parse(current.completed_at) - Date.parse(current.started_at)) / 1000).toFixed(2)} s · Sum of trial compute time {summary.task_runtime_ms} ms{summary.trial_cpu_ms !== undefined && ` · Trial CPU ${summary.trial_cpu_ms} ms`}</p>}
        </section>}
      </div>
    </div>
  </div>;
}
