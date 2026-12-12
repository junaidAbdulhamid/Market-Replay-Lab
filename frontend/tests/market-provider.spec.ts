import { expect, test } from "@playwright/test";

test("provider settings persist the import feed and health shows database telemetry", async ({ page }) => {
  await page.goto("/settings");
  await page.getByLabel("Default import feed").selectOption("sip");
  await page.getByRole("link", { name: "Open Market Data Explorer" }).click();
  await page.getByText("Import Alpaca historical data", { exact: true }).click();
  await expect(page.locator("select[name=feed]")).toHaveValue("sip");
  await page.goto("/system-health");
  await expect(page.getByText(/registered file manifests/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Recent imports" })).toBeVisible();
});
