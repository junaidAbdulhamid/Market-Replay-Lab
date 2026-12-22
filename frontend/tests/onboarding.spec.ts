import { expect, test, type Page } from "@playwright/test";
import { signUp } from "./support";

/**
 * Onboarding in a real browser against the real API and engine. Every task step is completed by using
 * the application itself; the tests never click a tour's Next while its task is unfinished, and they
 * assert that Next is disabled until the application state says the task is done.
 */

const card = (page: Page) => page.locator(".tour-card");
const step = (page: Page, id: string) => expect(card(page)).toHaveAttribute("data-tour-step", id, { timeout: 20_000 });
const next = (page: Page) => card(page).getByRole("button", { name: /^(Next|Finish)$/ }).click();

async function done(page: Page, timeout = 20_000) {
  await expect(card(page).getByText("✓ Done")).toBeVisible({ timeout });
}

async function seekToEnd(page: Page) {
  const timeline = page.getByLabel("Replay timeline");
  await expect(timeline).toBeVisible({ timeout: 20_000 });
  await timeline.fill((await timeline.getAttribute("max"))!);
  await expect(page.locator(".event-count")).not.toContainText("loading");
}

/** Filters the replay history to one kind and selects that kind's earliest listed event. */
async function selectEvent(page: Page, kind: string) {
  await seekToEnd(page);
  await page.getByLabel("Filter replay events").selectOption(kind);
  const rows = page.locator(".execution-history tbody tr").filter({ has: page.locator("td:nth-child(2)", { hasText: new RegExp(`^${kind}$`) }) });
  await expect(rows.first()).toBeVisible();
  await rows.last().getByRole("button").click();
  await expect(page.locator(".event-inspector .badge")).toHaveText(kind);
}

async function selectRun(page: Page, label: string, latency: number) {
  const select = page.getByLabel(label);
  const find = () => select.locator("option").evaluateAll((options, ms) =>
    (options as HTMLOptionElement[]).find(option => option.textContent?.endsWith(` · ${ms} ms`))?.value ?? null, latency);
  await expect.poll(find, { timeout: 20_000 }).not.toBeNull();
  await select.selectOption((await find())!);
}

