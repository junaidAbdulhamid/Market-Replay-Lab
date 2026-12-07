"use client";

import { useEffect, useRef } from "react";
import { CandlestickSeries, ColorType, createChart, HistogramSeries, LineSeries, type UTCTimestamp } from "lightweight-charts";
import type { Market, Point } from "./types";

const seconds = (time: number) => Math.floor(time / 1000) as UTCTimestamp;
const colors = ["#53a8fc", "#c394ff", "#eab66d"];

export function Chart({ bars, curves, samples, height = 280, title }: {
  bars?: Market[]; curves?: { name: string; points: Point[]; value: (point: Point) => number | null }[];
  samples?: { time_ms: number; value: number }[]; height?: number; title: string;
}) {
  const node = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!node.current) return;
    const chart = createChart(node.current, {
      autoSize: true, height,
      layout: { background: { type: ColorType.Solid, color: "#111722" }, textColor: "#94a3b8", attributionLogo: true },
      grid: { vertLines: { color: "#1c2736" }, horzLines: { color: "#1c2736" } },
      rightPriceScale: { borderColor: "#263142" },
      timeScale: { timeVisible: true, secondsVisible: false, borderColor: "#263142" },
    });
    if (bars?.length) {
      const points = [...new Map(bars.map(bar => [seconds(bar.time_ms), bar])).values()];
      const candles = chart.addSeries(CandlestickSeries, {
        upColor: "#34d399", downColor: "#fb7185", borderVisible: false,
        wickUpColor: "#34d399", wickDownColor: "#fb7185",
      });
      candles.setData(points.map(bar => ({ time: seconds(bar.time_ms), open: bar.open / 100,
        high: bar.high / 100, low: bar.low / 100, close: bar.close / 100 })));
      const volume = chart.addSeries(HistogramSeries, { priceScaleId: "", priceFormat: { type: "volume" } });
      volume.priceScale().applyOptions({ scaleMargins: { top: 0.78, bottom: 0 } });
      volume.setData(points.map(bar => ({ time: seconds(bar.time_ms), value: bar.size,
        color: bar.close >= bar.open ? "#245c54" : "#713a4d" })));
    }
    if (samples?.length) {
      const line = chart.addSeries(LineSeries, { color: colors[0], lineWidth: 2, title: "Price" });
      line.setData([...new Map(samples.map(sample => {
        const time = seconds(sample.time_ms);
        return [time, { time, value: sample.value }];
      })).values()]);
    }
    curves?.forEach((curve, index) => {
      const series = chart.addSeries(LineSeries, { color: colors[index], title: curve.name, lineWidth: 2 });
      const values = curve.points.flatMap(point => {
        const value = curve.value(point);
        return value === null ? [] : [{ time: seconds(point.time_ms), value }];
      });
      series.setData([...new Map(values.map(value => [value.time, value])).values()]);
    });
    chart.timeScale().fitContent();
    return () => chart.remove();
  }, [bars, curves, height, samples]);
  return <div ref={node} role="img" aria-label={title} style={{ height }} />;
}
