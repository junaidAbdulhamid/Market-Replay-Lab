import { expect, test } from "@playwright/test";

test("Market Replay keeps playback, scrubber, markers, inspector, and log in sync", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.clock.install();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => sessionStorage.setItem("research.mode", "reference"));
  await page.goto("/replay");

  const eventCount = page.getByText(/^event \d+ of 18$/);
  const scrubber = page.getByRole("slider", { name: "Scrub timeline" });
  const chartMarker = page.locator("button.rm");
  const timelineMarker = page.locator("button.tm");
  const rows = page.locator(".gt[role=button]");
  await expect(eventCount).toHaveText("event 8 of 18");
  await expect(page.locator(".ctx")).toHaveCount(0);
  await expect(page.locator(".ri.on")).toHaveAccessibleName("Execution");
  await expect(chartMarker).toHaveCount(12);
  await expect(timelineMarker).toHaveCount(12);
  await expect(rows).toHaveCount(18);
  await expect(page.locator(".gt.on")).toContainText("Arrive ord_7f3a");
  await expect(page.getByRole("button", { name: "1×", exact: true })).toHaveClass("btn sm on");

  await chartMarker.filter({ hasText: "T" }).first().click();
  await expect(eventCount).toHaveText("event 2 of 18");
  await expect(page.locator(".tm.on")).toHaveCount(1);
  await page.locator(".tm[title^='Arrive ord_7f3a']").click();
  await expect(eventCount).toHaveText("event 8 of 18");
  await scrubber.press("ArrowLeft");
  await expect(eventCount).toHaveText("event 7 of 18");
  await expect(scrubber).toHaveValue("212");

  const log = page.locator("section").filter({ has: page.getByText("Event log", { exact: true }) });
  for (const [name, count] of [["Orders", 6], ["Fills", 3], ["Market", 9], ["Risk", 1], ["All", 18]] as const) {
    await log.getByRole("button", { name, exact: true }).click();
    await expect(rows).toHaveCount(count);
  }
  await page.getByRole("textbox", { name: "Search events" }).fill("RISK_0091");
  await expect(rows).toHaveCount(1);
  await rows.first().click();
  await expect(eventCount).toHaveText("event 16 of 18");
  await expect(page.getByText("reject, no exchange arrival")).toBeVisible();

  const play = page.getByRole("button", { name: "Play", exact: true });
  await page.getByRole("button", { name: "5×", exact: true }).click();
  await play.click();
  await page.clock.runFor(420);
  await expect(eventCount).toHaveText("event 18 of 18");
  await expect(play).toBeVisible();
  await page.getByRole("button", { name: "Next event" }).click();
  await expect(eventCount).toHaveText("event 18 of 18");
  await play.click();
  await expect(eventCount).toHaveText("event 1 of 18");
  await page.getByRole("button", { name: "Reset" }).click();
  await page.getByRole("button", { name: "Previous event" }).click();
  await page.clock.runFor(700);
  await expect(eventCount).toHaveText("event 1 of 18");
  await expect(play).toBeVisible();

  await page.getByRole("button", { name: "Toggle navigation panel" }).click();
  await expect(page.locator(".ctx .ni.on")).toHaveText("Market ReplayG R");
  await page.getByRole("button", { name: "Collapse navigation panel" }).click();
  await expect(page.locator(".ctx")).toHaveCount(0);
  await page.getByRole("button", { name: "Open command palette" }).click();
  await page.locator(".pinput").fill("ord_7f");
  await expect(page.locator(".pi").first()).toBeVisible();
  await page.locator(".scrim").click({ position: { x: 8, y: 8 } });
  await expect(page.locator(".pal")).toHaveCount(0);
  expect(errors).toEqual([]);
});
