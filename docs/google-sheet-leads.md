# Store prompt sign-ups in a Google Sheet (owner)

When someone unlocks a prompt on `/prompts/...`, or the Theyyam guide on `/theyyam` (Source column `guide:theyyam`), the site adds one row to a private Google Sheet:
time, email, which prompt, which page, and the wording the reader agreed to. No email is sent
and nothing needs a paid plan. About 10 minutes.

## 1. Make the Sheet

1. In Google Sheets create a blank sheet named **Soul Sanchari sign-ups**. Keep it private (do not share it).
2. Leave it empty. The script writes the header row the first time.

## 2. Add the script

1. In the Sheet choose **Extensions → Apps Script**.
2. Delete the sample code and paste this:

```js
// Receives sign-ups from the Soul Sanchari website and appends them to this Sheet.
const SECRET = "PASTE-A-LONG-RANDOM-STRING-HERE"; // the same value goes in GOOGLE_SHEET_SECRET
const HEADERS = ["Time (UTC)", "Email", "Prompt", "Page", "Consent wording", "Status"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.secret !== SECRET) return reply({ ok: false, error: "forbidden" });
    const email = String(body.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return reply({ ok: false, error: "bad email" });

    lock.waitLock(10000);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    const row = [String(body.at || new Date().toISOString()), email, body.source, body.page, body.consent, "new"].map((v) => String(v || "").slice(0, 400));
    const target = sheet.getLastRow() + 1;
    // Store as plain text so nothing typed can run as a formula.
    sheet.getRange(target, 1, 1, row.length).setNumberFormat("@").setValues([row]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: "failed" });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
```

3. Replace `PASTE-A-LONG-RANDOM-STRING-HERE` with a long random string (for example 40 random letters and digits). Keep a copy; this is `GOOGLE_SHEET_SECRET`.
4. Click **Save**.

## 3. Publish it as a web app

1. **Deploy → New deployment → Select type → Web app.**
2. **Execute as:** Me. **Who has access:** Anyone.
3. Click **Deploy** and approve the permissions Google asks for (it only touches this Sheet).
4. Copy the **Web app URL** (it ends in `/exec`). This is `GOOGLE_SHEET_WEBHOOK_URL`.

"Anyone" only means anyone who has the URL and the secret can add a row. The URL is called from the
website's server and is never shown in the browser. If you ever change the script, use
**Deploy → Manage deployments → Edit → New version** so the URL stays the same.

## 4. Add the two values to Vercel

Vercel project → **Settings → Environment Variables** (Production and Preview):

| Name | Value |
|---|---|
| `GOOGLE_SHEET_WEBHOOK_URL` | the Web app URL |
| `GOOGLE_SHEET_SECRET` | the random string from step 2 |
| `LEADS_MODE` | `live` (sign-ups are only stored when this is `live`) |

`LEADS_MODE` is separate from `FORMS_MODE` on purpose: it switches on only the prompt pages, so the
other forms (contact, newsletter and so on) stay in test mode until Resend and MailerLite are set up.
Setting `FORMS_MODE=live` would also work, but it switches on every form.

Redeploy, unlock a prompt with your own email, and check that a row appears.

## Before you send the first email

A Sheet does not confirm that an address is real, and it cannot send mail or unsubscribe anyone.

1. Export the **Email** column (**File → Download → CSV**), remove duplicates and obvious typos.
2. Import it into the sender you choose (MailerLite, Brevo, Buttondown and similar are free to start).
3. Send from that tool, so every email carries an unsubscribe link, and set the **Status** column to `unsubscribed` for anyone who opts out.

The privacy notice already says the list is held in Google Sheets. Keep the Sheet private.
