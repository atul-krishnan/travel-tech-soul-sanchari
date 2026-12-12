import { expect, test } from "@playwright/test";

const calendar = "/theyyam-calendar";
const ceremony = calendar + "/archive-nileswaram-madikai-malappacheri-mundyakkal-sri-poomala-kshethram-2026-12-11";
const kaliyattam = calendar + "/archive-nileswaram-madikai-malappacheri-mundyakkal-sri-poomala-kshethram-2026-12-20";

test("Malappacheri ceremony keeps its page but is not offered as a Theyyam visit", async ({ page }) => {
  await page.goto(ceremony);
  await expect(page).toHaveTitle(/Brahmakalasha Mahotsavam/);
  await expect(page.getByText(/does not list a Theyyam programme/)).toBeVisible();
  await expect(page.getByRole("link", { name: "separate Theyyam listing at this shrine" })).toHaveAttribute("href", kaliyattam);
  await expect(page.locator("[data-night]")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Send enquiry on WhatsApp" })).toHaveCount(0);

  await page.goto(calendar + "?month=2026-12&day=2026-12-12&district=kasaragod");
  await expect(page.locator(`[data-row] a[href="${ceremony}"]`)).toHaveCount(0);
  await page.getByRole("button", { name: /^20 December,/ }).click();
  await expect(page.locator(`[data-row] a[href="${kaliyattam}"]`)).toBeVisible();

  await page.goto(calendar + "/today");
  await expect(page.locator(`a[href="${ceremony}"]`)).toHaveCount(0);
});
