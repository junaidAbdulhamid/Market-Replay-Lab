import { expect, test } from "@playwright/test";

test("Home opens both palette triggers and links its journeys and page index", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => sessionStorage.setItem("research.mode", "reference"));
  await page.goto("/home");
  await expect(page.locator(".crumb")).toHaveText("OverviewHome");
  await expect(page.locator(".ri.on")).toHaveAccessibleName("Overview");
  await expect(page.locator(".ctx")).toHaveCount(0);
  await expect(page.getByText("6 workspaces · 17 pages")).toBeVisible();
  await expect(page.getByText("3 of 5 steps")).toBeVisible();
  await expect(page.locator('[aria-current="step"]')).toHaveText("Exchange");
  await expect(page.locator(".hr2")).toHaveCount(17);
  await expect(page.locator(".hc")).toHaveCount(10);
  const destinations = await page.locator(".hc").evaluateAll(cards => cards.map(card => card.getAttribute("href")));
  expect(destinations).toEqual([
    "/experiments", "/strategy-studio", "/optimization", "/orders", "/paper-trading", "/ml-research",
    "/strategy-studio", "/experiments/detail", "/orders", "/market-data",
  ]);
  await expect(page.getByRole("link", { name: "Resume at Exchange" })).toHaveAttribute("href", "/exchange");

  for (const name of ["Open command palette", /Search or jump to/]) {
    await page.getByRole("button", { name }).click();
    await page.locator(".pinput").fill("ord_7f");
    await expect(page.locator(".pi")).toHaveCount(2);
    await page.locator(".scrim").click({ position: { x: 8, y: 8 } });
    await expect(page.locator(".pal")).toHaveCount(0);
  }

  await page.getByRole("button", { name: "Toggle navigation panel" }).click();
  await expect(page.locator(".ctx .ni.on")).toHaveText("Workspace OverviewG O");
  await page.getByRole("button", { name: "Collapse navigation panel" }).click();
  await expect(page.locator(".ctx")).toHaveCount(0);
  await page.keyboard.press("g");
  await page.keyboard.press("x");
  await expect(page).toHaveURL(/\/exchange$/);
  expect(errors).toEqual([]);
});
