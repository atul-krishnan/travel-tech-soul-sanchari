import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { PAGES } from "./pages";

for (const page of PAGES) {
  test(`axe: ${page.name} has no serious or critical issues`, async ({ page: p }) => {
    await p.goto(page.path);
    const results = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    const blocking = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(blocking.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")})`)).toEqual([]);
  });

  test(`structure: ${page.name} has one h1, landmarks and a canonical URL`, async ({ page: p }) => {
    await p.goto(page.path);
    await expect(p.locator("h1")).toHaveCount(1);
    await expect(p.locator("main#main")).toHaveCount(1);
    // The Instagram /links page is bare on purpose: no site header or footer.
    const chrome = "minimal" in page && page.minimal ? 0 : 1;
    await expect(p.locator("header.site-header")).toHaveCount(chrome);
    await expect(p.locator("footer.site-footer")).toHaveCount(chrome);
    const canonical = await p.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toMatch(/^https:\/\/www\.soulsanchari\.com/);
    // Titles fit in 60 characters; the site name is left off only when adding it would not fit.
    const title = await p.title();
    expect(title.length, title).toBeLessThanOrEqual(60);
    if (!title.includes("Soul Sanchari")) expect(`${title} | Soul Sanchari`.length, title).toBeGreaterThan(60);
    const width = p.viewportSize()!.width;
    const scrollWidth = await p.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth, "no horizontal scroll").toBeLessThanOrEqual(width + 1);
  });
}
