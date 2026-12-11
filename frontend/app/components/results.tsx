"use client";

import { useEffect, useMemo, useState } from "react";
import { DepthCurve, EquityCurve, FillMeter, PaperTicket, RollingValue } from "./execution-motion";
import { TickChart, TickClock } from "./tick-chart";
import { Chart } from "./chart";
import { cash, label, percentage, timestamp, type Order, type ReplayEvent, type Result, type Run } from "./types";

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
    <div className="metrics">
      {["total_return", "max_drawdown", "sharpe", "fill_rate", "fees_cents"].map(key =>
        <section key={key}><small>{label(key)}</small><strong>{metric(key, result.metrics[key])}</strong></section>)}
    </div>
    <section><h2>Equity and benchmark</h2><Chart curves={equity} title="Portfolio equity and benchmark" /></section>
    <div className="split">
      <section><h2>Drawdown</h2><Chart curves={drawdown} title="Portfolio drawdown" height={200} /></section>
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
      <section><h2>Execution costs</h2><dl className="details">
        <dt>Transaction fees</dt><dd>{metric("fees_cents", result.metrics.fees_cents)}</dd>
        <dt>Modeled slippage</dt><dd>{metric("slippage_cents", result.metrics.slippage_cents)}</dd>
        <dt>Mean fill latency</dt><dd>{metric("mean_execution_latency_ms", result.metrics.mean_execution_latency_ms)}</dd>
      </dl></section>
    </div>
    <section><h2>Performance and execution metrics</h2><dl className="details">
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
    <section><div className="panel-head"><h2>Order blotter</h2>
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
    <section><h2>Order lifecycle</h2>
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
    <div className="metrics">{Object.entries(balance).filter(([key]) => key.endsWith("_cents")).map(([key, value]) =>
      <section key={key}><small>{label(key.replace("_cents", ""))}</small><strong>{key === "equity_cents" || key === "unrealized_cents" ? <RollingValue value={cash(value as number)} /> : cash(value as number)}</strong></section>)}</div>
    <div className="split wide-first"><section><div className="panel-head"><h2>Portfolio equity</h2><div className="depth-tabs" aria-label="Equity timeframe">
      {["1D", "1W", "1M", "YTD", "All"].map(value => <button key={value} aria-pressed={period === value} onClick={() => setPeriod(value)}>{value}</button>)}
    </div></div><EquityCurve points={points} /></section>
      <section><h2>Final allocation</h2><dl className="details"><dt>Cash</dt><dd>{allocation(latest.cash_cents)}</dd>
        {marks.filter(([, position]) => position.quantity).map(([item, position]) =>
          <div key={item}><dt>{item}</dt><dd>{allocation(position.quantity * position.mark_cents)}</dd></div>)}</dl></section></div>
    <section><h2>Positions</h2>{marks.length ? <table><thead><tr><th>Symbol</th><th>Shares</th><th>Average cost</th><th>Mark</th><th>Unrealized P&amp;L</th></tr></thead>
      <tbody>{marks.map(([item, position]) => <tr key={item}><td><button className="text-button" aria-pressed={item === symbol} onClick={() => setSymbol(item === symbol ? "" : item)}>{item}</button></td>
        <td>{position.quantity}</td><td>{position.quantity ? cash(position.basis_cents / position.quantity) : "—"}</td>
        <td>{cash(position.mark_cents)}</td><td>{cash(position.quantity * position.mark_cents - position.basis_cents)}</td></tr>)}</tbody>
    </table> : <p>No positions.</p>}</section>
    <section><h2>Transactions {symbol && "· " + symbol}</h2><div className="table-scroll"><table>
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

