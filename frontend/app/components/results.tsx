"use client";

import { useEffect, useMemo, useState } from "react";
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
          <span>{index < buckets.length ? "< " + percentage(buckets[index]) : "≥ 5%"}</span>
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

export function Orders({ result, onReplay }: { result: Result; onReplay: (time: number) => void }) {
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
          <td>{order.side}</td><td>{order.quantity}</td><td>{order.fills.reduce((sum, fill) => sum + fill.quantity, 0)}</td>
          <td>{order.limit_cents ? cash(order.limit_cents) : "—"}</td><td>{label(order.status)}</td></tr>)}</tbody></table></div> : <p>No matching orders.</p>}
    </section>
    <section><h2>Order lifecycle</h2>
      {selected ? <><p>{selected.id} · {selected.symbol} · {selected.side}</p>
        {selected.reason && <p className="notice">{selected.reason}</p>}
        <ul>{selected.history.map(([time, state], index) => <li key={index}>
          <button className="text-button" onClick={() => onReplay(time)}>{timestamp(time)}</button> {label(state)}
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
  const curves = useMemo(() => [{ name: "Equity", points: result.curve,
    value: (point: Result["curve"][number]) => point.equity_cents / 100 }], [result.curve]);
  const marks = Object.entries(result.positions);
  const transactions = result.orders.flatMap(order => order.fills.map(fill => ({ ...fill, symbol: order.symbol, side: order.side })))
    .filter(fill => !symbol || fill.symbol === symbol).sort((a, b) => a.time_ms - b.time_ms);
  return <>
    <div className="metrics">{Object.entries(latest).filter(([key]) => key.endsWith("_cents")).map(([key, value]) =>
      <section key={key}><small>{label(key.replace("_cents", ""))}</small><strong>{cash(value as number)}</strong></section>)}</div>
    <div className="split wide-first"><section><h2>Portfolio equity</h2><Chart curves={curves} title="Portfolio equity" /></section>
      <section><h2>Allocation</h2><dl className="details"><dt>Cash</dt><dd>{percentage(latest.cash_cents / latest.equity_cents)}</dd>
        {marks.filter(([, position]) => position.quantity).map(([item, position]) =>
          <div key={item}><dt>{item}</dt><dd>{percentage(position.quantity * position.mark_cents / latest.equity_cents)}</dd></div>)}</dl></section></div>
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
          event.kind === "fill" ? `${event.quantity} @ ${cash(event.price_cents!)}` : event.quantity ?? "—")}</td></tr>)}</tbody></table></div>;
}

