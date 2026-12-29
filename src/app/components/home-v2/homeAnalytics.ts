import { getStoredUtmAttribution } from "@/app/utils/utm";

export type HomeAnalyticsEvent =
  | "proposal_form_submit"
  | "phone_click"
  | "email_click"
  | "whatsapp_click"
  | "portfolio_click"
  | "service_page_click"
  | "consultation_cta_click";

/**
 * Dispatches non-PII GA4 events for homepage interactions and conversions.
 * Personal form values (name, email, phone, message) are never sent.
 */
export function trackHomeEvent(
  eventName: HomeAnalyticsEvent,
  params: Record<string, string> = {}
): void {
  if (typeof window === "undefined") return;

  const attribution = getStoredUtmAttribution();
  const payload: Record<string, string> = {
    ...params,
    page_path: (window.location.pathname || "/").slice(0, 120),
  };

  if (attribution.utm_source) payload.utm_source = attribution.utm_source.slice(0, 80);
  if (attribution.utm_medium) payload.utm_medium = attribution.utm_medium.slice(0, 80);
  if (attribution.utm_campaign) payload.utm_campaign = attribution.utm_campaign.slice(0, 80);

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(["event", eventName, payload]);
}
