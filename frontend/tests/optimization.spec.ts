import { expect, test } from "@playwright/test";
import { seed, signUp } from "./support";

test.skip(!process.env.MARKET_REPLAY_TEST_OPTIMIZATION, "Requires a running Temporal and Ray optimization worker");

test("runs a real study, shows fold scores and evaluates the winner on a reserved holdout", async ({ page }) => {
  test.setTimeout(120_000);
  const request = page.request;
  const email = await signUp(page);
  const datasetId = seed(email);
  const datasets = await (await request.get("/api/lab/datasets")).json();
  const dataset = datasets.find((item: { id: string }) => item.id === datasetId);
  const base = await (await request.post("/api/lab/backtests", { data: {
    dataset_id: dataset.id, symbols: ["DEMO"], start_ms: dataset.start_ms, end_ms: dataset.end_ms,
    strategy: "moving_average", short: 3, long: 8, capital_cents: 10_000_000 + Date.now() % 10_000_000,
  } })).json();
  await expect.poll(async () => (await (await request.get("/api/lab/backtests/" + base.id)).json()).status).toBe("completed");
  await page.goto("/optimization");
  await page.getByLabel("Base backtest").selectOption(base.id);
  await page.getByLabel("Quantity", { exact: true }).fill("5, 10, 15");
  await page.getByRole("button", { name: "Start study" }).click();
  await expect(page.getByRole("heading", { name: "Final holdout" })).toBeVisible({ timeout: 60_000 });
  await expect(page.getByRole("img", { name: "Objective scores and best result by trial" })).toBeVisible();
  await expect(page.getByRole("img", { name: "Validation score by chronological fold" })).toBeVisible();
  await page.getByRole("radio", { name: "Completion time" }).check();
  await page.getByRole("button", { name: "Trial 1", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Trial 1 · Validation folds" })).toBeVisible();
  const identifier = await page.getByRole("combobox", { name: "Study", exact: true }).inputValue();
  const study = await (await request.get("/api/lab/optimization/" + identifier)).json();
  expect(study.trials).toHaveLength(3);
  for (const trial of study.trials) {
    expect(trial.result.folds).toHaveLength(3);
    expect(trial.result.folds[2].end_ms).toBeLessThan(study.summary.windows.holdout[0]);
  }
  async function benchmark(workers: number) {
    const response = await request.post("/api/lab/optimization", { data: { ...study.config, seed: 103, workers } });
    expect(response.status()).toBe(202);
    const { id } = await response.json();
    await expect.poll(async () => (await (await request.get("/api/lab/optimization/" + id)).json()).status,
      { timeout: 45_000 }).toBe("completed");
    return (await request.get("/api/lab/optimization/" + id)).json();
  }
  const serial = await benchmark(1);
  const parallel = await benchmark(2);
  expect(serial.trials.map((trial: { result: { score: number } }) => trial.result.score)).toEqual(
    parallel.trials.map((trial: { result: { score: number } }) => trial.result.score));
  console.log("Warm comparison", {
    serial_ms: Date.parse(serial.completed_at) - Date.parse(serial.started_at),
    parallel_ms: Date.parse(parallel.completed_at) - Date.parse(parallel.started_at),
    serial_cpu_ms: serial.summary.trial_cpu_ms, parallel_cpu_ms: parallel.summary.trial_cpu_ms,
  });
  const bayesian = await request.post("/api/lab/optimization", { data: {
    ...study.config, search: "bayesian", trials: 6, workers: 2, seed: 71,
  } });
  expect(bayesian.status()).toBe(202);
  const bayesianId = (await bayesian.json()).id;
  await expect.poll(async () => (await (await request.get("/api/lab/optimization/" + bayesianId)).json()).status,
    { timeout: 45_000 }).toBe("completed");
  const repeated = await request.post("/api/lab/optimization", { data: { ...study.config, search: "bayesian", trials: 6, workers: 2, seed: 71 } });
  expect((await repeated.json()).id).toBe(bayesianId);
  const stoppable = await request.post("/api/lab/optimization", { data: { ...study.config, search: "bayesian", trials: 48, seed: 81 } });
  expect(stoppable.status()).toBe(202);
  const cancelId = (await stoppable.json()).id;
  const cancelled = await request.post("/api/lab/optimization/" + cancelId + "/cancel", { data: {} });
  expect((await cancelled.json()).status).toBe("cancelled");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: test.info().outputPath("strategy-optimization.png"), fullPage: true });
});
