import { expect, test } from "@playwright/test";

test("market inspector filters before paging and handles invalid ranges", async ({ page }) => {
  await page.goto("/marketdata");
  await expect(page.getByRole("img", { name: "DEMO candle and volume chart" })).toBeVisible();
  await page.getByLabel("Event type").selectOption("quote");
  const inspector = page.locator("section").filter({ has: page.getByRole("heading", { name: "Event inspector" }) });
  await expect(inspector.getByRole("row").nth(1)).toContainText("quote");
  await inspector.getByRole("button", { name: "Next", exact: true }).click();
  await expect(inspector.getByText("Page 2", { exact: true })).toBeVisible();
  await inspector.getByRole("row").nth(1).getByRole("button").click();
  await expect(page.getByLabel("Selected market event")).toContainText('"kind": "quote"');
  await page.getByRole("button", { name: "SIM", exact: true }).click();
  await expect(page.getByRole("img", { name: "SIM candle and volume chart" })).toBeVisible();
  await expect(inspector.getByText("Page 1", { exact: true })).toBeVisible();
  await expect(page.getByLabel("Selected market event")).toHaveCount(0);
  await page.getByLabel("From UTC").fill("2026-01-01T00:00");
  await expect(page.getByText("Choose a valid date range in UTC.")).toBeVisible();
  await expect(page.getByRole("img", { name: "SIM candle and volume chart" })).toHaveCount(0);
});

test("strategy drafts survive switching and invalid values prevent configuration", async ({ page }) => {
  await page.goto("/marketdata");
  await page.getByRole("button", { name: "Strategy Studio" }).click();
  const quantity = page.getByRole("spinbutton", { name: "quantity", exact: true });
  const configure = page.getByRole("button", { name: "Configure backtest" });
  await quantity.fill("0");
  await expect(configure).toBeDisabled();
  await expect(page.locator("p[role=alert]").filter({ hasText: "quantity must be a whole number" })).toBeVisible();
  await quantity.fill("42");
  await page.getByRole("button", { name: "Momentum", exact: true }).click();
  await expect(quantity).toHaveValue("10");
  await page.getByRole("button", { name: "Moving-average crossover", exact: true }).click();
  await expect(quantity).toHaveValue("42");
  await configure.click();
  await expect(page.getByText("Moving-average crossover · 42 shares")).toBeVisible();
  const submitted = page.waitForResponse(response => response.url().endsWith("/api/lab/backtests") && response.request().method() === "POST");
  await page.getByRole("button", { name: "Run backtest", exact: true }).click();
  const response = await submitted;
  expect(response.status()).toBe(202);
  expect((await response.json()).config).toMatchObject({ quantity: 42, strategy_version: "1" });
  await expect(page.getByRole("heading", { name: "Equity and benchmark" })).toBeVisible({ timeout: 20_000 });
  await page.getByRole("button", { name: "Strategy Studio" }).click();
  await expect(page.getByRole("heading", { name: "Strategy logs" })).toBeVisible();
  await expect(page.getByRole("table").getByText("decision").first()).toBeVisible();
});


