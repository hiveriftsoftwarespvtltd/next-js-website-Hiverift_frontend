"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { submitContactForm } from "@/app/actions/contactActions";
import { trackHomeEvent } from "@/app/components/home-v2/homeAnalytics";
import {
  trackProposalFormStart,
  trackProposalFormSubmit,
} from "@/app/utils/analytics";

export const PROPOSAL_SERVICES = [
  "Website & Next.js",
  "Custom Software / ERP",
  "AI Agents & RAG",
  "n8n & WhatsApp Automation",
  "eCommerce & Shopify",
  "Mobile App (iOS / Android)",
  "AI SEO & Digital Marketing",
  "Cloud & DevOps",
  "Forward Deployed Engineering (FDE)",
] as const;

const TIMELINE_OPTIONS = [
  "Immediate (2–4 wks)",
  "1–3 Months",
  "Exploring / Planning",
] as const;

const BUDGET_OPTIONS = [
  "Under ₹1L",
  "₹1L – ₹3L",
  "₹3L – ₹8L",
  "₹8L+ / Enterprise",
  "Need Guidance",
] as const;

const WHAT_HAPPENS_NEXT = [
  {
    num: "01",
    title: "Senior Engineer Review",
    desc: "Every enquiry is reviewed directly by a senior HiveRift engineer.",
  },
  {
    num: "02",
    title: "Scoped Roadmap & Estimate",
    desc: "Clear milestones, recommended stack and transparent pricing within 1 business day.",
  },
  {
    num: "03",
    title: "Zero-Obligation Walkthrough",
    desc: "Optional 20-minute video call or in-person Dwarka NCR office meeting.",
  },
];

/**
 * Smoothly scrolls to the homepage proposal builder and pre-selects the matching service chips.
 */
