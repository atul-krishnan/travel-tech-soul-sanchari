import { expect, test } from "@playwright/test";

test("skip link is the first stop and moves focus to main", async ({ page }) => {
  await page.goto("/stories");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("charts can be read with the keyboard", async ({ page }) => {
  await page.goto("/blog/kerala-visitors-few-go-north");
  const plot = page.locator("#district-visits .plot");
  await plot.focus();
  const live = page.locator("#district-visits-live");
  await expect(live).toContainText("Ernakulam");
  await page.keyboard.press("ArrowDown");
  await expect(live).toContainText("Thiruvananthapuram");
  await page.keyboard.press("End");
  await expect(live).toContainText("Kasaragod: 284,865 domestic visits");
  await expect(page.locator("#district-visits .tip")).toBeVisible();
});

test("every chart has a role=img label, a table and a source", async ({ page }) => {
  await page.goto("/blog/kerala-visitors-few-go-north");
  const charts = page.locator("figure[data-chart]");
  await expect(charts).toHaveCount(3);
  for (const chart of await charts.all()) {
    const svg = chart.locator(".layout:visible svg[role=img]");
    await expect(svg).toHaveCount(1);
    expect((await svg.getAttribute("aria-label"))!.length).toBeGreaterThan(60);
    await chart.locator("summary", { hasText: "View as table" }).click();
    await expect(chart.locator("table")).toBeVisible();
    await expect(chart.locator("figcaption")).toContainText("Source:");
  }
});

test("stories can be filtered by section and searched", async ({ page }) => {
  await page.goto("/stories?section=data-stories");
  // Data stories: Kerala and Varanasi.
  await expect(page.locator("#story-grid > li:visible")).toHaveCount(2);
  await expect(page.locator("#story-grid")).toContainText(/Kerala/);
  await expect(page.locator("#story-grid")).toContainText(/Varanasi/);
  await page.goto("/stories");
  await page.getByLabel("Search stories").fill("spiti");
  await expect(page.locator("#story-grid > li:visible").first()).toContainText(/Spiti/);
});

test("saving a story lists it on the saved page", async ({ page }) => {
  await page.goto("/blog/mahabaleshwar-in-monsoon");
  await page.getByRole("button", { name: "Save this story" }).click();
  await expect(page.getByRole("button", { name: "Saved" })).toHaveAttribute("aria-pressed", "true");
  await page.goto("/saved");
  await expect(page.getByRole("link", { name: /Mahabaleshwar in Monsoon/ })).toBeVisible();
});

test("legacy URLs redirect permanently", async ({ request }) => {
  for (const [from, to] of [
    ["/india", "/stories?section=india"],
    ["/airplane-mode", "/"],
    ["/start-here", "/stories"],
  ]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(301);
    expect(res.headers()["location"], from).toBe(to);
  }
});
