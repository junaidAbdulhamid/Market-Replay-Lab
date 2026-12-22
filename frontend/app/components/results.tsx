"use client";

import { useEffect, useMemo, useState } from "react";
import { DepthCurve, EquityCurve, FillMeter, PaperTicket, RollingValue } from "./execution-motion";
import { TickChart, TickClock } from "./tick-chart";
import { Chart } from "./chart";
import { api, cash, label, percentage, timestamp, type Order, type ReplayEvent, type Result, type Run } from "./types";
import { eventsPath, useEventWindow, useServer, type EventPage, type EventSummary, type LoggedEvent } from "./run-events";

const percentMetrics = new Set(["total_return", "annualized_return", "max_drawdown", "win_rate", "fill_rate",
  "completion_rate", "rejection_rate", "partial_fill_frequency", "benchmark_return", "relative_return"]);

export function metric(key: string, value: Result["metrics"][string]) {
  if (value === null || Array.isArray(value)) return "Unavailable";
  if (percentMetrics.has(key)) return percentage(value);
  if (key.endsWith("_cents")) return cash(value);
  return value.toLocaleString(undefined, { maximumFractionDigits: 3 }) + (key.endsWith("_ms") ? " ms" : "");
}

export function Analytics({ run }: { run: Run }) {
  const result = run.result!;
  const curve = result.curve;
  const equity = useMemo(() => [
    { name: "Equity", points: curve, value: (point: Result["curve"][number]) => point.equity_cents / 100 },
    { name: "Benchmark", points: curve, value: (point: Result["curve"][number]) =>
      point.benchmark_return === null ? null : (1 + point.benchmark_return) * run.config.capital_cents / 100 },
  ], [curve, run.config.capital_cents]);
  const drawdown = useMemo(() => [{ name: "Drawdown %", points: curve,
    value: (point: Result["curve"][number]) => -point.drawdown * 100 }], [curve]);
  const daily = result.metrics.daily_returns as number[];
  const monthly = result.metrics.monthly_returns as { month: string; return: number }[] | undefined;
  const buckets = [-0.05, -0.02, -0.01, 0, 0.01, 0.02, 0.05];
  const counts = buckets.map(() => 0).concat(0);
  daily.forEach(value => { const i = buckets.findIndex(bound => value < bound); counts[i < 0 ? counts.length - 1 : i]++; });
  return <>
    <div className="metrics" data-tour-id="run-metrics">
      {["total_return", "max_drawdown", "sharpe", "fill_rate", "fees_cents"].map(key =>
        <section key={key}><small>{label(key)}</small><strong>{metric(key, result.metrics[key])}</strong></section>)}
    </div>
    <section data-tour-id="equity-chart"><h2>Equity and benchmark</h2><Chart curves={equity} title="Portfolio equity and benchmark" /></section>
    <div className="split">
      <section data-tour-id="drawdown-chart"><h2>Drawdown</h2><Chart curves={drawdown} title="Portfolio drawdown" height={200} /></section>
      <section><h2>Daily returns distribution</h2>
        {daily.length ? <ul className="histogram">{counts.map((count, index) => <li key={index}>
          <span>{index === 0 ? "< " + percentage(buckets[0]) : index === buckets.length ? "≥ 5%" : percentage(buckets[index - 1]) + " to < " + percentage(buckets[index])}</span>
          <meter value={count} max={Math.max(...counts, 1)} /> <span>{count}</span></li>)}</ul> :
          <p>Daily return distribution needs more than one UTC day.</p>}
      </section>
    </div>
    <div className="split">
      <section><h2>Monthly returns</h2>{monthly?.length ? <div className="table-scroll"><table>
        <thead><tr><th>UTC month</th><th>Return</th></tr></thead>
        <tbody>{monthly.map(period => <tr key={period.month}><td>{period.month}</td><td>{percentage(period.return)}</td></tr>)}</tbody>
      </table></div> : <p>Monthly returns unavailable.</p>}</section>
      <section data-tour-id="execution-costs"><h2>Execution costs</h2><dl className="details">
        <dt>Transaction fees</dt><dd>{metric("fees_cents", result.metrics.fees_cents)}</dd>
        <dt>Modeled slippage</dt><dd>{metric("slippage_cents", result.metrics.slippage_cents)}</dd>
        <dt>Mean fill latency</dt><dd>{metric("mean_execution_latency_ms", result.metrics.mean_execution_latency_ms)}</dd>
      </dl></section>
    </div>
    <section data-tour-id="metric-list"><h2>Performance and execution metrics</h2><dl className="details">
      {Object.entries(result.metrics).filter(([, value]) => !Array.isArray(value)).map(([key, value]) =>
        <div key={key}><dt>{label(key)}</dt><dd>{metric(key, value)}</dd></div>)}
    </dl><small>Daily metrics use UTC closing snapshots and 252 periods per year.</small></section>
  </>;
}

