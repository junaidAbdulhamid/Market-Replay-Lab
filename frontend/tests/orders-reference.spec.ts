import { expect, test } from "@playwright/test";

test("Orders filters the list while preserving selection and lifecycle evidence", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => sessionStorage.setItem("research.mode", "reference"));
  await page.goto("/orders");
  await expect(page.locator(".crumb")).toHaveText("ExecutionOrdersrun_0a42");
  await expect(page.locator(".ctx")).toHaveCount(0);
  await expect(page.locator(".ri.on")).toHaveAccessibleName("Execution");
  const grid = page.locator(".main > .g1");
  expect((await grid.evaluate(node => getComputedStyle(node).gridTemplateColumns)).split(" ")[1]).toBe("352px");
  const rows = page.locator(".gt[role=button]");
  const inspector = grid.locator(":scope > :last-child");
  await expect(rows).toHaveCount(10);
  await expect(rows.filter({ hasText: "ord_7f3a" })).toHaveClass("gt on");
  await expect(inspector.getByText("ord_7f3a", { exact: true })).toBeVisible();
  await expect(inspector.getByText("Expired", { exact: true }).first()).toBeVisible();

  for (const [label, count] of [["Working", 1], ["Partially filled", 1], ["Filled", 3], ["Cancelled", 1], ["Rejected", 2], ["Expired", 2], ["All", 10]] as const) {
    const chip = page.getByRole("button", { name: new RegExp(`^${label}\\s*${count}$`, "i") });
    await chip.click();
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await expect(rows).toHaveCount(count);
    await expect(inspector.getByText("ord_7f3a", { exact: true })).toBeVisible();
  }

  await page.getByRole("button", { name: /Working\s*1/ }).click();
  await rows.first().press("Enter");
  await expect(inspector.getByText("ord_7f3c", { exact: true })).toBeVisible();
  await expect(inspector.locator('i[style*="box-shadow"]')).toHaveCount(1);
  const hollowSteps = inspector.locator('i[style*="border: 1px solid"]');
  await expect(hollowSteps).toHaveCount(3);
  await expect(hollowSteps.first()).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await page.getByRole("button", { name: /Rejected\s*2/ }).click();
  await rows.first().click();
  await expect(inspector.getByText("No fills for this order.")).toBeVisible();
  await expect(inspector.getByText("Rejected", { exact: true }).filter({ visible: true }).first()).toBeVisible();
  await expect(inspector.locator('span[style*="font-weight: 600"]')).toHaveText("Rejected");

  await page.getByRole("button", { name: "Toggle navigation panel" }).click();
  await expect(page.locator(".ctx .ni.on")).toHaveText("OrdersG N");
  await page.getByRole("button", { name: "Collapse navigation panel" }).click();
  await page.getByRole("button", { name: "Open command palette" }).click();
  await page.locator(".pinput").fill("ord_7f");
  await expect(page.locator(".pi")).toHaveCount(2);
  await page.locator(".scrim").click({ position: { x: 8, y: 8 } });
  await expect(page.locator(".pal")).toHaveCount(0);
  expect(errors).toEqual([]);
});
