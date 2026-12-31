import { apiClient, ENDPOINTS, API_BASE_URL } from "@/app/config/api.config";
import { getStoredUtmAttribution } from "@/app/utils/utm";
import { getAuthHeaders } from "@/app/config/auth";

export const CRM_PUBLIC_WEBHOOK_URL =
  "https://api.hiveriftdesk.online/api/v1/leads/public-webhook";

export interface CrmWebhookLeadInput {
  name: string;
  phone: string;
  email?: string;
  city?: string;
  requirement: string;
  source?: string;
}

function inferCityFromSource(sourcePage: string, landingPage: string): string {
  const combined = `${sourcePage} ${landingPage}`.toLowerCase();
  if (combined.includes("noida")) return "Noida";
  if (combined.includes("gurgaon") || combined.includes("gurugram")) return "Gurgaon";
  if (combined.includes("faridabad")) return "Faridabad";
  if (combined.includes("ghaziabad")) return "Ghaziabad";
  if (combined.includes("dwarka")) return "Dwarka, New Delhi";
  return "Delhi";
}

/**
 * Forwards website lead submissions directly to HiveRift Desk CRM webhook
 * (`POST /api/v1/leads/public-webhook`) without blocking primary persistence.
 */
export async function forwardLeadToCrmWebhook(
  lead: CrmWebhookLeadInput
): Promise<boolean> {
  const cleanName = lead.name.trim();
  const cleanPhone = lead.phone.trim();
  if (!cleanName || !cleanPhone || cleanPhone.toUpperCase() === "N/A") {
    return false;
  }

  const body = {
    name: cleanName,
    phone: cleanPhone,
    email: (lead.email || "").trim(),
    city: (lead.city || "").trim() || "Delhi",
    requirement: lead.requirement.trim() || "Website Inquiry",
    source: lead.source || "website",
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(CRM_PUBLIC_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      console.error("CRM Public Webhook Failed:", response.status, errBody);
    }
    return response.ok;
  } catch (err) {
    console.warn("CRM Public Webhook Forward Error:", err);
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

function readFieldOrAttribution(
  formData: FormData,
  key: keyof ReturnType<typeof getStoredUtmAttribution>,
  fallback: string
): string {
  const val = formData.get(key);
  if (typeof val === "string" && val.trim()) {
    return val.trim();
  }
  return fallback;
}

export async function submitContactForm(formData: FormData) {
  try {
    const attribution = getStoredUtmAttribution();
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      company: String(formData.get("company") || ""),
      service: String(formData.get("service") || ""),
      message: String(formData.get("message") || ""),
      utm_source: readFieldOrAttribution(formData, "utm_source", attribution.utm_source),
      utm_medium: readFieldOrAttribution(formData, "utm_medium", attribution.utm_medium),
      utm_campaign: readFieldOrAttribution(formData, "utm_campaign", attribution.utm_campaign),
      utm_content: readFieldOrAttribution(formData, "utm_content", attribution.utm_content),
      utm_term: readFieldOrAttribution(formData, "utm_term", attribution.utm_term),
      gclid: readFieldOrAttribution(formData, "gclid", attribution.gclid),
      fbclid: readFieldOrAttribution(formData, "fbclid", attribution.fbclid),
      landing_page: readFieldOrAttribution(formData, "landing_page", attribution.landing_page),
      sourcePage: readFieldOrAttribution(formData, "sourcePage", attribution.sourcePage),
    };

    const explicitCity = String(formData.get("city") || "").trim();
    const crmRequirement = [
      payload.service.trim() ? `Service: ${payload.service.trim()}` : "",
      payload.company.trim() && payload.company.trim() !== "Not Specified"
        ? `Company: ${payload.company.trim()}`
        : "",
      payload.message.trim(),
    ]
      .filter(Boolean)
      .join(" | ")
      .slice(0, 1500);

    const [primaryResult, crmResult] = await Promise.allSettled([
      apiClient.post(`${ENDPOINTS.SUBMIT_FORM}/contact`, payload),
      forwardLeadToCrmWebhook({
        name: payload.name,
        phone: payload.phone,
        email: payload.email,
        city:
          explicitCity ||
          inferCityFromSource(payload.sourcePage, payload.landing_page),
        requirement: crmRequirement || "Website Inquiry",
        source: "website",
      }),
    ]);

    if (primaryResult.status === "fulfilled") {
      return { success: true, data: primaryResult.value.data };
    }

    if (crmResult.status === "fulfilled" && crmResult.value) {
      return { success: true, data: { crmSynced: true } };
    }

    const err: any = primaryResult.reason;
    console.error("Contact Form Submission Error:", err);
    return {
      success: false,
      message: err?.response?.data?.message || err?.message || "Failed to submit inquiry.",
    };
  } catch (error: any) {
    console.error("Contact Form Submission Error:", error);
    return {
      success: false,
      message: error?.response?.data?.message || error?.message || "Failed to submit inquiry.",
    };
  }
}

export async function submitJobApplication(formData: FormData) {
  try {
    const isFormData = typeof FormData !== "undefined" && formData instanceof FormData;
    const attribution = getStoredUtmAttribution();

    if (isFormData) {
      const entries: [string, string][] = [
        ["utm_source", attribution.utm_source],
        ["utm_medium", attribution.utm_medium],
        ["utm_campaign", attribution.utm_campaign],
        ["utm_content", attribution.utm_content],
        ["utm_term", attribution.utm_term],
        ["gclid", attribution.gclid],
        ["fbclid", attribution.fbclid],
        ["landing_page", attribution.landing_page],
        ["sourcePage", attribution.sourcePage],
      ];
      for (const [k, fallback] of entries) {
        if (!formData.get(k) && fallback) {
          formData.set(k, fallback);
        }
      }

      const baseUrl = API_BASE_URL.replace(/\/$/, "");
      const url = `${baseUrl}${ENDPOINTS.SUBMIT_FORM}`;
      const res = await fetch(url, { method: "POST", body: formData });
      const json = await res.json();
      if (!res.ok) {
        const errMsg = Array.isArray(json?.message)
          ? json.message.join(", ")
          : json?.message || `Application failed with status ${res.status}`;
        throw new Error(errMsg);
      }
      return { success: true, data: json };
    }
    const response = await apiClient.post(ENDPOINTS.SUBMIT_FORM, formData);
    return { success: true, data: response.data };
  } catch (error: any) {
    console.error("Job Application Submission Error:", error);
    return {
      success: false,
      message: error?.response?.data?.message || error?.message || "Failed to submit application.",
    };
  }
}

export async function getContactSubmissions() {
  try {
    const response = await apiClient.get(ENDPOINTS.SUBMIT_FORM, { headers: getAuthHeaders() });
    return {
      success: true,
      data: response.data?.data || response.data || [],
    };
  } catch (error: any) {
    console.error("Fetch Submissions Error:", error);
    return {
      success: false,
      message: error?.response?.data?.message || error?.message || "Failed to fetch form submissions.",
      data: [],
    };
  }
}

export async function deleteSubmission(id: string) {
  try {
    const response = await apiClient.delete(`${ENDPOINTS.SUBMIT_FORM}/${id}`, { headers: getAuthHeaders() });
    return { success: true, data: response.data };
  } catch (error: any) {
    console.error("Delete Submission Error:", error);
    return {
      success: false,
      message: error?.response?.data?.message || error?.message || "Failed to delete submission.",
    };
  }
}

export async function updateSubmissionStatus(id: string, status: string) {
  try {
    const response = await apiClient.patch(`${ENDPOINTS.SUBMIT_FORM}/${id}/status`, { status }, { headers: getAuthHeaders() });
    return { success: true, data: response.data };
  } catch (error: any) {
    console.error("Update Status Error:", error);
    return {
      success: false,
      message: error?.response?.data?.message || error?.message || "Failed to update status.",
    };
  }
}

export async function purgeAllSubmissions() {
  try {
    const response = await apiClient.delete(`${ENDPOINTS.SUBMIT_FORM}/purge-all`, { headers: getAuthHeaders() });
    return { success: true, message: response.data?.message || "All old queries cleared successfully." };
  } catch (error: any) {
    console.error("Purge Submissions Error:", error);
    return {
      success: false,
      message: error?.response?.data?.message || error?.message || "Failed to purge queries.",
    };
  }
}

export async function updateSubmissionDetails(
  id: string,
  details: { status?: string; priority?: string; assignedTo?: string; followUpDate?: string; note?: string; author?: string }
) {
  try {
    const response = await apiClient.patch(`${ENDPOINTS.SUBMIT_FORM}/${id}/details`, details, { headers: getAuthHeaders() });
    return { success: true, data: response.data?.data, message: response.data?.message };
  } catch (error: any) {
    console.error("Update Query Details Error:", error);
    return {
      success: false,
      message: error?.response?.data?.message || error?.message || "Failed to update query details.",
    };
  }
}

export async function addSubmissionNote(id: string, note: string, author?: string) {
  try {
    const response = await apiClient.post(`${ENDPOINTS.SUBMIT_FORM}/${id}/notes`, { note, author }, { headers: getAuthHeaders() });
    return { success: true, data: response.data?.data, message: response.data?.message };
  } catch (error: any) {
    console.error("Add Query Note Error:", error);
    return {
      success: false,
      message: error?.response?.data?.message || error?.message || "Failed to add internal note.",
    };
  }
}
