import { expect, test } from "@playwright/test";

test("filters dates across a festival boundary and restores the shareable URL", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-11-22T09:00:00Z"));
  await page.goto("/theyyam-calendar");
  await page.getByRole("combobox", { name: "District" }).selectOption("kasaragod");
  await page.getByLabel("From", { exact: true }).fill("2026-12-25");
  await page.getByLabel("To", { exact: true }).fill("2026-12-26");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page).toHaveURL(/district=kasaragod/);
  const results = page.locator("[data-festival]:visible");
  await expect(results).toHaveCount(1);
  await page.reload();
  await expect(results).toHaveCount(1);
  await page.getByRole("link", { name: "Kammadam Bhagavathy Temple" }).click();
  await expect(page.getByRole("heading", { name: "Kammadam Bhagavathy Temple" })).toBeVisible();
  await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", "noindex, follow");
});

test("offers the next listed festival when there is no match", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-11-22T09:00:00Z"));
  await page.goto("/theyyam/calendar");
  await expect(page).toHaveURL(/\/theyyam-calendar$/);
  await page.getByRole("button", { name: "This weekend" }).click();
  await expect(page.locator("[data-festival]:visible")).toHaveCount(0);
  await expect(page.getByRole("link", { name: /4.*6 Dec 2026/ })).toBeVisible();
});
