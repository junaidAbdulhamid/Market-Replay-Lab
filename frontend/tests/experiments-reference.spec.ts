import { expect, test } from "@playwright/test";

test("Experiments keeps all twelve markers, rows, and evidence records synchronized", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 1320 });
  await page.addInitScript(() => sessionStorage.setItem("research.mode", "reference"));
  await page.goto("/experiments");

  await expect(page.locator(".crumb")).toHaveText("ResearchExperimentsComparerun_0a41 ↔ run_0a42");
  await expect(page.locator(".ctx")).toHaveCount(0);
  const markers = page.locator(".evm");
  const rows = page.locator(".evr");
  await expect(markers).toHaveCount(12);
  await expect(rows).toHaveCount(12);
  await expect(page.locator(".evm.on")).toHaveAttribute("title", "b4 · 100 ms");
  await expect(page.locator(".evr.on")).toContainText("Liquidity decreases");
  const inspector = page.locator("section").filter({ has: page.getByText("Evidence inspector", { exact: true }) });
  await expect(inspector).toContainText("seq 88,214,030");

  const diffContext = page.getByText(/strategy\.name: ma_cross_v3/);
  await expect(diffContext).toHaveCount(0);
  await page.getByRole("button", { name: "All parameters" }).click();
  await expect(diffContext.first()).toBeVisible();
  await page.getByRole("button", { name: "Changed", exact: true }).click();
  await expect(diffContext).toHaveCount(0);

  const ids = ["a1", "a2", "a3", "a4", "a5", "b1", "b2", "b3", "b4", "b5", "b6", "b7"];
  for (const [index, id] of ids.entries()) {
    const marker = page.locator(`.evm[title^="${id} ·"]`);
    const row = rows.nth(index);
    await marker.click();
    await expect(row).toHaveClass("evr on");
    const label = await row.locator("span").last().textContent();
    await expect(inspector.locator("span.b").first()).toHaveText(label ?? "");
  }
  for (const [index, id] of ids.entries()) {
    const row = rows.nth(index);
    await row.click();
    await expect(page.locator(".evm.on")).toHaveAttribute("title", new RegExp(`^${id} ·`));
    await expect(inspector.locator("span.b").first()).toHaveText(await row.locator("span").last().textContent() ?? "");
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator(".main").evaluate(main => { main.scrollTop = main.scrollHeight; });
  await expect(inspector).toBeInViewport();
  await expect(page.locator(".status")).toBeInViewport();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);

  await page.getByRole("button", { name: "Toggle navigation panel" }).click();
  await expect(page.locator(".ctx .ni.on")).toContainText("Experiments");
  await page.getByRole("button", { name: "Collapse navigation panel" }).click();
  await page.getByRole("button", { name: "Open command palette" }).click();
  await page.locator(".pinput").fill("run_0a4");
  expect(await page.locator(".pi").count()).toBeGreaterThan(0);
  await page.locator(".scrim").click({ position: { x: 8, y: 8 } });
  await expect(page.locator(".pal")).toHaveCount(0);
  expect(errors).toEqual([]);
});
