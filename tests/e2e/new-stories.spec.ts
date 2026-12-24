import { expect, test } from "@playwright/test";

const stories = [
  { path: "/blog/how-to-watch-a-theyyam-with-respect", faqs: 5, sources: 4, credit: "Wikimedia Commons" },
  { path: "/blog/theyyam-every-day-parassinikkadavu-muthappan", faqs: 5, sources: 4, credit: "Wikimedia Commons" },
  { path: "/blog/hornbill-festival-2026-how-to-go", faqs: 3, sources: 5, credit: "Wikimedia Commons" },
];

for (const s of stories) {
  test(`${s.path} renders its caption, glance box, FAQ, sources and a working correction link`, async ({ page, request }) => {
    await page.goto(s.path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("header time").first()).toHaveAttribute("datetime", /^2026-10-18/);
    await expect(page.locator("body")).not.toContainText("[Date]");
    await expect(page.locator("figure.hero figcaption")).toContainText(s.credit);
    await expect(page.locator(".glance dt").first()).toBeVisible();
    await expect(page.locator(".faqs details")).toHaveCount(s.faqs);
    await expect(page.locator(".sources li")).toHaveCount(s.sources);
    if (s.path === "/blog/theyyam-every-day-parassinikkadavu-muthappan") {
      await expect(page.locator('.sources a[href="https://www.parassinimadappurasreemuthappan.com/offerings"]')).toHaveCount(1);
      await expect(page.locator(".faqs details").first()).toContainText("early-morning ritual");
    }
    await expect(page.locator("#corrections")).toBeAttached();

    // Every internal /blog/ link in the body resolves.
    const links = await page.locator(".prose a[href^='/blog/']").evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute("href")!))]);
    for (const href of links) expect((await request.get(href)).status(), href).toBe(200);
  });
}

test("the field guide keeps its season opener and the 'Notice who is paid' section, and now continues", async ({ page }) => {
  await page.goto("/blog/how-to-watch-a-theyyam-with-respect");
  await expect(page.locator("#opener-heading")).toHaveText("When to go: the season follows the dry months.");
  const headings = await page.locator(".prose h2").allTextContents();
  const i = headings.indexOf("Notice who is paid");
  expect(i).toBeGreaterThan(0);
  expect(headings.slice(i + 1)).toEqual([
    "Know what you are watching",
    "Do not touch, do not step in",
    "Not every shrine is the same",
    "Plan for a long night",
    "Finding a performance",
    "More on Theyyam",
    "Before you decide",
    "Planning tools for this trip",
    "Questions readers ask",
    "Sources",
    "Corrections",
  ]);
  await expect(page.locator(".next")).toContainText("Theyyam performed every day, outside the season.");
});

test("the new stories appear on the Stories page and in the feed", async ({ page, request }) => {
  await page.goto("/stories");
  // The grid shows twelve stories at a time, newest first, so older stories are found with the search box.
  const search = page.getByLabel("Search stories");
  await search.fill("Hornbill");
  await expect(page.getByRole("link", { name: "Hornbill Festival 2026: a state showcase, and how to go well" })).toHaveCount(1);
  await search.fill("Muthappan");
  await expect(page.getByRole("link", { name: "Theyyam every day: the Muthappan temple at Parassinikadavu" })).toHaveCount(1);
  const feed = await (await request.get("/rss.xml")).text();
  expect(feed).toContain("/blog/hornbill-festival-2026-how-to-go");
  expect(feed).toContain("/blog/theyyam-every-day-parassinikkadavu-muthappan");
});
