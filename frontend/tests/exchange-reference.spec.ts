import { expect, test } from "@playwright/test";

test("Exchange switches ladder snapshots and inspects each order independently", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => sessionStorage.setItem("research.mode", "reference"));
  await page.goto("/exchange");
  await expect(page.locator(".crumb")).toHaveText("ExecutionExchangerun_0a42AAPL");
  await expect(page.locator(".ctx")).toHaveCount(0);
  await expect(page.locator(".ri.on")).toHaveAccessibleName("Execution");
  const grid = page.locator(".main > .g1");
  const columns = (await grid.evaluate(node => getComputedStyle(node).gridTemplateColumns)).split(" ");
  expect([columns[0], columns[2]]).toEqual(["300px", "372px"]);
  expect((await grid.evaluate(node => getComputedStyle(node).gridTemplateRows)).split(" ")[1]).toBe("206px");
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(900);

  const ladder = page.locator("section").filter({ has: page.getByText("Price ladder · AAPL", { exact: true }) });
  const arrival = ladder.getByRole("button", { name: "arrival 07.662" });
  await expect(arrival).toHaveAttribute("aria-pressed", "true");
  await expect(ladder.getByText("40", { exact: true })).toBeVisible();
  await expect(ladder.getByText("190", { exact: true })).toBeVisible();
  await ladder.getByRole("button", { name: "submission 07.412" }).click();
  await expect(ladder.getByText("100", { exact: true })).toBeVisible();
  await expect(ladder.getByText("220", { exact: true })).toBeVisible();
  await expect(ladder.locator(".hatch")).toHaveCount(14);

  const selected = page.locator(".ordr.on");
  await expect(selected).toContainText("ord_7f3a");
  await expect(page.getByText("100 / 40 / 60", { exact: true })).toBeVisible();
  await page.locator(".ordr").filter({ hasText: "ord_7f3b" }).click();
  await expect(selected).toContainText("ord_7f3b");
  await expect(page.getByText("— (never arrived)", { exact: true })).toBeVisible();
  await page.locator(".ordr").filter({ hasText: "ord_7f3c" }).click();
  await expect(selected).toContainText("ord_7f3c");
  await expect(page.getByText("250 ms · 62% elapsed", { exact: true })).toBeVisible();
  await expect(ladder.getByText("220", { exact: true })).toBeVisible();
  await arrival.click();
  await expect(selected).toContainText("ord_7f3c");

  await page.getByRole("button", { name: "Toggle navigation panel" }).click();
  await expect(page.locator(".ctx .ni.on")).toHaveText("ExchangeG X");
  await page.getByRole("button", { name: "Collapse navigation panel" }).click();
  await page.getByRole("button", { name: "Open command palette" }).click();
  await page.locator(".pinput").fill("ord_7f");
  await expect(page.locator(".pi")).toHaveCount(2);
  await page.locator(".scrim").click({ position: { x: 8, y: 8 } });
  await expect(page.locator(".pal")).toHaveCount(0);
  expect(errors).toEqual([]);
});
