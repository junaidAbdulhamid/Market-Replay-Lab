import { expect, test } from "@playwright/test";

test("synthetic demo highlights the quote behind the first divergent order", async ({ page }) => {
  await page.goto("/fixture");
  await page.getByRole("button", { name: "Compare runs" }).click();
  await expect(page.getByText("100 filled · 0 unfilled · $5,000.00")).toBeVisible();
  await expect(page.getByText("40 filled · 60 unfilled · $2,000.00")).toBeVisible();
  await expect(page.getByLabel("Divergence evidence")).toContainText("100 ms quote with 40 shares");
  await page.getByRole("button", { name: "Step", exact: true }).click();
  await expect(page.locator("output")).toHaveText("100 ms");
});

test("browse, configure, execute, inspect, and compare persisted results", async ({ page }) => {
  const errors: string[] = [];
  const capital = String(10_000_000 + Date.now() % 10_000_000);
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/marketdata");
  await expect(page.getByRole("heading", { name: "Market Data Explorer" })).toBeVisible();
  await expect(page.getByRole("img", { name: "DEMO candle and volume chart" })).toBeVisible();
  await page.getByRole("button", { name: "SIM", exact: true }).click();
  await expect(page.getByRole("img", { name: "SIM candle and volume chart" })).toBeVisible();
  await page.getByRole("button", { name: "Strategy Studio" }).click();
  await page.getByRole("button", { name: "Moving-average crossover" }).click();
  await page.getByLabel("quantity", { exact: true }).fill("12");
  await page.getByRole("button", { name: "Configure backtest" }).click();
  await page.getByRole("combobox", { name: "Benchmark", exact: true }).selectOption("SIM");
  await page.getByLabel("Capital (cents)").fill(capital);
  await page.getByRole("button", { name: "Run backtest", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Equity and benchmark" })).toBeVisible({ timeout: 20_000 });
  const first = await page.getByLabel("Selected run").inputValue();

  await page.getByRole("navigation").getByRole("button", { name: "Orders" }).click();
  const order = page.getByRole("table").getByRole("button").first();
  await order.click();
  await expect(page.getByRole("heading", { name: "Order lifecycle" })).toBeVisible();
  await page.getByRole("button", { name: /2025-/ }).first().click();
  await expect(page.getByRole("slider", { name: "Replay timeline" })).toBeVisible();
  await page.getByRole("button", { name: "Portfolio", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Positions" })).toBeVisible();

  await page.getByRole("button", { name: "Backtesting", exact: true }).click();
  await page.getByRole("combobox", { name: "Benchmark", exact: true }).selectOption("SIM");
  await page.getByLabel("Capital (cents)").fill(capital);
  await page.getByLabel("Latency (ms)", { exact: true }).fill("250");
  await page.getByRole("button", { name: "Run backtest", exact: true }).click();
  await expect.poll(() => page.getByLabel("Selected run").inputValue()).not.toBe(first);
  await expect(page.getByRole("heading", { name: "Equity and benchmark" })).toBeVisible({ timeout: 20_000 });
  const second = await page.getByLabel("Selected run").inputValue();
  await page.getByRole("button", { name: "Experiments" }).click();
  await page.getByRole("combobox", { name: "Run A", exact: true }).selectOption(first);
  await page.getByRole("combobox", { name: "Run B", exact: true }).selectOption(second);
  await page.getByRole("button", { name: "Compare completed runs" }).click();
  await page.getByRole("button", { name: "Inspect divergence evidence" }).click();
  await expect(page.getByRole("heading", { name: "Run A evidence" })).toBeVisible();
  await page.getByLabel("New Run A latency (ms)").fill("400");
  await page.getByRole("button", { name: "Run controlled experiment" }).click();
  await expect(page.getByRole("heading", { name: "Backtesting Lab" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Equity and benchmark" })).toBeVisible({ timeout: 20_000 });
  await page.getByRole("button", { name: "Risk Center" }).click();
  await expect(page.getByRole("heading", { name: "Risk audit" })).toBeVisible();
  await page.getByRole("button", { name: "Emergency stop rerun" }).click();
  await expect(page.getByRole("heading", { name: "Backtesting Lab" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Equity and benchmark" })).toBeVisible({ timeout: 20_000 });
  await page.getByRole("button", { name: "Risk Center" }).click();
  await expect(page.getByText(/Scheduled emergency stop/)).toBeVisible();
  expect(errors).toEqual([]);
});