test("Your First Trading Experiment runs end to end on the real application", async ({ page }) => {
  test.setTimeout(240_000);
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await signUp(page, "tutorial", { welcome: true });

  const welcome = page.getByRole("dialog", { name: "Welcome to Market Replay Lab" });
  await expect(welcome).toBeVisible({ timeout: 15_000 });
  await expect(welcome).toContainText("Paper only");
  await welcome.getByText("Beginner").click();
  await welcome.getByRole("button", { name: /Interactive tutorial/ }).click();

  await step(page, "first-experiment/workspace");
  await expect(page.locator(".tour-spot")).toBeVisible();
  await next(page);

  // 2. Create the tutorial dataset with the step's approved action; the step checks the URL selection.
  await step(page, "first-experiment/select-dataset");
  await expect(page).toHaveURL(/\/market-data/);
  await expect(card(page).getByRole("button", { name: "Next" })).toBeDisabled();
  await card(page).getByRole("button", { name: "Create tutorial dataset" }).click();
  await done(page);
  await expect(page.locator(".workspace-title .badge")).toHaveText("synthetic");
  await next(page);
  await step(page, "first-experiment/inspect-prices");
  await next(page);

  // 4–5. Strategy and order size, validated from the rendered controls.
  await step(page, "first-experiment/select-strategy");
  await page.getByRole("button", { name: "Moving-average crossover" }).click();
  await done(page);
  await next(page);
  await step(page, "first-experiment/parameters");
  await expect(card(page).getByRole("button", { name: "Next" })).toBeDisabled();
  await page.locator('[data-tour-id="param-quantity"]').fill("100");
  await done(page);
  await next(page);

  // 6–8. Configure, submit and wait for the persisted result.
  await step(page, "first-experiment/configure");
  await expect(page.getByLabel("Run dataset")).toContainText("TUTOR");
  await done(page);
  await next(page);
  await step(page, "first-experiment/submit");
  await expect(card(page).getByRole("button", { name: "Next" })).toBeDisabled();
  await page.getByRole("button", { name: "Run backtest", exact: true }).click();
  await done(page, 30_000);
  await next(page);
  await step(page, "first-experiment/wait-run");
  await done(page, 60_000);
  await next(page);

  // Refresh in the middle of a tour: the same step comes back.
  await step(page, "first-experiment/metrics");
  await page.reload();
  await step(page, "first-experiment/metrics");
  await expect(page.locator('[data-tour-id="run-metrics"]')).toContainText("fill rate100%");
  await next(page);

  // 10–12. Replay: select a decision, then the fill, from the event history.
  await step(page, "first-experiment/open-replay");
  await expect(page).toHaveURL(/\/replay\?.*run=/);
  await next(page);
  await step(page, "first-experiment/inspect-order");
  await selectEvent(page, "decision");
  await done(page);
  await next(page);
  await step(page, "first-experiment/inspect-fill");
  await selectEvent(page, "fill");
  await done(page);
  await expect(page.locator(".event-inspector")).toContainText("100");
  await next(page);

  await step(page, "first-experiment/portfolio");
  await expect(page.locator('[data-tour-id="portfolio-positions"]')).toContainText("TUTOR");
  await next(page);

  // 14. The controlled second experiment: only latency changes.
  await step(page, "first-experiment/second-run");
  await page.getByLabel("Latency (ms)").fill("250");
  await page.getByRole("button", { name: "Run backtest", exact: true }).click();
  await done(page, 90_000);
  await next(page);

  // 15–16. Compare and inspect the first divergent order: 100 shares against 40.
  await step(page, "first-experiment/compare");
  await selectRun(page, "Run A", 0);
  await selectRun(page, "Run B", 250);
  await page.getByRole("button", { name: "Compare completed runs" }).click();
  await done(page, 30_000);
  await next(page);
  await step(page, "first-experiment/divergence");
  await page.getByRole("button", { name: "Inspect divergence evidence" }).click();
  await done(page);
  const divergence = page.locator('[data-tour-id="first-divergence"]');
  await expect(divergence).toContainText("100 / 100 shares");
  await expect(divergence).toContainText("40 / 100 shares");
  await next(page);

  // 17. AI is not configured in tests: the step says so, explains the answer and can be skipped.
  await step(page, "first-experiment/ask-ai");
  await expect(card(page)).toContainText("AI Research is not configured");
  await expect(card(page)).toContainText("only 40 filled");
  const saved = page.waitForResponse(response => response.url().includes("/onboarding/state") && response.request().method() === "PUT");
  await card(page).getByRole("button", { name: "Skip step" }).click();
  await expect(card(page)).toHaveCount(0);
  expect((await saved).ok()).toBeTruthy();

  await page.goto("/learn");
  const row = page.locator('[data-tour-row="first-experiment"]');
  await expect(row).toContainText("Completed");
  await expect(page.locator(".learn-check li.done")).toHaveCount(5);
  expect(errors).toEqual([]);
});

test("tour controls: welcome once, keyboard, back, cross-page, refresh, pause, resume, exit", async ({ page }) => {
  test.setTimeout(120_000);
  await signUp(page, "controls", { welcome: true });
  const welcome = page.getByRole("dialog", { name: "Welcome to Market Replay Lab" });
  await welcome.getByText("Developer").click();
  await welcome.getByRole("button", { name: /Quick tour/ }).click();

  await step(page, "quick-tour/nav");
  await expect(card(page)).toContainText("URL query"); // the developer level shows technical detail
  await page.keyboard.press("Alt+ArrowRight");
  await step(page, "quick-tour/context");
  await card(page).getByRole("button", { name: "Back" }).click();
  await step(page, "quick-tour/nav");
  await next(page);
  await next(page);
  await next(page);
  await step(page, "quick-tour/data");
  await expect(page).toHaveURL(/\/market-data/);

  await page.reload();
  await step(page, "quick-tour/data");
  await page.keyboard.press("Escape");
  await expect(page.locator(".tour-pill")).toContainText("Quick tour paused · step 4 of 9");
  await page.reload();
  await expect(page.locator(".tour-pill")).toBeVisible();
  await page.locator(".tour-pill").getByRole("button", { name: "Resume" }).click();
  await step(page, "quick-tour/data");
  await card(page).getByRole("button", { name: "Exit tour" }).click();
  await expect(card(page)).toHaveCount(0);
  await expect(welcome).toHaveCount(0);

  await page.goto("/learn");
  const row = page.locator('[data-tour-row="quick-tour"]');
  await expect(row).toContainText("In progress");
  await row.getByRole("button", { name: "Resume" }).click();
  await step(page, "quick-tour/data");
  await card(page).getByRole("button", { name: "Skip tour" }).click();
  await expect(card(page)).toHaveCount(0);
  await page.reload();
  await expect(welcome).toHaveCount(0);
});

