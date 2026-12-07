"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Chart } from "./chart";
import { api, cash, timestamp, type Dataset, type Market } from "./types";

const localTime = (value: number) => new Date(value).toISOString().slice(0, 16);
const utc = (value: string) => new Date(value + "Z").getTime();

export function MarketExplorer({ datasets, refresh }: { datasets: Dataset[]; refresh: () => Promise<void> }) {
  const [selected, setSelected] = useState("");
  const dataset = datasets.find(item => item.id === selected) ?? datasets[0];
  const [symbol, setSymbol] = useState("");
  const instrument = dataset?.symbols.includes(symbol) ? symbol : dataset?.symbols[0];
  const [range, setRange] = useState<{ dataset: string; start: string; end: string } | null>(null);
  const start = dataset && (range?.dataset === dataset.id ? range.start : localTime(dataset.start_ms));
  const end = dataset && (range?.dataset === dataset.id ? range.end : localTime(dataset.end_ms));
  const [events, setEvents] = useState<Market[]>([]);
  const [interval, setInterval] = useState(1);
  const [kind, setKind] = useState("all");
  const [event, setEvent] = useState<Market | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    if (!dataset || !instrument || !start || !end) return;
    let active = true;
    setLoading(true);
    setEvent(null);
    const query = new URLSearchParams({ symbol: instrument, start: String(utc(start)), end: String(utc(end) + 59_999) });
    api<Market[]>(`datasets/${dataset.id}/events?${query}`)
      .then(rows => { if (active) { setEvents(rows); setError(""); } })
      .catch(failure => { if (active) { setEvents([]); setError(failure.message); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [dataset, instrument, start, end]);

  const bars = useMemo(() => {
    const buckets = new Map<number, Market>();
    for (const event of events.filter(item => item.kind === "bar")) {
      const time = Math.floor(event.time_ms / (interval * 60_000)) * interval * 60_000;
      const bucket = buckets.get(time);
      buckets.set(time, bucket ? { ...bucket, high: Math.max(bucket.high, event.high), low: Math.min(bucket.low, event.low),
        close: event.close, size: bucket.size + event.size } : { ...event, time_ms: time });
    }
    return [...buckets.values()];
  }, [events, interval]);

  async function importMarket(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setImporting(true);
    setError("");
    try {
      const record = await api<Dataset>("datasets/import", {
        symbols: String(form.get("symbols")).toUpperCase().split(",").map(value => value.trim()).filter(Boolean),
        start: String(form.get("start")) + "Z", end: String(form.get("end")) + "Z", feed: form.get("feed"),
      });
      await refresh();
      setSelected(record.id);
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setImporting(false);
    }
  }

  const visible = events.filter(item => kind === "all" || item.kind === kind);
  const [page, setPage] = useState(0);
  const lastPage = Math.max(0, Math.ceil(visible.length / 30) - 1);
  const position = Math.min(page, lastPage);

  return <>
    <div className="workspace-title"><h1>Market Data Explorer</h1><span className="badge">{dataset?.provenance.mode ?? "No dataset"}</span></div>
    {error && <p role="alert" className="notice">{error}</p>}
    {dataset && <>
      <div className="toolbar">
        <label>Dataset<select value={dataset.id} onChange={e => setSelected(e.target.value)}>
          {datasets.map(value => <option key={value.id} value={value.id}>{value.provenance.provider} · {value.symbols.join(", ")} · {value.id.slice(0, 8)}</option>)}
        </select></label>
        <label>From UTC<input type="datetime-local" value={start} onChange={e => setRange({ dataset: dataset.id, start: e.target.value, end: end! })} /></label>
        <label>To UTC<input type="datetime-local" value={end} onChange={e => setRange({ dataset: dataset.id, start: start!, end: e.target.value })} /></label>
        <label>Interval<select value={interval} onChange={e => setInterval(Number(e.target.value))}>
          {[1, 5, 15, 60].map(value => <option key={value} value={value}>{value} min</option>)}
        </select></label>
      </div>
      <div className="market-layout">
        <section aria-label="Watchlist"><h2>Watchlist</h2>
          {dataset.symbols.map(value => <button key={value} className="watch" aria-pressed={value === instrument} onClick={() => setSymbol(value)}>{value}</button>)}
        </section>
        <section><h2>{instrument} · Candles and volume</h2>
          {loading ? <p role="status">Loading market data…</p> : bars.length ? <Chart bars={bars} title={instrument + " candle and volume chart"} height={355} /> : <p>No bars in this interval.</p>}
        </section>
      </div>
      <div className="split">
        <section><h2>Dataset and quality</h2>
          <dl className="details">
            <dt>Provider</dt><dd>{dataset.provenance.provider}</dd>
            <dt>Feed</dt><dd>{dataset.provenance.feed ?? dataset.provenance.mode}</dd>
            <dt>Version</dt><dd title={dataset.id}>{dataset.id.slice(0, 16)}</dd>
            <dt>Coverage</dt><dd>{timestamp(dataset.start_ms)} to {timestamp(dataset.end_ms)}</dd>
            <dt>Valid events</dt><dd>{dataset.quality.events}</dd>
            <dt>Duplicates</dt><dd>{dataset.quality.duplicates}</dd>
            <dt>Invalid</dt><dd>{dataset.quality.invalid}</dd>
            <dt>Bar gaps</dt><dd>{Object.entries(dataset.quality.bar_gaps).map(([key, value]) => `${key} ${value}`).join(" · ")}</dd>
          </dl>
          <small>{dataset.quality.gap_definition}</small>
        </section>
        <section><div className="panel-head"><h2>Event inspector</h2>
          <select aria-label="Event type" value={kind} onChange={e => { setKind(e.target.value); setPage(0); }}>
            <option value="all">All events</option><option value="quote">Quotes</option><option value="trade">Trades</option><option value="bar">Bars</option>
          </select></div>
          {visible.length ? <><div className="table-scroll"><table><thead><tr><th>UTC</th><th>Type</th><th>Price</th></tr></thead>
            <tbody>{visible.slice(position * 30, position * 30 + 30).map(row => <tr key={row.sequence}>
              <td><button className="text-button" onClick={() => setEvent(row)}>{timestamp(row.time_ms)}</button></td>
              <td>{row.kind}</td><td>{cash(row.close || row.ask)}</td>
            </tr>)}</tbody></table></div>
            <div className="toolbar"><button disabled={!position} onClick={() => setPage(position - 1)}>Previous</button>
              <span>{position + 1} / {lastPage + 1}</span><button disabled={position >= lastPage} onClick={() => setPage(position + 1)}>Next</button></div>
          </> : <p>No matching events.</p>}
          {event && <pre aria-label="Selected market event">{JSON.stringify(event, null, 2)}</pre>}
          {events.length === 3000 && <small>Showing the first 3,000 events. Narrow the time range to inspect later events.</small>}
        </section>
      </div>
    </>}
    <details className="panel"><summary>Import Alpaca historical data</summary>
      <form className="toolbar" onSubmit={importMarket}>
        <label>Symbols<input name="symbols" placeholder="AAPL, MSFT" required /></label>
        <label>Start UTC<input name="start" type="datetime-local" required /></label>
        <label>End UTC<input name="end" type="datetime-local" required /></label>
        <label>Feed<select name="feed"><option value="iex">IEX</option><option value="sip">SIP</option></select></label>
        <button disabled={importing}>{importing ? "Importing…" : "Import history"}</button>
      </form>
    </details>
  </>;
}
