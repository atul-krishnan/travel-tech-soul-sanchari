import { test } from "@playwright/test";
import { PAGES } from "./pages";

// Full-page screenshots at 1280 and 390 for side-by-side review with the
// boards. Written to test-results/screenshots; not a pixel assertion.
test.describe.configure({ mode: "parallel" });
for (const page of PAGES) {
  test(`screenshot: ${page.name}`, async ({ page: p }, info) => {
    test.skip(!process.env.SCREENSHOTS, "set SCREENSHOTS=1 to capture");
    await p.goto(page.path, { waitUntil: "networkidle" });
    await p.screenshot({ path: `test-results/screenshots/${page.name}-${info.project.name}.png`, fullPage: true });
  });
}
