import { apiClient } from "@/app/config/api.config";
import { getAuthHeaders } from "@/app/config/auth";
import { getStoredUtmAttribution } from "@/app/utils/utm";

export interface PublicMarket {
  code: string;
  name: string;
  currencyCode: string;
  currencySymbol: string;
  locale: string;
  dialCode: string;
  taxLabel: string;
  taxRatePercent: number;
}

export interface PublicQuestionOption {
  value: string;
  label: string;
  description?: string;
}

export interface PublicConditionalQuestion {
  key: string;
  label: string;
  helpText?: string;
  type: "single_select" | "multi_select" | "boolean";
  required: boolean;
  dependsOnKey?: string;
  dependsOnValues?: string[];
  options: PublicQuestionOption[];
}

export interface PublicPricingService {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  billingModel: "one_time" | "recurring" | "hybrid";
  questions: PublicConditionalQuestion[];
}

export interface PricingPublicConfig {
  markets: PublicMarket[];
  services: PublicPricingService[];
  benchmarkLastUpdated: string;
  industries: string[];
}

export interface MoneyBreakdown {
  subtotal: number;
  discount: number;
  taxAmount: number;
  totalWithTax: number;
}

export interface ServiceBreakdownItem {
  serviceSlug: string;
  serviceName: string;
  category: string;
  billingModel: string;
  selectedOptionLabels: string[];
  estimatedTimelineWeeks: { min: number; max: number };
  includedDeliverables: string[];
  market: {
    oneTimeLow: number;
    oneTimeMid: number;
    oneTimeHigh: number;
    recurringMonthlyLow: number;
    recurringMonthlyMid: number;
    recurringMonthlyHigh: number;
    benchmarkMeta: {
      sourceName: string;
      sourceUrl: string;
      sourceType: string;
      effectiveDate: string;
      geographicScope: string;
      confidenceLevel: string;
      methodologyNotes: string;
      appliedGeoMultiplier: number;
      isRegionalOverride: boolean;
    };
  };
  hiverift: {
    oneTimeSubtotal: number;
    oneTimeAfterDiscount: number;
    recurringMonthlySubtotal: number;
    recurringMonthlyAfterDiscount: number;
    appliedGeoMultiplier: number;
    isRegionalOverride: boolean;
  };
  savings: {
    oneTimeVsMarketMid: number;
    recurringMonthlyVsMarketMid: number;
    yearOneTotalSavings: number;
    yearOneSavingsPercent: number;
  };
}

export interface PricingCalculationResult {
  calculatedAt: string;
  methodologySummary: string;
  market: {
    code: string;
    name: string;
    currencyCode: string;
    currencySymbol: string;
    locale: string;
    exchangeRateFromUsd: number;
    taxLabel: string;
    taxRatePercent: number;
  };
  parameters: {
    complexity: "basic" | "standard" | "advanced" | "enterprise";
    timelineUrgency: "flexible" | "standard" | "accelerated" | "urgent";
    serviceCount: number;
    bundleDiscountPercent: number;
  };
  marketTotals: {
    oneTimeLow: MoneyBreakdown;
    oneTimeMid: MoneyBreakdown;
    oneTimeHigh: MoneyBreakdown;
    recurringMonthlyLow: MoneyBreakdown;
    recurringMonthlyMid: MoneyBreakdown;
    recurringMonthlyHigh: MoneyBreakdown;
    yearOneMidTotalWithTax: number;
  };
  hiveriftTotals: {
    oneTime: MoneyBreakdown;
    recurringMonthly: MoneyBreakdown;
    yearOneTotalWithTax: number;
  };
  savingsSummary: {
    oneTimeSavingsPreTax: number;
    recurringMonthlySavingsPreTax: number;
    yearOneSavingsPreTax: number;
    yearOneSavingsWithTax: number;
    yearOneSavingsPercent: number;
  };
  estimatedTimelineWeeks: { min: number; max: number };
  serviceBreakdowns: ServiceBreakdownItem[];
}

