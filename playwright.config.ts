import { defineConfig, devices } from "@playwright/test";

const PORT = 4321;
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  expect: { timeout: 15_000 },
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } } },
    { name: "mobile", use: { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
  webServer: {
    // Forms stay in test mode: nothing reaches MailerLite or a real inbox.
    command: `node node_modules/astro/bin/astro.mjs dev --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: { FORMS_MODE: "test", FORMS_RATE_LIMIT: "1000", PUBLIC_GA_MEASUREMENT_ID: "G-TEST1234" },
  },
});
