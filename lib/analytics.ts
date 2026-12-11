// Google Analytics (GA4) + the Google Ads tag, loaded only after the visitor taps Accept
// on the cookie banner. Nothing here runs in development.

const GA_MEASUREMENT_ID = "G-VWN7ZZQMN7";
const GADS_ID = "AW-18158357587";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export function hasAnalyticsConsent(): boolean {
  try {
    return localStorage.getItem("cookie_consent") === "accepted";
  } catch {
    return false;
  }
}

/**
 * Loads the Google tag once. Safe to call repeatedly — on page load for returning visitors,
 * and straight from the cookie banner the moment a first-time visitor accepts, so their
 * first page view counts. GA4 then follows in-app navigation on its own.
 */
export function loadAnalytics(): void {
  if (process.env.NODE_ENV !== "production") return;
  if (typeof window === "undefined" || window.gtag || !hasAnalyticsConsent()) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);
  window.gtag("config", GADS_ID);

  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.async = true;
  document.head.appendChild(script);
}

/** Sends a GA4 event if analytics is running; does nothing otherwise. */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  window.gtag?.("event", name, params);
}
