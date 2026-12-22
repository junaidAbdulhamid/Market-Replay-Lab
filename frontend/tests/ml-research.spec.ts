import { expect, test } from "@playwright/test";
import { seed, signUp } from "./support";

test("trains a model, shows its evidence, and backtests with it", async ({ page }) => {
  test.setTimeout(180_000);
  const email = await signUp(page);
  const dataset = seed(email, "walk");
  await page.goto(`/ml-research?dataset=${dataset}`);
  await expect(page.getByRole("heading", { name: "No models yet" })).toBeVisible();
  await page.getByLabel("Name").fill("Random walk 5-bar");
  await page.getByLabel("Trees (max)").fill("80");
  await page.getByRole("button", { name: "Train model" }).click();
  await expect(page.getByText("Test AUC").first()).toBeVisible({ timeout: 90_000 });
  await expect(page.getByRole("heading", { name: "Metrics by split" })).toBeVisible({ timeout: 30_000 });
  await expect(page.locator(".histogram span")).toHaveCount(20);
  await expect(page.getByRole("img", { name: /Reliability diagram/ })).toBeVisible();
  const model = new URL(page.url()).searchParams.get("model");
  expect(model).toMatch(/^[a-f0-9]{64}$/);

  await page.reload();
  await expect(page.getByText("Test AUC").first()).toBeVisible();
  await page.getByRole("link", { name: "Backtest with this model" }).click();
  await expect(page.getByLabel("Model")).toBeVisible();
  await page.getByRole("button", { name: "Run backtest", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Equity and benchmark" })).toBeVisible({ timeout: 90_000 });
});
