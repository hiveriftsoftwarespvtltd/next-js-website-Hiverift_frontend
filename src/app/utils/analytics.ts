import { getStoredUtmAttribution } from "./utm";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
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
  if (attribution.utm_term) cleanParams.utm_term = attribution.utm_term.slice(0, 80);
  if (attribution.gclid) cleanParams.gclid = attribution.gclid.slice(0, 120);
  if (attribution.fbclid) cleanParams.fbclid = attribution.fbclid.slice(0, 120);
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
  if (typeof window !== "undefined" && typeof window.fbq === "function" && !isAdminPath()) {
    window.fbq("track", "Lead", {
      content_category: (serviceCategory || "General").slice(0, 80),
      content_name: formSource.slice(0, 80),
    });
  }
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

/**
 * Fires once per case study detail page view with non-PII project metadata.
 */
export function trackCaseStudyView(
  projectId: string,
  projectTitle: string,
  ownership: "client" | "hiverift-product" = "client"
): void {
  dispatchGaEvent("case_study_view", {
    project_id: projectId.slice(0, 80),
    project_title: projectTitle.slice(0, 100),
    project_ownership: ownership,
  });
}

/**
 * Fires when a visitor clicks a high-intent project or proposal CTA.
 */
export function trackProjectCtaClick(
  ctaLocation: string,
  contextLabel: string
): void {
  dispatchGaEvent("project_cta_click", {
    cta_location: ctaLocation.slice(0, 80),
    context_label: contextLabel.slice(0, 80),
  });
}

/**
 * Fires once when a visitor begins interacting with a proposal or enquiry form.
 */
export function trackProposalFormStart(formSource: string): void {
  dispatchGaEvent("proposal_form_start", {
    form_source: formSource.slice(0, 80),
  });
}

/**
 * Fires on accepted proposal/enquiry submission after backend confirmation.
 * Does NOT auto-classify a lead as `qualified_lead` based on budget selection alone.
 */
export function trackProposalFormSubmit(
  formSource: string,
  serviceCategory?: string,
  budgetRange?: string
): void {
  const params: Record<string, string> = {
    form_source: formSource.slice(0, 80),
    service_category: (serviceCategory || "General").slice(0, 80),
  };
  if (budgetRange) {
    params.budget_range = budgetRange.slice(0, 60);
  }
  dispatchGaEvent("proposal_form_submit", params);

  if (
    formSource === "homepage_proposal_builder" &&
    typeof window !== "undefined" &&
    typeof window.fbq === "function" &&
    !isAdminPath()
  ) {
    window.fbq("track", "Lead", {
      content_category: (serviceCategory || "General").slice(0, 80),
      content_name: formSource.slice(0, 80),
    });
  }
}

/**
 * Fires ONLY when explicit lead qualification criteria are verified (e.g., CRM
 * or multi-criteria qualification confirmation, never from a budget pill alone).
 */
export function trackQualifiedLead(
  formSource: string,
  serviceCategory: string,
  qualificationBasis: string
): void {
  dispatchGaEvent("qualified_lead", {
    form_source: formSource.slice(0, 80),
    service_category: (serviceCategory || "General").slice(0, 80),
    qualification_basis: qualificationBasis.slice(0, 80),
  });
}

/**
 * Fires ONLY after a meeting has genuinely been confirmed (not on unconfirmed
 * office-visit request forms).
 */
export function trackMeetingBooked(source: string): void {
  dispatchGaEvent("meeting_booked", {
    booking_source: source.slice(0, 80),
  });
}
