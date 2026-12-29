
"use client";

import React, { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  Send,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { submitContactForm } from "@/app/actions/contactActions";
import {
  trackLeadConversion,
  trackProposalFormStart,
  trackProposalFormSubmit,
} from "@/app/utils/analytics";

export interface ServiceProjectBriefFormProps {
  serviceTitle: string;
  projectTypes: string[];
  defaultProjectType?: string;
  timelineOptions?: string[];
}

export function ServiceProjectBriefForm({
  serviceTitle,
  projectTypes,
  defaultProjectType,
  timelineOptions = [
    "Immediate (within 2 weeks)",
    "Standard (within 1 month)",
    "Planning Phase (1–3 months)",
    "Ongoing Retainer / Dedicated Team",
  ],
}: ServiceProjectBriefFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: defaultProjectType || projectTypes[0] || serviceTitle,
    budget: "",
    timeline: timelineOptions[1] || timelineOptions[0],
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formStatus, setFormStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (typeof detail === "string" && detail.trim()) {
        setFormData((prev) => ({ ...prev, message: detail }));
      }
    };
    window.addEventListener("hr-prefill-brief", onPrefill);
    return () => window.removeEventListener("hr-prefill-brief", onPrefill);
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors: Record<string, string> = {};
    if (formData.name.trim().length < 2) {
      errors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = "Please enter a valid work email address.";
    }
    if (formData.phone.trim().length < 7) {
      errors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (formData.message.trim().length < 10) {
      errors.message =
        "Please share a short project summary (at least 10 characters).";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormStatus({
        type: "error",
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setFieldErrors({});
    setFormStatus({ type: "submitting", message: "" });

    try {
      const dataToSend = new FormData();
      dataToSend.append("name", formData.name.trim());
      dataToSend.append("email", formData.email.trim());
      dataToSend.append("phone", formData.phone.trim());
      dataToSend.append("service", `${serviceTitle}: ${formData.projectType}`);
      dataToSend.append(
        "message",
        `[${serviceTitle}] Type: ${formData.projectType} | Estimated Budget: ${formData.budget.trim() || "Not provided"} | Timeline: ${formData.timeline}\n\nProject Brief:\n${formData.message.trim()}`
      );

      const result = await submitContactForm(dataToSend);

      if (result.success) {
        trackLeadConversion(
          "service_brief_form",
          `${serviceTitle}: ${formData.projectType}`
        );
        trackProposalFormSubmit(
          "service_brief_form",
          `${serviceTitle}: ${formData.projectType}`,
          formData.budget.trim() || undefined
        );
        setFormStatus({
          type: "success",
          message:
            "Project brief received! Our solutions architect will review your requirements and respond within 1 business day.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          projectType: defaultProjectType || projectTypes[0] || serviceTitle,
          budget: "",
          timeline: timelineOptions[1] || timelineOptions[0],
          message: "",
        });
      } else {
        setFormStatus({
          type: "error",
          message:
            result.message ||
            "Could not submit your brief right now. Please try again or reach us on WhatsApp.",
        });
      }
    } catch {
      setFormStatus({
        type: "error",
        message:
          "Network error while sending your brief. Please try again or call +91 88149 30229.",
      });
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello HiveRift! I would like to discuss a project for ${serviceTitle}. Scope: ${formData.projectType}.`
  );

  const isSubmitting = formStatus.type === "submitting";

  return (
    <section
      id="project-brief-form"
      className="hr-srv-section-cool border-t border-slate-200/70"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        {/* Header */}
        <div
          className="max-w-3xl mx-auto text-center mb-12 lg:mb-16"
          data-srv-reveal=""
        >
          <div className="hr-srv-kicker-light">
            <Send size={13} />
            <span>Project Consultation &amp; Scope Analysis</span>
          </div>

          <h2 className="hr-srv-h2 text-slate-950">
            Start Your{" "}
            <span className="hr-srv-h2-cobalt">{serviceTitle}</span>
          </h2>

          <p className="hr-srv-lead mt-4 text-slate-600">
            Share your requirements below. Receive an enterprise architecture
            proposal, milestone breakdown, and fixed-price quotation within 1
            business day.
          </p>
        </div>

        {/* Form Container */}
        <div
          data-srv-reveal=""
          className="max-w-4xl mx-auto bg-white rounded-[26px] border border-slate-200/80 shadow-[0_24px_64px_-24px_rgba(15,23,42,0.12)] overflow-hidden p-6 sm:p-10 lg:p-12"
        >
          <form
        onSubmit={handleSubmit}
        onFocusCapture={(e) => {
          const formEl = e.currentTarget;
          if (!formEl.dataset.gaStarted) {
            formEl.dataset.gaStarted = "1";
            trackProposalFormStart(`service_brief_${serviceTitle}`);
          }
        }}
        noValidate
        className="space-y-6"
      >
            {/* Row 1 */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="brief-name"
                  className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
                >
                  Full Name *
                </label>
                <div className="relative">
                  <User
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    size={16}
                  />
                  <input
                    id="brief-name"
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Sarah Jenkins"
                    className={`hr-srv-input pl-10 pr-4 py-3 ${
                      fieldErrors.name ? "!border-red-400" : ""
                    }`}
                  />
                </div>
                {fieldErrors.name && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="brief-email"
                  className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
                >
                  Work Email *
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    size={16}
                  />
                  <input
                    id="brief-email"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    aria-invalid={Boolean(fieldErrors.email)}
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="sarah@company.com"
                    className={`hr-srv-input pl-10 pr-4 py-3 ${
                      fieldErrors.email ? "!border-red-400" : ""
                    }`}
                  />
                </div>
                {fieldErrors.email && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="brief-phone"
                  className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
                >
                  Phone / WhatsApp Number *
                </label>
                <div className="relative">
                  <Phone
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    size={16}
                  />
                  <input
                    id="brief-phone"
                    type="tel"
                    name="phone"
                    required
                    autoComplete="tel"
                    aria-invalid={Boolean(fieldErrors.phone)}
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98XXX XXXXX"
                    className={`hr-srv-input pl-10 pr-4 py-3 ${
                      fieldErrors.phone ? "!border-red-400" : ""
                    }`}
                  />
                </div>
                {fieldErrors.phone && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="brief-projectType"
                  className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
                >
                  Project Category / Scope
                </label>
                <select
                  id="brief-projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  className="hr-srv-input px-4 py-3"
                >
                  {projectTypes.map((type, idx) => (
                    <option key={idx} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="brief-budget"
                  className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
                >
                  Estimated Budget (Optional)
                </label>
                <input
                  id="brief-budget"
                  type="text"
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  placeholder="Enter your estimated budget"
                  className="hr-srv-input px-4 py-3"
                />
              </div>

              <div>
                <label
                  htmlFor="brief-timeline"
                  className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
                >
                  Target Launch Timeline
                </label>
                <select
                  id="brief-timeline"
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleInputChange}
                  className="hr-srv-input px-4 py-3"
                >
                  {timelineOptions.map((t, idx) => (
                    <option key={idx} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message Area */}
            <div>
              <label
                htmlFor="brief-message"
                className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
              >
                Project Requirements &amp; Specifications *
              </label>
              <textarea
                id="brief-message"
                name="message"
                rows={4}
                required
                aria-invalid={Boolean(fieldErrors.message)}
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Describe your current challenge, target user personas, technical integrations needed, or existing codebase..."
                className={`hr-srv-input px-4 py-3 resize-y ${
                  fieldErrors.message ? "!border-red-400" : ""
                }`}
              />
              {fieldErrors.message && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {/* Inline Status Notifications */}
            {formStatus.type === "error" && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>{formStatus.message}</span>
              </div>
            )}

            {formStatus.type === "success" && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
              >
                <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                <span>{formStatus.message}</span>
              </div>
            )}

            {/* Submit & WhatsApp */}
            <div className="hr-srv-form-actions pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="hr-srv-btn-cobalt w-full sm:flex-1 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Transmitting Brief...</span>
                ) : (
                  <>
                    <span className="sm:hidden">Submit Architecture Brief</span>
                    <span className="hidden sm:inline">
                      Submit Requirements for Architecture Review
                    </span>
                    <ArrowRight size={16} className="shrink-0" />
                  </>
                )}
              </button>

              <a
                href={`https://wa.me/918814930229?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hr-srv-btn-dark w-full sm:w-auto shrink-0"
              >
                <MessageSquare size={16} className="text-[#ffc444] shrink-0" />
                <span>Instant WhatsApp Chat</span>
              </a>
            </div>

            {/* Security Guarantee Strip */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#3452ff]" />
                <span>NDA &amp; Strict Confidentiality Available</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#3452ff]" />
                <span>Direct Lead Architect Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={15} className="text-[#3452ff]" />
                <span>1 Business Day Response</span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
