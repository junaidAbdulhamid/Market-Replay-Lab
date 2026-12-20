import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { expect, type Page } from "@playwright/test";
import { e2e } from "../playwright.config";

export const PASSWORD = "correct horse battery staple";

/** Creates a fresh account through the sign-up page and returns its email. */
export async function signUp(page: Page, prefix = "e2e") {
  const email = `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@example.test`;
  await page.goto("/signup");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
  await page.getByLabel("Confirm password").fill(PASSWORD);
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/$/);
  return email;
}

/** Grants the account a labelled synthetic dataset and returns its id. */
export function seed(email: string, kind: "synthetic" | "walk" = "synthetic") {
  return execFileSync("uv", ["run", "--locked", "python", "-m", "lab.seed", kind, "--email", email], {
    cwd: resolve(__dirname, "../../backend"),
    env: { ...process.env, DATABASE_URL: e2e.database, MARKET_REPLAY_DATA: e2e.data },
  }).toString().trim().split("\n").at(-1)!;
}

export async function runBacktest(page: Page) {
  await expect(page.locator(".window-size")).toContainText("market events in this window");
  await page.getByRole("button", { name: "Run backtest", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Equity and benchmark" })).toBeVisible({ timeout: 60_000 });
  return new URL(page.url()).searchParams.get("run")!;
}

export function workspaceLink(page: Page, name: string) {
  return page.getByRole("navigation", { name: "Workspace" }).getByRole("link", { name, exact: true });
}
