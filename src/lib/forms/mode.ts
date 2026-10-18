/**
 * Forms are in TEST mode unless FORMS_MODE=live. Test mode never reaches a
 * real person: Resend mail goes to its test sink, MailerLite is not called.
 */
export const isLive = () => process.env.FORMS_MODE === "live";
export const RESEND_TEST_INBOX = "delivered@resend.dev";