export function Orders({ result, onReplay }: { result: Result; onReplay: (time: number, kind?: string, order?: string) => void }) {
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("time");
  const [selection, setSelection] = useState("");
  const orders = result.orders.filter(order => filter === "all" || order.status === filter)
    .sort((a, b) => sort === "symbol" ? a.symbol.localeCompare(b.symbol) : a.submitted_ms - b.submitted_ms);
  const selected = orders.find(order => order.id === selection);
  return <div className="split wide-first">
    <section data-tour-id="order-blotter"><div className="panel-head"><h2>Order blotter</h2>
      <label>Status<select value={filter} onChange={e => setFilter(e.target.value)}>
        {["all", ...new Set(result.orders.map(order => order.status))].map(value => <option key={value} value={value}>{label(value)}</option>)}
      </select></label>
      <label>Sort by<select value={sort} onChange={e => setSort(e.target.value)}><option value="time">Time</option><option value="symbol">Symbol</option></select></label>
    </div>
      {orders.length ? <div className="table-scroll"><table><thead><tr><th>Order</th><th>Side</th><th>Requested</th><th>Filled</th><th>Limit</th><th>Status</th></tr></thead>
        <tbody>{orders.map(order => <tr key={order.id}><td><button aria-pressed={selected === order} className="text-button" onClick={() => setSelection(order.id)}>{order.id}</button></td>
          <td>{order.side}</td><td>{order.quantity}</td><td>{order.fills.reduce((sum, fill) => sum + fill.quantity, 0)}<FillMeter filled={order.fills.reduce((sum, fill) => sum + fill.quantity, 0)} requested={order.quantity} /></td>
          <td>{order.limit_cents ? cash(order.limit_cents) : "—"}</td><td>{label(order.status)}</td></tr>)}</tbody></table></div> : <p>No matching orders.</p>}
    </section>
    <section data-tour-id="order-lifecycle" data-tour-state={selected ? "selected" : "none"}><h2>Order lifecycle</h2>
      {selected ? <><p>{selected.id} · {selected.symbol} · {selected.side}</p>
        {selected.reason && <p className="notice">{selected.reason}</p>}
        <ul>{selected.history.map(([time, state], index) => <li key={index}>
          <button className="text-button" onClick={() => onReplay(time, ({
            accepted: "decision", created: "decision", risk_pending: "decision", in_transit: "decision",
            working: "arrival", filled: "fill", partially_filled: "fill", rejected: "risk",
          } as Record<string, string>)[state] ?? state, selected.id)}>{timestamp(time)}</button> {label(state)}
        </li>)}</ul>
        <h3>Fills</h3>
        {selected.fills.length ? selected.fills.map((fill, index) => <p key={index}>{fill.quantity} @ {cash(fill.price_cents)} · Fee {cash(fill.fee_cents)}</p>) : <p>No fills.</p>}
      </> : <p>Select an order to inspect it.</p>}
    </section>
  </div>;
}

