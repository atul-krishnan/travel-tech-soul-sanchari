import { expect, test, type Page, type Locator } from "@playwright/test";

// Forms run in test mode (FORMS_MODE=test): nothing is sent to real people.
async function ready(page: Page, form: Locator) {
  // Pretend the form was opened a while ago so the fill-time check passes.
  await form.evaluate((f) => {
    const s = f.querySelector<HTMLInputElement>('input[name="_started"]');
    if (s) s.value = String(Date.now() - 10_000);
  });
}

async function submitEmptyThenValid(page: Page, form: Locator, fill: () => Promise<void>, success: RegExp) {
  await ready(page, form);
  await form.locator('button[type="submit"]').click();
  await expect(form.locator("[data-error-for]:visible").first()).toBeVisible();
  await expect(form.locator('[aria-invalid="true"]').first()).toBeFocused();
  await fill();
  await form.locator('button[type="submit"]').click();
  await expect(form.locator(".form-status")).toHaveText(success);
}

test("Sanchari Letter (footer band)", async ({ page }) => {
  await page.goto("/stories");
  const form = page.locator('form[data-ss-form="newsletter"]');
  await submitEmptyThenValid(page, form, async () => {
    await form.getByLabel("Culture and history").check();
    await form.getByLabel("Email address").fill("reader@example.com");
  }, /confirm your email/);
});

test("Season calendar (Kerala hub)", async ({ page }) => {
  await page.goto("/destinations/kerala");
  const form = page.locator('form[data-ss-form="season-calendar"]');
  await submitEmptyThenValid(page, form, async () => {
    await form.getByLabel("Email address").fill("reader@example.com");
    await form.getByLabel("Jan to Feb").check();
    await form.getByLabel(/Send me one letter a month/).check();
  }, /calendar opens/);
});

test("Kavu or committee date (Kerala hub)", async ({ page }) => {
  await page.goto("/destinations/kerala");
  const form = page.locator('form[data-ss-form="kavu"]');
  await submitEmptyThenValid(page, form, async () => {
    await form.getByLabel("Kavu or shrine name").fill("Example kavu");
    await form.getByLabel("Village and district").fill("Village, Kannur");
    await form.getByLabel("Date or dates").fill("14 to 16 January");
    await form.getByLabel("A contact we can confirm with").fill("committee@example.com");
    await form.getByLabel(/I am part of this committee/).check();
  }, /check these details with the committee/);
});

test("Resource gate (Resources)", async ({ page }) => {
  await page.goto("/resources");
  const form = page.locator('form[data-ss-form="resource-gate"]').first();
  await submitEmptyThenValid(page, form, async () => {
    await form.getByLabel("Email address").fill("reader@example.com");
  }, /Check your inbox/);
});

test("Resource request (Resources)", async ({ page }) => {
  await page.goto("/resources");
  const form = page.locator('form[data-ss-form="resource-request"]');
  await submitEmptyThenValid(page, form, async () => {
    await form.getByLabel("What are you planning?").fill("A family trip to Rajasthan");
  }, /goes on the list/);
});

test("Suggest a place (Destinations)", async ({ page }) => {
  await page.goto("/destinations");
  const form = page.locator('form[data-ss-form="suggest-place"]');
  await submitEmptyThenValid(page, form, async () => {
    await form.getByLabel("Place or topic").fill("Majuli");
  }, /read every suggestion/);
});

test("Contact (About)", async ({ page }) => {
  await page.goto("/about");
  const form = page.locator('form[data-ss-form="contact"]');
  await submitEmptyThenValid(page, form, async () => {
    await form.getByLabel("Your name").fill("Asha");
    await form.getByLabel("Email", { exact: false }).first().fill("asha@example.com");
    await form.getByLabel("Message").fill("Hello");
  }, /with the editor/);
});

test("Corrections (About and every story)", async ({ page }) => {
  await page.goto("/about");
  const about = page.locator('form[data-ss-form="correction"]');
  await submitEmptyThenValid(page, about, async () => {
    await about.getByLabel("Which story? (link or title)").fill("Kerala data story");
    await about.getByLabel("What should change, and what is your source?").fill("A figure");
  }, /dated note/);

  await page.goto("/blog/kerala-visitors-few-go-north");
  const story = page.locator('form[data-ss-form="correction"]');
  await expect(story.locator('input[name="storyUrl"]')).toHaveValue("/blog/kerala-visitors-few-go-north");
  await submitEmptyThenValid(page, story, async () => {
    await story.getByLabel("What should we know?").fill("Kasaragod figure");
  }, /dated note/);
});

test("Collaboration enquiry (Collaborate)", async ({ page }) => {
  await page.goto("/collaborate");
  const form = page.locator('form[data-ss-form="collaboration"]');
  await submitEmptyThenValid(page, form, async () => {
    await form.getByLabel("Your name").fill("Ravi");
    await form.getByLabel("Organisation").fill("Homestay");
    await form.getByLabel("Work email").fill("ravi@example.org");
    await form.getByLabel("Stay or experience feature").check();
    await form.getByLabel("Tell us about the story or the place").fill("We run a homestay");
    await form.getByLabel(/paid work is always labelled/).check();
  }, /reply personally/);
});

test("no personal data ends up in the URL, even without JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/about");
  const form = page.locator('form[data-ss-form="contact"]');
  await form.getByLabel("Your name").fill("Asha");
  await form.getByLabel("Email", { exact: false }).first().fill("asha@example.com");
  await form.getByLabel("Message").fill("Hello");
  await form.locator('button[type="submit"]').click();
  await expect(page).toHaveURL(/\/thanks\?form=contact&status=sent$/);
  expect(page.url()).not.toContain("asha");
  await ctx.close();
});
