/**
 * Thin, provider-agnostic event tracking.
 * Every call is a no-op unless the matching script was loaded (IDs supplied via env).
 */

export type TrackEvent =
  | "cta_click"
  | "phone_click"
  | "email_click"
  | "contact_form_start"
  | "contact_form_submit"
  | "contact_form_error"
  | "service_card_click"
  | "portfolio_filter"
  | "case_study_view"
  | "newsletter_signup";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    lintrk?: (...args: unknown[]) => void;
  }
}

const metaStandardEvents: Partial<Record<TrackEvent, string>> = {
  contact_form_submit: "Lead",
  newsletter_signup: "Subscribe",
  phone_click: "Contact",
  email_click: "Contact",
};

export function track(event: TrackEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined));

  try {
    // Google Tag Manager (and GA4 via GTM)
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event, ...clean });
    }
    // GA4 via gtag.js
    window.gtag?.("event", event, clean);
    // Meta Pixel
    if (window.fbq) {
      const standard = metaStandardEvents[event];
      if (standard) window.fbq("track", standard, clean);
      else window.fbq("trackCustom", event, clean);
    }
    // LinkedIn Insight conversion (only for successful enquiries)
    const conversionId = process.env.NEXT_PUBLIC_LINKEDIN_CONVERSION_ID;
    if (event === "contact_form_submit" && conversionId && window.lintrk) {
      window.lintrk("track", { conversion_id: Number(conversionId) });
    }
  } catch {
    // Tracking must never break the UI.
  }

  if (process.env.NODE_ENV === "development") {
    console.debug("[track]", event, clean);
  }
}
