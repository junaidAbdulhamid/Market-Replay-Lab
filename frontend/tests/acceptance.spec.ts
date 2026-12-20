import { expect, test } from "@playwright/test";
import { runBacktest, seed, signUp, workspaceLink } from "./support";

/**
 * The release acceptance session: fresh browser → dataset → backtest → a fill in Replay → its source
 * quote in Exchange → a second run compared with the first → reload from the shareable URL. AI and ML
 * must show explicit unavailable states while there is no evidence for them.
 *
 * Imports from Alpaca need entitled credentials, so CI uses the labelled synthetic dataset; the flow
 * after the dataset exists is identical for an imported AAPL dataset.
 */
test("acceptance: one research session from sign-up to a shared comparison", async ({ page, browser }) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));

  await page.goto("/replay");
  await expect(page).toHaveURL(/\/login\?next=%2Freplay/);
  const email = await signUp(page);
  await expect(page.getByText("No datasets yet")).toBeVisible();
  await expect(page.getByLabel("Signed in as")).toHaveText(email);

  // Intelligence pages say plainly that there is nothing to show yet.
  await page.goto("/ml-research");
  await expect(page.getByRole("heading", { name: "No models yet" })).toBeVisible();
  await page.goto("/ai-research");
  await expect(page.getByRole("heading", { name: "AI Research is not configured" })).toBeVisible();

  const dataset = seed(email);
  await page.goto(`/backtesting?dataset=${dataset}`);
  await expect(page.locator(".window-size")).toContainText("1,080 market events");
  const first = await runBacktest(page);
  expect(new URL(page.url()).searchParams.get("dataset")).toBe(dataset);

  // Replay: find the first fill from the event history filter and select it.
  await workspaceLink(page, "Replay").click();
  await expect(page.locator(".event-count")).toContainText("/");
  // History lists events up to the replay position, so move to the end of the run first.
  const timeline = page.getByLabel("Replay timeline");
  await timeline.fill((await timeline.getAttribute("max"))!);
  await expect(page.locator(".event-count")).not.toContainText("loading");
  await page.getByLabel("Filter replay events").selectOption("fill");
  const fillRow = page.locator(".execution-history tbody tr").last();
  await expect(fillRow).toBeVisible();
  await fillRow.getByRole("button").click();
  await expect(page.locator(".event-inspector .badge")).toHaveText("fill");
  const fillTime = await page.locator(".replay-transport output").textContent();

  // Exchange: the quote the fill executed against, and a paper ticket priced from it.
  await workspaceLink(page, "Exchange").click();
  await expect(page.locator(".book-summary")).toContainText("Best Bid");
  await page.getByRole("button", { name: "Price" }).click();
  await page.getByRole("button", { name: "Open paper ticket" }).click();
  await expect(page.getByText("Paper buy ticket")).toBeVisible();
  expect(fillTime).toBeTruthy();

  // A second run with a changed setting, compared with the first.
  await page.goto(`/backtesting?dataset=${dataset}&run=${first}`);
  await page.getByLabel("Latency (ms)").fill("60000");
  await page.getByRole("button", { name: "Run backtest", exact: true }).click();
  await expect.poll(() => new URL(page.url()).searchParams.get("run"), { timeout: 60_000 }).not.toBe(first);
  const second = new URL(page.url()).searchParams.get("run")!;
  await expect(page.getByRole("heading", { name: "Equity and benchmark" })).toBeVisible({ timeout: 60_000 });
  await page.goto(`/experiments?a=${first}&b=${second}`);
  await expect(page.getByRole("heading", { name: "First divergence" })).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole("row", { name: "latency ms 0 60000" })).toBeVisible();
  const shared = page.url();

  // The shareable URL reproduces the comparison after a reload and in a new tab of the same account.
  await page.reload();
  await expect(page.getByRole("heading", { name: "First divergence" })).toBeVisible({ timeout: 30_000 });
  const tab = await page.context().newPage();
  await tab.goto(shared);
  await expect(tab.getByRole("heading", { name: "Synchronized event timelines" })).toBeVisible({ timeout: 30_000 });

  // Another account following the same link sees nothing of it.
  const stranger = await browser.newPage();
  await signUp(stranger, "stranger");
  await stranger.goto(`/backtesting?run=${first}`);
  await expect(stranger.getByText("does not exist or belongs to another account")).toBeVisible();
  expect(errors).toEqual([]);
});