export function PortfolioView({ result }: { result: Result }) {
  const latest = result.curve.at(-1)!;
  const [symbol, setSymbol] = useState("");
  const [period, setPeriod] = useState("All");
  const [snapshot, setSnapshot] = useState(result.curve.length - 1);
  const balance = result.curve[Math.min(snapshot, result.curve.length - 1)];
  const points = useMemo(() => {
    const days: Record<string, number> = { "1D": 1, "1W": 7, "1M": 30 };
    const cutoff = period in days ? latest.time_ms - days[period] * 86_400_000 : period === "YTD" ?
      Date.UTC(new Date(latest.time_ms).getUTCFullYear(), 0, 1) : -Infinity;
    return result.curve.filter(point => point.time_ms >= cutoff);
  }, [result.curve, latest.time_ms, period]);
  const marks = Object.entries(result.positions).sort(([a], [b]) => a.localeCompare(b));
  const allocation = (value: number) => latest.equity_cents > 0 ? percentage(value / latest.equity_cents) : "Unavailable";
  const transactions = result.orders.flatMap(order => order.fills.map(fill => ({ ...fill, symbol: order.symbol, side: order.side })))
    .filter(fill => !symbol || fill.symbol === symbol).sort((a, b) => a.time_ms - b.time_ms);
  return <>
    <div className="toolbar">
      <label>Balance snapshot<input type="range" min={0} max={Math.max(0, result.curve.length - 1)}
        value={snapshot} onChange={event => setSnapshot(Number(event.target.value))} /></label>
      <output>{timestamp(balance.time_ms)}</output>
      {balance !== latest && <button onClick={() => setSnapshot(result.curve.length - 1)}>Return to final balances</button>}
    </div>
    <div className="metrics" data-tour-id="portfolio-balances">{Object.entries(balance).filter(([key]) => key.endsWith("_cents")).map(([key, value]) =>
      <section key={key}><small>{label(key.replace("_cents", ""))}</small><strong>{key === "equity_cents" || key === "unrealized_cents" ? <RollingValue value={cash(value as number)} /> : cash(value as number)}</strong></section>)}</div>
    <div className="split wide-first"><section data-tour-id="portfolio-equity"><div className="panel-head"><h2>Portfolio equity</h2><div className="depth-tabs" aria-label="Equity timeframe">
      {["1D", "1W", "1M", "YTD", "All"].map(value => <button key={value} aria-pressed={period === value} onClick={() => setPeriod(value)}>{value}</button>)}
    </div></div><EquityCurve points={points} /></section>
      <section><h2>Final allocation</h2><dl className="details"><dt>Cash</dt><dd>{allocation(latest.cash_cents)}</dd>
        {marks.filter(([, position]) => position.quantity).map(([item, position]) =>
          <div key={item}><dt>{item}</dt><dd>{allocation(position.quantity * position.mark_cents)}</dd></div>)}</dl></section></div>
    <section data-tour-id="portfolio-positions"><h2>Positions</h2>{marks.length ? <table><thead><tr><th>Symbol</th><th>Shares</th><th>Average cost</th><th>Mark</th><th>Unrealized P&amp;L</th></tr></thead>
      <tbody>{marks.map(([item, position]) => <tr key={item}><td><button className="text-button" aria-pressed={item === symbol} onClick={() => setSymbol(item === symbol ? "" : item)}>{item}</button></td>
        <td>{position.quantity}</td><td>{position.quantity ? cash(position.basis_cents / position.quantity) : "—"}</td>
        <td>{cash(position.mark_cents)}</td><td>{cash(position.quantity * position.mark_cents - position.basis_cents)}</td></tr>)}</tbody>
    </table> : <p>No positions.</p>}</section>
    <section data-tour-id="portfolio-transactions"><h2>Transactions {symbol && "· " + symbol}</h2><div className="table-scroll"><table>
      <thead><tr><th>UTC</th><th>Instrument</th><th>Side</th><th>Shares</th><th>Price</th><th>Fee</th></tr></thead>
      <tbody>{transactions.map((fill, index) => <tr key={index}><td>{timestamp(fill.time_ms)}</td><td>{fill.symbol}</td>
        <td>{fill.side}</td><td>{fill.quantity}</td><td>{cash(fill.price_cents)}</td><td>{cash(fill.fee_cents)}</td></tr>)}</tbody>
    </table></div>{!transactions.length && <p>No transactions.</p>}</section>
  </>;
}

