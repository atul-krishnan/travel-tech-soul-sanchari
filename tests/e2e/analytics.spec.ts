import { expect, test, type Page } from "@playwright/test";

// Google Analytics must not load until the reader allows it.
function watchGoogle(page: Page) {
  const hits: string[] = [];
  page.route(/googletagmanager\.com|google-analytics\.com/, (route) => {
    hits.push(route.request().url());
    return route.abort();
  });
  return hits;
}

test("nothing is requested from Google before consent", async ({ page }) => {
  const hits = watchGoogle(page);
  await page.goto("/");
  const banner = page.getByRole("region", { name: "May we count your visit?" });
  await expect(banner).toBeVisible();
  await page.waitForLoadState("networkidle");
  expect(hits).toEqual([]);
});

test("saying no keeps analytics off, also on later pages", async ({ page }) => {
  const hits = watchGoogle(page);
  await page.goto("/");
  await page.getByRole("button", { name: "No thanks" }).click();
  await expect(page.getByRole("region", { name: "May we count your visit?" })).toBeHidden();
  await page.goto("/stories");
  await expect(page.getByRole("region", { name: "May we count your visit?" })).toBeHidden();
  await page.waitForLoadState("networkidle");
  expect(hits).toEqual([]);
});

test("allowing analytics loads it, and the choice can be changed from the footer", async ({ page }) => {
  const hits = watchGoogle(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Allow analytics" }).click();
  await expect.poll(() => hits.some((u) => u.includes("gtag/js?id=G-TEST1234"))).toBe(true);

  await page.goto("/about");
  await expect.poll(() => hits.filter((u) => u.includes("gtag/js")).length).toBeGreaterThan(1);
  await page.getByRole("button", { name: "Cookie settings" }).click();
  const banner = page.getByRole("region", { name: "May we count your visit?" });
  await expect(banner).toBeVisible();
  await expect(page.getByRole("button", { name: "Allow analytics" })).toBeFocused();
  await page.getByRole("button", { name: "No thanks" }).click();
  expect(await page.evaluate(() => localStorage.getItem("ss:analytics-consent"))).toBe("denied");
});
