"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { api, cash } from "./types";

type Source = { symbol: string; run_id?: string; event_index?: number; dataset_id?: string; start_ms?: number; end_ms?: number };
type Quote = { bid: number; ask: number; ask_size: number; fee_cents: number; slippage_cents: number;
  requested?: number; filled?: number; price_cents?: number | null; fees_cents?: number };

export function FillMeter({ filled, requested }: { filled: number; requested: number }) {
  const ratio = requested > 0 ? filled / requested : 0;
  return <span className="fill-meter" role="progressbar" aria-label="Order filled" aria-valuemin={0}
    aria-valuemax={requested || 1} aria-valuenow={filled}>
    {Array.from({ length: 8 }, (_, index) => <i key={index}><b style={{ scale: `${Math.max(0, Math.min(1, ratio * 8 - index))} 1` }} /></i>)}
  </span>;
}

export function RollingValue({ value }: { value: string }) {
  return <span className="rolling-value" aria-label={value}>
    {Array.from(value, (char, index) => <span className="rolling-cell" key={index} aria-hidden="true">
      <span key={char} className={/\d/.test(char) ? "rolling-digit" : undefined}>{char}</span>
    </span>)}
  </span>;
}

export function DepthCurve({ bidSize, askSize }: { bidSize: number; askSize: number }) {
  const cap = Math.max(1, bidSize, askSize);
  return <svg className="depth-curve" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
    <path className="book-bid" d="M0 0 H187 V120 H0 Z" style={{ scale: `1 ${bidSize / cap}` }} />
    <path className="book-ask" d="M213 120 V0 H400 V120 Z" style={{ scale: `1 ${askSize / cap}` }} />
  </svg>;
}

export function PaperTicket({ source, limit, onLimit }: { source: Source; limit: number | undefined; onLimit: (value: number) => void }) {
  const key = JSON.stringify(source);
  const [quote, setQuote] = useState<{ key: string; value: Quote }>();
  const [quantity, setQuantity] = useState(10);
  const [result, setResult] = useState<Quote>();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [position, setPosition] = useState(0);
  const [confirm, setConfirm] = useState(false);
  const active = quote?.key === key ? quote.value : undefined;
  const mounted = useRef(true);
  const slideStart = useRef<number | null>(null);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);
  useEffect(() => {
    let alive = true;
    setError("");
    setResult(undefined);
    api<Quote>("paper-ticket", JSON.parse(key)).then(value => {
      if (alive) setQuote({ key, value });
    }).catch(failure => { if (alive) setError(failure.message); });
    return () => { alive = false; };
  }, [key]);
  const price = limit ?? (active ? active.ask + active.slippage_cents : undefined);
  const valid = Boolean(active && Number.isInteger(quantity) && quantity >= 1 && quantity <= 100000 &&
    price && price <= 100_000_000);
  const fillPrice = active ? active.ask + active.slippage_cents : 0;
  const expected = valid && price! >= fillPrice ? Math.min(quantity, active!.ask_size) : 0;
  const cashImpact = active ? expected * (fillPrice + active.fee_cents) : 0;
  const pnl = active ? expected * ((active.ask + active.bid) / 2 - fillPrice - active.fee_cents) : 0;

  async function execute() {
    if (!valid || pending) return;
    setPending(true);
    setConfirm(false);
    setError("");
    setResult(undefined);
    try {
      const receipt = await api<Quote>("paper-ticket", { ...source, quantity, limit_cents: price });
      if (!mounted.current) return;
      setResult(receipt);
      try { if (receipt.filled) navigator.vibrate?.(receipt.filled < quantity ? [15, 22, 15] : 15); } catch { /* Haptics are optional. */ }
    } catch (failure) {
      if (mounted.current) setError((failure as Error).message);
    } finally {
      if (mounted.current) setPending(false);
    }
  }

  function slide(event: PointerEvent<HTMLButtonElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition(Math.max(0, Math.min(1, (event.clientX - rect.left - 20) / Math.max(1, rect.width - 40))));
  }
  return <section className="paper-ticket">
    <div className="panel-head"><h2>Paper buy ticket</h2><small>{source.symbol} · Immediate or cancel</small></div>
    <div className="ticket-inputs">
      <label>Shares<input type="number" min={1} max={100000} value={Number.isNaN(quantity) ? "" : quantity}
        onChange={event => { setResult(undefined); setQuantity(event.target.valueAsNumber); }} /></label>
      <label>Limit (USD)<input type="number" min=".01" max="1000000" step=".01" value={price === undefined ? "" : price / 100}
        onChange={event => { if (Number.isFinite(event.target.valueAsNumber) && event.target.valueAsNumber > 0) onLimit(Math.round(event.target.valueAsNumber * 100)); }} /></label>
    </div>
    <dl className="details"><dt>Estimated fill</dt><dd>{active ? `${expected} shares` : "—"}</dd>
      <dt>Est. cash impact</dt><dd>{active ? cash(-cashImpact) : "—"}</dd>
      <dt>Est. mark P&amp;L</dt><dd>{active ? cash(pnl) : "—"}</dd>
      <dt>Margin / liquidation</dt><dd>Cash-only</dd></dl>
    <button className="ticket-slide" disabled={!valid || pending} aria-label="Review paper execution"
      onClick={event => { if (event.detail === 0) setConfirm(true); }}
      onPointerDown={event => { const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX > rect.left + 44) return;
        slideStart.current = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId); setPosition(0); }}
      onPointerMove={slide}
      onPointerUp={event => {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
        event.currentTarget.releasePointerCapture(event.pointerId);
        const box = event.currentTarget.getBoundingClientRect();
        setPosition(0);
        if (slideStart.current !== null && event.clientX - slideStart.current >= box.width * .65 &&
            event.clientX >= box.right - 44) void execute();
        slideStart.current = null;
      }} onPointerCancel={() => { slideStart.current = null; setPosition(0); }}>
      <span className="slide-track" style={{ width: `${position * 100}%` }} /><span className="slide-handle" style={{ left: `calc(${position * 100}% - ${position * 32}px)` }}>›</span>
      <span>{pending ? "Simulating…" : result?.filled ? "✓ Simulated fill" : "Slide to simulate"}</span>
    </button>
    {confirm && <div className="toolbar"><button onClick={execute} disabled={!valid || pending}>Confirm paper order</button>
      <button onClick={() => setConfirm(false)}>Cancel</button></div>}
    {error && <p role="alert">{error}</p>}
    {result && <div className="ticket-receipt" role="status"><strong>{result.filled} / {result.requested} filled</strong>
      {result.price_cents != null && <span> · {cash(result.price_cents)} · Fees {cash(result.fees_cents ?? 0)}</span>}
      <FillMeter filled={result.filled ?? 0} requested={result.requested ?? 0} />
    </div>}
    <small>Isolated simulation. The selected run and portfolio are unchanged.</small>
  </section>;
}