export function formatMoney(
  amount: number,
  currencyCode: string,
  locale: string
): string {
  try {
    return new Intl.NumberFormat(locale || "en-US", {
      style: "currency",
      currency: currencyCode || "USD",
      maximumFractionDigits: 0,
    }).format(Math.round(amount || 0));
  } catch {
    return `${currencyCode} ${Math.round(amount || 0).toLocaleString()}`;
  }
}

export async function getPricingConfigApi(): Promise<{
  success: boolean;
  data?: PricingPublicConfig;
  message?: string;
}> {
  try {
    const res = await apiClient.get("/pricing-calculator/config", {
      timeout: 4500,
    });
    return { success: true, data: res.data?.data };
  } catch (err: any) {
    return {
      success: false,
      message:
        err?.response?.data?.message ||
        err?.message ||
        "Unable to load pricing calculator configuration.",
    };
  }
}

export async function previewPricingCalculatorApi(payload: {
  marketCode: string;
  selectedServices: string[];
  projectAnswers: Record<string, Record<string, string | string[] | boolean>>;
  complexity: "basic" | "standard" | "advanced" | "enterprise";
  timelineUrgency: "flexible" | "standard" | "accelerated" | "urgent";
}): Promise<{
  success: boolean;
  data?: { calculation: PricingCalculationResult };
  message?: string;
}> {
  try {
    const res = await apiClient.post("/pricing-calculator/preview", payload, {
      timeout: 6000,
    });
    return { success: true, data: res.data?.data };
  } catch (err: any) {
    const msg = err?.response?.data?.message;
    return {
      success: false,
      message: Array.isArray(msg)
        ? msg.join(" ")
        : msg || err?.message || "Unable to compute live estimate.",
    };
  }
}

export async function submitPricingCalculatorApi(payload: {
  name: string;
  businessEmail: string;
  mobileNumber: string;
  businessName: string;
  country: string;
  marketCode: string;
  city: string;
  industry: string;
  selectedServices: string[];
  projectAnswers: Record<string, Record<string, string | string[] | boolean>>;
  complexity: "basic" | "standard" | "advanced" | "enterprise";
  timelineUrgency: "flexible" | "standard" | "accelerated" | "urgent";
  notes?: string;
  website?: string;
  businessSize?: string;
  supportTier?: string;
  estimatedBudget?: string;
  consentAccepted: boolean;
  websiteUrl?: string;
  formStartedAt: number;
  sessionId: string;
}): Promise<{
  success: boolean;
  data?: {
    submissionId: string;
    estimateToken: string;
    isDuplicate: boolean;
    crmSyncStatus: string;
    emailStatus: { internalSent: boolean; customerSent: boolean };
    lead: {
      name: string;
      businessName: string;
      businessEmail: string;
      country: string;
      city: string;
      industry: string;
    };
    calculation: PricingCalculationResult;
  };
  message?: string;
}> {
  try {
    const attribution = getStoredUtmAttribution();
    const res = await apiClient.post("/pricing-calculator/submit", {
      ...payload,
      utm_source: attribution.utm_source || "",
      utm_medium: attribution.utm_medium || "",
      utm_campaign: attribution.utm_campaign || "",
      utm_content: attribution.utm_content || "",
      utm_term: attribution.utm_term || "",
      gclid: attribution.gclid || "",
      fbclid: attribution.fbclid || "",
      landing_page: attribution.landing_page || "/pricing-calculator",
      sourcePage: "/pricing-calculator",
    });
    return { success: true, data: res.data?.data };
  } catch (err: any) {
    const msg = err?.response?.data?.message;
    return {
      success: false,
      message: Array.isArray(msg)
        ? msg.join(" ")
        : msg || err?.message || "Failed to generate estimate.",
    };
  }
}

export async function getEstimateByTokenApi(token: string) {
  try {
    const res = await apiClient.get(`/pricing-calculator/estimate/${token}`);
    return { success: true, data: res.data?.data };
  } catch (err: any) {
    return {
      success: false,
      message: err?.response?.data?.message || "Estimate report not found.",
    };
  }
}

