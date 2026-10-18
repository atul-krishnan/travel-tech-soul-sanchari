import { expect, test } from "@playwright/test";

const files = [
  ["monsoon-packing-checklist.pdf", "application/pdf"],
  ["first-international-trip-document-checklist.pdf", "application/pdf"],
  ["theyyam-visitor-etiquette-card.pdf", "application/pdf"],
  ["high-altitude-acclimatisation-planner.pdf", "application/pdf"],
  ["long-weekend-itinerary-template.xlsx", "spreadsheetml"],
  ["weekend-road-trip-budget-sheet.xlsx", "spreadsheetml"],
] as const;

for (const [name, type] of files) {
  test(`file is served: ${name}`, async ({ request }) => {
    const res = await request.get(`/files/${name}`);
    expect(res.status()).toBe(200);
    // The dev server sends no type for .xlsx; Vercel sets it from the extension.
    if (type === "application/pdf") expect(res.headers()["content-type"]).toContain(type);
    expect((await res.body()).length).toBeGreaterThan(1000);
  });
}

for (const path of ["/resources", "/destinations", "/resources/monsoon-packing-checklist", "/resources/long-weekend-itinerary-template"]) {
  test(`no placeholders on ${path}`, async ({ page }) => {
    await page.goto(path);
    const html = await page.content();
    expect(html).not.toContain("TODO(content)");
    expect(await page.locator("body").innerText()).not.toMatch(/\[[^\]]+\]/);
  });
}

test("when-to-go grid shows on destinations", async ({ page }) => {
  await page.goto("/destinations");
  await expect(page.getByText(/editorial judgement/i).first()).toBeVisible();
});
