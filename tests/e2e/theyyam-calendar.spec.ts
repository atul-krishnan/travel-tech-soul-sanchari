import { expect, test } from "@playwright/test";

test("opens on today in the current month, shades busy days and offers that night on WhatsApp", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-08T09:00:00Z"));
  await page.goto("/theyyam/calendar");
  await expect(page).toHaveURL(/\/theyyam-calendar$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("See the season at a glance");
  await expect(page.locator("[data-month-title]")).toHaveText("December 2026");
  await expect(page.getByRole("button", { name: /^8 December, / })).toHaveAttribute("aria-pressed", "true");
  const heat = await page.locator("[data-grid] [data-heat]").evaluateAll((days) => days.map((day) => day.getAttribute("data-heat")));
  expect(heat).toHaveLength(31);
  expect(heat.some((level) => level !== "0")).toBe(true);
  await expect(page.locator("[data-day-label]")).toHaveText("Tuesday 8 December");
  const shown = await page.locator("[data-row]:visible").count();
  expect(shown).toBeGreaterThan(0);
  await expect(page.getByRole("heading", { level: 2, name: shown + (shown === 1 ? " festival running" : " festivals running") })).toBeVisible();
  const text = new URL((await page.getByRole("link", { name: "Plan this night on WhatsApp" }).getAttribute("href"))!).searchParams.get("text");
  expect(text).toContain("in Kannur or Kasaragod on Tue 8 Dec");
});

test("filters by district, keeps the chosen day in the link and steps through months", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-08T09:00:00Z"));
  await page.goto("/theyyam-calendar");
  await page.getByRole("button", { name: "Kasaragod", exact: true }).click();
  await expect(page).toHaveURL(/district=kasaragod/);
  await page.getByRole("button", { name: /^25 December, / }).click();
  await expect(page).toHaveURL(/day=2026-12-25/);
  await expect(page.getByRole("link", { name: "Kammadam Bhagavathy Temple", exact: true })).toBeVisible();
  await expect(page.locator('[data-row]:visible:not([data-district="kasaragod"])')).toHaveCount(0);
  const night = new URL((await page.getByRole("link", { name: "Plan this night on WhatsApp" }).getAttribute("href"))!).searchParams.get("text");
  expect(night).toContain("in Kasaragod on Fri 25 Dec");
  await page.reload();
  await expect(page.getByRole("button", { name: /^25 December, / })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Kasaragod", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: /^Next month, January 2027/ }).click();
  await expect(page.locator("[data-month-title]")).toHaveText("January 2027");
  await expect(page).toHaveURL(/month=2027-01/);
  await expect(page).not.toHaveURL(/day=/);
  await page.goBack();
  await expect(page.locator("[data-month-title]")).toHaveText("December 2026");
});

test("shows distinct January listings for Kannur and Kasaragod", async ({ page }) => {
  await page.goto("/theyyam-calendar?month=2027-01&district=kasaragod&day=2027-01-22");
  const kasaragodListing = page.getByRole("link", { name: "Sree Thirur Muchilottu Bhagavathi Kshethram", exact: true });
  await expect(kasaragodListing).toBeVisible();
  await page.goto("/theyyam-calendar?month=2027-01&district=kannur&day=2027-01-10");
  await expect(page.getByRole("link", { name: "Sree Thiruvarkad Bhagavathy Temple", exact: true })).toBeVisible();
  await expect(kasaragodListing).toBeHidden();
});

test("today page labels listings for the visitor's date, not the build date", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-10T04:00:00Z"));
  await page.goto("/theyyam-calendar/today");
  await expect(page.getByRole("heading", { level: 1, name: "Theyyam today" })).toBeVisible();
  const todayTags = page.locator("[data-festival]:visible [data-when]:visible", { hasText: "Today" });
  await expect(todayTags.first()).toBeVisible();
  // Nothing that ended before 10 December is shown.
  const ends = await page.locator("[data-festival]:visible").evaluateAll((rows) => rows.map((row) => row.getAttribute("data-end")!));
  expect(ends.every((end) => end >= "2026-12-10")).toBe(true);
  await expect(page.getByRole("navigation", { name: "Browse the Theyyam calendar" }).getByRole("link", { name: "Today" })).toHaveAttribute("aria-current", "page");
});

test("month and district pages list their own dates", async ({ page }) => {
  await page.goto("/theyyam-calendar/2027/january");
  await expect(page.getByRole("heading", { level: 1, name: "Theyyam calendar January 2027" })).toBeVisible();
  const starts = await page.locator("[data-festival]").evaluateAll((rows) => rows.map((row) => [row.getAttribute("data-start")!, row.getAttribute("data-end")!]));
  expect(starts.length).toBeGreaterThan(0);
  expect(starts.every(([start, end]) => start <= "2027-01-31" && end >= "2027-01-01")).toBe(true);
  await page.goto("/theyyam-calendar/kasaragod");
  await expect(page.locator('[data-festival]:not([data-district="kasaragod"])')).toHaveCount(0);
});

