import { expect, test } from "@playwright/test";

test("Market Data reference uses the shared shell and switches all five datasets", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error" && !message.text().includes("ERR_CERT")) errors.push(message.text()); });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => sessionStorage.setItem("research.mode", "reference"));
  await page.goto("/market-data");
  await expect(page.getByRole("link", { name: "Research" })).toHaveClass("ri on");
  await expect(page.locator(".crumb")).toHaveText("ResearchMarket DataAAPL");
  await expect(page.locator(".ctx")).toHaveCSS("width", "204px");
  await expect(page.locator(".tb")).toHaveCSS("height", "36px");
  const grid = page.locator(".main > .g1");
  const original = (await grid.evaluate(node => getComputedStyle(node).gridTemplateColumns)).split(" ");
  expect(original[0]).toBe("238px");
  expect(original[2]).toBe("252px");
  expect((await grid.evaluate(node => getComputedStyle(node).gridTemplateRows)).split(" ")[1]).toBe("232px");
  const tabs = page.locator(".tabs");
  for (const name of ["Trades", "Quotes", "OHLCV", "Dataset information", "Data quality"]) {
    const button = tabs.getByRole("button", { name: new RegExp("^" + name) });
    await button.click();
    await expect(button).toHaveClass("tab on");
    await expect(tabs.locator(".on")).toHaveCount(1);
    await expect(page.locator(".tabs + .pb").locator(":scope > *")).toHaveCount(1);
  }
  await page.getByRole("button", { name: "Toggle navigation panel" }).click();
  await expect(page.locator(".ctx")).toHaveCount(0);
  const expanded = (await grid.evaluate(node => getComputedStyle(node).gridTemplateColumns)).split(" ");
  expect(parseFloat(expanded[1]) - parseFloat(original[1])).toBe(204);
  await page.getByRole("button", { name: "Open command palette" }).click();
  await page.locator(".pinput").fill("aapl");
  await expect(page.locator(".pi")).toHaveCount(3);
  await page.locator(".scrim").click({ position: { x: 8, y: 8 } });
  await expect(page.locator(".pal")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(900);
  expect(errors).toEqual([]);
});