test("market data failures show useful errors and recover on reload", async ({ page }) => {
  await page.route("**/api/lab/datasets/*/events?**", route =>
    route.fulfill({ status: 503, json: { detail: "Market storage unavailable" } }));
  await page.goto("/marketdata");
  await expect(page.getByText("Chart data unavailable.", { exact: false })).toBeVisible();
  await expect(page.getByText("Market storage unavailable", { exact: true })).toBeVisible();
  await page.unroute("**/api/lab/datasets/*/events?**");
  await page.reload();
  await expect(page.getByRole("img", { name: "DEMO candle and volume chart" })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("replay only exposes observations reached and proxy preserves run idempotency", async ({ page, request }) => {
  const datasets = await (await request.get("/api/lab/datasets")).json();
  const dataset = datasets.find((item: { provenance: { mode: string } }) => item.provenance.mode === "synthetic");
  const config = { dataset_id: dataset.id, symbols: ["DEMO"], start_ms: dataset.start_ms,
    end_ms: dataset.end_ms, quantity: 8 };
  const headers = { "Idempotency-Key": "execution-audit-" + Date.now() };
  const submit = await request.post("/api/lab/backtests", { headers, data: config });
  expect(submit.status()).toBe(202);
  const { id } = await submit.json();
  const duplicate = await request.post("/api/lab/backtests", { headers, data: config });
  expect((await duplicate.json()).id).toBe(id);
  const mismatch = await request.post("/api/lab/backtests", { headers, data: { ...config, quantity: 9 } });
  expect(mismatch.status()).toBe(422);
  await expect.poll(async () => (await (await request.get("/api/lab/backtests/" + id)).json()).status).toBe("completed");
  await page.goto("/marketdata");
  await page.getByRole("button", { name: "Replay", exact: true }).click();
  await page.getByRole("combobox", { name: "Selected run" }).selectOption(id);
  await expect(page.getByLabel("Visible market observations")).toHaveText("1 observations");
  await page.getByRole("button", { name: "Step", exact: true }).click();
  await expect(page.getByLabel("Visible market observations")).toHaveText("2 observations");
  await page.getByRole("slider", { name: "Replay timeline" }).press("End");
  await expect(page.getByLabel("Visible market observations")).toHaveText("540 observations");
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(page.getByLabel("Visible market observations")).toHaveText("1 observations");
});

test("recorded ticks form one candle, share the clock and respect reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/marketdata");
  await expect(page.getByRole("img", { name: "DEMO candle and volume chart" })).toBeVisible();
  const time = Date.UTC(2025, 0, 1, 18);
  await page.route("**/api/lab/datasets/*/events?**", route => {
    const url = new URL(route.request().url());
    if (url.searchParams.get("limit") !== "3001" || url.searchParams.get("kind") === "bar") return route.continue();
    return route.fulfill({ json: url.searchParams.get("kind") === "trade" ? [
      { kind: "trade", sequence: 1, time_ms: time + 100, close: 5000, size: 10 },
      { kind: "trade", sequence: 2, time_ms: time + 200, close: 5040, size: 5 },
      { kind: "trade", sequence: 3, time_ms: time + 300, close: 4980, size: 7 },
    ] : [{ kind: "quote", sequence: 0, time_ms: time, bid: 4999, ask: 5001 }] });
  });
  await page.getByRole("button", { name: "Tick playback", exact: true }).click();
  await expect(page.getByRole("img", { name: "DEMO tick playback chart" })).toBeVisible();
  await expect(page.getByText("Waiting for the first recorded trade.")).toBeVisible();
  const firstLevel = page.locator('[data-level="Bid liquidity"] i');
  const initialOpacity = await firstLevel.evaluate(node => getComputedStyle(node).opacity);
  const candle = page.getByLabel("Current candle");
  await page.getByRole("button", { name: "Next tick" }).click();
  await expect(candle).toContainText("C $50.00");
  await page.getByRole("button", { name: "Next tick" }).click();
  await expect(candle).toContainText("H $50.40");
  await expect(candle).toContainText("Vol 15");
  expect(Number(await firstLevel.evaluate(node => getComputedStyle(node).opacity))).toBeLessThan(Number(initialOpacity));
  await expect(page.locator(".tick-clock-face i")).toHaveCSS("transition-duration", "0s");
  await page.getByRole("button", { name: "Next tick" }).click();
  await expect(candle).toContainText("L $49.80");
  await expect(candle).toContainText("Vol 22");
  await page.getByRole("button", { name: "Reset ticks" }).click();
  await expect(candle).toHaveCount(0);
});

test("watchlist expansion opens a chart ticket and a full slide produces a paper partial fill", async ({ page }) => {
  await page.goto("/marketdata");
  await expect(page.getByRole("img", { name: "DEMO candle and volume chart" })).toBeVisible();
  await page.getByRole("button", { name: "Expand instrument" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("img", { name: "DEMO expanded market chart" })).toBeVisible();
  const line = dialog.getByRole("button", { name: "Drag paper buy limit" });
  const limit = dialog.getByRole("spinbutton", { name: "Limit (USD)" });
  await expect(line).toBeVisible();
  await expect(limit).toHaveValue("64.81");
  await line.press("ArrowUp");
  await expect(limit).toHaveValue("64.82");
  const shares = dialog.getByRole("spinbutton", { name: "Shares", exact: true });
  await shares.fill("100");
  const slider = dialog.getByRole("button", { name: "Review paper execution" });
  await expect(slider).toBeEnabled();
  await slider.scrollIntoViewIfNeeded();
  await dialog.evaluate(element => Promise.all(element.getAnimations().map(animation => animation.finished.catch(() => {}))));
  const bounds = (await slider.boundingBox())!;
  await page.mouse.click(bounds.x + bounds.width - 10, bounds.y + bounds.height / 2);
  await expect(dialog.getByText("49 / 100 filled")).toHaveCount(0);
  await page.mouse.move(bounds.x + 14, bounds.y + bounds.height / 2);
  await page.mouse.down();
  await page.mouse.move(bounds.x + bounds.width - 10, bounds.y + bounds.height / 2, { steps: 8 });
  await page.mouse.up();
  await expect(dialog.getByText("49 / 100 filled")).toBeVisible();
  await expect(dialog.getByRole("progressbar", { name: "Order filled" })).toHaveAttribute("aria-valuenow", "49");
  await dialog.getByRole("button", { name: "Close instrument" }).click();
  await expect(dialog).toHaveCount(0);
});
