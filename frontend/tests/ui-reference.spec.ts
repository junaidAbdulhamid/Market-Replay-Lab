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
  await page.goto("/marketdata");
  const nav = page.getByRole("navigation", { name: "Workspace" });

  async function capture(index: string, tab: string, landmark: string) {
    await nav.getByRole("button", { name: tab, exact: true }).click();
    await expect(page.getByRole("heading", { name: landmark, exact: true })).toBeVisible();
    await page.screenshot({ path: info.outputPath(index + ".png"), fullPage: true });
  }

  await expect(page.getByRole("img", { name: "DEMO candle and volume chart" })).toBeVisible();
  await expect(page.getByRole("img", { name: /volatility bands/i })).toBeVisible();
  await expect(page.getByRole("img", { name: /range levels/i })).toBeVisible();
  await expect(page.getByRole("region", { name: "Watchlist" }).or(page.getByRole("complementary", { name: "Watchlist" }))).toBeVisible();
  await page.getByRole("button", { name: "Single chart", exact: true }).click();
  await expect(page.getByRole("img", { name: /range levels/i })).toHaveCount(0);
  await page.getByRole("button", { name: "Four charts", exact: true }).click();
  await expect(page.getByRole("img", { name: /range levels/i })).toBeVisible();
  await capture("01-market", "Market Data", "Market Data Explorer");
  await capture("02-strategy", "Strategy Studio", "Trusted Python source");
  await nav.getByRole("button", { name: "Backtesting" }).click();
  await page.getByRole("combobox", { name: "Selected run" }).selectOption(first);
  await expect(page.getByRole("heading", { name: "Equity and benchmark" })).toBeVisible();
  await capture("06-backtesting", "Backtesting", "Run configuration");
  await capture("03-replay", "Replay", "Event history");
  await page.getByRole("button", { name: "Step", exact: true }).click();
  await expect(page.getByText(/2 \/ .* events/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Selected Event" })).toBeVisible();
  await page.getByRole("combobox", { name: "Filter replay events" }).selectOption("quote");
  await nav.getByRole("button", { name: "Exchange", exact: true }).click();
  const ladder = page.getByRole("table", { name: "Bid and ask price ladder" });
  await expect(ladder.getByRole("columnheader", { name: "Bid liquidity" })).toBeVisible();
  await expect(ladder.getByRole("columnheader", { name: "Ask liquidity" })).toBeVisible();
  await page.getByRole("button", { name: "Price", exact: true }).click();
  await expect(page.getByRole("img", { name: /replay market price/ })).toBeVisible();
  await page.getByRole("button", { name: "Trades", exact: true }).click();
  await expect(page.getByText("No market trades yet.")).toBeVisible();
  await page.getByRole("button", { name: "Depth", exact: true }).click();
  await expect(page.getByRole("img", { name: /Top-of-book depth/ })).toBeVisible();
  await page.getByRole("slider", { name: "Replay timeline" }).press("End");
  await expect(page.getByRole("heading", { name: "Recent Fills" })).toBeVisible();
  await capture("04-exchange", "Exchange", "Order Book (Top of book)");
  await nav.getByRole("button", { name: "Orders", exact: true }).click();
  await page.getByRole("table").getByRole("button").first().click();
  await expect(page.getByRole("heading", { name: "Fills", exact: true })).toBeVisible();
  await capture("05-orders", "Orders", "Order blotter");
  const fillLink = page.getByRole("listitem").filter({ hasText: / filled$/ }).getByRole("button");
  await fillLink.click();
  await expect(page.getByRole("heading", { name: "Selected Event" })).toBeVisible();
  await expect(page.locator(".event-inspector .badge")).toHaveText("fill");
  await capture("07-analytics", "Analytics", "Performance and execution metrics");

  await nav.getByRole("button", { name: "Experiments" }).click();
  await page.getByRole("combobox", { name: "Run A", exact: true }).selectOption(first);
  await page.getByRole("combobox", { name: "Run B", exact: true }).selectOption(second);
  await page.getByRole("button", { name: "Compare completed runs" }).click();
  await page.getByRole("button", { name: "Inspect divergence evidence" }).click();
  await capture("08-comparison", "Experiments", "Run A evidence");
  await page.getByRole("combobox", { name: "Run B", exact: true }).selectOption(first);
  await expect(page.getByRole("heading", { name: "First divergence" })).toHaveCount(0);
  await capture("09-portfolio", "Portfolio", "Positions");
  const positions = page.locator("section").filter({ has: page.getByRole("heading", { name: "Positions", exact: true }) });
  await positions.getByRole("button", { name: "DEMO", exact: true }).click();
  const transactions = page.locator("section").filter({ has: page.getByRole("heading", { name: "Transactions · DEMO" }) });
  await expect(transactions.getByRole("cell", { name: "SIM", exact: true })).toHaveCount(0);
  await positions.getByRole("button", { name: "DEMO", exact: true }).click();
  await capture("10-risk", "Risk Center", "Risk audit");
  await page.getByLabel("Replay stop time UTC").fill("2026-01-01T00:00");
  await expect(page.getByRole("button", { name: "Emergency stop rerun" })).toBeDisabled();
  await expect(page.getByText("Choose a stop time within the selected run.")).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole("button", { name: "Emergency stop rerun" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  expect(errors).toEqual([]);
});

test("navigation tracks the active workspace and supports keyboard and compact modes", async ({ page }) => {
  await page.goto("/marketdata");
  const nav = page.getByRole("navigation", { name: "Workspace" });
  const market = nav.getByRole("button", { name: "Market Data", exact: true });
  const strategy = nav.getByRole("button", { name: "Strategy Studio", exact: true });
  const marker = nav.locator(".rail-marker");
  await expect(market).toHaveAttribute("aria-current", "page");
  await expect(marker).toHaveCSS("height", "38px");
  await market.focus();
  await market.press("ArrowDown");
  await expect(strategy).toBeFocused();
  await strategy.press("Enter");
  await expect(strategy).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("heading", { name: "Strategy Studio", exact: true })).toBeVisible();
  await expect.poll(async () => Math.abs((await marker.boundingBox())!.y - (await strategy.boundingBox())!.y)).toBeLessThan(1);
  await nav.getByRole("button", { name: "Collapse navigation" }).click();
  await expect(nav.getByRole("button", { name: "Expand navigation" })).toHaveAttribute("aria-expanded", "false");
  await expect(strategy).toHaveAccessibleName("Strategy Studio");
  await nav.getByRole("button", { name: "Expand navigation" }).click();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(marker).toHaveCSS("transition-duration", "0s");
});
