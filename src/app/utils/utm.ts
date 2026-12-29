export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
] as const;

export type UtmKey = (typeof UTM_KEYS)[number];

export interface UtmAttribution {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  gclid: string;
  fbclid: string;
  landing_page: string;
  sourcePage: string;
}

const LANDING_PAGE_KEY = "landing_page";

function safeGetSessionStorage(key: string): string {
  if (typeof window === "undefined") return "";
  try {
    return window.sessionStorage.getItem(key) || "";
  } catch {
    return "";
  }
}

function safeSetSessionStorage(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

/**
 * Persists UTM parameters from the current URL and initial landing page in
 * sessionStorage so campaign attribution survives client-side navigation.
 */
export function captureUtmParams(): void {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  for (const key of UTM_KEYS) {
    const val = params.get(key)?.trim();
    if (val) {
      safeSetSessionStorage(key, val);
    }
  }

  if (!safeGetSessionStorage(LANDING_PAGE_KEY)) {
    safeSetSessionStorage(LANDING_PAGE_KEY, window.location.pathname || "/");
  }
}

/**
 * Returns the persisted UTM attribution fields plus the current page path.
 */
export function getStoredUtmAttribution(): UtmAttribution {
  if (typeof window === "undefined") {
    return {
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
      utm_content: "",
      utm_term: "",
      gclid: "",
      fbclid: "",
      landing_page: "",
      sourcePage: "",
    };
  }

  const params = new URLSearchParams(window.location.search);
  const readField = (key: UtmKey) =>
    params.get(key)?.trim() || safeGetSessionStorage(key);

  const landingPage =
    safeGetSessionStorage(LANDING_PAGE_KEY) || window.location.pathname || "/";

  return {
    utm_source: readField("utm_source"),
    utm_medium: readField("utm_medium"),
    utm_campaign: readField("utm_campaign"),
    utm_content: readField("utm_content"),
    utm_term: readField("utm_term"),
    gclid: readField("gclid"),
    fbclid: readField("fbclid"),
    landing_page: landingPage,
    sourcePage: window.location.pathname || "/",
  };
}

/**
 * Synchronizes hidden UTM and landing_page inputs across all <form> elements
 * in the DOM so both DOM inspection tools and native form posts include them.
 */
export function syncHiddenUtmFields(root?: ParentNode): void {
  if (typeof document === "undefined") return;

  const attribution = getStoredUtmAttribution();
  const fields: (UtmKey | typeof LANDING_PAGE_KEY)[] = [
    ...UTM_KEYS,
    LANDING_PAGE_KEY,
  ];
  const container = root || document;

  container.querySelectorAll("form").forEach((form) => {
    for (const field of fields) {
      const value = attribution[field] || "";
      let input = form.querySelector<HTMLInputElement>(
        `input[type="hidden"][name="${field}"]`
      );
      if (!input) {
        input = document.createElement("input");
        input.type = "hidden";
        input.name = field;
        form.appendChild(input);
      }
      if (input.value !== value) {
        input.value = value;
      }
    }
  });
}

