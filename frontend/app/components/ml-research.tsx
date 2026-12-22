"use client";

import { useEffect, useState, type FormEvent } from "react";
import { readContext, withContext, writeContext } from "./context";
import { useServer } from "./run-events";
import { api, label, percentage, timestamp, type ClassificationMetrics, type Dataset, type Model, type ModelEvaluation } from "./types";

type Features = { version: string; lookback: number; features: Record<string, string>; splits: Record<string, number> };

const fixed = (value: number | null | undefined, digits = 3) => value === null || value === undefined ? "—" : value.toFixed(digits);

/** Training, registry and evaluation evidence for XGBoost signal models. Nothing here is illustrative:
 * every figure comes from a model trained on one of the account's datasets. */
export function MlResearch() {
  const [models, setModels] = useState<Model[] | null>(null);
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [selected, setSelected] = useState("");
  const [error, setError] = useState("");
  const features = useServer<Features>("models/features");
  const [tick, setTick] = useState(0);
  // The counter re-requests the selected model while training; the previous copy stays shown meanwhile.
  const detail = useServer<Model>(selected ? `models/${selected}?v=${tick}` : null);
  const shown = detail.value?.id === selected ? detail.value : undefined;

  useEffect(() => {
    setSelected(readContext().model ?? "");
    Promise.all([api<Model[]>("models"), api<Dataset[]>("datasets")])
      .then(([rows, sets]) => { setModels(rows); setDatasets(sets); })
      .catch((failure: Error) => setError(failure.message));
  }, []);

  // While any model trains, refresh the registry and the selected model.
  const active = (models ?? []).some(item => item.status === "queued" || item.status === "training");
  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => {
      api<Model[]>("models").then(rows => { setModels(rows); setTick(tick + 1); }).catch(() => undefined);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [active, tick]);

  function choose(id: string) {
    setSelected(id);
    const row = models?.find(item => item.id === id);
    writeContext({ model: id || null, ...(row ? { dataset: row.config.dataset_id } : {}) });
  }

  return <div className="engine-surface"><link rel="stylesheet" href="/engine-style" />
    <main className="workspace ml-research" data-workspace="ML Research">
    <div className="workspace-title"><div className="workspace-heading"><h1 data-tour-id="page-heading">ML Research</h1>
      <p>XGBoost classifiers that predict whether an instrument closes higher a set number of bars ahead,
        trained and evaluated on your own datasets with time-ordered, leakage-purged splits.</p></div></div>
    {error && <p role="alert">{error}</p>}
    <section data-tour-id="model-registry"><div className="panel-head"><h2>Model registry</h2></div>
      {models === null ? <p>Loading models…</p> : models.length ? <div className="table-scroll"><table>
        <thead><tr><th>Name</th><th>Instruments</th><th>Horizon</th><th>Status</th><th>Test AUC</th><th>Test accuracy</th><th>Trained</th></tr></thead>
        <tbody>{models.map(item => <tr key={item.id} className={item.id === selected ? "selected-event-row" : undefined}>
          <td><button className="text-button" onClick={() => choose(item.id)}>{item.name}</button></td>
          <td>{item.config.symbols.join(", ")}</td><td>{item.config.horizon} bars</td>
          <td><span className="badge">{label(item.status)}</span></td>
          <td>{fixed(item.test?.auc)}</td><td>{item.test ? percentage(item.test.accuracy) : "—"}</td>
          <td>{item.completed_at ? timestamp(Date.parse(item.completed_at)) : "—"}</td>
        </tr>)}</tbody></table></div> :
        <div className="empty-state"><h3>No models yet</h3><p>ML evidence is unavailable until you train a model on one of your datasets.
          Metrics, calibration and drift appear here only for trained models.</p></div>}
    </section>
    {selected && (shown ? <ModelDetail model={shown} /> : detail.error ?
      <section className="empty-state" role="alert"><h2>Model unavailable</h2><p>This model does not exist or belongs to another account.</p></section> :
      <section><p>Loading model…</p></section>)}
    <TrainingForm datasets={datasets} features={features.value} onQueued={row => {
      setModels(rows => [row, ...(rows ?? []).filter(item => item.id !== row.id)]);
      choose(row.id);
      setTick(tick + 1);
    }} />
  </main></div>;
}

