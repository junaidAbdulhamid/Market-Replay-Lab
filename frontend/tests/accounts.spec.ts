import { expect, test } from "@playwright/test";
import { PASSWORD, seed, signUp } from "./support";

test("pages and data require a session, and sign-out ends it", async ({ page }) => {
  for (const path of ["/", "/backtesting", "/ml-research"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/login/);
  }
  expect((await page.request.get("/api/lab/backtests")).status()).toBe(401);
  const email = await signUp(page);
  expect((await page.request.get("/api/lab/backtests")).status()).toBe(200);
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/login/);
  expect((await page.request.get("/api/lab/backtests")).status()).toBe(401);

  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill("wrong password value");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("alert")).toBeVisible();
  await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("navigation offers only real workspaces and keeps the research context", async ({ page }) => {
  const email = await signUp(page);
  const dataset = seed(email);
  await page.goto(`/market-data?dataset=${dataset}`);
  const nav = page.getByRole("navigation", { name: "Workspace" });
  await expect(nav.getByRole("link", { name: /Paper Trading/i })).toHaveCount(0);
  await nav.getByRole("link", { name: "Backtesting", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`dataset=${dataset}`));
  await page.goto("/paper-trading");
  await expect(page).toHaveURL(/\/replay/);
});

test("a dataset granted to one account is invisible to another", async ({ page, browser }) => {
  const email = await signUp(page);
  const dataset = seed(email);
  const other = await browser.newPage();
  await signUp(other, "other");
  const response = await other.request.get(`/api/lab/datasets/${dataset}/count?symbols=SIM&start=0&end=1`);
  expect(response.status()).toBe(404);
  await other.goto("/");
  await expect(other.getByText("No datasets yet")).toBeVisible();
});
