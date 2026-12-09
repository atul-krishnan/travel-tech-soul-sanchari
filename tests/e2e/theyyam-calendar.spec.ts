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
  await expect(results.first()).toBeVisible();
  const matchingIds = await results.evaluateAll((rows) => rows.map((row) => row.id));
  await expect(page.locator('[data-festival]:visible:not([data-district="kasaragod"])')).toHaveCount(0);
  await page.reload();
  await expect.poll(() => results.evaluateAll((rows) => rows.map((row) => row.id))).toEqual(matchingIds);
  await page.getByRole("link", { name: "Kammadam Bhagavathy Temple", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Kammadam Bhagavathy Temple" })).toBeVisible();
  await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", "noindex, follow");
});

test("offers the next listed festival when there is no match", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-10-31T09:00:00Z"));
  await page.goto("/theyyam/calendar");
  await expect(page).toHaveURL(/\/theyyam-calendar$/);
  await page.getByRole("button", { name: "This weekend" }).click();
  await expect(page.locator("[data-festival]:visible")).toHaveCount(0);
  const next = page.locator("[data-next-link]");
  await expect(next).toBeVisible();
  await expect(next).toHaveAttribute("href", /\/theyyam-calendar\//);
});

test("maps the filtered festival area and offers directions and WhatsApp planning", async ({ page }) => {
  await page.goto("/theyyam-calendar?district=kasaragod&from=2026-12-25&to=2026-12-26");
  await expect(page.getByRole("button", { name: "Apply filters" })).toBeVisible();
  const map = page.locator("[data-festival-map]");
  if ((await map.getAttribute("open")) === null) await map.locator("summary").click();
  const districtMap = map.getByRole("link", { name: "Open Kasaragod in Google Maps", exact: true });
  await expect(districtMap).toBeVisible();
  const districtUrl = new URL((await districtMap.getAttribute("href"))!);
  expect(districtUrl.hostname).toBe("www.google.com");
  expect(districtUrl.searchParams.get("query")).toBe("Kasaragod, Kerala, India");
  await expect(map.locator('[data-map-district="kannur"]')).toBeHidden();
  const maps = page.getByRole("link", { name: "Search Google Maps for Kammadam Bhagavathy Temple", exact: true });
  const mapsUrl = new URL((await maps.getAttribute("href"))!);
  expect(mapsUrl.hostname).toBe("www.google.com");
  expect(mapsUrl.searchParams.get("query")).toContain("Chittarikkal");
  await page.getByRole("link", { name: "Kammadam Bhagavathy Temple", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Sources", exact: true })).toBeVisible();
  await expect(page.getByText("Awaiting committee confirmation", { exact: true })).toHaveCount(0);
  const chat = new URL((await page.getByRole("link", { name: "Send enquiry on WhatsApp" }).getAttribute("href"))!);
  expect(chat.origin + chat.pathname).toBe("https://wa.me/917994156854");
  expect(chat.searchParams.get("text")).toMatch(/^Hi VERV team,/);
  const selectedFestival = (await page.locator(".festival-type").innerText()).split(" · ")[0];
  const selectedDates = await page.locator(".event-date").innerText();
  expect(chat.searchParams.get("text")).toContain(`we’d like to visit Kammadam Bhagavathy Temple in Kasaragod for the ${selectedFestival} (${selectedDates})`);
  expect(chat.searchParams.get("text")).toContain("we’d like to discuss other dates");
  expect(chat.searchParams.get("text")).toContain("Group size:");
});

test("shows distinct January listings for Kannur and Kasaragod", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-07T09:00:00Z"));
  await page.goto("/theyyam-calendar?district=kasaragod&from=2027-01-01&to=2027-01-31");
  // The Sources and Maps links include the shrine name as well.
  const kasaragodListing = page.getByRole("link", { name: "Sree Thirur Muchilottu Bhagavathi Kshethram", exact: true });
  const kannurListing = page.getByRole("link", { name: "Sree Thiruvarkad Bhagavathy Temple", exact: true });
  await expect(kasaragodListing).toBeVisible();
  await expect(kannurListing).toBeHidden();
  await page.getByRole("combobox", { name: "District" }).selectOption("kannur");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(kannurListing).toBeVisible();
  await expect(kasaragodListing).toBeHidden();
});

test("prefills a direct WhatsApp lead for calendar dates or a custom trip", async ({ page }) => {
  await page.goto("/theyyam-calendar");
  const chat = page.getByRole("link", { name: "Plan on WhatsApp", exact: true });
  await expect(chat).toBeVisible();
  const url = new URL((await chat.getAttribute("href"))!);
  expect(url.origin + url.pathname).toBe("https://wa.me/917994156854");
  const draft = url.searchParams.get("text");
  expect(draft).toMatch(/^Hi VERV team,/);
  expect(draft).toContain("dates from the calendar or a trip on my own dates");
  expect(draft).toContain("Travel date(s) or month:");
  expect(draft).toContain("Group size:");
  expect(draft).toContain("Starting from:");
  expect(draft).toContain("I’d like help with:");
});

test("browses the monthly grid and opens a shareable festival day", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-08T09:00:00Z"));
  await page.goto("/theyyam-calendar?district=kasaragod");
  await page.getByRole("button", { name: "Month", exact: true }).click();
  await expect(page.getByRole("heading", { name: "December 2026", exact: true })).toBeVisible();
  await page.getByRole("button", { name: /25 December 2026,/ }).click();
  await expect(page).toHaveURL(/day=2026-12-25/);
  await expect(page.getByRole("link", { name: "Kammadam Bhagavathy Temple", exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: /25 December 2026,/ })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Next month" }).click();
  await expect(page.getByRole("heading", { name: "January 2027", exact: true })).toBeVisible();
  await expect(page).toHaveURL(/month=2027-01/);
  await expect(page).not.toHaveURL(/day=/);
  await page.goBack();
  await expect(page.getByRole("heading", { name: "December 2026", exact: true })).toBeVisible();
});

test("uses the current Kerala date for the Today’s Theyyam shortcut", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-24T18:30:00Z"));
  await page.goto("/theyyam-calendar?district=kasaragod");
  await expect(page.locator("[data-today-note]")).toContainText("25 December 2026 (IST)");
  await page.getByRole("button", { name: "See today’s listings" }).click();
  await expect(page).toHaveURL(/when=today/);
  await expect(page.getByLabel("From", { exact: true })).toHaveValue("2026-12-25");
  await expect(page.getByLabel("To", { exact: true })).toHaveValue("2026-12-25");
  await expect(page.getByRole("link", { name: "Kammadam Bhagavathy Temple", exact: true })).toBeVisible();
});