export function ReplayView({ result, initialEvent, runId, exchangeOnly = false }: { result: Result; runId?: string; initialEvent?: { time: number; kind?: string; order?: string }; exchangeOnly?: boolean }) {
  const events = result.events;
  const target = initialEvent && events.findIndex(event => event.time_ms === initialEvent.time &&
    (!initialEvent.kind || event.kind === initialEvent.kind) && (!initialEvent.order || event.order_id === initialEvent.order));
  const index = target !== undefined && target >= 0 ? target :
    initialEvent ? Math.max(0, events.findIndex(event => event.time_ms >= initialEvent.time)) : 0;
  const [step, setStep] = useState(Math.max(0, index));
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [symbol, setSymbol] = useState("");
  const symbols = [...new Set(events.flatMap(event => event.symbol ? [event.symbol] : []))];
  const current = symbols.includes(symbol) ? symbol : symbols[0];
  const active = events[step];
  const visible = events.slice(0, step + 1);
  const quoteIndex = visible.findLastIndex(event => event.symbol === current && event.kind === "quote");
  const quote = visible[quoteIndex];
  const used = visible.slice(quoteIndex + 1).filter(event => event.kind === "fill" && event.symbol === current);
  const available = (side: "bid" | "ask") => Math.max(0, (quote?.[`${side}_size`] ?? 0) -
    used.filter(event => event.side === (side === "ask" ? "buy" : "sell"))
      .reduce((sum, event) => sum + (event.quantity ?? 0), 0));
  useEffect(() => {
    if (!playing) return;
    if (step >= events.length - 1) return;
    const timer = window.setTimeout(() => setStep(step + 1), 500 / speed);
    return () => window.clearTimeout(timer);
  }, [playing, speed, events.length, step]);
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
  const submitted = new Set(visible.filter(event => event.kind === "decision").map(event => event.order_id));
  const ended = new Set(visible.filter(event => ["arrival", "cancelled", "expired"].includes(event.kind)).map(event => event.order_id));
  const arrived = result.orders.filter(order => submitted.has(order.id) && !ended.has(order.id) &&
    !order.reason && !order.history.some(([time, state]) =>
      time < active.time_ms && ["expired", "cancelled"].includes(state)));
  const instrumentTicks = useMemo(() => events.filter(event => event.symbol === current &&
    ["trade", "quote"].includes(event.kind)), [events, current]);
  const tickCursor = instrumentTicks.findLastIndex(event => event.time_ms < (active?.time_ms ?? -1))
    + visible.filter(event => event.symbol === current && ["trade", "quote"].includes(event.kind) && event.time_ms === active?.time_ms).length;
  const price = useMemo(() => events.slice(0, step + 1).flatMap(event => {
    if (!["quote", "bar", "trade"].includes(event.kind)) return [];
    if (event.symbol !== current) return [];
    const cents = event.kind === "quote" && event.ask !== undefined && event.bid !== undefined
      ? (event.ask + event.bid) / 2 : event.close;
    return cents ? [{ time_ms: event.time_ms, value: cents / 100 }] : [];
  }), [events, current, step]);
  const filledByOrder = new Map<string, number>();
  for (const event of visible) if (event.kind === "fill" && event.order_id)
    filledByOrder.set(event.order_id, (filledByOrder.get(event.order_id) ?? 0) + (event.quantity ?? 0));
  const ordersById = new Map(result.orders.map(order => [order.id, order]));
  const recent = visible.map((event, position) => ({ event, position }))
    .filter(({ event }) => exchangeOnly ? event.kind === "fill" :
      eventFilter === "All events" || event.kind === eventFilter).slice(-24).reverse();
  const trades = visible.filter(event => event.kind === "trade" && event.symbol === current).slice(-24).reverse();
  return <>
    <section className="transport-panel">
      <div className="toolbar replay-transport">
        <button className="primary" onClick={() => setPlaying(true)} disabled={playing || step >= events.length - 1}>▶ Play</button>
        <button aria-label="Pause" onClick={() => setPlaying(false)} disabled={!playing}>Ⅱ</button>
        <button aria-label="Reset" onClick={() => { setPlaying(false); setStep(0); }}>↺</button>
        {!exchangeOnly && <button disabled={!step} onClick={() => { setPlaying(false); setStep(step - 1); }}>Previous</button>}
        <button disabled={step >= events.length - 1} onClick={() => { setPlaying(false); setStep(step + 1); }}>Step</button>
        <label>Speed<select value={speed} onChange={e => setSpeed(Number(e.target.value))}>
          {[1, 2, 4, 8].map(value => <option key={value} value={value}>{value}×</option>)}</select></label>
        <span className="sim-label">Sim time</span><output>{active ? timestamp(active.time_ms) : "No events"}</output>
        {exchangeOnly && marketTab !== "Price" && <TickClock tickIndex={tickCursor + 1} time={instrumentTicks[tickCursor]?.time_ms} />}
        {!exchangeOnly && <span className="event-count">{events.length ? step + 1 : 0} / {events.length} events</span>}
      </div>
      <input className="seek" aria-label="Replay timeline" type="range" min="0" max={Math.max(0, events.length - 1)} value={step}
        onChange={e => { setPlaying(false); setStep(Number(e.target.value)); }} />
    </section>
    {!exchangeOnly && <section className="replay-chart"><div className="panel-head"><h2>{current} market price</h2>
      <span aria-label="Visible market observations">{price.length.toLocaleString()} observations</span></div>
      <TickChart key={current} ticks={instrumentTicks} cursor={tickCursor} title={current + " replay market price"} height={310} animate={playing} /></section>}
    <div className="execution-grid">
      <div className="execution-column">
        <section className="book-panel">
          <div className="panel-head"><h2>Order Book <small>(Top of book)</small></h2>
            <select aria-label="Exchange instrument" value={current} onChange={e => { setSymbol(e.target.value); setLimit(undefined); }}>
              {symbols.map(value => <option key={value}>{value}</option>)}</select>
          </div>
          {bid !== undefined && ask !== undefined ? <>
            <table className="price-ladder" aria-label="Bid and ask price ladder">
              <thead><tr><th scope="col" aria-label="Bid liquidity">Bid Size</th><th scope="col">Bid Price</th>
                <th scope="col">Ask Price</th><th scope="col" aria-label="Ask liquidity">Ask Size</th></tr></thead>
              <tbody><tr key={quoteIndex} className="book-ripple" style={{ "--bid-heat": bidSize / maxDepth, "--ask-heat": askSize / maxDepth } as React.CSSProperties}><td>{bidSize}</td><td>{cash(bid)}</td><td>{cash(ask)}</td><td>{askSize}</td></tr></tbody>
            </table>
            <dl className="book-summary"><div><dt>Best Bid</dt><dd>{cash(bid)}</dd></div>
              <div><dt>Best Ask</dt><dd>{cash(ask)}</dd></div>
              <div><dt>Spread</dt><dd>{cash(spread!)} <small>({Math.round(spread! * 20_000 / (bid + ask))} bps)</small></dd></div></dl>
          </> : <p>No quote for this instrument at the selected event.</p>}
        </section>
        <section className="pending-panel"><div className="panel-head"><h2>Pending Arrivals</h2></div>
          {arrived.length ? <ul>{arrived.map(order => <li key={order.id}>{order.id} · {order.quantity} shares</li>)}</ul> :
            <p className="execution-empty">No pending arrivals</p>}
        </section>
      </div>
      <div className="execution-column">
        {exchangeOnly ? <section className="depth-panel">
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
            {runId && active && <div className="toolbar ticket-toolbar"><button aria-expanded={ticketOpen}
              onClick={() => { setPlaying(false); setTicketOpen(!ticketOpen); }}>{ticketOpen ? "Hide paper ticket" : "Open paper ticket"}</button></div>}
            {ticketOpen && runId && current && <PaperTicket key={`${runId}:${step}:${current}`}
              source={{ run_id: runId, event_index: step, symbol: current }} limit={limit} onLimit={setLimit} />}
          </>}
          {marketTab === "Trades" && (trades.length ? <EventTable events={trades} /> : <p className="execution-empty">No market trades yet.</p>)}
        </section> : <section className="event-inspector"><div className="panel-head"><h2>Selected Event</h2><span className="badge">{active ? label(active.kind) : "Unavailable"}</span></div>
          {active && <dl className="details">{Object.entries(active).filter(([, value]) => value !== undefined && value !== null)
            .map(([key, value]) => <div key={key}><dt>{label(key)}</dt><dd>{key === "time_ms" ? timestamp(Number(value)) : String(value)}</dd></div>)}</dl>}
        </section>}
        <section className="execution-history"><div className="panel-head"><h2>{exchangeOnly ? "Recent Fills" : "Event history"}</h2>
          {exchangeOnly ? <small>{active && `Selected event: ${label(active.kind)} · ${active.symbol ?? active.order_id ?? "System"}`}</small> :
            <select aria-label="Filter replay events" value={eventFilter} onChange={e => setEventFilter(e.target.value)}>
              {["All events", ...new Set(events.map(event => event.kind))].map(kind => <option key={kind} value={kind}>{label(kind)}</option>)}
            </select>}
        </div>
        <div className="table-scroll"><table><thead><tr><th>UTC</th><th>Event</th><th>Instrument / Order</th><th>Side</th><th>Qty</th><th>Price</th></tr></thead>
          <tbody>{recent.map(({ event, position }) => <tr key={position} className={position === step ? "selected-event-row" : undefined}>
            <td><button className="text-button" onClick={() => { setPlaying(false); setStep(position); }}>{new Date(event.time_ms).toISOString().slice(11, 23)}</button></td>
            <td>{label(event.kind)}</td><td>{event.order_id ?? event.symbol ?? "—"}</td>
            <td><span data-side={event.side}>{event.side ?? "—"}</span></td><td>{event.quantity ?? "—"}
              {event.kind === "fill" && event.order_id && ordersById.has(event.order_id) &&
                <FillMeter filled={filledByOrder.get(event.order_id) ?? 0} requested={ordersById.get(event.order_id)!.quantity} />}</td>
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
  const violations = result.events.filter(event => event.kind === "risk" || event.kind === "kill_switch");
  const limits = Object.entries(run.config).filter(([key]) => key.startsWith("max_") || ["daily_loss_bps", "drawdown_bps", "stale_ms"].includes(key));
  return <>
    <div className="panel-head"><h2>Risk policies</h2><div className="toolbar">
      <label>Replay stop time UTC<input type="datetime-local" step=".001" value={stopInput}
        onChange={event => setStopInput(event.target.value)} /></label>
      <button className="danger" disabled={!validStop} onClick={() => stop(stopTime)}>Emergency stop rerun</button></div></div>
    {!validStop && <p role="alert">Choose a stop time within the selected run.</p>}
    <p>The rerun blocks new orders and cancels open orders at the selected simulated time.</p>
    <div className="metrics risk-grid">{limits.map(([key, value]) => {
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
    <section><h2>Risk audit</h2><p>Reserved capital {cash(point.reserved_cents)} · Drawdown {percentage(point.drawdown)}</p>
      {violations.length ? <ul>{violations.map((event, index) => <li key={index}>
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
