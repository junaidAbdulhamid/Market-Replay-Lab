import { expect, test } from "@playwright/test";

test("Strategy Studio renders the reference and validates only its editable parameters", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => sessionStorage.setItem("research.mode", "reference"));
  await page.goto("/strategy-studio");
  await expect(page.locator(".crumb")).toHaveText("ResearchStrategy Studioma_cross_v3");
  await expect(page.locator(".ctx")).toHaveCount(0);
  await expect(page.locator(".tb")).toHaveCSS("height", "36px");
  const grid = page.locator(".main > .g1");
  const cols = (await grid.evaluate(node => getComputedStyle(node).gridTemplateColumns)).split(" ");
  expect([cols[0], cols[2]]).toEqual(["238px", "296px"]);
  expect((await grid.evaluate(node => getComputedStyle(node).gridTemplateRows)).split(" ")[1]).toBe("190px");
  await expect(page.locator(".code .ln")).toHaveCount(22);
  await expect(page.getByText("Validation passed · 0 errors · 1 warning")).toBeVisible();
  const fast = page.getByLabel("fast_window", { exact: true });
  await expect(fast).toHaveValue("20");
  await expect(page.getByLabel("slow_window", { exact: true })).toHaveValue("50");
  await fast.fill("60");
  await expect(page.getByText("params: fast_window must be < slow_window")).toBeVisible();
  await expect(page.locator(".tabs + .pb")).toContainText("60");
  await fast.clear();
  await expect(page.getByText("params: fast_window must be < slow_window")).toBeVisible();
  await fast.fill("20");
  await expect(page.getByText("Validation passed · 0 errors · 1 warning")).toBeVisible();
  for (const name of ["Strategy logs", "Test results", "Execution preview", "Validation"]) {
    const button = page.locator(".tabs").getByRole("button", { name: new RegExp("^" + name) });
    await button.click();
    await expect(button).toHaveClass("tab on");
  }
  await page.getByRole("button", { name: "Toggle navigation panel" }).click();
  await expect(page.locator(".ctx .ni.on")).toContainText("Strategy Studio");
  await page.getByRole("button", { name: "Open command palette" }).click();
  await page.locator(".pinput").fill("ma_cross");
  await expect(page.locator(".pi")).toHaveCount(3);
  await page.locator(".scrim").click({ position: { x: 8, y: 8 } });
  await expect(page.locator(".pal")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(900);
  expect(errors).toEqual([]);
});
