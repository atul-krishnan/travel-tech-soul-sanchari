// Consent-gated Google Analytics 4. The gtag script is only requested after
// the reader allows analytics; advertising features stay off either way.
const rawId = import.meta.env.PUBLIC_GA_MEASUREMENT_ID as string | undefined;
export const gaMeasurementId = rawId && /^G-[A-Z0-9]{4,20}$/.test(rawId) ? rawId : undefined;

export type Consent = "granted" | "denied";
const KEY = "ss:analytics-consent";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export function getConsent(): Consent | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer ?? [];
  // gtag expects the arguments object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

let loaded = false;
function load(id: string) {
  if (loaded) return;
  loaded = true;
  window.gtag = gtag;
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  gtag("js", new Date());
  gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(s);
}

function clearGaCookies() {
  const host = location.hostname.replace(/^www\./, "");
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    for (const domain of ["", `; domain=.${host}`, `; domain=${location.hostname}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    }
  }
}

export function setConsent(choice: Consent, id: string) {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    /* storage blocked: the choice applies to this page view only */
  }
  if (choice === "granted") load(id);
  else {
    if (loaded) window.gtag?.("consent", "update", { analytics_storage: "denied" });
    clearGaCookies();
  }
}

export function trackWhatsAppClick(source: string) {
  if (loaded && getConsent() === "granted") window.gtag?.("event", "whatsapp_click", { link_placement: source });
}

export function trackFormSent(form: string) {
  if (loaded && getConsent() === "granted") window.gtag?.("event", "form_submit", { form_name: form });
}