export function EventTable({ events }: { events: ReplayEvent[] }) {
  return <div className="table-scroll"><table><thead><tr><th>UTC</th><th>Event</th><th>Instrument or order</th><th>Details</th></tr></thead>
    <tbody>{events.map((event, index) => <tr key={index}><td>{timestamp(event.time_ms)}</td><td>{label(event.kind)}</td>
      <td>{event.order_id ?? event.symbol ?? "—"}</td><td>{event.reason ??
        (event.kind === "quote" ? `Bid ${cash(event.bid!)} × ${event.bid_size} · Ask ${cash(event.ask!)} × ${event.ask_size}` :
          event.kind === "fill" ? `${event.quantity} @ ${cash(event.price_cents!)}` : event.close ? cash(event.close) : event.quantity ?? "—")}</td></tr>)}</tbody></table></div>;
}

export function ReplayView({ run, initialEvent, exchangeOnly = false }: { run: Run; initialEvent?: { time: number; kind?: string; order?: string }; exchangeOnly?: boolean }) {
  const runId = run.id;
  const result = run.result!;
  const summary = useServer<EventSummary>(`backtests/${runId}/events/summary`);
  const total = summary.value?.total ?? result.event_count ?? 0;
  const [step, setStep] = useState<number | null>(initialEvent ? null : 0);
  const located = initialEvent ? `${initialEvent.time}:${initialEvent.kind ?? ""}:${initialEvent.order ?? ""}` : "";
  useEffect(() => {
    if (!initialEvent) return;
    let live = true;
    const query = new URLSearchParams({ time_ms: String(initialEvent.time) });
    if (initialEvent.kind) query.set("kind", initialEvent.kind);
    if (initialEvent.order) query.set("order_id", initialEvent.order);
    api<{ index: number }>(`backtests/${runId}/events/locate?${query}`)
      .then(found => { if (live) setStep(found.index); }).catch(() => { if (live) setStep(0); });
    return () => { live = false; };
  }, [runId, located]);
  const position = Math.max(0, Math.min(step ?? 0, total - 1));
  const { loaded, error } = useEventWindow(runId, position, total, step !== null && total > 0);
  const events = useMemo(() => loaded?.events ?? [], [loaded]);
  const offset = loaded?.offset ?? 0;
  // While a new window loads, keep showing the nearest loaded event rather than an empty frame.
  const shown = events.length ? Math.min(Math.max(position, offset), offset + events.length - 1) : -1;
  const local = shown - offset;
  const settled = shown === position;
  const active: LoggedEvent | undefined = local >= 0 ? events[local] : undefined;
  const visible = useMemo(() => local >= 0 ? events.slice(0, local + 1) : [], [events, local]);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [symbol, setSymbol] = useState("");
  const symbols = summary.value?.symbols ?? run.config.symbols;
  const current = symbols.includes(symbol) ? symbol : symbols[0];
  const quoteLocal = visible.findLastIndex(event => event.symbol === current && event.kind === "quote");
  // The latest quote can precede the loaded window; then the server reconstructs the book at this event.
  const needFrame = active !== undefined && quoteLocal < 0 && offset > 0;
  const frame = useServer<{ quote: LoggedEvent | null }>(needFrame ? `backtests/${runId}/frame?index=${shown}&symbol=${current}` : null);
  const quote = quoteLocal >= 0 ? visible[quoteLocal] : needFrame && frame.fresh ? frame.value?.quote ?? undefined : undefined;
  const used = quoteLocal >= 0 ? visible.slice(quoteLocal + 1).filter(event => event.kind === "fill" && event.symbol === current) : [];
  const available = (side: "bid" | "ask") => Math.max(0, (quote?.[`${side}_size`] ?? 0) -
    used.filter(event => event.side === (side === "ask" ? "buy" : "sell"))
      .reduce((sum, event) => sum + (event.quantity ?? 0), 0));
  const nextLoaded = Boolean(loaded) && position + 1 < offset + events.length;
  useEffect(() => {
    if (!playing || !settled || position >= total - 1 || !nextLoaded) return;
    const timer = window.setTimeout(() => setStep(position + 1), 500 / speed);
    return () => window.clearTimeout(timer);
  }, [playing, speed, total, position, settled, nextLoaded]);
  const [marketTab, setMarketTab] = useState("Depth");
  const [ticketOpen, setTicketOpen] = useState(false);
  const [limit, setLimit] = useState<number>();
  const [eventFilter, setEventFilter] = useState("All events");
  const bid = quote?.bid;
  const ask = quote?.ask;
  const bidSize = available("bid");
  const askSize = available("ask");
  const spread = bid !== undefined && ask !== undefined ? ask - bid : undefined;
  const maxDepth = Math.max(1, bidSize, askSize);
  const now = active?.time_ms ?? -1;
  // Orders sent but not yet arrived at the venue, from each order's recorded state history.
  const arrived = result.orders.filter(order => order.history.filter(([time]) => time <= now).at(-1)?.[1] === "in_transit");
  const instrumentTicks = useMemo(() => events.filter(event => event.symbol === current &&
    ["trade", "quote"].includes(event.kind)), [events, current]);
  const tickCursor = instrumentTicks.findLastIndex(event => event.time_ms < now)
    + visible.filter(event => event.symbol === current && ["trade", "quote"].includes(event.kind) && event.time_ms === now).length;
  const price = useMemo(() => visible.flatMap(event => {
    if (!["quote", "bar", "trade"].includes(event.kind)) return [];
    if (event.symbol !== current) return [];
    const cents = event.kind === "quote" && event.ask !== undefined && event.bid !== undefined
      ? (event.ask + event.bid) / 2 : event.close;
    return cents ? [{ time_ms: event.time_ms, value: cents / 100 }] : [];
  }), [visible, current]);
  const ordersById = new Map(result.orders.map(order => [order.id, order]));
  const filledBy = (orderId: string) => (ordersById.get(orderId)?.fills ?? [])
    .filter(fill => fill.time_ms <= now).reduce((sum, fill) => sum + fill.quantity, 0);
  const kindFilter = exchangeOnly ? "fill" : eventFilter === "All events" ? null : eventFilter;
  const filtered = useServer<EventPage>(kindFilter && shown >= 0 ?
    eventsPath(runId, { kinds: kindFilter, until: shown, latest: true, limit: 24 }) : null, 120);
  const recent = kindFilter ? [...(filtered.value?.events ?? [])].reverse() : visible.slice(-24).reverse();
  const trades = visible.filter(event => event.kind === "trade" && event.symbol === current).slice(-24).reverse();
  const seek = (index: number) => { setPlaying(false); setStep(index); };
  if (!loaded) return <section className="transport-panel"><p role={error || summary.error ? "alert" : "status"}>
    {error || summary.error || "Loading replay events…"}</p></section>;
  return <>
    <section className="transport-panel" data-tour-id="replay-transport">
      <div className="toolbar replay-transport">
        <button className="primary" onClick={() => setPlaying(true)} disabled={playing || position >= total - 1}>▶ Play</button>
        <button aria-label="Pause" onClick={() => setPlaying(false)} disabled={!playing}>Ⅱ</button>
        <button aria-label="Reset" onClick={() => seek(0)}>↺</button>
        {!exchangeOnly && <button disabled={!position} onClick={() => seek(position - 1)}>Previous</button>}
        <button disabled={position >= total - 1} onClick={() => seek(position + 1)}>Step</button>
        <label>Speed<select value={speed} onChange={e => setSpeed(Number(e.target.value))}>
          {[1, 2, 4, 8].map(value => <option key={value} value={value}>{value}×</option>)}</select></label>
        <span className="sim-label">Sim time</span><output>{active ? timestamp(active.time_ms) : "No events"}</output>
        {exchangeOnly && marketTab !== "Price" && <TickClock tickIndex={tickCursor + 1} time={instrumentTicks[tickCursor]?.time_ms} />}
        {!exchangeOnly && <span className="event-count">{total ? (position + 1).toLocaleString() : 0} / {total.toLocaleString()} events
          {!settled && " · loading"}</span>}
      </div>
      <input className="seek" data-tour-id="replay-timeline" aria-label="Replay timeline" type="range" min="0" max={Math.max(0, total - 1)} value={position}
        onChange={e => seek(Number(e.target.value))} />
      {error && <p role="alert">{error}</p>}
    </section>
    {!exchangeOnly && <section className="replay-chart" data-tour-id="replay-chart"><div className="panel-head"><h2>{current} market price</h2>
      <span aria-label="Visible market observations">{price.length.toLocaleString()} observations in view</span></div>
      <TickChart key={current} ticks={instrumentTicks} cursor={tickCursor} title={current + " replay market price"} height={310} animate={playing} /></section>}
    <div className="execution-grid">
      <div className="execution-column">
        <section className="book-panel" data-tour-id="order-book">
          <div className="panel-head"><h2>Order Book <small>(Top of book)</small></h2>
            <select aria-label="Exchange instrument" value={current} onChange={e => { setSymbol(e.target.value); setLimit(undefined); }}>
              {symbols.map(value => <option key={value}>{value}</option>)}</select>
          </div>
          {bid !== undefined && ask !== undefined ? <>
            <table className="price-ladder" aria-label="Bid and ask price ladder">
              <thead><tr><th scope="col" aria-label="Bid liquidity">Bid Size</th><th scope="col">Bid Price</th>
                <th scope="col">Ask Price</th><th scope="col" aria-label="Ask liquidity">Ask Size</th></tr></thead>
              <tbody><tr key={quote?.index} className="book-ripple" style={{ "--bid-heat": bidSize / maxDepth, "--ask-heat": askSize / maxDepth } as React.CSSProperties}><td>{bidSize}</td><td>{cash(bid)}</td><td>{cash(ask)}</td><td>{askSize}</td></tr></tbody>
            </table>
            <dl className="book-summary"><div><dt>Best Bid</dt><dd>{cash(bid)}</dd></div>
              <div><dt>Best Ask</dt><dd>{cash(ask)}</dd></div>
              <div><dt>Spread</dt><dd>{cash(spread!)} <small>({Math.round(spread! * 20_000 / (bid + ask))} bps)</small></dd></div></dl>
          </> : <p>{needFrame && !frame.fresh ? "Loading top of book…" : "No quote for this instrument at the selected event."}</p>}
        </section>
        <section className="pending-panel" data-tour-id="pending-arrivals"><div className="panel-head"><h2>Pending Arrivals</h2></div>
          {arrived.length ? <ul>{arrived.map(order => <li key={order.id}>{order.id} · {order.quantity} shares</li>)}</ul> :
            <p className="execution-empty">No pending arrivals</p>}
        </section>
      </div>
      <div className="execution-column">
        {exchangeOnly ? <section className="depth-panel" data-tour-id="market-depth">
          <div className="panel-head"><h2>Market Depth</h2><div className="depth-tabs" aria-label="Market view">
            {["Depth", "Price", "Trades"].map(tab => <button key={tab} aria-pressed={marketTab === tab} onClick={() => setMarketTab(tab)}>{tab}</button>)}
          </div></div>
          {marketTab === "Depth" && (bid !== undefined && ask !== undefined ?
            <div className="depth-plot" role="img" aria-label={`Top-of-book depth: ${bidSize} bid shares at ${cash(bid)}, ${askSize} ask shares at ${cash(ask)}`}>
              <div className="depth-axis"><span>{maxDepth.toLocaleString()}</span><span>Shares</span><span>0</span></div>
              <div className="depth-bars"><DepthCurve bidSize={bidSize} askSize={askSize} /></div><div className="depth-prices"><span>{cash(bid)}</span><span>{cash(ask)}</span></div>
            </div> : <p className="execution-empty">Depth unavailable at this event.</p>)}
          {marketTab === "Price" && <>
            <TickChart key={current} ticks={instrumentTicks} cursor={tickCursor} title={current + " replay market price"} height={200} animate={playing}
              ticket={ticketOpen ? { limit, setLimit } : undefined} />
            {active && <div className="toolbar ticket-toolbar"><button aria-expanded={ticketOpen}
              onClick={() => { setPlaying(false); setTicketOpen(!ticketOpen); }}>{ticketOpen ? "Hide paper ticket" : "Open paper ticket"}</button></div>}
            {ticketOpen && active && current && <PaperTicket key={`${runId}:${shown}:${current}`}
              source={{ run_id: runId, event_index: shown, symbol: current }} limit={limit} onLimit={setLimit} />}
          </>}
          {marketTab === "Trades" && (trades.length ? <EventTable events={trades} /> : <p className="execution-empty">No market trades yet.</p>)}
        </section> : <section className="event-inspector" data-tour-id="event-inspector" data-tour-state={active?.kind ?? ""}><div className="panel-head"><h2>Selected Event</h2><span className="badge">{active ? label(active.kind) : "Unavailable"}</span></div>
          {active && <dl className="details">{Object.entries(active).filter(([, value]) => value !== undefined && value !== null)
            .map(([key, value]) => <div key={key}><dt>{label(key)}</dt><dd>{key === "time_ms" ? timestamp(Number(value)) : String(value)}</dd></div>)}</dl>}
        </section>}
        <section className="execution-history" data-tour-id="event-history"><div className="panel-head"><h2>{exchangeOnly ? "Recent Fills" : "Event history"}</h2>
          {exchangeOnly ? <small>{active && `Selected event: ${label(active.kind)} · ${active.symbol ?? active.order_id ?? "System"}`}</small> :
            <select aria-label="Filter replay events" value={eventFilter} onChange={e => setEventFilter(e.target.value)}>
              {["All events", ...(summary.value?.kinds ?? [])].map(kind => <option key={kind} value={kind}>{label(kind)}</option>)}
            </select>}
        </div>
        <div className="table-scroll"><table><thead><tr><th>UTC</th><th>Event</th><th>Instrument / Order</th><th>Side</th><th>Qty</th><th>Price</th></tr></thead>
          <tbody>{recent.map(event => <tr key={event.index} className={event.index === shown ? "selected-event-row" : undefined}>
            <td><button className="text-button" onClick={() => seek(event.index)}>{new Date(event.time_ms).toISOString().slice(11, 23)}</button></td>
            <td>{label(event.kind)}</td><td>{event.order_id ?? event.symbol ?? "—"}</td>
            <td><span data-side={event.side}>{event.side ?? "—"}</span></td><td>{event.quantity ?? "—"}
              {event.kind === "fill" && event.order_id && ordersById.has(event.order_id) &&
                <FillMeter filled={filledBy(event.order_id)} requested={ordersById.get(event.order_id)!.quantity} />}</td>
            <td>{event.price_cents ? cash(event.price_cents) : event.close ? cash(event.close) : "—"}</td>
          </tr>)}</tbody></table></div>
        {!recent.length && <p className="execution-empty">{exchangeOnly ? "No fills at this point in the replay." : "No matching events yet."}</p>}
        </section>
      </div>
    </div>
  </>;
}

