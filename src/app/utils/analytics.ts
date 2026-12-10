import { getStoredUtmAttribution } from "./utm";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function isAdminPath(): boolean {
  if (typeof window === "undefined") return false;
  const path = window.location.pathname || "";
  return path.startsWith("/admin") || path === "/login";
}

function dispatchGaEvent(
  eventName: string,
  params: Record<string, string>
): void {
  if (typeof window === "undefined" || isAdminPath()) return;

  const attribution = getStoredUtmAttribution();
  const cleanParams: Record<string, string> = {
    ...params,
    page_path: (window.location.pathname || "/").slice(0, 120),
  };

  if (attribution.utm_source) cleanParams.utm_source = attribution.utm_source.slice(0, 80);
  if (attribution.utm_medium) cleanParams.utm_medium = attribution.utm_medium.slice(0, 80);
  if (attribution.utm_campaign) cleanParams.utm_campaign = attribution.utm_campaign.slice(0, 80);
  if (attribution.utm_content) cleanParams.utm_content = attribution.utm_content.slice(0, 80);
  if (attribution.landing_page) cleanParams.landing_page = attribution.landing_page.slice(0, 120);

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, cleanParams);
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(["event", eventName, cleanParams]);
}

/**
 * Dispatches a single non-PII GA4 `form_submit` conversion event after server acceptance.
 * Never pass user name, email, phone, or message content into GA4.
 */
export function trackLeadConversion(formSource: string, serviceCategory?: string): void {
  dispatchGaEvent("form_submit", {
    form_source: formSource.slice(0, 80),
    service_category: (serviceCategory || "General").slice(0, 80),
  });
}

/**
 * Dispatches a single non-PII GA4 click event (`phone_click` or `click_whatsapp`)
 * with page and link placement context.
 */
export function trackContactClick(
  channel: "phone" | "whatsapp",
  linkLocation: string
): void {
  const eventName = channel === "phone" ? "phone_click" : "click_whatsapp";
  dispatchGaEvent(eventName, {
    contact_channel: channel,
    link_location: linkLocation.slice(0, 80),
  });
}

/**
 * Dispatches a single non-PII `thank_you_page_view` conversion event on `/thank-you`.
 */
export function trackThankYouPageView(): void {
  dispatchGaEvent("thank_you_page_view", {
    page_title: typeof document !== "undefined" ? document.title.slice(0, 100) : "Thank You",
  });
}