export async function trackPricingEventApi(payload: {
  sessionId: string;
  eventType:
    | "calculator_view"
    | "market_selected"
    | "service_selected"
    | "step_completed"
    | "lead_submitted"
    | "estimate_unlocked"
    | "report_printed"
    | "consultation_cta_clicked";
  stepNumber?: number;
  marketCode?: string;
  selectedServices?: string[];
  metadata?: Record<string, any>;
}) {
  try {
    const attribution = getStoredUtmAttribution();
    await apiClient.post("/pricing-calculator/analytics", {
      ...payload,
      utm_source: attribution.utm_source || "",
      utm_medium: attribution.utm_medium || "",
      utm_campaign: attribution.utm_campaign || "",
    });
  } catch {
    // Non-blocking analytics call
  }
}

// ==================== ADMIN API ACTIONS ====================

export async function getAdminPricingOverviewApi() {
  try {
    const res = await apiClient.get("/pricing-calculator/admin/overview", {
      headers: getAuthHeaders(),
    });
    return { success: true, data: res.data?.data };
  } catch (err: any) {
    return {
      success: false,
      message: err?.response?.data?.message || "Failed to load pricing admin data.",
    };
  }
}

export async function getAdminPricingAnalyticsApi(days = 30) {
  try {
    const res = await apiClient.get("/pricing-calculator/admin/analytics", {
      params: { days },
      headers: getAuthHeaders(),
    });
    return { success: true, data: res.data?.data };
  } catch (err: any) {
    return {
      success: false,
      message: err?.response?.data?.message || "Failed to load analytics.",
    };
  }
}

export async function upsertMarketBenchmarkApi(payload: Record<string, any>) {
  try {
    const res = await apiClient.put(
      "/pricing-calculator/admin/benchmarks",
      payload,
      { headers: getAuthHeaders() }
    );
    return { success: true, data: res.data?.data, message: res.data?.message };
  } catch (err: any) {
    const msg = err?.response?.data?.message;
    return {
      success: false,
      message: Array.isArray(msg) ? msg.join(" ") : msg || "Failed to save benchmark.",
    };
  }
}

export async function deleteMarketBenchmarkApi(id: string) {
  try {
    const res = await apiClient.delete(
      `/pricing-calculator/admin/benchmarks/${id}`,
      { headers: getAuthHeaders() }
    );
    return { success: true, message: res.data?.message };
  } catch (err: any) {
    return {
      success: false,
      message: err?.response?.data?.message || "Failed to delete benchmark.",
    };
  }
}

export async function upsertHiveRiftRuleApi(payload: Record<string, any>) {
  try {
    const res = await apiClient.put(
      "/pricing-calculator/admin/hiverift-rules",
      payload,
      { headers: getAuthHeaders() }
    );
    return { success: true, data: res.data?.data, message: res.data?.message };
  } catch (err: any) {
    const msg = err?.response?.data?.message;
    return {
      success: false,
      message: Array.isArray(msg) ? msg.join(" ") : msg || "Failed to save HiveRift pricing rule.",
    };
  }
}

export async function upsertPricingMarketApi(payload: Record<string, any>) {
  try {
    const res = await apiClient.put(
      "/pricing-calculator/admin/markets",
      payload,
      { headers: getAuthHeaders() }
    );
    return { success: true, data: res.data?.data, message: res.data?.message };
  } catch (err: any) {
    const msg = err?.response?.data?.message;
    return {
      success: false,
      message: Array.isArray(msg) ? msg.join(" ") : msg || "Failed to save market.",
    };
  }
}

export async function togglePricingServiceApi(slug: string, isActive: boolean) {
  try {
    const res = await apiClient.patch(
      `/pricing-calculator/admin/services/${slug}/toggle`,
      { isActive },
      { headers: getAuthHeaders() }
    );
    return { success: true, data: res.data?.data };
  } catch (err: any) {
    return {
      success: false,
      message: err?.response?.data?.message || "Failed to update service status.",
    };
  }
}
