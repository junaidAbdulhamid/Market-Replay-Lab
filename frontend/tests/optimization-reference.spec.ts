import { expect, test } from "@playwright/test";

test("Optimization renders the reference and keeps edits local to the search controls", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => sessionStorage.setItem("research.mode", "reference"));
  await page.goto("/optimization");
  await expect(page.locator(".crumb")).toHaveText("ResearchOptimizationopt_0032");
  await expect(page.locator(".ctx .ni.on")).toHaveText("OptimizationG P");
  const grid = page.locator(".main > .g1");
  expect((await grid.evaluate(node => getComputedStyle(node).gridTemplateColumns)).split(" ")[0]).toBe("262px");
  const results = grid.locator(":scope > .g1");
  expect((await results.evaluate(node => getComputedStyle(node).gridTemplateRows)).split(" ").slice(0, 2)).toEqual(["214px", "196px"]);
  const heatmap = page.locator("section").filter({ has: page.getByText("Parameter sensitivity", { exact: true }) });
  await expect(heatmap.locator(".hatch")).toHaveCount(11);
  await expect(heatmap.getByText("1.64", { exact: true })).toHaveCSS("outline-style", "solid");
  await expect(page.locator("tbody tr.on")).toContainText("t_0088");
  await expect(page.getByRole("link", { name: "Run selected in Backtesting" })).toHaveAttribute("href", "/backtesting");

  const gridButton = page.getByRole("button", { name: "Grid", exact: true });
  const bayesian = page.getByRole("button", { name: "Bayesian (TPE)", exact: true });
  await expect(bayesian).toHaveClass("btn sm on");
  await gridButton.click();
  await expect(gridButton).toHaveClass("btn sm on");
  await expect(page.getByText("Exhaustive · 8 × 8 × 3 = 192 trials · deterministic")).toBeVisible();
  const field = page.getByRole("textbox", { name: "fast min", exact: true });
  await expect(field).toHaveValue("5");
  await field.fill("10");
  await bayesian.click();
  await expect(field).toHaveValue("10");
  await expect(page.getByText("Sequential model-based · seeded · up to 120 trials")).toBeVisible();
  await expect(page.getByText("running · 91 / 120 trials")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(900);

  await page.getByRole("button", { name: "Collapse navigation panel" }).click();
  await expect(page.locator(".ctx")).toHaveCount(0);
  await page.getByRole("button", { name: "Toggle navigation panel" }).click();
  await expect(page.locator(".ctx .ni.on")).toHaveText("OptimizationG P");
  await page.getByRole("button", { name: "Open command palette" }).click();
  await page.locator(".pinput").fill("opt");
  await expect(page.locator(".pi").first()).toBeVisible();
  await page.locator(".scrim").click({ position: { x: 8, y: 8 } });
  await expect(page.locator(".pal")).toHaveCount(0);
  expect(errors).toEqual([]);
});
