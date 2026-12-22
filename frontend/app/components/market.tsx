"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { PaperTicket } from "./execution-motion";
import { TickChart } from "./tick-chart";
import { Chart } from "./chart";
import { readContext, writeContext } from "./context";
import { api, cash, timestamp, type Dataset, type Market } from "./types";

const localTime = (value: number) => new Date(value).toISOString().slice(0, 16);
const utc = (value: string) => new Date(value + "Z").getTime();

export function MarketExplorer({ datasets, refresh }: { datasets: Dataset[]; refresh: () => Promise<void> }) {
  const [selected, updateSelected] = useState("");
  useEffect(() => updateSelected(readContext().dataset ?? ""), []);
  function setSelected(id: string) {
    updateSelected(id);
    writeContext({ dataset: id });
  }
  const dataset = datasets.find(item => item.id === selected) ?? datasets[0];
  const [symbol, setSymbol] = useState("");
  const instrument = dataset?.symbols.includes(symbol) ? symbol : dataset?.symbols[0];
  const [range, setRange] = useState<{ dataset: string; start: string; end: string } | null>(null);
  const start = dataset && (range?.dataset === dataset.id ? range.start : localTime(dataset.start_ms));
  const end = dataset && (range?.dataset === dataset.id ? range.end : localTime(dataset.end_ms));
  const [inspection, setInspection] = useState<{ key: string; rows: Market[] }>({ key: "", rows: [] });
  const [page, setPage] = useState(0);
  const [interval, setInterval] = useState(1);
  const [tickMode, setTickMode] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [ticketLimit, setTicketLimit] = useState<number>();
  const instrumentDialog = useRef<HTMLDialogElement>(null);
  function expandInstrument() {
    const open = () => {
      flushSync(() => { setTicketLimit(undefined); setExpanded(true); });
      instrumentDialog.current?.showModal();
    };
    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      document.startViewTransition(open);
    else open();
  }
  const [tickPage, setTickPage] = useState<{ key: string; ticks: Market[]; limited: boolean }>();
  const [tickError, setTickError] = useState("");
  const [tickCursor, setTickCursor] = useState(0);
  const [tickPlaying, setTickPlaying] = useState(false);
  const [focused, setFocused] = useState<number | null>(null);
  const [showProfile, setShowProfile] = useState(true);
  const [study, setStudy] = useState<"bands" | "flow">("bands");
  const [lookup, setLookup] = useState("");
  const [watchBars, setWatchBars] = useState<Record<string, Market[]>>({});
  const [kind, setKind] = useState("all");
  const [event, setEvent] = useState<Market | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [defaultFeed, setDefaultFeed] = useState("iex");
  useEffect(() => setDefaultFeed(localStorage.getItem("research.feed") ?? "iex"), []);
  const [importing, setImporting] = useState(false);
  type ImportJob = { id: string; status: string; dataset_id: string | null; records: number; pages: number; error: string | null };
  const [job, setJob] = useState<ImportJob | null>(null);

  const validRange = Boolean(start && end && utc(start) <= utc(end));
  const rangeKey = validRange ? `${dataset?.id}:${start}:${end}` : "";
  const tickKey = rangeKey && instrument ? `${rangeKey}:${instrument}` : "";
  const tape = tickPage?.key === tickKey ? tickPage : undefined;
  useEffect(() => {
    if ((!tickMode && !expanded) || !tickKey || !dataset || !instrument || !start || !end) return;
    let active = true;
    setTickCursor(0);
    setTickPlaying(false);
    setTickError("");
    const params = new URLSearchParams({ symbol: instrument, start: String(utc(start)), end: String(utc(end) + 59_999), limit: "3001" });
    Promise.all(["trade", "quote"].map(kind => api<Market[]>(`datasets/${dataset.id}/events?${params}&kind=${kind}`)))
      .then(rows => {
        if (!active) return;
        setTickPage({ key: tickKey, ticks: rows.flat().sort((a, b) => a.time_ms - b.time_ms || a.sequence - b.sequence).slice(0, 3000),
          limited: rows[0].length + rows[1].length > 3000 });
      }).catch(failure => { if (active) setTickError(failure.message); });
    return () => { active = false; };
  }, [tickMode, expanded, tickKey, dataset, instrument, start, end]);

  useEffect(() => {
    if (!tickPlaying || !tape || tickCursor >= tape.ticks.length - 1) return;
    const timer = window.setTimeout(() => setTickCursor(tickCursor + 1), 180);
    return () => window.clearTimeout(timer);
  }, [tickPlaying, tickCursor, tape]);

  const pageKey = `${rangeKey}:${instrument}:${kind}:${page}`;
  const events = inspection.key === pageKey ? inspection.rows : [];
  const [barRangeKey, setBarRangeKey] = useState("");
  const [inspectionError, setInspectionError] = useState("");

  useEffect(() => {
    if (!dataset || !instrument || !start || !end || !validRange) return;
    let active = true;
    setInspectionError("");
    const query = new URLSearchParams({ symbol: instrument, start: String(utc(start)), end: String(utc(end) + 59_999),
      limit: "31", offset: String(page * 30) });
    if (kind !== "all") query.set("kind", kind);
    api<Market[]>(`datasets/${dataset.id}/events?${query}`)
      .then(rows => { if (active) setInspection({ key: pageKey, rows }); })
      .catch(failure => { if (active) setInspectionError(failure.message); });
    return () => { active = false; };
  }, [dataset, instrument, start, end, kind, page, pageKey, validRange]);

  useEffect(() => {
    if (!dataset || !start || !end || !validRange) return;
    let active = true;
    setLoading(true);
    void Promise.allSettled(dataset.symbols.map(async symbol => {
      const params = new URLSearchParams({ symbol, start: String(utc(start)), end: String(utc(end) + 59_999),
        kind: "bar", limit: "3001" });
      const rows = await api<Market[]>(`datasets/${dataset.id}/events?${params}`);
      return [symbol, rows] as const;
    })).then(results => {
      if (!active) return;
      setWatchBars(Object.fromEntries(results.flatMap(result => result.status === "fulfilled" ? [result.value] : [])));
      setBarRangeKey(rangeKey);
      setLoading(false);
    });
    return () => { active = false; };
  }, [dataset, start, end, rangeKey, validRange]);

  const activeBars = barRangeKey === rangeKey && instrument ? watchBars[instrument] : undefined;
  const bars = useMemo(() => {
    const buckets = new Map<number, Market>();
    for (const event of activeBars?.slice(0, 3000) ?? []) {
      const time = Math.floor(event.time_ms / (interval * 60_000)) * interval * 60_000;
      const bucket = buckets.get(time);
      buckets.set(time, bucket ? { ...bucket, high: Math.max(bucket.high, event.high), low: Math.min(bucket.low, event.low),
        close: event.close, size: bucket.size + event.size } : { ...event, time_ms: time });
    }
    return [...buckets.values()];
  }, [activeBars, interval]);

  const profile = useMemo(() => {
    if (!bars.length) return [];
    const minimum = Math.min(...bars.map(bar => bar.close));
    const maximum = Math.max(...bars.map(bar => bar.close));
    const width = Math.max(1, Math.ceil((maximum - minimum + 1) / 16));
    const bins = Array.from({ length: Math.ceil((maximum - minimum + 1) / width) },
      (_, index) => ({ price: minimum + index * width, up: 0, down: 0 }));
    for (const bar of bars) {
      const bin = bins[Math.floor((bar.close - minimum) / width)];
      bin[bar.close >= bar.open ? "up" : "down"] += bar.size;
    }
    return bins.reverse();
  }, [bars]);
  const profileMax = Math.max(1, ...profile.map(bin => bin.up + bin.down));
  const last = bars.at(-1);
  const first = bars[0];
  const rangeLow = bars.length ? Math.min(...bars.map(bar => bar.low)) : 0;
  const rangeHigh = bars.length ? Math.max(...bars.map(bar => bar.high)) : 0;
  const volume = bars.reduce((total, bar) => total + bar.size, 0);
  const panels = ["Candles & volume", study === "bands" ? "Volatility bands · 20" : "Short bands · 8", "Range levels", "Price & volume"];
  const intervalOptions = [1, 5, 15, 60];

  async function importMarket(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setImporting(true);
    setError("");
    try {
      let result = await api<ImportJob>("datasets/ingestions", {
        symbols: String(form.get("symbols")).toUpperCase().split(",").map(value => value.trim()).filter(Boolean),
        start: String(form.get("start")) + "Z", end: String(form.get("end")) + "Z", feed: form.get("feed"), kinds: form.getAll("kinds"),
      });
      setJob(result);
      while (result.status === "queued" || result.status === "running") {
        await new Promise(resolve => setTimeout(resolve, 750));
        result = await api<ImportJob>("datasets/ingestions/" + result.id);
        setJob(result);
      }
      if (!result.dataset_id) throw new Error(result.error ?? "Import cancelled");
      await refresh();
      setSelected(result.dataset_id);
      resetInspection();
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setImporting(false);
    }
  }

  const visible = events.slice(0, 30);
  const moreEvents = events.length > 30;
  const resetInspection = () => { setPage(0); setEvent(null); };

  return <>
    <div className="workspace-title" data-tour-id="page-heading"><h1>Market Data Explorer</h1><span className="badge">{dataset?.provenance.mode ?? "No dataset"}</span></div>
    {error && <p role="alert" className="notice">{error}</p>}
    {dataset && <>
      <div className="toolbar">
        <label data-tour-id="market-dataset-select">Dataset<select value={dataset.id} onChange={e => { setSelected(e.target.value); resetInspection(); }}>
          {datasets.map(value => <option key={value.id} value={value.id}>{value.provenance.provider} · {value.symbols.join(", ")} · {value.id.slice(0, 8)}</option>)}
        </select></label>
        <label>From UTC<input type="datetime-local" value={start} onChange={e => { setRange({ dataset: dataset.id, start: e.target.value, end: end! }); resetInspection(); }} /></label>
        <label>To UTC<input type="datetime-local" value={end} onChange={e => { setRange({ dataset: dataset.id, start: start!, end: e.target.value }); resetInspection(); }} /></label>
        <label>Interval<select value={interval} onChange={e => setInterval(Number(e.target.value))}>
          {[1, 5, 15, 60].map(value => <option key={value} value={value}>{value} min</option>)}
        </select></label>
      </div>
      <div className="market-terminal" data-tour-id="market-chart">
        <div className="terminal-toolbar">
          <strong>{instrument}</strong><span>{interval} min</span>
          <button aria-pressed={showProfile} onClick={() => { setShowProfile(!showProfile); }}>Volume profile</button>
          <button onClick={() => setStudy(study === "bands" ? "flow" : "bands")}>Bands: {study === "bands" ? "20" : "8"}</button>
          <button aria-pressed={focused !== null} onClick={() => setFocused(focused === null ? 0 : null)}>{focused === null ? "Single chart" : "Four charts"}</button>
          <button aria-pressed={tickMode} onClick={() => setTickMode(!tickMode)}>Tick playback</button>
          <span className="terminal-clock">UTC</span>
        </div>
        <div className="terminal-body">
          <div className="analysis-rail" aria-label="Chart panels">
            {["▥", "≋", "⌗", "⌁"].map((glyph, index) => <button key={index} title={panels[index]}
              aria-label={panels[index]} aria-pressed={focused === index}
              onClick={() => setFocused(focused === index ? null : index)}>{glyph}</button>)}
          </div>
          <div className="terminal-center">
            {tickMode && validRange ? <section className="tick-preview">
              <div className="tick-preview-controls">
                <button className="primary" disabled={!tape?.ticks.length || tickCursor >= tape.ticks.length - 1}
                  onClick={() => setTickPlaying(!tickPlaying)}>{tickPlaying && tickCursor < (tape?.ticks.length ?? 0) - 1 ? "Pause ticks" : "Play ticks"}</button>
                <button disabled={!tape?.ticks.length || tickCursor >= tape.ticks.length - 1}
                  onClick={() => { setTickPlaying(false); setTickCursor(tickCursor + 1); }}>Next tick</button>
                <button onClick={() => { setTickPlaying(false); setTickCursor(0); }}>Reset ticks</button>
                <span>Recorded ticks · 1 min candles</span>
              </div>
              {tickError ? <p role="alert">{tickError}</p> : !tape ? <p role="status">Loading recorded ticks…</p> :
                !tape.ticks.length ? <p>No trades or quotes in this range.</p> :
                <><TickChart key={tickKey} ticks={tape.ticks} cursor={tickCursor} title={instrument + " tick playback chart"} height={420} animate={tickPlaying} />
                  {tape.limited && <small>First 3,000 ticks · narrow the range for later ticks</small>}</>}
            </section> : !validRange ? <p role="alert">Choose a valid date range in UTC.</p> :
              loading || barRangeKey !== rangeKey ? <p role="status">Loading market data…</p> :
              !activeBars ? <p role="alert">Chart data unavailable. Try changing the range or reloading.</p> : !bars.length ? <p>No bars in this interval.</p> :
              <div className="terminal-charts" data-single={focused !== null}>
                {panels.map((name, index) => (focused === null || focused === index) && <section key={index} className="terminal-chart">
                  <header className="chart-caption"><h2>{instrument} <span>· {name}</span></h2>
                    <button aria-label={focused === null ? "Expand " + name : "Restore four charts"} onClick={() => setFocused(focused === null ? index : null)}>{focused === null ? "↗" : "↙"}</button>
                  </header>
                  <div className={index === 0 && showProfile ? "profile-layout" : undefined}>
                    <Chart bars={bars} study={index === 1 ? study : index === 2 ? "range" : index === 3 ? "flow" : undefined}
                      title={index === 0 ? instrument + " candle and volume chart" : instrument + " " + name + " chart"} height={focused === null ? 250 : 510} />
                    {index === 0 && showProfile && <div className="volume-profile" aria-label="Bar volume by closing price">
                      <small>Volume by close</small>
                      {profile.map(bin => <div key={bin.price} title={`${cash(bin.price)} · ${(bin.up + bin.down).toLocaleString()} shares`}>
                        <i style={{ width: `${bin.up / profileMax * 100}%` }} /><i style={{ width: `${bin.down / profileMax * 100}%` }} />
                      </div>)}
                    </div>}
                  </div>
                </section>)}
              </div>}
            <div className="chart-footer" aria-label="Chart interval shortcuts">
              {intervalOptions.map(value => <button key={value} aria-pressed={interval === value} onClick={() => setInterval(value)}>{value === 60 ? "1h" : value + "m"}</button>)}
              <span>{bars.length.toLocaleString()} bars · {dataset.provenance.mode}{(activeBars?.length ?? 0) > 3000 && " · Narrow the range to see later bars"}</span>
            </div>
          </div>
          <aside className="terminal-watch" aria-label="Watchlist">
            <div className="watch-heading"><h2>Dataset Watchlist</h2><span>{dataset.symbols.length}</span></div>
            <input aria-label="Filter instruments" value={lookup} onChange={e => setLookup(e.target.value)} placeholder="Filter instruments" />
            <table><thead><tr><th>Symbol</th><th>Last</th><th>Chg</th><th>Chg%</th></tr></thead>
              <tbody>{dataset.symbols.filter(value => value.toLowerCase().includes(lookup.toLowerCase())).map(value => {
                const rows = barRangeKey === rangeKey ? watchBars[value]?.slice(0, 3000) : undefined;
                const open = rows?.[0]?.open;
                const close = rows?.at(-1)?.close;
                const change = open && close ? close - open : undefined;
                return <tr key={value} data-active={value === instrument}>
                  <td><button className={value === instrument && !expanded ? "instrument-transition-name" : undefined} aria-pressed={value === instrument} onClick={() => { setSymbol(value); resetInspection(); }}>{value}</button></td>
                  <td>{close === undefined ? "—" : cash(close)}</td>
                  <td data-direction={change === undefined ? undefined : change >= 0 ? "up" : "down"}>{change === undefined ? "—" : (change > 0 ? "+" : "") + cash(change)}</td>
                  <td data-direction={change === undefined ? undefined : change >= 0 ? "up" : "down"}>{change === undefined || !open ? "—" : `${(change / open * 100).toFixed(2)}%`}</td>
                </tr>;
              })}</tbody></table>
            <div className="instrument-detail">
              <div className="panel-head"><h2>{instrument}</h2><button type="button" aria-haspopup="dialog" disabled={!validRange}
                onClick={expandInstrument}>Expand instrument</button></div><small>{dataset.provenance.provider} · {dataset.provenance.mode}</small>
              {last && first && <><p className="last-price">{cash(last.close)} <small>USD</small></p>
                <div className="window-range"><span>{cash(rangeLow)}</span><small>Selected range</small><span>{cash(rangeHigh)}</span></div>
                <meter aria-label="Last close within selected range" min={rangeLow} max={Math.max(rangeLow + 1, rangeHigh)} value={last.close} />
                <dl className="details">
                  <dt>Opening price</dt><dd>{cash(first.open)}</dd>
                  <dt>Last bar open</dt><dd>{cash(last.open)}</dd>
                  <dt>Last bar high</dt><dd>{cash(last.high)}</dd>
                  <dt>Last bar low</dt><dd>{cash(last.low)}</dd>
                  <dt>Window volume</dt><dd>{volume.toLocaleString()}</dd>
                  <dt>Last bar UTC</dt><dd>{timestamp(last.time_ms)}</dd>
                </dl></>}
            </div>
          </aside>
        </div>
      </div>
      <dialog ref={instrumentDialog} className="instrument-dialog" aria-labelledby="expanded-instrument"
        onClose={() => setExpanded(false)}>
        <div className="panel-head"><h2 id="expanded-instrument" className={expanded ? "instrument-transition-name" : undefined}>{instrument} · Chart and paper ticket</h2>
          <button onClick={() => instrumentDialog.current?.close()}>Close instrument</button></div>
        {expanded && instrument && dataset && start && end && <div className="instrument-dialog-grid">
          <section><h2>Recorded market</h2>
            {tape?.ticks.length ? <TickChart ticks={tape.ticks} cursor={tape.ticks.length - 1} title={instrument + " expanded market chart"}
              ticket={!tape.limited ? { limit: ticketLimit, setLimit: setTicketLimit } : undefined} /> :
              bars.length ? <Chart bars={bars} title={instrument + " expanded market chart"} /> : <p>No recorded bars.</p>}
            {tape?.limited && <p>Chart shows the first 3,000 ticks. Narrow the date range to drag a limit on the full selection.</p>}
          </section>
          <PaperTicket source={{ dataset_id: dataset.id, symbol: instrument, start_ms: utc(start), end_ms: utc(end) + 59_999 }}
            limit={ticketLimit} onLimit={setTicketLimit} />
        </div>}
      </dialog>
      <div className="split market-secondary">
        <details className="panel motion-disclosure" open data-tour-id="market-quality"><summary>Dataset and quality</summary>
          <dl className="details">
            <dt>Provider</dt><dd>{dataset.provenance.provider}</dd>
            <dt>Feed</dt><dd>{dataset.provenance.feed ?? dataset.provenance.mode}</dd>
            <dt>Version</dt><dd title={dataset.id}>{dataset.id.slice(0, 16)}</dd>
            <dt>Coverage</dt><dd>{timestamp(dataset.start_ms)} to {timestamp(dataset.end_ms)}</dd>
            <dt>Execution fidelity</dt><dd>{dataset.provenance.execution_fidelity ?? "Not recorded"}</dd>
            <dt>Adjustment</dt><dd>{dataset.provenance.adjustment === "raw" ? "Raw prices · no split or dividend adjustment" : dataset.provenance.adjustment ?? "Not recorded"}</dd>
            <dt>Valid events</dt><dd>{dataset.quality.events}</dd>
            <dt>Duplicates</dt><dd>{dataset.quality.duplicates}</dd>
            <dt>Invalid</dt><dd>{dataset.quality.invalid}</dd>
            <dt>Bar gaps</dt><dd>{Object.entries(dataset.quality.bar_gaps).map(([key, value]) => `${key} ${value}`).join(" · ")}</dd>
          </dl>
          <small>{dataset.quality.gap_definition}</small>
        </details>
        <details className="panel motion-disclosure" open data-tour-id="market-events"><summary>Market events</summary><section><div className="panel-head"><h2>Event inspector</h2>
          <select aria-label="Event type" value={kind} onChange={e => { setKind(e.target.value); resetInspection(); }}>
            <option value="all">All events</option><option value="quote">Quotes</option><option value="trade">Trades</option><option value="bar">Bars</option>
          </select></div>
          {inspectionError && validRange ? <p role="alert">{inspectionError}</p> :
            validRange && inspection.key !== pageKey ? <p role="status">Loading events…</p> :
            visible.length ? <><div className="table-scroll"><table><thead><tr><th>UTC</th><th>Type</th><th>Price</th></tr></thead>
            <tbody>{visible.map(row => <tr key={row.sequence}>
              <td><button className="text-button" onClick={() => setEvent(row)}>{timestamp(row.time_ms)}</button></td>
              <td>{row.kind}</td><td>{cash(row.close || row.ask)}</td>
            </tr>)}</tbody></table></div>
            <div className="toolbar"><button disabled={!page} onClick={() => { setPage(page - 1); setEvent(null); }}>Previous</button>
              <span>Page {page + 1}</span><button disabled={!moreEvents || page >= 10000} onClick={() => { setPage(page + 1); setEvent(null); }}>Next</button></div>
          </> : <p>No matching events.</p>}
          {event && <pre aria-label="Selected market event">{JSON.stringify(event, null, 2)}</pre>}
        </section></details>
      </div>
    </>}
    <details className="panel" data-tour-id="market-import"><summary>Import Alpaca historical data</summary>
      <form className="toolbar" onSubmit={importMarket}>
        <label>Symbols<input name="symbols" placeholder="AAPL, MSFT" required /></label>
        <label>Start UTC<input name="start" type="datetime-local" required /></label>
        <label>End UTC<input name="end" type="datetime-local" required /></label>
        <fieldset><legend>Event types</legend>{["quotes", "trades", "bars"].map(kind => <label key={kind}><input name="kinds" type="checkbox" value={kind} defaultChecked />{kind}</label>)}</fieldset>
        <label>Feed<select name="feed" value={defaultFeed} onChange={event => setDefaultFeed(event.target.value)}><option value="iex">IEX</option><option value="sip">SIP</option></select></label>
        <button disabled={importing}>{importing ? "Importing…" : "Import history"}</button>
      </form>
      {job && <p role="status">{job.status} · {job.pages} pages · {job.records} records
        {importing && <button type="button" onClick={() =>
          api("datasets/ingestions/" + job.id + "/cancel", {}).catch(reason => setError(reason.message))}>Cancel import</button>}
      </p>}
    </details>
  </>;
}