function TrainingForm({ datasets, features, onQueued }: { datasets: Dataset[]; features?: Features; onQueued: (model: Model) => void }) {
  const [datasetId, setDatasetId] = useState("");
  useEffect(() => setDatasetId(readContext().dataset ?? ""), []);
  const dataset = datasets.find(item => item.id === datasetId) ?? datasets[0];
  const [symbols, setSymbols] = useState<string[] | null>(null);
  const chosen = symbols ?? dataset?.symbols ?? [];
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function train(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dataset) return;
    const form = new FormData(event.currentTarget);
    const number = (name: string) => Number(form.get(name));
    setPending(true); setError("");
    try {
      onQueued(await api<Model>("models", {
        name: String(form.get("name")).trim(), dataset_id: dataset.id, symbols: chosen,
        start_ms: Math.max(dataset.start_ms, Date.parse(form.get("start") + "Z")),
        end_ms: Math.min(dataset.end_ms, Date.parse(form.get("end") + "Z") + 59_999),
        horizon: number("horizon"), n_estimators: number("n_estimators"), max_depth: number("max_depth"),
        learning_rate: number("learning_rate"),
      }));
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setPending(false);
    }
  }
  return <section data-tour-id="model-train"><div className="panel-head"><h2>Train a model</h2></div>
    {dataset ? <form className="config" onSubmit={train} key={dataset.id}>
      <label>Name<input name="name" required maxLength={80} defaultValue={`${dataset.symbols[0]} ${new Date().toISOString().slice(0, 10)}`} /></label>
      <label>Dataset<select value={dataset.id} onChange={e => { setDatasetId(e.target.value); setSymbols(null); writeContext({ dataset: e.target.value }); }}>
        {datasets.map(item => <option key={item.id} value={item.id}>{item.symbols.join(", ")} · {item.provenance.provider} · {item.id.slice(0, 8)}</option>)}
      </select></label>
      <fieldset><legend>Instruments</legend>{dataset.symbols.map(symbol => <label key={symbol} className="check">
        <input type="checkbox" checked={chosen.includes(symbol)} onChange={e =>
          setSymbols(e.target.checked ? [...chosen, symbol] : chosen.filter(item => item !== symbol))} />{symbol}</label>)}</fieldset>
      <label>Start UTC<input type="datetime-local" name="start" required defaultValue={new Date(dataset.start_ms).toISOString().slice(0, 16)} /></label>
      <label>End UTC<input type="datetime-local" name="end" required defaultValue={new Date(dataset.end_ms).toISOString().slice(0, 16)} /></label>
      <label>Horizon (bars)<input name="horizon" type="number" min={1} max={240} defaultValue={5} required /></label>
      <label>Trees (max)<input name="n_estimators" type="number" min={10} max={2000} defaultValue={300} required /></label>
      <label>Tree depth<input name="max_depth" type="number" min={1} max={10} defaultValue={4} required /></label>
      <label>Learning rate<input name="learning_rate" type="number" min={0.001} max={1} step={0.001} defaultValue={0.05} required /></label>
      {features && <details><summary>Features and splits</summary>
        <p>Each row uses the last {features.lookback} bars. Splits are chronological: {Object.entries(features.splits)
          .map(([name, share]) => `${name} ${Math.round(share * 100)}%`).join(", ")}; rows whose label falls in a later split are purged.
          Training stops early when validation log loss stops improving.</p>
        <dl className="details">{Object.entries(features.features).map(([name, text]) => <div key={name}><dt>{label(name)}</dt><dd>{text}</dd></div>)}</dl>
      </details>}
      {error && <p role="alert">{error}</p>}
      <button className="primary" disabled={pending || !chosen.length}>{pending ? "Queuing…" : "Train model"}</button>
    </form> : <p>Import a historical dataset in <a href={withContext("/market-data")}>Market Data</a> before training a model.</p>}
  </section>;
}

function ModelDetail({ model }: { model: Model }) {
  const evaluation = model.evaluation;
  return <>
    <section><div className="panel-head"><h2>{model.name}</h2><span className="badge">{label(model.status)}</span></div>
      <p>{model.config.symbols.join(", ")} · dataset {model.config.dataset_id.slice(0, 10)} · {timestamp(model.config.start_ms)} – {timestamp(model.config.end_ms)} ·
        predicts a higher close {model.config.horizon} bars ahead · up to {model.config.n_estimators} trees, depth {model.config.max_depth}, learning rate {model.config.learning_rate}</p>
      {(model.status === "queued" || model.status === "training") && <p role="status">Training on the selected window… Evidence appears when it completes.</p>}
      {model.status === "failed" && <p role="alert">{model.error ?? "Training failed."}</p>}
      {model.status === "completed" && <div className="toolbar">
        <a className="primary button-link" href={withContext(`/backtesting?model=${model.id}&dataset=${model.config.dataset_id}`, {})}>Backtest with this model</a></div>}
    </section>
    {evaluation && <Evidence evaluation={evaluation} />}
  </>;
}

