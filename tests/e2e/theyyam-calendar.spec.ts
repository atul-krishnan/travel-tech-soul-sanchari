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
  await page.getByRole("link", { name: "Kammadam Bhagavathy Temple", exact: true }).click();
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
  const chat = new URL((await page.getByRole("link", { name: "Plan on WhatsApp" }).getAttribute("href"))!);
  expect(chat.origin + chat.pathname).toBe("https://wa.me/917994156854");
  expect(chat.searchParams.get("text")).toMatch(/^Hi VERV team,/);
  expect(chat.searchParams.get("text")).toContain("Kammadam Bhagavathy Temple");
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

test("lets visitors read trip details and pricing before requesting a WhatsApp quote", async ({ page }) => {
  await page.goto("/theyyam-calendar");
  const explore = page.getByRole("link", { name: "Explore private Theyyam trips", exact: true });
  await expect(explore).toHaveAttribute("href", "#private-theyyam-trip");
  await explore.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#private-theyyam-trip$/);
  const trip = page.getByRole("region", { name: "Explore a private Theyyam trip" });
  await expect(trip.getByRole("heading", { name: "What you can plan" })).toBeVisible();
  await expect(trip.getByRole("heading", { name: "How pricing works" })).toBeVisible();
  await expect(trip.getByRole("heading", { name: "How booking works" })).toBeVisible();
  await expect(trip.getByText(/No online booking or payment/)).toBeVisible();
  const quote = trip.getByRole("link", { name: "Request a quote on WhatsApp" });
  const url = new URL((await quote.getAttribute("href"))!);
  expect(url.origin + url.pathname).toBe("https://wa.me/917994156854");
  expect(url.searchParams.get("text")).toMatch(/^Hi VERV team,.*quote for a private Theyyam trip/);
  expect(url.searchParams.get("text")).toContain("Group size:");
});