export function RiskView({ run, onReplay, stop }: { run: Run; onReplay: (time: number, kind?: string, order?: string) => void; stop: (time: number) => void }) {
  const result = run.result!;
  const point = result.curve.at(-1)!;
  const [stopInput, setStopInput] = useState(new Date(point.time_ms).toISOString().slice(0, 23));
  const stopTime = Date.parse(stopInput + "Z");
  const validStop = stopTime >= run.config.start_ms && stopTime <= run.config.end_ms;
  const audit = useServer<EventPage>(eventsPath(run.id, { kinds: "risk,kill_switch", limit: 500 }));
  const violations = audit.value?.events ?? [];
  const limits = Object.entries(run.config).filter(([key]) => key.startsWith("max_") || ["daily_loss_bps", "drawdown_bps", "stale_ms"].includes(key));
  return <>
    <div className="panel-head"><h2 data-tour-id="page-heading">Risk policies</h2><div className="toolbar">
      <label>Replay stop time UTC<input type="datetime-local" step=".001" value={stopInput}
        onChange={event => setStopInput(event.target.value)} /></label>
      <button className="danger" data-tour-id="emergency-stop" disabled={!validStop} onClick={() => stop(stopTime)}>Emergency stop rerun</button></div></div>
    {!validStop && <p role="alert">Choose a stop time within the selected run.</p>}
    <p>The rerun blocks new orders and cancels open orders at the selected simulated time.</p>
    <div className="metrics risk-grid" data-tour-id="risk-limits">{limits.map(([key, value]) => {
      const observed = result.risk?.[key];
      const limit = Number(value);
      const format = (amount: number) => key.endsWith("_cents") ? cash(amount) :
        key.endsWith("_bps") ? percentage(amount / 10000) :
          amount.toLocaleString() + (key.endsWith("_ms") ? " ms" : "");
      return <section key={key} data-risk-heat={observed !== undefined && observed >= limit * .8 ? "high" : "normal"}><small>{label(key)}</small><strong>{format(limit)}</strong>
        <small>{observed === undefined ? "Peak unavailable" : `Peak observed · ${format(observed)}`}</small>
        {observed !== undefined && <><meter aria-label={label(key) + " utilization"} value={Math.min(observed, limit)} max={limit} />
          <small>{observed > limit ? "Limit exceeded" : observed === limit ? "At configured limit" : "Within configured limit"}</small></>}
      </section>;
    })}</div>
    <section data-tour-id="risk-audit"><h2>Risk audit</h2><p>Reserved capital {cash(point.reserved_cents)} · Drawdown {percentage(point.drawdown)}</p>
      {audit.error && <p role="alert">{audit.error}</p>}
      {audit.value && audit.value.total > violations.length && <p>Showing the first {violations.length.toLocaleString()} of {audit.value.total.toLocaleString()} recorded violations.</p>}
      {!audit.value && !audit.error ? <p>Loading the risk audit…</p> : violations.length ? <ul>{violations.map(event => <li key={event.index}>
        <button className="text-button" onClick={() => onReplay(event.time_ms, event.kind, event.order_id)}>{timestamp(event.time_ms)}</button> {event.order_id} · {event.reason}
      </li>)}</ul> : <p>No recorded violations.</p>}
    </section>
  </>;
}

export function FilledOrders({ orders }: { orders: Order[] }) {
  const fills = orders.flatMap(order => order.fills);
  return <section><h2>Trades</h2>{fills.length ? <div className="table-scroll"><table><thead><tr>
    <th>UTC</th><th>Order</th><th>Shares</th><th>Price</th><th>Fee</th><th>Slippage</th>
  </tr></thead><tbody>{fills.map((fill, index) => <tr key={index}><td>{timestamp(fill.time_ms)}</td><td>{fill.order_id}</td>
    <td>{fill.quantity}</td><td>{cash(fill.price_cents)}</td><td>{cash(fill.fee_cents)}</td><td>{cash(fill.slippage_cents)}</td>
  </tr>)}</tbody></table></div> : <p>No trades.</p>}</section>;
}
