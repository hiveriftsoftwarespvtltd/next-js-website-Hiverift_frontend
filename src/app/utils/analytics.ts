/**
 * Dispatches a non-PII GA4 lead conversion event after server acceptance.
 * Never pass user name, email, phone, or message content into GA4.
 */
export function trackLeadConversion(formSource: string, serviceCategory?: string): void {
  if (typeof window === "undefined") return;
  const gtagFn = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtagFn === "function") {
    gtagFn("event", "generate_lead", {
      form_source: formSource,
      service_category: (serviceCategory || "General").slice(0, 80),
    });
  }
}

/**
 * Dispatches a non-PII GA4 click event for Phone or WhatsApp CTAs.
 */
export function trackContactClick(
  channel: "phone" | "whatsapp",
  linkLocation: string
): void {
  if (typeof window === "undefined") return;
  const gtagFn = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtagFn === "function") {
    gtagFn("event", "contact_click", {
      contact_channel: channel,
      link_location: linkLocation.slice(0, 80),
    });
  }
}
