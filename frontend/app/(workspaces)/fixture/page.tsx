"use client";

import { useState, type FormEvent } from "react";
import { TickClock } from "../../components/tick-chart";

type ReplayEvent = {
  time_ms: number;
  kind: string;
  quantity?: number;
  size?: number;
  price_cents?: number;
};

type Run = {
  filled: number;
  unfilled: number;
  cost_cents: number;
  history: ReplayEvent[];
};

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function Home() {
  const [evidence, setEvidence] = useState<{ first_order: string | null; arrival_quotes: ReplayEvent[] } | null>(null);
  const [runs, setRuns] = useState<Run[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [step, setStep] = useState(0);
  const timeline = [...new Set(runs.flatMap(run => run.history.map(event => event.time_ms)))].sort((a, b) => a - b);
  const time = timeline[step];
  const observedQuotes = runs[0]?.history.filter(event => event.kind === "quote" && event.time_ms <= time) ?? [];

  async function compare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const quantity = Number(form.get("quantity"));
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/lab/fixture/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity, a_ms: Number(form.get("a")), b_ms: Number(form.get("b")) }),
      });
      if (!response.ok) throw new Error("Replay failed. Check the inputs and API connection.");
      const result = await response.json();
      setRuns(result.runs);
      setEvidence(result);
      setStep(0);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Replay failed.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
        <link rel="stylesheet" href="/workbench.css" />
        <header className="masthead">
          <strong><svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M3 20 9 9l5 8 5-11 6 5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>Market Replay Lab</strong>
          <span className="paper-mode">PAPER MODE</span>
        </header>
    <main>
      <h1>Replay Lab</h1>
      <p>Synthetic market · SIM · Buy limit at $50.00</p>
      <form onSubmit={compare}>
        <label>Shares<input name="quantity" type="number" min="1" defaultValue="100" required /></label>
        <label>Run A latency (ms)<input name="a" type="number" min="0" defaultValue="0" required /></label>
        <label>Run B latency (ms)<input name="b" type="number" min="0" defaultValue="250" required /></label>
        <button disabled={pending}>{pending ? "Running…" : "Compare runs"}</button>
      </form>
      {error && <p role="alert">{error}</p>}
      {runs.length > 0 && <>
        {evidence?.first_order && <section aria-label="Divergence evidence">
          <h2>First divergent order · {evidence.first_order}</h2>
          <p>Run A arrived against the {evidence.arrival_quotes[0].time_ms} ms quote with {evidence.arrival_quotes[0].size} shares.
            Run B arrived against the {evidence.arrival_quotes[1].time_ms} ms quote with {evidence.arrival_quotes[1].size} shares.</p>
        </section>}
        <div className="transport">
          <button onClick={() => setStep(0)}>Reset</button>
          <button onClick={() => setStep(step - 1)} disabled={step === 0}>Previous</button>
          <button onClick={() => setStep(step + 1)} disabled={step === timeline.length - 1}>Step</button>
          <output>{time} ms</output>
          <TickClock tickIndex={observedQuotes.length} time={observedQuotes.at(-1)?.time_ms} />
        </div>
        <div className="runs">
          {runs.map((run, index) => {
            const visible = run.history.filter(event => event.time_ms <= time);
            const quote = visible.findLast(event => event.kind === "quote");
            return <section key={index}>
              <h2>Run {index === 0 ? "A" : "B"}</h2>
              <p>{run.filled} filled · {run.unfilled} unfilled · {money.format(run.cost_cents / 100)}</p>
              {quote && <p>Quoted ask {money.format((quote.price_cents ?? 0) / 100)} × {quote.size}</p>}
              <table>
                <thead><tr><th>Time</th><th>Event</th><th>Shares</th></tr></thead>
                <tbody>{visible.map((event, row) => <tr key={row}>
                  <td>{event.time_ms} ms</td><td>{event.kind}</td><td>{event.quantity ?? event.size}</td>
                </tr>)}</tbody>
              </table>
            </section>;
          })}
        </div>
      </>}
    </main>
    </>
  );
}
