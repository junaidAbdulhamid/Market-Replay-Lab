"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CandlestickSeries, ColorType, createChart, HistogramSeries, LineSeries, type UTCTimestamp } from "lightweight-charts";
import { cash, timestamp } from "./types";

export type MarketTick = { time_ms: number; close?: number; size?: number; kind: string; bid?: number; ask?: number };
type Frame = { time: UTCTimestamp; open: number; high: number; low: number; close: number; volume?: number; average?: number };

function recordFrames(ticks: MarketTick[]) {
  const frames: Frame[] = [];
  const closed: number[] = [];
  let last: Frame | undefined;
  for (const tick of ticks) {
    if (tick.kind !== "trade" || !tick.close || tick.close <= 0) continue;
    const close = tick.close / 100;
    const time = (Math.floor(tick.time_ms / 60_000) * 60) as UTCTimestamp;
    const same = last?.time === time ? last : undefined;
    if (last && !same) {
      closed.push(last.close);
      if (closed.length > 7) closed.shift();
    }
    const open = same?.open ?? close;
    const volume = tick.size !== undefined && (!same || same.volume !== undefined) ? (same?.volume ?? 0) + tick.size : undefined;
    const average = closed.length === 7 ? (closed.reduce((total, value) => total + value, close)) / 8 : undefined;
    last = { time, open, high: Math.max(same?.high ?? open, close), low: Math.min(same?.low ?? open, close), close, volume, average };
    frames.push(last);
  }
  return frames;
}

function setup(node: HTMLDivElement, height: number) {
  const chart = createChart(node, {
    autoSize: true, height,
    layout: { background: { type: ColorType.Solid, color: "#0e161e" }, textColor: "#a9bdcd" },
    grid: { vertLines: { color: "#1b2a36" }, horzLines: { color: "#1b2a36" } },
    timeScale: { timeVisible: true, secondsVisible: false, rightOffset: 3 },
  });
  const candles = chart.addSeries(CandlestickSeries, {
    upColor: "#43dda8", downColor: "#fc728a", borderVisible: false, wickUpColor: "#43dda8", wickDownColor: "#fc728a",
  });
  const average = chart.addSeries(LineSeries, { color: "#64cbfc", lineWidth: 2, priceLineVisible: false, lastValueVisible: false });
  const volume = chart.addSeries(HistogramSeries, { priceScaleId: "tick-volume", priceLineVisible: false, lastValueVisible: false });
  volume.priceScale().applyOptions({ scaleMargins: { top: .8, bottom: 0 }, visible: false });
  return { chart, candles, average, volume };
}

const volumePoint = (frame: Frame) => frame.volume === undefined ? { time: frame.time } :
  { time: frame.time, value: frame.volume, color: frame.close >= frame.open ? "#266d5d" : "#8c4056" };
const averagePoint = (frame: Frame) => frame.average === undefined ? { time: frame.time } :
  { time: frame.time, value: frame.average };

export function TickClock({ tickIndex, time }: { tickIndex: number; time?: number }) {
  return <div className="tick-clock" aria-label={time === undefined ? "Market clock awaiting first tick" : "Last market tick " + timestamp(time)}>
    <span className="tick-clock-face" aria-hidden="true"><i style={{ transform: `rotate(${tickIndex % 2 ? 22 : -22}deg)` }} /></span>
    <span><small>Market tick</small><strong>{time === undefined ? "—" : new Date(time).toISOString().slice(11, 23)}</strong></span>
  </div>;
}

