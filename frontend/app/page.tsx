"use client";

import { useState, type FormEvent } from "react";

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
  const [runs, setRuns] = useState<Run[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [step, setStep] = useState(0);
  const timeline = [...new Set(runs.flatMap(run => run.history.map(event => event.time_ms)))].sort((a, b) => a - b);
  const time = timeline[step];

  async function compare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const quantity = Number(form.get("quantity"));
    setPending(true);
    setError("");
    try {
      const results = await Promise.all(["a", "b"].map(async (id) => {
        const response = await fetch("/api/fixture", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ quantity, latency_ms: Number(form.get(id)) }),
        });
        if (!response.ok) throw new Error("Replay failed. Check the inputs and API connection.");
        return await response.json() as Run;
      }));
      setRuns(results);
      setStep(0);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Replay failed.");
    } finally {
      setPending(false);
    }
  }

  return (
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
        <div className="transport">
          <button onClick={() => setStep(0)}>Reset</button>
          <button onClick={() => setStep(step - 1)} disabled={step === 0}>Previous</button>
          <button onClick={() => setStep(step + 1)} disabled={step === timeline.length - 1}>Step</button>
          <output>{time} ms</output>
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
  );
}
