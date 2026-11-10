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

test("Prompt unlock (Prompts)", async ({ page }) => {
  // The gated text must not be in the page that anyone can fetch.
  const html = await (await page.request.get("/prompts/woven-atlas")).text();
  expect(html).not.toContain("hand-cut, hand-painted paper architecture");

  await page.goto("/prompts/woven-atlas");
  const form = page.locator('form[data-ss-form="prompt-unlock"]');
  const reveal = page.locator("[data-prompt-reveal]");
  await expect(reveal).toBeHidden();

  await ready(page, form);
  await form.locator('button[type="submit"]').click();
  await expect(form.locator("[data-error-for]:visible").first()).toBeVisible();
  await form.getByLabel("Email address").fill("reader@example.com");
  await form.locator('button[type="submit"]').click();

  await expect(reveal).toBeVisible();
  await expect(reveal.locator("[data-prompt-text]")).toContainText("THE WOVEN ATLAS");
  await expect(reveal.locator("[data-tips] li").first()).toBeVisible();
  await expect(page.locator("[data-prompt-gate]")).toBeHidden();

  await reveal.getByRole("button", { name: "Copy prompt" }).click();
  await expect(reveal.locator("[data-copied]")).not.toBeEmpty();

  // Remembered on this device, so a return visit shows the prompt straight away.
  await page.reload();
  await expect(reveal.locator("[data-prompt-text]")).toContainText("THE WOVEN ATLAS");
  await expect(page.locator("[data-prompt-gate]")).toBeHidden();

  // Related reading sits below the prompt.
  await expect(page.getByRole("heading", { name: "Keep reading" })).toBeVisible();
  await expect(page.locator("article.story-card")).toHaveCount(3);
});

test("Prompt unlock page asks for the email first on a phone-sized screen", async ({ page }) => {
  await page.goto("/prompts/woven-atlas");
  const gate = page.locator("[data-prompt-gate]");
  await expect(gate).toBeVisible();
  const box = await gate.boundingBox();
  const viewport = page.viewportSize()!;
  expect(box!.y + 120, "the email box starts on the first screen").toBeLessThan(viewport.height);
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
