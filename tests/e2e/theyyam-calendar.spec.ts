import { expect, test } from "@playwright/test";
import { addDays, formatCalendarDay, todayInIndia } from "../../src/lib/theyyam-dates";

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

test.describe("calendar HTML without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("renders the current India date and valid listings on the Today page", async ({ page }) => {
    const today = todayInIndia();
    const response = await page.goto("/theyyam-calendar/today");
    expect(response?.headers()["cache-control"]).toBe("no-store");
    await expect(page.getByRole("heading", { level: 1, name: "Theyyam today" })).toBeVisible();
    await expect(page.locator(".hub-hero")).toContainText(formatCalendarDay(today));

    const running = page.locator("[data-festival]").filter({ has: page.getByText("Today", { exact: true }) });
    const current = await running.evaluateAll((rows) => rows.map((row) => [row.getAttribute("data-start")!, row.getAttribute("data-end")!]));
    expect(current.every(([start, end]) => start <= today && end >= today)).toBe(true);
    await expect(page.locator(".hub-hero")).toContainText(`${current.length} festival`);
    const invalid = page.locator('[data-festival][data-status="cancelled"], [data-festival][data-district="kozhikode"]');
    await expect(invalid).toHaveCount(0);
    const starts = await page.locator("[data-festival]").evaluateAll((rows) => rows.map((row) => row.getAttribute("data-start")!));
    expect(starts.every((start) => start <= addDays(today, 30))).toBe(true);
    await expect(page.getByRole("navigation", { name: "Browse the Theyyam calendar" }).getByRole("link", { name: "Today" })).toHaveAttribute("aria-current", "page");
  });

  test("renders the linked day and district and keeps the clean canonical", async ({ page }) => {
    await page.goto("/theyyam-calendar?month=2027-01&district=kasaragod&day=2027-01-22");
    await expect(page.locator("[data-day-label]")).toHaveText("Friday 22 January");
    await expect(page.getByRole("link", { name: "Sree Thirur Muchilottu Bhagavathi Kshethram", exact: true })).toBeVisible();
    await expect(page.locator('[data-row]:visible:not([data-district="kasaragod"])')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.soulsanchari.com/theyyam-calendar");
    await expect(page.getByRole("link", { name: "January 2027", exact: true })).toHaveAttribute("href", "/theyyam-calendar/2027/january");
    await page.getByRole("link", { name: "Previous month, December 2026" }).click();
    await expect(page.locator("[data-month-title]")).toHaveText("December 2026");
    await expect(page.getByRole("button", { name: "Kasaragod", exact: true })).toHaveAttribute("aria-pressed", "true");
  });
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