function Evidence({ evaluation }: { evaluation: ModelEvaluation }) {
  const test = evaluation.metrics.test;
  const maxCount = Math.max(1, ...evaluation.predictions.counts);
  const maxGain = Math.max(1e-9, ...evaluation.importance.map(item => item.gain));
  const row = (name: string, values: ClassificationMetrics) => <tr key={name}><td>{label(name)}</td><td>{values.rows.toLocaleString()}</td>
    <td>{percentage(values.base_rate)}</td><td>{percentage(values.accuracy)}</td><td>{fixed(values.auc)}</td>
    <td>{fixed(values.log_loss)}</td><td>{fixed(values.brier)}</td></tr>;
  return <>
    <div className="metrics">
      {([["Test AUC", fixed(test.auc)], ["Test accuracy", percentage(test.accuracy)], ["Base rate (up)", percentage(test.base_rate)],
        ["Log loss", fixed(test.log_loss)], ["Brier score", fixed(test.brier)], ["Trees used", String(evaluation.best_iteration + 1)]] as const)
        .map(([name, value]) => <section key={name}><small>{name}</small><strong>{value}</strong></section>)}
    </div>
    <p className="mut">Accuracy is meaningful only against the base rate: a model that always predicts the majority outcome scores the base rate (or its complement).</p>
    <section><h2>Metrics by split</h2><div className="table-scroll"><table>
      <thead><tr><th>Split</th><th>Rows</th><th>Up rate</th><th>Accuracy</th><th>AUC</th><th>Log loss</th><th>Brier</th></tr></thead>
      <tbody>{(["train", "validation", "test"] as const).map(name => row(name, evaluation.metrics[name]))}</tbody></table></div>
      <p>{(["train", "validation", "test"] as const).map(name => `${label(name)} ${timestamp(evaluation.splits[name].start_ms)} – ${timestamp(evaluation.splits[name].end_ms)}`).join(" · ")}
        {" · "}{evaluation.splits.purged.toLocaleString()} rows purged at split boundaries</p>
    </section>
    <div className="split">
      <section><h2>Feature importance (gain)</h2>
        {evaluation.importance.length ? <ul className="bar-list">{evaluation.importance.map(item => <li key={item.feature}>
          <span>{label(item.feature)}</span><meter min={0} max={maxGain} value={item.gain} aria-label={`${label(item.feature)} importance`} />
          <output>{percentage(item.gain)}</output></li>)}</ul> : <p>The model made no splits.</p>}
      </section>
      <section><h2>Calibration (test)</h2><Reliability bins={evaluation.calibration} />
        <div className="table-scroll"><table><thead><tr><th>Predicted</th><th>Observed</th><th>Rows</th></tr></thead>
          <tbody>{evaluation.calibration.map(bin => <tr key={bin.low}><td>{percentage(bin.predicted)}</td><td>{percentage(bin.observed)}</td><td>{bin.count}</td></tr>)}</tbody></table></div>
      </section>
    </div>
    <div className="split">
      <section><h2>Prediction distribution (test)</h2>
        <div className="histogram" role="img" aria-label="Histogram of test-set predicted probabilities">
          {evaluation.predictions.counts.map((count, index) => <span key={index} title={`${percentage(evaluation.predictions.edges[index])}–${percentage(evaluation.predictions.edges[index + 1])}: ${count}`}
            style={{ height: `${(count / maxCount) * 100}%` }} />)}
        </div>
        <div className="histogram-axis"><span>0%</span><span>50%</span><span>100%</span></div>
      </section>
      <section><h2>Feature drift (train → test)</h2><div className="table-scroll"><table>
        <thead><tr><th>Feature</th><th>PSI</th><th>Assessment</th></tr></thead>
        <tbody>{evaluation.drift.map(item => <tr key={item.feature}><td>{label(item.feature)}</td><td>{fixed(item.psi)}</td>
          <td>{item.psi === null ? "Too few distinct values" : item.psi < 0.1 ? "Stable" : item.psi < 0.25 ? "Moderate shift" : "Significant shift"}</td></tr>)}</tbody>
      </table></div><p className="mut">Population stability index of each feature on the test split against training-split deciles.</p></section>
    </div>
  </>;
}

function Reliability({ bins }: { bins: ModelEvaluation["calibration"] }) {
  const size = 220, pad = 24, scale = (value: number) => pad + value * (size - 2 * pad);
  const total = Math.max(1, ...bins.map(bin => bin.count));
  return <svg className="reliability" viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Reliability diagram: observed frequency against predicted probability">
    <rect x={pad} y={pad} width={size - 2 * pad} height={size - 2 * pad} fill="none" stroke="currentColor" opacity={0.25} />
    <line x1={scale(0)} y1={size - scale(0)} x2={scale(1)} y2={size - scale(1)} stroke="currentColor" strokeDasharray="4 4" opacity={0.5} />
    <polyline fill="none" stroke="#20a9f4" strokeWidth={2} points={bins.map(bin => `${scale(bin.predicted)},${size - scale(bin.observed)}`).join(" ")} />
    {bins.map(bin => <circle key={bin.low} cx={scale(bin.predicted)} cy={size - scale(bin.observed)} r={2 + 4 * bin.count / total} fill="#20a9f4" />)}
    <text x={size / 2} y={size - 4} textAnchor="middle" fontSize={10} fill="currentColor">Predicted</text>
    <text x={10} y={size / 2} textAnchor="middle" fontSize={10} fill="currentColor" transform={`rotate(-90 10 ${size / 2})`}>Observed</text>
  </svg>;
}
