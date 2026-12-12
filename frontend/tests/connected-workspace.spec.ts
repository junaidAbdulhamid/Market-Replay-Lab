import { expect, test } from "@playwright/test";

test("paper run follows the user through the main workspace and survives reload", async ({ page }) => {
  await page.goto("/strategy-studio");
  await page.getByRole("button", { name: "Moving-average crossover" }).click();
  await page.getByLabel("quantity", { exact: true }).fill("12");
  await page.getByRole("button", { name: "Configure backtest" }).click();
  await expect(page).toHaveURL(/\/backtesting$/);
  await page.getByLabel("Capital (cents)").fill(String(10_000_000 + Date.now() % 10_000_000));
  await page.getByRole("button", { name: "Run backtest", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Equity and benchmark" })).toBeVisible();
  const id = await page.getByLabel("Selected run").inputValue();
  expect(id).toBeTruthy();
  for (const [label, heading] of [["Orders","Order blotter"],["Portfolio","Positions"],["Risk Center","Risk audit"],["Analytics","Equity and benchmark"]]) {
    await page.locator(".ctx").getByRole("link", { name: label, exact: true }).click();
    await expect(page.getByRole("heading", { name: heading, exact: true })).toBeVisible();
    await expect(page.getByLabel("Selected run")).toHaveValue(id);
  }
  await page.locator(".ctx").getByRole("link", { name: "Orders", exact: true }).click();
  await page.getByRole("table").getByRole("button").first().click();
  await page.getByRole("button", { name: /2025-/ }).first().click();
  await expect(page).toHaveURL(/\/replay\?time=\d+/);
  await expect(page.getByRole("slider", { name: "Replay timeline" })).toBeVisible();
  await page.locator(".ctx").getByRole("link", { name: "Exchange", exact: true }).click();
  await expect(page.getByLabel("Selected run")).toHaveValue(id);
  await expect(page.getByRole("heading", { name: /Order Book/ })).toBeVisible();
  await page.goto("/home");
  await page.getByRole("link", { name: id, exact: true }).click();
  await page.reload();
  await expect(page.getByLabel("Selected run")).toHaveValue(id);
  await expect(page.getByRole("heading", { name: "Equity and benchmark" })).toBeVisible();
});
