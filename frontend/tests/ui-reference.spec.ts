import { expect, test } from "@playwright/test";

test("render all ten Module 1 reference workspaces", async ({ page, request }, info) => {
  const response = await request.get("/api/lab/datasets");
  expect(response.ok()).toBeTruthy();
  const datasets = await response.json();
  const dataset = datasets.find((item: { provenance: { mode: string }; symbols: string[] }) =>
    item.provenance.mode === "synthetic" && item.symbols.includes("SIM"));
  expect(dataset).toBeDefined();

  async function completedRun(latency_ms: number) {
    const response = await request.post("/api/lab/backtests", { data: {
      dataset_id: dataset.id, symbols: dataset.symbols, strategy: "moving_average",
      start_ms: dataset.start_ms, end_ms: dataset.end_ms, benchmark: "SIM", latency_ms,
    } });
    expect(response.status()).toBe(202);
    const { id } = await response.json();
    await expect.poll(async () => (await (await request.get(`/api/lab/backtests/${id}`)).json()).status).toBe("completed");
    return id as string;
  }
  const first = await completedRun(0);
  const second = await completedRun(250);
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Workspace" });

  async function capture(index: string, tab: string, landmark: string) {
    await nav.getByRole("button", { name: tab, exact: true }).click();
    await expect(page.getByRole("heading", { name: landmark, exact: true })).toBeVisible();
    await page.screenshot({ path: info.outputPath(index + ".png"), fullPage: true });
  }

  await expect(page.getByRole("img", { name: "DEMO candle and volume chart" })).toBeVisible();
  await capture("01-market", "Market Data", "Market Data Explorer");
  await capture("02-strategy", "Strategy Studio", "Trusted Python source");
  await nav.getByRole("button", { name: "Backtesting" }).click();
  await page.getByRole("combobox", { name: "Selected run" }).selectOption(first);
  await expect(page.getByRole("heading", { name: "Equity and benchmark" })).toBeVisible();
  await capture("06-backtesting", "Backtesting", "Run configuration");
  await capture("03-replay", "Replay", "Event history");
  await nav.getByRole("button", { name: "Exchange", exact: true }).click();
  const ladder = page.getByRole("table", { name: "Bid and ask price ladder" });
  await expect(ladder.getByRole("columnheader", { name: "Bid liquidity" })).toBeVisible();
  await expect(ladder.getByRole("columnheader", { name: "Ask liquidity" })).toBeVisible();
  await capture("04-exchange", "Exchange", "Top of book");
  await nav.getByRole("button", { name: "Orders", exact: true }).click();
  await page.getByRole("table").getByRole("button").first().click();
  await expect(page.getByRole("heading", { name: "Fills", exact: true })).toBeVisible();
  await capture("05-orders", "Orders", "Order blotter");
  await capture("07-analytics", "Analytics", "Performance and execution metrics");

  await nav.getByRole("button", { name: "Experiments" }).click();
  await page.getByRole("combobox", { name: "Run A", exact: true }).selectOption(first);
  await page.getByRole("combobox", { name: "Run B", exact: true }).selectOption(second);
  await page.getByRole("button", { name: "Compare completed runs" }).click();
  await page.getByRole("button", { name: "Inspect divergence evidence" }).click();
  await capture("08-comparison", "Experiments", "Run A evidence");
  await capture("09-portfolio", "Portfolio", "Positions");
  await capture("10-risk", "Risk Center", "Risk audit");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole("button", { name: "Emergency stop rerun" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  expect(errors).toEqual([]);
});
