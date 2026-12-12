import { expect, test } from "@playwright/test";

test("Backtesting matches the reference layout and switches run and detail states", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => sessionStorage.setItem("research.mode", "reference"));
  await page.goto("/backtesting");
  await expect(page.locator(".crumb")).toHaveText("ResearchBacktestingrun_0a41");
  await expect(page.locator(".ctx")).toHaveCount(0);
  const grid = page.locator(".main > .g1").first();
  expect((await grid.evaluate(node => getComputedStyle(node).gridTemplateColumns)).split(" ")[0]).toBe("292px");
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(900);

  await page.getByRole("button", { name: "Run backtest" }).click();
  await expect(page.getByText("62% · 1,482,310 / 2,391,774 events")).toBeVisible();
  await expect(page.getByText("+1.84%", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Cancel run" }).click();
  await expect(page.getByRole("button", { name: "Cancel run" })).toHaveCount(0);
  await expect(page.getByText("completed · 38.2 s")).toBeVisible();

  const tabs = page.locator(".tabs").filter({ hasText: "Execution logs" });
  for (const name of ["Fills", "Positions", "Performance metrics", "Configuration", "Execution logs", "Orders"]) {
    const tab = tabs.getByRole("button", { name: new RegExp("^" + name) });
    await tab.click();
    await expect(tab).toHaveClass("tab on");
    await expect(tabs.locator("+ .pb")).not.toBeEmpty();
  }

  await page.getByRole("button", { name: "Toggle navigation panel" }).click();
  await expect(page.locator(".ctx .ni.on")).toContainText("Backtesting");
});