test("recovery, Copilot without AI, responsive placement and reset", async ({ page }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await signUp(page, "recovery", { welcome: true });
  await page.getByRole("dialog", { name: "Welcome to Market Replay Lab" }).getByRole("button", { name: /Explore independently/ }).click();
  await page.reload();
  await expect(page.getByRole("dialog", { name: "Welcome to Market Replay Lab" })).toHaveCount(0);

  // A missing target (no dataset yet) gives an explanation, Retry and Skip, never a dead end.
  await page.goto("/learn");
  await page.locator('[data-tour-row="tour-market-data"]').getByRole("button", { name: "Start" }).click();
  await step(page, "tour-market-data/select");
  await expect(card(page)).toContainText("No dataset yet", { timeout: 15_000 });
  await expect(card(page).getByRole("button", { name: "Retry" })).toBeVisible();
  await expect(page.locator(".tour-spot")).toHaveCount(0);
  await card(page).getByRole("button", { name: "Skip step" }).click();
  await step(page, "tour-market-data/chart");
  await card(page).getByRole("button", { name: "Exit tour" }).click();

  // Copilot answers from registered help when AI is unavailable, and its actions are real.
  await page.keyboard.press("ControlOrMeta+j");
  const copilot = page.getByRole("complementary", { name: "Copilot" });
  await expect(copilot).toContainText("AI unavailable");
  await copilot.getByLabel("Ask Copilot").fill("Why was my order only partially filled?");
  await copilot.getByRole("button", { name: "Ask" }).click();
  await expect(copilot).toContainText("immediate-or-cancel");
  await expect(copilot).toContainText("built-in help topics");
  await copilot.getByRole("button", { name: "Open Replay" }).click();
  await expect(page).toHaveURL(/\/replay/);
  await expect(copilot).toContainText("immediate-or-cancel"); // the panel and conversation survive navigation
  await copilot.getByRole("button", { name: "Start tutorial: Your First Trading Experiment" }).click();
  await step(page, "first-experiment/workspace");
  await copilot.getByRole("button", { name: "Close Copilot" }).click();

  // The card stays inside the viewport when the window shrinks.
  await page.setViewportSize({ width: 760, height: 560 });
  await expect.poll(async () => {
    const box = (await card(page).boundingBox())!;
    return box.x >= 0 && box.y >= 0 && box.x + box.width <= 760 && box.y + box.height <= 560;
  }).toBe(true);
  await page.setViewportSize({ width: 1280, height: 720 });
  await card(page).getByRole("button", { name: "Exit tour" }).click();

  // Settings: reset progress after confirmation, and anonymous metrics on System Health.
  await page.goto("/settings");
  await page.getByRole("button", { name: "Reset tutorial progress…" }).click();
  await page.getByRole("button", { name: "Reset progress" }).click();
  await expect(page.getByRole("dialog", { name: "Welcome to Market Replay Lab" })).toBeVisible();
  await page.goto("/system-health");
  await expect(page.locator('[data-tour-id="onboarding-metrics"]')).toContainText("missing target");
  expect(errors).toEqual([]);
});