export function prefillProposalScope(services: string[]) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("hr-prefill-proposal", { detail: { services } })
  );
  const el = document.getElementById("project-enquiry");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function HomeEnquirySection() {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "AI Agents & RAG",
  ]);
  const [prefillNotice, setPrefillNotice] = useState(false);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[4]);
  const [message, setMessage] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    services: string[];
    timeline: string;
    budget: string;
  } | null>(null);
  const [formState, setFormState] = useState<{
    status: "idle" | "submitting" | "success" | "error";
    feedback: string;
  }>({ status: "idle", feedback: "" });

  // Listen for smart pre-fill events from AI Slider / n8n Canvas / homepage CTAs
  useEffect(() => {
    const onPrefill = (event: Event) => {
      const detail = (event as CustomEvent<{ services?: string[] }>).detail;
      if (Array.isArray(detail?.services) && detail.services.length > 0) {
        const valid = detail.services.filter((s) =>
          (PROPOSAL_SERVICES as readonly string[]).includes(s)
        );
        if (valid.length > 0) {
          setSelectedServices(valid);
          setStep(1);
          setPrefillNotice(true);
          setFormState({ status: "idle", feedback: "" });
          setFieldErrors({});
        }
      }
    };
    window.addEventListener("hr-prefill-proposal", onPrefill);
    return () => window.removeEventListener("hr-prefill-proposal", onPrefill);
  }, []);

  const clearFieldError = (field: string) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const toggleService = (serviceLabel: string) => {
    setPrefillNotice(false);
    clearFieldError("services");
    setSelectedServices((prev) =>
      prev.includes(serviceLabel)
        ? prev.filter((item) => item !== serviceLabel)
        : [...prev, serviceLabel]
    );
  };

  const handleNextStep = () => {
    const errors: Record<string, string> = {};
    if (selectedServices.length === 0) {
      errors.services = "Please select at least one service to scope.";
    }
    if (message.trim().length < 10) {
      errors.message =
        "Please share a brief overview of your goals (at least 10 characters).";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormState({
        status: "error",
        feedback: "Please complete the highlighted scope fields to continue.",
      });
      return;
    }

    setFieldErrors({});
    setFormState({ status: "idle", feedback: "" });
    setStep(2);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (step === 1) {
      handleNextStep();
      return;
    }

    if (honeypot.trim().length > 0) {
      setFormState({
        status: "success",
        feedback: "Thank you. Your project enquiry has been received.",
      });
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanCompany = company.trim();
    const cleanMessage = message.trim();

    const errors: Record<string, string> = {};
    if (cleanName.length < 2) {
      errors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      errors.email = "Please enter a valid business email address.";
    }
    if (cleanPhone.length < 7) {
      errors.phone = "Please enter a valid phone or WhatsApp number.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormState({
        status: "error",
        feedback: "Please review the highlighted contact fields below.",
      });
      return;
    }

    setFieldErrors({});
    setFormState({ status: "submitting", feedback: "" });

    const servicesJoined = selectedServices.join(", ");
    const formattedMessage = `Selected Services: ${servicesJoined}\nTarget Timeline: ${timeline}\nEstimated Budget: ${budget}\n\nProject Brief:\n${cleanMessage}`;

    try {
      const formData = new FormData();
      formData.set("name", cleanName);
      formData.set("email", cleanEmail);
      formData.set("phone", cleanPhone);
      formData.set("company", cleanCompany);
      formData.set("service", servicesJoined);
      formData.set("message", formattedMessage);
      formData.set("sourcePage", "/");

      const result = await submitContactForm(formData);

      if (!result?.success) {
        setFormState({
          status: "error",
          feedback:
            result?.message ||
            "We could not submit your enquiry right now. Please try again or call +91 88149 30229 directly.",
        });
        return;
      }

      trackProposalFormSubmit(
        "homepage_proposal_builder",
        servicesJoined,
        budget
      );

      setSubmittedSummary({
        services: [...selectedServices],
        timeline,
        budget,
      });
      setFormState({
        status: "success",
        feedback:
          "Your project proposal request has been received. A senior HiveRift engineer will review your scope and respond within 1 business day.",
      });
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
    } catch {
      setFormState({
        status: "error",
        feedback:
          "Network error while submitting your enquiry. Please try again or reach us directly on +91 88149 30229.",
      });
    }
  };

  const resetBuilder = () => {
    setSubmittedSummary(null);
    setFormState({ status: "idle", feedback: "" });
    setFieldErrors({});
    setStep(1);
  };

  const whatsappSummaryText = encodeURIComponent(
    `Hello HiveRift! I just submitted a proposal request for: ${(
      submittedSummary?.services || selectedServices
    ).join(", ")} (Timeline: ${submittedSummary?.timeline || timeline}, Budget: ${
      submittedSummary?.budget || budget
    }).`
  );

  return (
    <section
      id="project-enquiry"
      aria-labelledby="home-enquiry-heading"
      className="bg-[#f0f2f6] px-[18px] lg:px-[5%] pt-6 pb-4"
    >
      <div className="max-w-[1700px] mx-auto">
        <div className="rounded-[24px] bg-[#07090f] text-white overflow-hidden border border-white/10 shadow-[0_24px_70px_rgba(7,9,15,0.16)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-10 lg:p-14 items-start">
            {/* Left Column: Value Prop, What Happens Next & Direct Contact */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-7">
              <div>
                <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#3452ff] text-white text-xs font-semibold tracking-wide uppercase mb-5">
                  Project Proposal Builder
                </span>
                <h2
                  id="home-enquiry-heading"
                  className="text-3xl sm:text-4xl lg:text-[40px] font-medium tracking-[-0.03em] leading-[1.12] text-white mb-4"
                >
                  Tell Us About Your Project
                </h2>
                <p className="text-[15.5px] leading-relaxed text-white/80 mb-6">
                  Share what you are planning to build, market, or automate. Our
                  Dwarka engineering team will review your goals and send back a
                  clear scope, timeline, and estimate.
                </p>

                {/* What Happens Next */}
                <div className="space-y-3 rounded-2xl bg-white/[0.04] border border-white/10 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93c5fd] m-0">
                    What Happens Next
                  </p>
                  {WHAT_HAPPENS_NEXT.map((item) => (
                    <div key={item.num} className="flex items-start gap-3">
                      <span className="text-[11px] font-mono font-semibold text-[#93c5fd] bg-[#3452ff]/20 px-2 py-0.5 rounded-md shrink-0 mt-0.5">
                        {item.num}
                      </span>
                      <div>
                        <div className="text-sm font-medium text-white leading-snug">
                          {item.title}
                        </div>
                        <p className="text-xs text-white/65 m-0 mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Contact Channels */}
              <div className="space-y-3 pt-5 border-t border-white/10">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50 mb-2">
                  Prefer Direct Contact?
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                  <a
                    href="tel:+918814930229"
                    onClick={() =>
                      trackHomeEvent("phone_click", {
                        placement: "homepage_enquiry",
                      })
                    }
                    className="inline-flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-medium text-white hover:border-[#3452ff] hover:bg-white/[0.08] transition-colors no-underline"
                  >
                    <Phone className="w-4 h-4 text-[#3452ff] shrink-0" />
                    <span>+91 88149 30229</span>
                  </a>

                  <a
                    href="mailto:info@hiverift.com"
                    onClick={() =>
                      trackHomeEvent("email_click", {
                        placement: "homepage_enquiry",
                      })
                    }
                    className="inline-flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-medium text-white hover:border-[#3452ff] hover:bg-white/[0.08] transition-colors no-underline"
                  >
                    <Mail className="w-4 h-4 text-[#3452ff] shrink-0" />
                    <span>info@hiverift.com</span>
                  </a>
                </div>

                <a
                  href="https://wa.me/918814930229"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackHomeEvent("whatsapp_click", {
                      placement: "homepage_enquiry",
                    })
                  }
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-300 hover:border-emerald-400 hover:bg-emerald-500/20 transition-colors no-underline"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Chat Directly on WhatsApp</span>
                </a>

                <div className="flex items-start gap-2 pt-2 text-xs text-white/55">
                  <MapPin className="w-3.5 h-3.5 text-white/45 shrink-0 mt-0.5" />
                  <span>
                    4th Floor, A-49, CRPF Road, Sector 8, Dwarka, New Delhi
                    110077
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: 2-Step Interactive Proposal Builder */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white text-black p-6 sm:p-8 shadow-xl">
                {formState.status === "success" && submittedSummary ? (
                  /* Rich Post-Submission Confirmation Card */
                  <div role="status" className="space-y-6 py-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-medium tracking-[-0.02em] text-black mb-2">
                        Proposal Request Received
                      </h3>
                      <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed m-0">
                        {formState.feedback}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#f6f8fc] border border-slate-200/80 p-4 space-y-2.5 text-xs sm:text-sm">
                      <div>
                        <span className="font-semibold text-slate-500 uppercase tracking-wider text-[11px] block mb-1.5">
                          Selected Scope
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {submittedSummary.services.map((s) => (
                            <span
                              key={s}
                              className="px-2.5 py-1 rounded-full bg-[#3452ff]/10 text-[#3452ff] text-xs font-medium"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-x-6 gap-y-1 pt-2 border-t border-slate-200/70 text-xs text-slate-700">
                        <span>
                          <strong>Timeline:</strong> {submittedSummary.timeline}
                        </span>
                        <span>
                          <strong>Budget:</strong> {submittedSummary.budget}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={`https://wa.me/918814930229?text=${whatsappSummaryText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 px-6 py-3 text-sm font-medium text-white transition-colors no-underline"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Fast-Track on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={resetBuilder}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white hover:border-black px-5 py-3 text-sm font-medium text-slate-800 transition-colors cursor-pointer"
                      >
                        <span>Submit Another Enquiry</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    onFocusCapture={(e) => {
                      const el = e.currentTarget;
                      if (!el.dataset.gaStarted) {
                        el.dataset.gaStarted = "1";
                        trackProposalFormStart("homepage_proposal_builder");
                      }
                    }}
                    noValidate
                  >
                    {/* Step Indicator Header */}
                    <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                            step === 1
                              ? "bg-[#07090f] text-white"
                              : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          }`}
                        >
                          {step === 2 ? <Check size={12} /> : <span>01</span>}
                          <span>Scope</span>
                        </button>
                        <span className="text-slate-300">/</span>
                        <button
                          type="button"
                          onClick={() => {
                            if (step === 1) handleNextStep();
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                            step === 2
                              ? "bg-[#3452ff] text-white"
                              : "bg-slate-100 text-slate-500 hover:text-black"
                          }`}
                        >
                          <span>02</span>
                          <span>Contact Details</span>
                        </button>
                      </div>
                      <span className="text-[11px] font-mono font-semibold text-slate-400">
                        Step 0{step} of 02
                      </span>
                    </div>

                    {/* Honeypot */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="enquiry-website">Website</label>
                      <input
                        id="enquiry-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    {step === 1 ? (
                      /* STEP 1: INTERACTIVE SCOPE BUILDER */
                      <div className="space-y-5">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                              1. Select Services Needed (Choose 1 or more) *
                            </span>
                            {prefillNotice && (
                              <span className="text-[11px] font-medium text-[#3452ff] bg-[#3452ff]/10 px-2.5 py-0.5 rounded-full">
                                Pre-selected for your inquiry
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {PROPOSAL_SERVICES.map((srv) => {
                              const active = selectedServices.includes(srv);
                              return (
                                <button
                                  key={srv}
                                  type="button"
                                  onClick={() => toggleService(srv)}
                                  aria-pressed={active}
                                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs sm:text-[13px] font-medium border transition-all cursor-pointer ${
                                    active
                                      ? "bg-[#3452ff] text-white border-[#3452ff] shadow-sm"
                                      : "bg-slate-50 text-slate-800 border-slate-200 hover:border-[#3452ff]/50 hover:bg-white"
                                  }`}
                                >
                                  {active && <Check size={13} strokeWidth={2.5} />}
                                  <span>{srv}</span>
                                </button>
                              );
                            })}
                          </div>
                          {fieldErrors.services && (
                            <p className="mt-1.5 text-xs font-medium text-red-600 m-0">
                              {fieldErrors.services}
                            </p>
                          )}
                        </div>

                        {/* Timeline & Budget 1-Tap Pills */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                              2. Target Timeline
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {TIMELINE_OPTIONS.map((opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => setTimeline(opt)}
                                  aria-pressed={timeline === opt}
                                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                                    timeline === opt
                                      ? "bg-[#07090f] text-white border-[#07090f]"
                                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400"
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                              3. Estimated Budget (Optional)
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {BUDGET_OPTIONS.map((opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => setBudget(opt)}
                                  aria-pressed={budget === opt}
                                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                                    budget === opt
                                      ? "bg-[#07090f] text-white border-[#07090f]"
                                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400"
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="enquiry-message"
                            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                          >
                            4. Brief Project Goals *
                          </label>
                          <textarea
                            id="enquiry-message"
                            name="message"
                            rows={3}
                            required
                            aria-invalid={Boolean(fieldErrors.message)}
                            placeholder="Briefly describe what you want to build, automate, or integrate (e.g. website + RAG chatbot + WhatsApp CRM sync)..."
                            value={message}
                            onChange={(e) => {
                              setMessage(e.target.value);
                              clearFieldError("message");
                            }}
                            className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-black placeholder:text-slate-400 focus:border-[#3452ff] focus:bg-white focus:outline-none transition-colors resize-y ${
                              fieldErrors.message
                                ? "border-red-400"
                                : "border-slate-200"
                            }`}
                          />
                          {fieldErrors.message && (
                            <p className="mt-1 text-xs font-medium text-red-600 m-0">
                              {fieldErrors.message}
                            </p>
                          )}
                        </div>

                        {formState.status === "error" && (
                          <div
                            role="alert"
                            className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                          >
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{formState.feedback}</span>
                          </div>
                        )}

                        <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3452ff] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#2440e8] transition-colors cursor-pointer"
                          >
                            <span>Next: Your Contact Details</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                          <p className="text-xs text-slate-500 m-0">
                            Takes 30 seconds · Full code ownership · NDA available
                          </p>
                        </div>
                      </div>
                    ) : (
                      /* STEP 2: CONTACT DETAILS & SUBMIT */
                      <div className="space-y-5">
                        {/* Scope Summary Strip */}
                        <div className="rounded-xl bg-[#f6f8fc] border border-slate-200/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                          <div className="text-xs text-slate-700">
                            <strong className="text-black">Scope:</strong>{" "}
                            {selectedServices.join(", ")} · {timeline} · {budget}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setStep(1);
                              setFormState({ status: "idle", feedback: "" });
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#3452ff] hover:underline cursor-pointer"
                          >
                            <ArrowLeft size={12} />
                            <span>Edit Scope</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                          <div>
                            <label
                              htmlFor="enquiry-name"
                              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                            >
                              Full Name *
                            </label>
                            <input
                              id="enquiry-name"
                              name="name"
                              type="text"
                              required
                              autoComplete="name"
                              aria-invalid={Boolean(fieldErrors.name)}
                              placeholder="Your name"
                              value={name}
                              onChange={(e) => {
                                setName(e.target.value);
                                clearFieldError("name");
                              }}
                              className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-black placeholder:text-slate-400 focus:border-[#3452ff] focus:bg-white focus:outline-none transition-colors ${
                                fieldErrors.name
                                  ? "border-red-400"
                                  : "border-slate-200"
                              }`}
                            />
                            {fieldErrors.name && (
                              <p className="mt-1 text-xs font-medium text-red-600 m-0">
                                {fieldErrors.name}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="enquiry-email"
                              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                            >
                              Business Email *
                            </label>
                            <input
                              id="enquiry-email"
                              name="email"
                              type="email"
                              required
                              autoComplete="email"
                              aria-invalid={Boolean(fieldErrors.email)}
                              placeholder="you@company.com"
                              value={email}
                              onChange={(e) => {
                                setEmail(e.target.value);
                                clearFieldError("email");
                              }}
                              className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-black placeholder:text-slate-400 focus:border-[#3452ff] focus:bg-white focus:outline-none transition-colors ${
                                fieldErrors.email
                                  ? "border-red-400"
                                  : "border-slate-200"
                              }`}
                            />
                            {fieldErrors.email && (
                              <p className="mt-1 text-xs font-medium text-red-600 m-0">
                                {fieldErrors.email}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="enquiry-phone"
                              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                            >
                              Phone / WhatsApp *
                            </label>
                            <input
                              id="enquiry-phone"
                              name="phone"
                              type="tel"
                              required
                              autoComplete="tel"
                              aria-invalid={Boolean(fieldErrors.phone)}
                              placeholder="+91 98XXX XXXXX"
                              value={phone}
                              onChange={(e) => {
                                setPhone(e.target.value);
                                clearFieldError("phone");
                              }}
                              className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-black placeholder:text-slate-400 focus:border-[#3452ff] focus:bg-white focus:outline-none transition-colors ${
                                fieldErrors.phone
                                  ? "border-red-400"
                                  : "border-slate-200"
                              }`}
                            />
                            {fieldErrors.phone && (
                              <p className="mt-1 text-xs font-medium text-red-600 m-0">
                                {fieldErrors.phone}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="enquiry-company"
                              className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                            >
                              Company / Organization
                            </label>
                            <input
                              id="enquiry-company"
                              name="company"
                              type="text"
                              autoComplete="organization"
                              placeholder="Company name (optional)"
                              value={company}
                              onChange={(e) => setCompany(e.target.value)}
                              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-black placeholder:text-slate-400 focus:border-[#3452ff] focus:bg-white focus:outline-none transition-colors"
                            />
                          </div>
                        </div>

                        {formState.status === "error" && (
                          <div
                            role="alert"
                            className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                          >
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{formState.feedback}</span>
                          </div>
                        )}

                        <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setStep(1)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white hover:border-black px-5 py-3.5 text-sm font-medium text-slate-800 transition-colors cursor-pointer"
                            >
                              <ArrowLeft className="w-4 h-4" />
                              <span>Back</span>
                            </button>
                            <button
                              type="submit"
                              disabled={formState.status === "submitting"}
                              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3452ff] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#2440e8] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
                            >
                              <span>
                                {formState.status === "submitting"
                                  ? "Sending Proposal Request..."
                                  : "Request Project Proposal"}
                              </span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>

                          <p className="text-xs text-slate-500 m-0">
                            No spam. Direct review by a senior engineer.
                          </p>
                        </div>
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