export function TickChart({ ticks, cursor, title, height = 300, animate = false, levels = true, ticket }:
  { ticks: MarketTick[]; cursor: number; title: string; height?: number; animate?: boolean; levels?: boolean; ticket?: { limit?: number; setLimit: (value: number) => void } }) {
  const node = useRef<HTMLDivElement>(null);
  const view = useRef<ReturnType<typeof setup> | null>(null);
  const prior = useRef<{ ticks: MarketTick[]; frame: Frame; count: number } | null>(null);
  const [overlay, setOverlay] = useState<{ x?: number; y?: number; orderY?: number; cursor: number }>();
  const [dragging, setDragging] = useState(false);
  const timeline = useMemo(() => {
    const frames = recordFrames(ticks);
    let trades = 0;
    let quote: MarketTick | undefined;
    return { frames, points: ticks.map(tick => {
      if (tick.kind === "quote") quote = tick;
      if (tick.kind === "trade" && tick.close && tick.close > 0) trades++;
      return { tick, quote, trades };
    }) };
  }, [ticks]);
  const observed = timeline.points[cursor];
  const count = observed?.trades ?? 0;
  const latest = timeline.frames[count - 1];

  useEffect(() => {
    if (!node.current) return;
    const chart = setup(node.current, height);
    view.current = chart;
    prior.current = null;
    return () => { chart.chart.remove(); view.current = null; };
  }, [height]);

  useEffect(() => {
    const chart = view.current;
    if (!chart) return;
    const previous = prior.current;
    const write = (frame: Frame) => {
      chart.candles.update(frame);
      chart.average.update(averagePoint(frame));
      chart.volume.update(volumePoint(frame));
    };
    const append = latest && previous?.ticks === ticks && previous.count + 1 === count;
    if (!append) {
      if (!latest || previous?.ticks !== ticks || previous.count !== count) {
        const bars = [...new Map(timeline.frames.slice(0, count).map(frame => [frame.time, frame])).values()];
        chart.candles.setData(bars);
        chart.average.setData(bars.map(averagePoint));
        chart.volume.setData(bars.map(volumePoint));
        chart.chart.timeScale().fitContent();
      }
      prior.current = latest ? { ticks, frame: latest, count } : null;
      return;
    }

    write(previous.frame);
    prior.current = { ticks, frame: latest, count };
    if (previous.frame.time !== latest.time || !animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      write(latest);
      chart.chart.timeScale().scrollToRealTime();
      return;
    }
    const from = previous.frame;
    let raf: number;
    const started = performance.now();
    const ease = (now: number) => {
      const progress = Math.min(1, (now - started) / 120);
      const blend = (a: number, b: number) => a + (b - a) * (1 - (1 - progress) ** 2);
      write({ ...latest, close: blend(from.close, latest.close),
        high: blend(from.high, latest.high), low: blend(from.low, latest.low),
        volume: latest.volume === undefined || from.volume === undefined ? latest.volume : blend(from.volume, latest.volume),
        average: latest.average === undefined || from.average === undefined ? latest.average : blend(from.average, latest.average) });
      if (progress < 1) raf = requestAnimationFrame(ease);
    };
    raf = requestAnimationFrame(ease);
    return () => { cancelAnimationFrame(raf); if (view.current === chart) write(latest); };
  }, [count, latest, timeline, ticks, height, animate]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const chart = view.current;
      if (!chart) return;
      const tick = observed?.tick;
      const x = latest && tick?.kind === "trade" ? chart.chart.timeScale().timeToCoordinate(latest.time) : null;
      const y = x !== null && tick?.close ? chart.candles.priceToCoordinate(tick.close / 100) : null;
      const orderY = chart.candles.priceToCoordinate((ticket?.limit ?? observed?.quote?.ask ?? 0) / 100);
      setOverlay({ x: x ?? undefined, y: y ?? undefined, orderY: orderY ?? undefined, cursor });
    });
    return () => cancelAnimationFrame(frame);
  }, [cursor, latest, observed, ticket?.limit]);

  const last = latest;
  const quote = observed?.quote;
  const reference = last ? last.close * 100 : quote && quote.bid !== undefined && quote.ask !== undefined ? (quote.bid + quote.ask) / 2 : undefined;
  const pulse = timeline.frames.slice(Math.max(0, count - 8), count);
  const change = pulse.length > 1 ? pulse.slice(1).reduce((sum, frame, index) =>
    sum + Math.abs(frame.close / pulse[index].close - 1), 0) / (pulse.length - 1) : 0;
  const print = observed?.tick.kind === "trade" ? observed.tick : undefined;
  const side = print?.close === undefined ? "unknown" : quote?.ask && print.close >= quote.ask ? "buy" :
    quote?.bid && print.close <= quote.bid ? "sell" : "unknown";
  const printSize = Math.min(52, 8 + Math.sqrt(print?.size ?? 0) * 3);
  const bookLevels = levels ? [["Bid liquidity", quote?.bid], ["Ask liquidity", quote?.ask]] as const : [];
  return <div className="tick-module" data-tempo={change >= .003 ? "active" : "quiet"}>
    <div className="tick-module-head">
      <div className="tick-legend"><span>1 min trades</span><span>SMA 8</span><span>Volume</span></div>
      <TickClock tickIndex={Math.max(0, cursor + 1)} time={observed?.tick.time_ms} />
    </div>
    {last && <div className="tick-ohlc" aria-label="Current candle">
      <span>O <strong>{cash(last.open * 100)}</strong></span><span>H <strong>{cash(last.high * 100)}</strong></span>
      <span>L <strong>{cash(last.low * 100)}</strong></span><span>C <strong>{cash(last.close * 100)}</strong></span>
      <span>Vol <strong>{last.volume?.toLocaleString() ?? "—"}</strong></span>
      {last.average !== undefined && <span>SMA <strong>{cash(last.average * 100)}</strong></span>}
    </div>}
    <div className="tick-plot">
      <div ref={node} role="img" aria-label={title} style={{ height }} />
      {print && overlay?.cursor === cursor && overlay.x !== undefined && overlay.y !== undefined && <i
        key={cursor} className="trade-bubble" data-side={side} title="Trade print · side inferred from recorded quote"
        style={{ left: overlay.x, top: overlay.y, width: printSize, height: printSize }} />}
      {ticket && last && <button type="button" className="chart-limit-line" data-dragging={dragging}
        style={{ top: Math.min(height - 14, Math.max(14, overlay?.orderY ?? height / 2)) }}
        aria-label="Drag paper buy limit" onPointerDown={event => {
          event.currentTarget.setPointerCapture(event.pointerId);
          setDragging(true);
        }} onPointerUp={() => setDragging(false)} onPointerCancel={() => setDragging(false)}
        onPointerMove={event => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId) || !node.current) return;
          const price = view.current?.candles.coordinateToPrice(event.clientY - node.current.getBoundingClientRect().top);
          if (price != null && price > 0) ticket.setLimit(Math.round(price * 100));
        }} onKeyDown={event => {
          if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
          event.preventDefault();
          ticket.setLimit(Math.max(1, (ticket.limit ?? quote?.ask ?? Math.round(last.close * 100)) + (event.key === "ArrowUp" ? 1 : -1)));
        }}><span>Limit {cash(ticket.limit ?? quote?.ask ?? Math.round(last.close * 100))}</span></button>}
    </div>
    {!last && <p className="tick-empty">Waiting for the first recorded trade.</p>}
    {bookLevels.some(([, level]) => level) && <div className="tick-levels">
      {bookLevels.map(([name, level]) => {
        if (!level || reference === undefined) return null;
        const distance = Math.abs(level - reference) / reference * 10_000;
        const intensity = Math.max(0, 1 - distance / 30);
        return <div key={name} data-level={name}><i style={{ opacity: intensity }} />
          <span>{name}</span><strong>{cash(level)}</strong><small>{distance.toFixed(1)} bps away</small></div>;
      })}
    </div>}
  </div>;
}
