"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bot,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  FileText,
  Globe,
  Loader2,
  Mail,
  MessageSquare,
  Printer,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  formatMoney,
  getPricingConfigApi,
  previewPricingCalculatorApi,
  PricingCalculationResult,
  PricingPublicConfig,
  submitPricingCalculatorApi,
  trackPricingEventApi,
} from "@/app/actions/pricingCalculatorActions";
import { forwardLeadToCrmWebhook } from "@/app/actions/contactActions";
import { FALLBACK_PRICING_CONFIG } from "./fallbackPricingConfig";

type StepNumber = 1 | 2 | 3;

interface ServiceCardMeta {
  slug: string;
  label: string;
  billingTag: "One-Time" | "Monthly" | "Setup + Monthly";
  icon: React.ComponentType<{ className?: string }>;
}

/**
 * Exact 10 user-facing services mapped 1:1 to real backend configured pricing rules.
 */
const CURATED_SERVICES: ServiceCardMeta[] = [
  {
    slug: "web-development",
    label: "Website Development",
    billingTag: "One-Time",
    icon: Globe,
  },
  {
    slug: "ecommerce-development",
    label: "eCommerce Development",
    billingTag: "One-Time",
    icon: ShoppingCart,
  },
  {
    slug: "custom-software-saas",
    label: "Software / CRM / ERP",
    billingTag: "One-Time",
    icon: Code2,
  },
  {
    slug: "mobile-app-development",
    label: "Mobile App Development",
    billingTag: "One-Time",
    icon: Smartphone,
  },
  {
    slug: "seo-organic-growth",
    label: "SEO & Digital Marketing",
    billingTag: "Monthly",
    icon: Search,
  },
  {
    slug: "social-media-management",
    label: "Social Media Management",
    billingTag: "Monthly",
    icon: Share2,
  },
  {
    slug: "performance-marketing",
    label: "Google & Meta Ads",
    billingTag: "Monthly",
    icon: TrendingUp,
  },
  {
    slug: "ai-automation",
    label: "AI & Automation",
    billingTag: "Setup + Monthly",
    icon: Bot,
  },
  {
    slug: "whatsapp-email-automation",
    label: "WhatsApp & Email Marketing",
    billingTag: "Setup + Monthly",
    icon: MessageSquare,
  },
  {
    slug: "website-maintenance-amc",
    label: "Website Maintenance",
    billingTag: "Monthly",
    icon: ShieldCheck,
  },
];

const SUPPORTED_MARKET_CODES = ["IN", "US", "GB", "AE", "CA", "AU"] as const;

const MARKET_DEFAULT_CITY: Record<string, string> = {
  IN: "Delhi NCR",
  US: "New York",
  GB: "London",
  AE: "Dubai",
  CA: "Toronto",
  AU: "Sydney",
};

const START_TIMELINE_OPTIONS: Array<{
  value: string;
  label: string;
  urgency: "urgent" | "accelerated" | "standard" | "flexible";
}> = [
  { value: "", label: "Select timeline (optional)", urgency: "standard" },
  { value: "Immediately (within 1 week)", label: "Immediately (within 1 week)", urgency: "urgent" },
  { value: "Within 2–4 weeks", label: "Within 2–4 weeks", urgency: "accelerated" },
  { value: "Within 1–2 months", label: "Within 1–2 months", urgency: "standard" },
  { value: "Flexible / Just exploring", label: "Flexible / Just exploring", urgency: "flexible" },
];

const BUDGET_OPTIONS_BY_CURRENCY: Record<string, string[]> = {
  INR: [
    "Under ₹50,000",
    "₹50,000 – ₹1,50,000",
    "₹1,50,000 – ₹5,00,000",
    "₹5,00,000+",
    "Not sure yet",
  ],
  USD: [
    "Under $1,500",
    "$1,500 – $5,000",
    "$5,000 – $15,000",
    "$15,000+",
    "Not sure yet",
  ],
  GBP: [
    "Under £1,200",
    "£1,200 – £4,000",
    "£4,000 – £12,000",
    "£12,000+",
    "Not sure yet",
  ],
  AED: [
    "Under AED 5,000",
    "AED 5,000 – AED 18,000",
    "AED 18,000 – AED 55,000",
    "AED 55,000+",
    "Not sure yet",
  ],
  CAD: [
    "Under CA$2,000",
    "CA$2,000 – CA$6,500",
    "CA$6,500 – CA$20,000",
    "CA$20,000+",
    "Not sure yet",
  ],
  AUD: [
    "Under A$2,200",
    "A$2,200 – A$7,500",
    "A$7,500 – A$22,000",
    "A$22,000+",
    "Not sure yet",
  ],
};

function generateSessionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `pc_${crypto.randomUUID().slice(0, 16)}`;
  }
  return `pc_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

interface RangeTotals {
  oneTimeMinPreTax: number;
  oneTimeMaxPreTax: number;
  oneTimeMinTax: number;
  oneTimeMaxTax: number;
  oneTimeMinTotal: number;
  oneTimeMaxTotal: number;
  monthlyMinPreTax: number;
  monthlyMaxPreTax: number;
  monthlyMinTax: number;
  monthlyMaxTax: number;
  monthlyMinTotal: number;
  monthlyMaxTotal: number;
  serviceRanges: Record<
    string,
    {
      oneTimeMin: number;
      oneTimeMax: number;
      monthlyMin: number;
      monthlyMax: number;
    }
  >;
}

function buildRangeTotals(
  standardCalc: PricingCalculationResult,
  minCalc: PricingCalculationResult | null,
  maxCalc: PricingCalculationResult | null
): RangeTotals {
  const low = minCalc || standardCalc;
  const high = maxCalc || standardCalc;

  const lowOneTimeNet =
    low.hiveriftTotals.oneTime.subtotal - low.hiveriftTotals.oneTime.discount;
  const stdOneTimeNet =
    standardCalc.hiveriftTotals.oneTime.subtotal -
    standardCalc.hiveriftTotals.oneTime.discount;
  const highOneTimeNet =
    high.hiveriftTotals.oneTime.subtotal - high.hiveriftTotals.oneTime.discount;

  const oneTimeMinPreTax = Math.min(lowOneTimeNet, stdOneTimeNet);
  const oneTimeMaxPreTax = Math.max(highOneTimeNet, stdOneTimeNet);
  const oneTimeMinTax = Math.min(
    low.hiveriftTotals.oneTime.taxAmount,
    standardCalc.hiveriftTotals.oneTime.taxAmount
  );
  const oneTimeMaxTax = Math.max(
    high.hiveriftTotals.oneTime.taxAmount,
    standardCalc.hiveriftTotals.oneTime.taxAmount
  );
  const oneTimeMinTotal = Math.min(
    low.hiveriftTotals.oneTime.totalWithTax,
    standardCalc.hiveriftTotals.oneTime.totalWithTax
  );
  const oneTimeMaxTotal = Math.max(
    high.hiveriftTotals.oneTime.totalWithTax,
    standardCalc.hiveriftTotals.oneTime.totalWithTax
  );

  const lowMonthlyNet =
    low.hiveriftTotals.recurringMonthly.subtotal -
    low.hiveriftTotals.recurringMonthly.discount;
  const stdMonthlyNet =
    standardCalc.hiveriftTotals.recurringMonthly.subtotal -
    standardCalc.hiveriftTotals.recurringMonthly.discount;
  const highMonthlyNet =
    high.hiveriftTotals.recurringMonthly.subtotal -
    high.hiveriftTotals.recurringMonthly.discount;

  const monthlyMinPreTax = Math.min(lowMonthlyNet, stdMonthlyNet);
  const monthlyMaxPreTax = Math.max(highMonthlyNet, stdMonthlyNet);
  const monthlyMinTax = Math.min(
    low.hiveriftTotals.recurringMonthly.taxAmount,
    standardCalc.hiveriftTotals.recurringMonthly.taxAmount
  );
  const monthlyMaxTax = Math.max(
    high.hiveriftTotals.recurringMonthly.taxAmount,
    standardCalc.hiveriftTotals.recurringMonthly.taxAmount
  );
  const monthlyMinTotal = Math.min(
    low.hiveriftTotals.recurringMonthly.totalWithTax,
    standardCalc.hiveriftTotals.recurringMonthly.totalWithTax
  );
  const monthlyMaxTotal = Math.max(
    high.hiveriftTotals.recurringMonthly.totalWithTax,
    standardCalc.hiveriftTotals.recurringMonthly.totalWithTax
  );

  const serviceRanges: RangeTotals["serviceRanges"] = {};
  for (const item of standardCalc.serviceBreakdowns) {
    const lowItem = low.serviceBreakdowns.find(
      (b) => b.serviceSlug === item.serviceSlug
    );
    const highItem = high.serviceBreakdowns.find(
      (b) => b.serviceSlug === item.serviceSlug
    );
    serviceRanges[item.serviceSlug] = {
      oneTimeMin: Math.min(
        lowItem?.hiverift.oneTimeAfterDiscount ?? item.hiverift.oneTimeAfterDiscount,
        item.hiverift.oneTimeAfterDiscount
      ),
      oneTimeMax: Math.max(
        highItem?.hiverift.oneTimeAfterDiscount ?? item.hiverift.oneTimeAfterDiscount,
        item.hiverift.oneTimeAfterDiscount
      ),
      monthlyMin: Math.min(
        lowItem?.hiverift.recurringMonthlyAfterDiscount ??
          item.hiverift.recurringMonthlyAfterDiscount,
        item.hiverift.recurringMonthlyAfterDiscount
      ),
      monthlyMax: Math.max(
        highItem?.hiverift.recurringMonthlyAfterDiscount ??
          item.hiverift.recurringMonthlyAfterDiscount,
        item.hiverift.recurringMonthlyAfterDiscount
      ),
    };
  }

  return {
    oneTimeMinPreTax,
    oneTimeMaxPreTax,
    oneTimeMinTax,
    oneTimeMaxTax,
    oneTimeMinTotal,
    oneTimeMaxTotal,
    monthlyMinPreTax,
    monthlyMaxPreTax,
    monthlyMinTax,
    monthlyMaxTax,
    monthlyMinTotal,
    monthlyMaxTotal,
    serviceRanges,
  };
}

export default function PricingCalculatorClient() {
  const [config, setConfig] = useState<PricingPublicConfig>(FALLBACK_PRICING_CONFIG);
  const [step, setStep] = useState<StepNumber>(1);
  const [sessionId] = useState<string>(() => generateSessionId());
  const formStartedAtRef = useRef<number>(Date.now());

  // Step 1: Services + Market/Currency
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [marketCode, setMarketCode] = useState<string>("IN");

  // Step 2: Clean 8-Field Form
  const [fullName, setFullName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("+91 ");
  const [companyName, setCompanyName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [expectedBudget, setExpectedBudget] = useState("");
  const [startTimeline, setStartTimeline] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState(""); // Anti-spam honeypot

  // Validation & Submission State
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const lastSubmissionFingerprintRef = useRef<string | null>(null);

  // Step 3: Result State
  const [result, setResult] = useState<{
    submissionId: string;
    estimateToken: string;
    isDuplicate: boolean;
    crmSyncStatus: string;
    calculation: PricingCalculationResult;
    ranges: RangeTotals;
  } | null>(null);
  const [proposalRequested, setProposalRequested] = useState(false);

  // Load live backend pricing config silently on mount
  useEffect(() => {
    let active = true;
    (async () => {
      const res = await getPricingConfigApi();
      if (!active) return;
      if (res.success && res.data && res.data.markets?.length) {
        setConfig(res.data);
      }
      trackPricingEventApi({
        sessionId,
        eventType: "calculator_view",
        stepNumber: 1,
        marketCode: "IN",
      });
    })();
    return () => {
      active = false;
    };
  }, [sessionId]);

  const availableMarkets = useMemo(() => {
    return SUPPORTED_MARKET_CODES.map((code) =>
      config.markets.find((m) => m.code === code)
    ).filter((m): m is NonNullable<typeof m> => Boolean(m));
  }, [config.markets]);

  const activeMarket = useMemo(
    () =>
      availableMarkets.find((m) => m.code === marketCode) ||
      availableMarkets[0] ||
      FALLBACK_PRICING_CONFIG.markets[0],
    [availableMarkets, marketCode]
  );

  const budgetOptions = useMemo(
    () =>
      BUDGET_OPTIONS_BY_CURRENCY[activeMarket.currencyCode] ||
      BUDGET_OPTIONS_BY_CURRENCY.USD,
    [activeMarket.currencyCode]
  );

  const serviceLabelMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const s of CURATED_SERVICES) {
      map[s.slug] = s.label;
    }
    return map;
  }, []);

  const handleMarketChange = (nextCode: string) => {
    const nextMarket = availableMarkets.find((m) => m.code === nextCode);
    setMarketCode(nextCode);
    setExpectedBudget("");
    if (nextMarket) {
      const trimmed = mobileNumber.trim();
      const isJustDialCode =
        !trimmed ||
        availableMarkets.some((m) => trimmed === m.dialCode.trim()) ||
        trimmed === "+";
      if (isJustDialCode) {
        setMobileNumber(`${nextMarket.dialCode} `);
      }
    }
  };

  const toggleService = (slug: string) => {
    setFormError(null);
    setSelectedServices((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const goToStep2 = () => {
    if (selectedServices.length === 0) {
      setFormError("Please select at least one service to continue.");
      return;
    }
    setFormError(null);
    setStep(2);
    trackPricingEventApi({
      sessionId,
      eventType: "step_completed",
      stepNumber: 1,
      marketCode,
      selectedServices,
    });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const validateDetails = (): boolean => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail.trim())) {
      errors.businessEmail = "Please enter a valid business email.";
    }
    const digitsOnly = mobileNumber.replace(/[^\d]/g, "");
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      errors.mobileNumber = "Please enter a valid mobile number.";
    }
    if (!marketCode) {
      errors.country = "Please select your country.";
    }
    if (projectDescription.trim().length < 10) {
      errors.projectDescription =
        "Please share a brief description of your project (at least 10 characters).";
    }
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setFormError("Please complete the highlighted required fields.");
      return false;
    }
    setFormError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!validateDetails()) return;

    const fingerprint = [
      businessEmail.trim().toLowerCase(),
      marketCode,
      [...selectedServices].sort().join(","),
      startTimeline,
    ].join("|");

    // Duplicate-submission protection on client (re-opens existing estimate if identical)
    if (result && lastSubmissionFingerprintRef.current === fingerprint) {
      setStep(3);
      return;
    }

    const timelineConfig =
      START_TIMELINE_OPTIONS.find((opt) => opt.value === startTimeline) ||
      START_TIMELINE_OPTIONS[0];
    const timelineUrgency = timelineConfig.urgency;

    const compiledNotes = [
      projectDescription.trim(),
      startTimeline ? `Preferred start: ${startTimeline}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitting(true);
    setFormError(null);

    try {
      const cityVal = MARKET_DEFAULT_CITY[activeMarket.code] || activeMarket.name;
      const crmRequirement = [
        `Pricing Calculator (${selectedServices.join(", ")})`,
        companyName.trim() ? `Company: ${companyName.trim()}` : "",
        expectedBudget ? `Budget: ${expectedBudget}` : "",
        compiledNotes,
      ]
        .filter(Boolean)
        .join(" | ")
        .slice(0, 1500);

      const [submitRes, minPreviewRes, maxPreviewRes] = await Promise.all([
        submitPricingCalculatorApi({
          name: fullName.trim(),
          businessEmail: businessEmail.trim(),
          mobileNumber: mobileNumber.trim(),
          businessName: companyName.trim() || fullName.trim(),
          country: activeMarket.name,
          marketCode: activeMarket.code,
          city: cityVal,
          industry: "General Business",
          selectedServices,
          projectAnswers: {},
          complexity: "standard",
          timelineUrgency,
          notes: compiledNotes,
          estimatedBudget: expectedBudget || undefined,
          consentAccepted: true,
          websiteUrl,
          formStartedAt: formStartedAtRef.current,
          sessionId,
        }),
        previewPricingCalculatorApi({
          marketCode: activeMarket.code,
          selectedServices,
          projectAnswers: {},
          complexity: "basic",
          timelineUrgency,
        }),
        previewPricingCalculatorApi({
          marketCode: activeMarket.code,
          selectedServices,
          projectAnswers: {},
          complexity: "advanced",
          timelineUrgency,
        }),
        forwardLeadToCrmWebhook({
          name: fullName.trim(),
          phone: mobileNumber.trim(),
          email: businessEmail.trim(),
          city: cityVal,
          requirement: crmRequirement,
          source: "website",
        }),
      ]);

      if (!submitRes.success || !submitRes.data) {
        setFormError(
          submitRes.message ||
            "We couldn't generate your estimate right now. Please check your details and try again."
        );
        return;
      }

      const standardCalc = submitRes.data.calculation;
      const minCalc = minPreviewRes.success
        ? minPreviewRes.data?.calculation || null
        : null;
      const maxCalc = maxPreviewRes.success
        ? maxPreviewRes.data?.calculation || null
        : null;

      const ranges = buildRangeTotals(standardCalc, minCalc, maxCalc);
      lastSubmissionFingerprintRef.current = fingerprint;

      setResult({
        submissionId: submitRes.data.submissionId,
        estimateToken: submitRes.data.estimateToken,
        isDuplicate: submitRes.data.isDuplicate,
        crmSyncStatus: submitRes.data.crmSyncStatus,
        calculation: standardCalc,
        ranges,
      });
      setProposalRequested(false);
      setStep(3);

      trackPricingEventApi({
        sessionId,
        eventType: "estimate_unlocked",
        stepNumber: 3,
        marketCode: activeMarket.code,
        selectedServices,
      });

      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleRequestProposal = () => {
    setProposalRequested(true);
    trackPricingEventApi({
      sessionId,
      eventType: "consultation_cta_clicked",
      stepNumber: 3,
      marketCode: activeMarket.code,
      selectedServices,
    });
  };

  const handleStartOver = () => {
    setStep(1);
    setFormError(null);
    setFieldErrors({});
    setProposalRequested(false);
    lastSubmissionFingerprintRef.current = null;
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const fmt = (amount: number, calc?: PricingCalculationResult) => {
    const m = calc?.market || activeMarket;
    return formatMoney(amount, m.currencyCode, m.locale);
  };

  const fmtRange = (
    min: number,
    max: number,
    calc?: PricingCalculationResult
  ) => {
    if (Math.round(min) === Math.round(max)) {
      return fmt(min, calc);
    }
    return `${fmt(min, calc)} – ${fmt(max, calc)}`;
  };

  const whatsappProposalHref = useMemo(() => {
    if (!result) return "https://wa.me/918814930229";
    const serviceNames = selectedServices
      .map((slug) => serviceLabelMap[slug] || slug)
      .join(", ");
    const lines = [
      `Hi HiveRift Team, I'd like a detailed proposal for my project.`,
      `Name: ${fullName.trim()}`,
      companyName.trim() ? `Company: ${companyName.trim()}` : "",
      `Services: ${serviceNames}`,
      `Currency/Country: ${result.calculation.market.name} (${result.calculation.market.currencyCode})`,
      result.ranges.oneTimeMaxPreTax > 0
        ? `Estimated One-Time: ${fmtRange(
            result.ranges.oneTimeMinPreTax,
            result.ranges.oneTimeMaxPreTax,
            result.calculation
          )}`
        : "",
      result.ranges.monthlyMaxPreTax > 0
        ? `Estimated Monthly: ${fmtRange(
            result.ranges.monthlyMinPreTax,
            result.ranges.monthlyMaxPreTax,
            result.calculation
          )}/mo`
        : "",
      `Ref: ${result.estimateToken}`,
    ].filter(Boolean);
    return `https://wa.me/918814930229?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [result, selectedServices, serviceLabelMap, fullName, companyName]);

  const hasOneTime = (result?.ranges.oneTimeMaxPreTax || 0) > 0;
  const hasMonthly = (result?.ranges.monthlyMaxPreTax || 0) > 0;

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-[#07090f] pb-20 print:bg-white">
      {/* Compact Header Banner */}
      <section className="bg-white border-b border-slate-200/80 pt-24 sm:pt-28 pb-7 px-4 sm:px-6 print:pt-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eef2ff] border border-[#3452ff]/20 text-[#3452ff] text-xs font-semibold mb-4">
            <Clock className="w-3.5 h-3.5" />
            <span>Instant Project Estimate • Takes ~45 seconds</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#07090f]">
            HiveRift{" "}
            <span className="text-[#3452ff]">Pricing Calculator</span>
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Select what you need, share a few quick details, and get an instant
            cost estimate based on our configured agency pricing.
          </p>

          {/* Clean 3-Step Indicator */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 print:hidden">
            {[
              { num: 1 as StepNumber, label: "Select Service" },
              { num: 2 as StepNumber, label: "Your Details" },
              { num: 3 as StepNumber, label: "Get Estimate" },
            ].map((item, idx) => {
              const isActive = step === item.num;
              const isDone = step > item.num;
              const canClick = item.num === 1 || (item.num === 2 && selectedServices.length > 0) || (item.num === 3 && Boolean(result));
              return (
                <React.Fragment key={item.num}>
                  <button
                    type="button"
                    disabled={!canClick}
                    onClick={() => {
                      if (canClick) {
                        setFormError(null);
                        setStep(item.num);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-[#3452ff] text-white shadow-sm shadow-[#3452ff]/25"
                        : isDone
                          ? "bg-[#eef2ff] text-[#3452ff] hover:bg-[#e0e7ff]"
                          : "bg-slate-100 text-slate-500"
                    } ${canClick ? "cursor-pointer" : "cursor-default"}`}
                  >
                    <span
                      className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[10px] sm:text-[11px] font-bold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : isDone
                            ? "bg-[#3452ff] text-white"
                            : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {isDone ? <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> : item.num}
                    </span>
                    <span className="whitespace-nowrap">{item.label}</span>
                  </button>
                  {idx < 2 && (
                    <div
                      className={`hidden sm:block w-6 sm:w-8 h-0.5 rounded-full ${
                        step > item.num ? "bg-[#3452ff]" : "bg-slate-200"
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        {formError && (
          <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{formError}</span>
          </div>
        )}

        {/* ==================== STEP 1: SELECT SERVICE ==================== */}
        {step === 1 && (
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-100">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#07090f]">
                  What service do you need?
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose one or multiple services.
                </p>
              </div>

              {/* Currency / Market Selector */}
              <div className="flex flex-wrap items-center gap-1.5">
                {availableMarkets.map((m) => {
                  const active = m.code === marketCode;
                  return (
                    <button
                      key={m.code}
                      type="button"
                      onClick={() => handleMarketChange(m.code)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? "bg-[#3452ff] text-white border-[#3452ff] shadow-xs"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#3452ff]/50"
                      }`}
                    >
                      {m.currencyCode}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 10 Clean Selectable Service Cards */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CURATED_SERVICES.map((svc) => {
                const Icon = svc.icon;
                const isSelected = selectedServices.includes(svc.slug);
                return (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => toggleService(svc.slug)}
                    aria-pressed={isSelected}
                    className={`group flex items-center justify-between gap-4 p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#3452ff] bg-[#eef2ff]/60 shadow-xs"
                        : "border-slate-200/90 bg-white hover:border-[#3452ff]/40 hover:bg-slate-50/70"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? "bg-[#3452ff] text-white"
                            : "bg-slate-100 text-slate-700 group-hover:bg-[#eef2ff] group-hover:text-[#3452ff]"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-sm sm:text-base text-[#07090f] leading-snug">
                          {svc.label}
                        </div>
                        <div className="mt-0.5 text-xs font-medium text-slate-500">
                          {svc.billingTag}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                        isSelected
                          ? "bg-[#3452ff] border-[#3452ff] text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Step 1 Footer Bar */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-sm text-slate-600">
                {selectedServices.length === 0 ? (
                  <span>Select at least one service to continue</span>
                ) : (
                  <span>
                    <strong className="text-[#07090f]">
                      {selectedServices.length}
                    </strong>{" "}
                    {selectedServices.length === 1 ? "service" : "services"}{" "}
                    selected • Pricing in{" "}
                    <strong className="text-[#3452ff]">
                      {activeMarket.currencyCode}
                    </strong>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={goToStep2}
                disabled={selectedServices.length === 0}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#3452ff] hover:bg-[#2440eb] disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold text-sm sm:text-base shadow-sm shadow-[#3452ff]/25 transition-all cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ==================== STEP 2: FILL YOUR DETAILS ==================== */}
        {step === 2 && (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-6 border-b border-slate-100">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#07090f]">
                  Tell us about your project
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Fill in your details below to see your instant cost estimate.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setFormError(null);
                  setStep(1);
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3452ff] hover:text-[#2440eb] cursor-pointer self-start"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Edit services ({selectedServices.length})</span>
              </button>
            </div>

            {/* Selected Services Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {selectedServices.map((slug) => (
                <span
                  key={slug}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef2ff] text-[#3452ff] text-xs font-semibold"
                >
                  <Check className="w-3 h-3" />
                  {serviceLabelMap[slug] || slug}
                </span>
              ))}
            </div>

            {/* Honeypot anti-spam field (hidden from real users) */}
            <input
              type="text"
              name="websiteUrl"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            {/* Clean 8-Field Grid */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {/* 1. Full Name (Required) */}
              <div>
                <label
                  htmlFor="pc-fullName"
                  className="block text-sm font-semibold text-[#07090f] mb-1.5"
                >
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="pc-fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (fieldErrors.fullName) {
                      setFieldErrors((p) => ({ ...p, fullName: "" }));
                    }
                  }}
                  placeholder="e.g. Rohan Sharma"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#3452ff]/25 focus:border-[#3452ff] transition ${
                    fieldErrors.fullName ? "border-red-400" : "border-slate-300"
                  }`}
                />
                {fieldErrors.fullName && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
                )}
              </div>

              {/* 2. Business Email (Required) */}
              <div>
                <label
                  htmlFor="pc-email"
                  className="block text-sm font-semibold text-[#07090f] mb-1.5"
                >
                  Business Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="pc-email"
                  type="email"
                  required
                  value={businessEmail}
                  onChange={(e) => {
                    setBusinessEmail(e.target.value);
                    if (fieldErrors.businessEmail) {
                      setFieldErrors((p) => ({ ...p, businessEmail: "" }));
                    }
                  }}
                  placeholder="rohan@company.com"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#3452ff]/25 focus:border-[#3452ff] transition ${
                    fieldErrors.businessEmail
                      ? "border-red-400"
                      : "border-slate-300"
                  }`}
                />
                {fieldErrors.businessEmail && (
                  <p className="mt-1 text-xs text-red-600">
                    {fieldErrors.businessEmail}
                  </p>
                )}
              </div>

              {/* 3. Mobile Number (Required) */}
              <div>
                <label
                  htmlFor="pc-mobile"
                  className="block text-sm font-semibold text-[#07090f] mb-1.5"
                >
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  id="pc-mobile"
                  type="tel"
                  required
                  value={mobileNumber}
                  onChange={(e) => {
                    setMobileNumber(e.target.value);
                    if (fieldErrors.mobileNumber) {
                      setFieldErrors((p) => ({ ...p, mobileNumber: "" }));
                    }
                  }}
                  placeholder={`${activeMarket.dialCode} 98765 43210`}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#3452ff]/25 focus:border-[#3452ff] transition ${
                    fieldErrors.mobileNumber
                      ? "border-red-400"
                      : "border-slate-300"
                  }`}
                />
                {fieldErrors.mobileNumber && (
                  <p className="mt-1 text-xs text-red-600">
                    {fieldErrors.mobileNumber}
                  </p>
                )}
              </div>

              {/* 4. Company Name (Optional) */}
              <div>
                <label
                  htmlFor="pc-company"
                  className="block text-sm font-semibold text-[#07090f] mb-1.5"
                >
                  Company Name{" "}
                  <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  id="pc-company"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Your company or brand"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#3452ff]/25 focus:border-[#3452ff] transition"
                />
              </div>

              {/* 5. Country (Required) */}
              <div>
                <label
                  htmlFor="pc-country"
                  className="block text-sm font-semibold text-[#07090f] mb-1.5"
                >
                  Country <span className="text-red-500">*</span>
                </label>
                <select
                  id="pc-country"
                  required
                  value={marketCode}
                  onChange={(e) => handleMarketChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#3452ff]/25 focus:border-[#3452ff] transition"
                >
                  {availableMarkets.map((m) => (
                    <option key={m.code} value={m.code}>
                      {m.name} ({m.currencyCode})
                    </option>
                  ))}
                </select>
              </div>

              {/* 7. Expected Budget (Optional) */}
              <div>
                <label
                  htmlFor="pc-budget"
                  className="block text-sm font-semibold text-[#07090f] mb-1.5"
                >
                  Expected Budget{" "}
                  <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <select
                  id="pc-budget"
                  value={expectedBudget}
                  onChange={(e) => setExpectedBudget(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#3452ff]/25 focus:border-[#3452ff] transition"
                >
                  <option value="">Select budget range (optional)</option>
                  {budgetOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* 8. When do you want to start? (Optional) */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="pc-timeline"
                  className="block text-sm font-semibold text-[#07090f] mb-1.5"
                >
                  When do you want to start?{" "}
                  <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <select
                  id="pc-timeline"
                  value={startTimeline}
                  onChange={(e) => setStartTimeline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#3452ff]/25 focus:border-[#3452ff] transition"
                >
                  {START_TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* 6. Project Description (Required) */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="pc-description"
                  className="block text-sm font-semibold text-[#07090f] mb-1.5"
                >
                  Project Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="pc-description"
                  required
                  rows={3}
                  value={projectDescription}
                  onChange={(e) => {
                    setProjectDescription(e.target.value);
                    if (fieldErrors.projectDescription) {
                      setFieldErrors((p) => ({ ...p, projectDescription: "" }));
                    }
                  }}
                  placeholder="Briefly tell us what you want to build or achieve (e.g. a 10-page business website with WhatsApp lead capture, or monthly SEO + Meta Ads)..."
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#3452ff]/25 focus:border-[#3452ff] transition ${
                    fieldErrors.projectDescription
                      ? "border-red-400"
                      : "border-slate-300"
                  }`}
                />
                {fieldErrors.projectDescription && (
                  <p className="mt-1 text-xs text-red-600">
                    {fieldErrors.projectDescription}
                  </p>
                )}
              </div>
            </div>

            {/* Submit Bar */}
            <div className="mt-7 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-xs text-slate-500">
                No spam. Your details are used only to prepare your estimate and
                optional proposal.
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#3452ff] hover:bg-[#2440eb] disabled:bg-[#3452ff]/60 text-white font-semibold text-sm sm:text-base shadow-sm shadow-[#3452ff]/25 transition-all cursor-pointer shrink-0"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Calculating Estimate...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Get My Estimate</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* ==================== STEP 3: GET ESTIMATE / PROPOSAL ==================== */}
        {step === 3 && result && (
          <div className="space-y-6">
            {/* Hero Estimate Summary Card */}
            <div className="rounded-2xl bg-[#07090f] text-white p-6 sm:p-8 shadow-lg border border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#3452ff] flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                      Estimate Ready for {fullName.trim()}
                    </p>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                      Your Estimated Project Cost
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="px-3 py-1 rounded-full bg-white/10 font-semibold">
                    {result.calculation.market.name} (
                    {result.calculation.market.currencyCode})
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#3452ff]/25 text-[#93a8ff] font-semibold">
                    Ref: {result.estimateToken.slice(0, 10).toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Min & Max One-Time and Monthly Charges Separately */}
              <div
                className={`mt-6 grid grid-cols-1 ${
                  hasOneTime && hasMonthly ? "sm:grid-cols-2" : ""
                } gap-4`}
              >
                {hasOneTime && (
                  <div className="rounded-xl bg-white/[0.06] border border-white/10 p-5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#93a8ff]">
                      One-Time Project Cost (Min – Max)
                    </div>
                    <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
                      {fmtRange(
                        result.ranges.oneTimeMinPreTax,
                        result.ranges.oneTimeMaxPreTax,
                        result.calculation
                      )}
                    </div>
                    <div className="mt-2 space-y-1 text-xs text-slate-300">
                      <div className="flex items-center justify-between">
                        <span>
                          Tax ({result.calculation.market.taxLabel}):
                        </span>
                        <span className="font-semibold text-white">
                          {result.calculation.market.taxRatePercent > 0
                            ? fmtRange(
                                result.ranges.oneTimeMinTax,
                                result.ranges.oneTimeMaxTax,
                                result.calculation
                              )
                            : `${fmt(0, result.calculation)} (0%)`}
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-1 border-t border-white/10">
                        <span className="text-slate-200 font-semibold">
                          Total Incl. Tax:
                        </span>
                        <span className="font-bold text-[#93a8ff]">
                          {fmtRange(
                            result.ranges.oneTimeMinTotal,
                            result.ranges.oneTimeMaxTotal,
                            result.calculation
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {hasMonthly && (
                  <div className="rounded-xl bg-white/[0.06] border border-white/10 p-5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#93a8ff]">
                      Monthly Recurring Cost (Min – Max)
                    </div>
                    <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
                      {fmtRange(
                        result.ranges.monthlyMinPreTax,
                        result.ranges.monthlyMaxPreTax,
                        result.calculation
                      )}
                      <span className="text-base font-semibold text-slate-300">
                        /mo
                      </span>
                    </div>
                    <div className="mt-2 space-y-1 text-xs text-slate-300">
                      <div className="flex items-center justify-between">
                        <span>
                          Tax ({result.calculation.market.taxLabel}):
                        </span>
                        <span className="font-semibold text-white">
                          {result.calculation.market.taxRatePercent > 0
                            ? `${fmtRange(
                                result.ranges.monthlyMinTax,
                                result.ranges.monthlyMaxTax,
                                result.calculation
                              )}/mo`
                            : `${fmt(0, result.calculation)} (0%)`}
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-1 border-t border-white/10">
                        <span className="text-slate-200 font-semibold">
                          Total Incl. Tax:
                        </span>
                        <span className="font-bold text-[#93a8ff]">
                          {fmtRange(
                            result.ranges.monthlyMinTotal,
                            result.ranges.monthlyMaxTotal,
                            result.calculation
                          )}
                          /mo
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Meta Strip */}
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#93a8ff]" />
                  Estimated timeline:{" "}
                  <strong className="text-white">
                    {result.calculation.estimatedTimelineWeeks.min}–
                    {result.calculation.estimatedTimelineWeeks.max} weeks
                  </strong>
                </span>
                {result.calculation.parameters.bundleDiscountPercent > 0 && (
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#93a8ff]" />
                    Multi-service bundle discount applied:{" "}
                    <strong className="text-white">
                      {result.calculation.parameters.bundleDiscountPercent}%
                    </strong>
                  </span>
                )}
                <span>
                  Enquiry logged in HiveRift CRM •{" "}
                  {result.calculation.market.taxRatePercent > 0
                    ? `${result.calculation.market.taxRatePercent}% GST shown separately`
                    : "0% Export Tax (LUT)"}
                </span>
              </div>
            </div>

            {/* Service-Wise Price Breakdown */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-7">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <h3 className="text-lg sm:text-xl font-extrabold text-[#07090f]">
                  Service-Wise Price Breakdown
                </h3>
                <span className="text-xs font-medium text-slate-500">
                  Pre-tax configured ranges ({result.calculation.market.currencyCode})
                </span>
              </div>

              <div className="mt-4 divide-y divide-slate-100">
                {result.calculation.serviceBreakdowns.map((item) => {
                  const r = result.ranges.serviceRanges[item.serviceSlug];
                  const showOneTime = (r?.oneTimeMax || 0) > 0;
                  const showMonthly = (r?.monthlyMax || 0) > 0;
                  const cleanTitle =
                    serviceLabelMap[item.serviceSlug] || item.serviceName;

                  return (
                    <div
                      key={item.serviceSlug}
                      className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                    >
                      <div>
                        <div className="font-bold text-sm sm:text-base text-[#07090f]">
                          {cleanTitle}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Timeline: {item.estimatedTimelineWeeks.min}–
                          {item.estimatedTimelineWeeks.max} weeks
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 sm:text-right">
                        {showOneTime && (
                          <div className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/80">
                            <div className="text-[11px] text-slate-500 font-medium">
                              One-Time
                            </div>
                            <div className="text-sm font-bold text-[#07090f]">
                              {fmtRange(
                                r.oneTimeMin,
                                r.oneTimeMax,
                                result.calculation
                              )}
                            </div>
                          </div>
                        )}
                        {showMonthly && (
                          <div className="px-3 py-1.5 rounded-lg bg-[#eef2ff]/70 border border-[#3452ff]/20">
                            <div className="text-[11px] text-[#3452ff] font-medium">
                              Monthly
                            </div>
                            <div className="text-sm font-bold text-[#07090f]">
                              {fmtRange(
                                r.monthlyMin,
                                r.monthlyMax,
                                result.calculation
                              )}
                              /mo
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Tax & Transparency Note */}
              <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                <p>
                  <strong className="text-slate-700">Applicable Tax:</strong>{" "}
                  {result.calculation.market.taxLabel} (
                  {result.calculation.market.taxRatePercent}%) is itemized
                  separately above.
                </p>
                <p>
                  <strong className="text-slate-700">Note:</strong> Third-party
                  ad spend (Google/Meta), domain/hosting renewals, and external
                  paid API subscriptions are billed directly at actuals.
                </p>
              </div>
            </div>

            {/* Request Detailed Proposal CTA Card */}
            <div className="bg-white rounded-2xl border border-[#3452ff]/25 shadow-sm p-5 sm:p-7 print:hidden">
              {proposalRequested ? (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#3452ff] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#07090f]">
                        Detailed Proposal Requested!
                      </h3>
                      <p className="text-sm text-slate-600 mt-0.5">
                        Our team has your project details and will send a
                        tailored scope & milestone proposal to{" "}
                        <strong>{businessEmail}</strong> shortly.
                      </p>
                    </div>
                  </div>
                  <a
                    href={whatsappProposalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#07090f] hover:bg-slate-800 text-white text-sm font-semibold transition shrink-0"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#07090f]">
                      Want an exact, tailored proposal?
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Get a milestone-by-milestone quote with exact deliverables
                      and timeline from a HiveRift specialist.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={handleRequestProposal}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#3452ff] hover:bg-[#2440eb] text-white font-semibold text-sm shadow-sm shadow-[#3452ff]/25 transition cursor-pointer"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Request Detailed Proposal</span>
                    </button>
                    <a
                      href={whatsappProposalHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 hover:border-[#3452ff] text-[#07090f] font-semibold text-sm transition"
                    >
                      <MessageSquare className="w-4 h-4 text-[#3452ff]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Utility Actions */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-[#3452ff] cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print / Save PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleStartOver}
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-[#3452ff] cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Start New Estimate</span>
                  </button>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#3452ff] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Book a Discovery Call</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
