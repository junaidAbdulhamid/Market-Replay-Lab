import { expect, test } from "@playwright/test";

test("Analytics keeps the shared shell fixed while the report scrolls", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1480 });
  await page.addInitScript(() => sessionStorage.setItem("research.mode", "reference"));
  await page.goto("/analytics");
  await expect(page.locator(".crumb")).toHaveText("ResearchAnalyticsrun_0a3d");
  await expect(page.locator(".ctx .ni.on")).toHaveText("AnalyticsG A");
  await expect(page.locator(".main")).toHaveJSProperty("scrollTop", 0);
  await expect(page.getByText("Execution metrics", { exact: true })).toBeInViewport();
  await expect(page.getByRole("link", { name: "Compare in Experiments" })).toHaveAttribute("href", "/experiments");

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator(".main").evaluate(main => { main.scrollTop = main.scrollHeight; });
  await expect(page.getByText("Execution metrics", { exact: true })).toBeInViewport();
  await expect(page.locator(".status")).toBeInViewport();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);

  await page.getByRole("button", { name: "Collapse navigation panel" }).click();
  await expect(page.locator(".ctx")).toHaveCount(0);
  await page.getByRole("button", { name: "Open command palette" }).click();
  await page.locator(".pinput").fill("Analytics");
  await expect(page.locator(".plist").getByRole("link", { name: /Analytics/ })).toHaveAttribute("href", "/analytics");
});