test("opens a festival from the calendar with a WhatsApp enquiry for it", async ({ page, isMobile }) => {
  await page.goto("/theyyam-calendar?month=2026-12&district=kasaragod&day=2026-12-25");
  await page.getByRole("link", { name: "Kammadam Bhagavathy Temple", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Kammadam Bhagavathy Temple" })).toBeVisible();
  await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", "noindex, follow");
  await expect(page.getByRole("link", { name: /December/ }).first()).toHaveAttribute("href", "/theyyam-calendar?month=2026-12&day=2026-12-24");
  if (!isMobile) {
    await page.getByRole("button", { name: "Sources", exact: true }).click();
    await expect(page.locator('[data-panel="sources"]')).toBeVisible();
  }
  const chat = new URL((await page.locator("[data-send]:visible").getAttribute("href"))!);
  expect(chat.origin + chat.pathname).toBe("https://wa.me/917994156854");
  expect(chat.searchParams.get("text")).toMatch(/^Hi VERV team, we’d like to visit the Theyyam at Kammadam Bhagavathy Temple, Kasaragod \(24–29 Dec 2026\)\./);
  expect(chat.searchParams.get("text")).toContain("Group size: 2");
});

test("builds the festival enquiry from the nights and help chosen", async ({ page, isMobile }) => {
  await page.goto("/theyyam-calendar/archive-elayavoor-sri-muchilott-bhagavathi-kshethram-2026-12-11");
  await expect(page.locator(".lede:visible")).toContainText("VERV Travel, our on-ground team in Kannur");
  await page.getByRole("button", { name: /^Sat 12/ }).click();
  await page.getByRole("button", { name: "Stay", exact: true }).click();
  await page.getByRole("button", { name: "Storyteller / guide" }).click();
  await page.getByRole("button", { name: "More people" }).click();
  if (isMobile) {
    await expect(page.getByRole("heading", { name: "Who appears" })).toBeVisible();
    await expect(page.locator("[data-summary]")).toHaveText("1 night · 3 people · 2 to plan");
  } else {
    await expect(page.getByText(/Nothing is booked until the temple authorities confirm the dates/)).toBeVisible();
    await expect(page.getByRole("button", { name: "Deities (7)" })).toHaveAttribute("aria-pressed", "true");
    await page.getByLabel("Starting from").fill("Bengaluru");
  }
  const text = new URL((await page.locator("[data-send]:visible").getAttribute("href"))!).searchParams.get("text")!;
  expect(text).toMatch(/^Hi VERV team, we’d like to visit the Theyyam at Elayavoor Sri Muchilott Bhagavathi Kshethram, Kannur \(11–14 Dec 2026\)\./);
  expect(text).toContain("Nights: Sat 12\n");
  expect(text).toContain("Group size: 3");
  expect(text).toContain(isMobile ? "Starting from: ___" : "Starting from: Bengaluru");
  expect(text).toContain("I’d like help with: stay, a storyteller / guide");
  await expect(page.getByRole("button", { name: /^Sat 12/ })).toHaveAttribute("aria-pressed", "true");
});

test("keeps a review-only festival visible without adding heat or a night enquiry", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-03-04T05:00:00Z"));
  await page.goto("/theyyam-calendar?month=2027-03&district=kasaragod&day=2027-03-04");
  const cell = page.locator('[data-day="2027-03-04"]');
  await expect(cell).toHaveAttribute("data-heat", "0");
  await expect(cell).toHaveAccessibleName("4 March, 0 festivals");
  await expect(page.locator("[data-day-heading]")).toHaveText("No festivals running");
  const review = page.locator('[data-row][data-date-review="true"]:visible');
  await expect(review).toHaveCount(1);
  await expect(review).toContainText("Thrikkannad");
  await expect(review.getByText("Date needs verification")).toBeVisible();
  await expect(page.getByRole("link", { name: "Plan this night on WhatsApp" })).toBeHidden();
  await expect(page.getByRole("link", { name: "Ask about other dates" })).toBeVisible();
});

test("counts only eligible festivals on a day with a mix of listing statuses", async ({ page }) => {
  await page.goto("/theyyam-calendar?month=2027-01&district=kannur&day=2027-01-15");
  await expect(page.locator('[data-row][data-date-review="true"]:visible').getByText("Date needs verification")).toBeVisible();
  const eligible = page.locator('[data-row]:visible:not([data-date-review="true"])');
  const n = await eligible.count();
  expect(n).toBeGreaterThan(0);
  const noun = n === 1 ? " festival" : " festivals";
  await expect(page.locator("[data-day-heading]")).toHaveText(n + noun + " running");
  await expect(page.locator('[data-day="2027-01-15"]')).toHaveAccessibleName("15 January, " + n + noun);
  await expect(page.locator('[data-day="2027-01-15"] .count')).toHaveText(n + " on");
  await expect(page.getByRole("link", { name: "Plan this night on WhatsApp" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ask about other dates" })).toBeVisible();
});

test("offers an editable general WhatsApp enquiry even for an empty day", async ({ page }) => {
  await page.goto("/theyyam-calendar?month=2026-12&district=kasaragod&day=2026-12-30");
  await expect(page.locator("[data-day-heading]")).toHaveText("No festivals running");
  await expect(page.locator("[data-row]:visible")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Plan this night on WhatsApp" })).toBeHidden();
  const other = page.getByRole("link", { name: "Ask about other dates" });
  await expect(other).toBeVisible();
  const link = new URL((await other.getAttribute("href"))!);
  expect(link.origin + link.pathname).toBe("https://wa.me/917994156854");
  const draft = link.searchParams.get("text")!;
  expect(draft).toMatch(/^Hi VERV team,/);
  expect(draft).toContain("a trip on my own dates");
  expect(draft).toContain("Travel date(s) or month: ___");
  expect(draft).not.toContain("30 Dec");
});
