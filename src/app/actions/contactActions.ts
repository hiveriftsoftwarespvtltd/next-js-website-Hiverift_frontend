import { apiClient, ENDPOINTS, API_BASE_URL } from "@/app/config/api.config";
import { getStoredUtmAttribution } from "@/app/utils/utm";
import { getAuthHeaders } from "@/app/config/auth";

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
      name: formData.get("name") || "",
      email: formData.get("email") || "",
      phone: formData.get("phone") || "",
      company: formData.get("company") || "",
      service: formData.get("service") || "",
      message: formData.get("message") || "",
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

    const response = await apiClient.post(`${ENDPOINTS.SUBMIT_FORM}/contact`, payload);
    return { success: true, data: response.data };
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