export function ReplayView({ result, initialTime, exchangeOnly = false }: { result: Result; initialTime?: number; exchangeOnly?: boolean }) {
  const events = result.events;
  const index = initialTime === undefined ? 0 : events.findIndex(event => event.time_ms >= initialTime);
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
  const depth = Math.max(1, available("ask"), available("bid"));
  const levels = quote && quote.ask !== undefined && quote.bid !== undefined
    ? [...new Set([quote.ask, quote.bid])] : [];
  const arrived = result.orders.filter(order => order.submitted_ms <= (active?.time_ms ?? 0) &&
    !order.history.some(([time, state]) => state === "working" && time <= active.time_ms) &&
    !order.reason && !order.history.some(([time, state]) => ["expired", "cancelled"].includes(state) && time <= active.time_ms));
  const price = useMemo(() => events.filter(event => event.kind === "quote" || event.kind === "bar" || event.kind === "trade").flatMap(event => {
    if (event.symbol !== current) return [];
    const cents = event.kind === "quote" && event.ask !== undefined && event.bid !== undefined
      ? (event.ask + event.bid) / 2 : event.close;
    return cents ? [{ time_ms: event.time_ms, value: cents / 100 }] : [];
  }), [events, current]);
  return <>
    {!exchangeOnly && <section><h2>{current} market price</h2><Chart samples={price} title={current + " replay market price"} cursorMs={active?.time_ms} height={310} /></section>}
    <div className="toolbar">
      <button onClick={() => setPlaying(!playing)} disabled={step >= events.length - 1}>{playing && step < events.length - 1 ? "Pause" : "Play"}</button>
      <button onClick={() => { setPlaying(false); setStep(0); }}>Reset</button>
      <button disabled={step <= 0} onClick={() => setStep(step - 1)}>Previous</button>
      <button disabled={step >= events.length - 1} onClick={() => setStep(step + 1)}>Step</button>
      <label>Speed<select value={speed} onChange={e => setSpeed(Number(e.target.value))}>
        {[1, 2, 4, 8].map(value => <option key={value} value={value}>{value}×</option>)}</select></label>
      <output>{active ? timestamp(active.time_ms) : "No events"}</output>
    </div>
    <input className="seek" aria-label="Replay timeline" type="range" min="0" max={Math.max(0, events.length - 1)} value={step}
      onChange={e => { setPlaying(false); setStep(Number(e.target.value)); }} />
    <div className="split">
      <section><div className="panel-head"><h2>Top of book</h2><select aria-label="Exchange instrument" value={current} onChange={e => setSymbol(e.target.value)}>
        {symbols.map(value => <option key={value}>{value}</option>)}</select></div>
        {levels.length ? <table className="price-ladder" aria-label="Bid and ask price ladder">
          <thead><tr><th scope="col">Bid liquidity</th><th scope="col">Price</th><th scope="col">Ask liquidity</th></tr></thead>
          <tbody>{levels.map(price => <tr key={price}>
            <td>{price === quote.bid && <div className="depth-bid"><meter aria-label="Bid shares" value={available("bid")} max={depth} /><strong>{available("bid")}</strong></div>}</td>
            <th scope="row">{cash(price)}</th>
            <td>{price === quote.ask && <div className="depth-ask"><strong>{available("ask")}</strong><meter aria-label="Ask shares" value={available("ask")} max={depth} /></div>}</td>
          </tr>)}</tbody>
        </table> : <p>No quote for this instrument at the selected event.</p>}
        <h3>Pending arrivals</h3>{arrived.length ? <ul>{arrived.map(order => <li key={order.id}>{order.id} · {order.quantity} shares</li>)}</ul> : <p>No pending arrivals.</p>}
      </section>
      <section><h2>{exchangeOnly ? "Recent fills" : "Event history"}</h2>
        {active && <p>Selected event · {label(active.kind)} · {active.order_id ?? active.symbol ?? "System"}</p>}
        <EventTable events={events.slice(0, step + 1).filter(event => !exchangeOnly || event.kind === "fill").slice(-20).reverse()} />
      </section>
    </div>
  </>;
}

export function RiskView({ run, onReplay, stop }: { run: Run; onReplay: (time: number) => void; stop: (time: number) => void }) {
  const result = run.result!;
  const point = result.curve.at(-1)!;
  const [stopTime, setStopTime] = useState(point.time_ms);
  const violations = result.events.filter(event => event.kind === "risk" || event.kind === "kill_switch");
  const limits = Object.entries(run.config).filter(([key]) => key.startsWith("max_") || ["daily_loss_bps", "drawdown_bps", "stale_ms"].includes(key));
  return <>
    <div className="panel-head"><h2>Risk policies</h2><div className="toolbar">
      <label>Replay stop time UTC<input type="datetime-local" value={new Date(stopTime).toISOString().slice(0, 16)}
        onChange={event => { if (event.target.value) setStopTime(new Date(event.target.value + "Z").getTime()); }} /></label>
      <button className="danger" onClick={() => stop(Math.max(run.config.start_ms, Math.min(stopTime, run.config.end_ms)))}>Emergency stop rerun</button></div></div>
    <p>The rerun blocks new orders and cancels open orders at the selected simulated time.</p>
    <div className="metrics risk-grid">{limits.map(([key, value]) => {
      const observed = result.risk?.[key];
      const limit = Number(value);
      const format = (amount: number) => key.endsWith("_cents") ? cash(amount) :
        key.endsWith("_bps") ? percentage(amount / 10000) :
          amount.toLocaleString() + (key.endsWith("_ms") ? " ms" : "");
      return <section key={key}><small>{label(key)}</small><strong>{format(limit)}</strong>
        <small>{observed === undefined ? "Peak unavailable" : `Peak observed · ${format(observed)}`}</small>
        {observed !== undefined && <><meter aria-label={label(key) + " utilization"} value={Math.min(observed, limit)} max={limit} />
          <small>{observed > limit ? "Limit exceeded" : "Within configured limit"}</small></>}
      </section>;
    })}</div>
    <section><h2>Risk audit</h2><p>Reserved capital {cash(point.reserved_cents)} · Drawdown {percentage(point.drawdown)}</p>
      {violations.length ? <ul>{violations.map((event, index) => <li key={index}>
        <button className="text-button" onClick={() => onReplay(event.time_ms)}>{timestamp(event.time_ms)}</button> {event.order_id} · {event.reason}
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