test("shows an uncertain archive date in the month but excludes it from Today", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-01-15T09:00:00Z"));
  await page.goto("/theyyam-calendar?district=kannur&view=month&month=2027-01&day=2027-01-15");
  const shrine = page.getByRole("link", { name: "Karimbam Sree Kundathil Kavu Puthiya Bhagavathi Kshethram", exact: true });
  await expect(shrine).toBeVisible();
  await expect(shrine.locator("xpath=ancestor::li").getByText("Date needs verification")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Today in Theyyam" })).toBeVisible();
  await page.getByRole("button", { name: "See today’s listings" }).click();
  await expect(shrine).toBeHidden();
  await expect(page.locator('[data-date-review="true"]:visible')).toHaveCount(0);
  await page.getByRole("combobox", { name: "District" }).selectOption("kasaragod");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page).toHaveURL(/when=today/);
  await expect(page).not.toHaveURL(/from=/);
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

test("opens on the current month, shades busy days and offers that night on WhatsApp", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-08T09:00:00Z"));
  await page.goto("/theyyam-calendar");
  await expect(page.getByRole("heading", { name: "December 2026", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Month", exact: true })).toHaveAttribute("aria-pressed", "true");
  const today = page.getByRole("button", { name: /^Tuesday 8 December 2026,/ });
  await expect(today).toHaveAttribute("aria-pressed", "true");
  const busy = await page.locator("[data-month-grid] [data-heat]").evaluateAll((days) => days.map((day) => day.getAttribute("data-heat")));
  expect(busy.some((heat) => heat !== "0")).toBe(true);
  const night = page.getByRole("link", { name: "Plan this night on WhatsApp" });
  const text = new URL((await night.getAttribute("href"))!).searchParams.get("text");
  expect(text).toContain("on Tue 8 Dec");
  await page.getByRole("button", { name: "Upcoming" }).click();
  await expect(page).toHaveURL(/view=list/);
  await expect(page.locator("[data-month-panel]")).toBeHidden();
});

test("builds the festival enquiry from the nights and help chosen", async ({ page }) => {
  await page.goto("/theyyam-calendar/archive-elayavoor-sri-muchilott-bhagavathi-kshethram-2026-12-11");
  await expect(page.getByText(/VERV Travel, our on-ground team in Kannur/)).toBeVisible();
  await expect(page.getByText(/Nothing is booked until the temple authorities confirm the dates/)).toBeVisible();
  await page.getByRole("button", { name: /^Sat 12/ }).click();
  await page.getByRole("button", { name: "Stay", exact: true }).click();
  await page.getByRole("button", { name: "Storyteller / guide" }).click();
  await page.getByRole("button", { name: "More people" }).click();
  await page.getByLabel("Starting from").fill("Bengaluru");
  const text = new URL((await page.getByRole("link", { name: "Send enquiry on WhatsApp" }).getAttribute("href"))!).searchParams.get("text")!;
  expect(text).toMatch(/^Hi VERV team, we’d like to visit Elayavoor Sri Muchilott Bhagavathi Kshethram in Kannur/);
  expect(text).toContain("Nights: Sat 12 Dec");
  expect(text).toContain("Group size: 3");
  expect(text).toContain("Starting from: Bengaluru");
  expect(text).toContain("I’d like help with: stay, a storyteller / guide");
  await expect(page.getByRole("button", { name: /^Sat 12/ })).toHaveAttribute("aria-pressed", "true");
});
