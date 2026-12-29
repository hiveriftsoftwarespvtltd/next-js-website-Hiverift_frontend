"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  X,
  User,
  Phone,
  Mail,
  Building2,
  Layers,
  ArrowRight,
  Lock,
  Clock,
  ShieldCheck,
  Calendar,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { submitContactForm } from "@/app/actions/contactActions";
import {
  trackLeadConversion,
  trackProposalFormStart,
  trackProposalFormSubmit,
} from "@/app/utils/analytics";

export const openEnquiryModal = (
  service?: string | unknown,
  mode: "proposal" | "meeting" = "proposal"
) => {
  if (typeof window !== "undefined") {
    const serviceName = typeof service === "string" ? service : undefined;
    window.dispatchEvent(
      new CustomEvent("open-enquiry-modal", { detail: { service: serviceName, mode } })
    );
  }
};

interface EnquiryModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  initialOpen?: boolean;
  initialService?: string;
  initialMode?: "proposal" | "meeting";
}

const FIELD_LABEL_CLS = "block text-xs font-semibold tracking-tight text-slate-800";
const FIELD_INPUT_CLS =
  "w-full rounded-xl border border-slate-200 bg-[#f8fafc] text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#3452ff] focus:bg-white focus:ring-[3px] focus:ring-[#3452ff]/15";
const FIELD_ICON_CLS =
  "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors duration-200 group-focus-within:text-[#3452ff]";

export function EnquiryModal({
  isOpen: controlledIsOpen,
  onClose: controlledOnClose,
  initialOpen = false,
  initialService,
  initialMode = "proposal",
}: EnquiryModalProps = {}) {
  const [internalIsOpen, setInternalIsOpen] = useState(initialOpen);
  const [formMode, setFormMode] = useState<"proposal" | "meeting">(initialMode);
  const [entered, setEntered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const closeModal = () => {
    if (controlledOnClose) {
      controlledOnClose();
    } else {
      setInternalIsOpen(false);
    }
  };

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    company: "",
    email: "",
    service: initialService || "Corporate Website Development",
    budget: "",
    visitDate: "",
    visitTime: "",
    requirement: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const hasStartedRef = useRef(false);
  const [modalFeedback, setModalFeedback] = useState<{
    type: "idle" | "error" | "success";
    message: string;
  }>({ type: "idle", message: "" });

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ service?: string; mode?: "proposal" | "meeting" }>)
        ?.detail;
      setFormMode(detail?.mode === "meeting" ? "meeting" : "proposal");
      if (detail?.service) {
        setFormData((prev) => ({ ...prev, service: detail.service! }));
      }
      setInternalIsOpen(true);
    };
    window.addEventListener("open-enquiry-modal", handleOpen);
    return () => window.removeEventListener("open-enquiry-modal", handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setEntered(false);
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setEntered(true);
    } else {
      const raf = requestAnimationFrame(() => setEntered(true));
      return () => cancelAnimationFrame(raf);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (controlledOnClose) controlledOnClose();
        else setInternalIsOpen(false);
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    dialogRef.current?.querySelector<HTMLElement>("input, select, textarea, button")?.focus();

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, controlledOnClose]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (modalFeedback.type === "error") {
      setModalFeedback({ type: "idle", message: "" });
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.name.trim().length < 2) {
      setModalFeedback({
        type: "error",
        message: "Please enter your full name.",
      });
      return;
    }

    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      setModalFeedback({
        type: "error",
        message: "Please enter a valid phone or WhatsApp number.",
      });
      return;
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      setModalFeedback({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setIsSubmitting(true);
    setModalFeedback({ type: "idle", message: "" });

    try {
      const data = new FormData();
      data.append("name", formData.name.trim());
      data.append("phone", formData.phone.trim());
      data.append("company", formData.company.trim() || "Not Specified");
      data.append("email", formData.email.trim());
      data.append(
        "service",
        formMode === "meeting" ? "Schedule On-Site Meeting" : formData.service
      );
      data.append(
        "message",
        formMode === "meeting"
          ? `Office Visit Request\nPreferred Date: ${formData.visitDate}\nPreferred Time: ${formData.visitTime}\nProject Requirement: ${formData.requirement.trim()}\nMessage: ${formData.message.trim() || "Not provided"}`
          : `Instant Popup Proposal Request for ${formData.service}\nEstimated Budget: ${formData.budget.trim() || "Not provided"}`
      );

      const res = await submitContactForm(data);
      if (res.success) {
        const formSource =
          formMode === "meeting"
            ? "enquiry_modal_meeting_request"
            : "enquiry_modal_proposal";
        const serviceCategory =
          formMode === "meeting" ? "Schedule On-Site Meeting" : formData.service;
        trackLeadConversion(formSource, serviceCategory);
        trackProposalFormSubmit(
          formSource,
          serviceCategory,
          formMode === "meeting" ? undefined : formData.budget.trim() || undefined
        );
        setModalFeedback({
          type: "success",
          message:
            "Request received! Our engineering team will connect with you shortly with next steps.",
        });
        setFormData({
          name: "",
          phone: "",
          company: "",
          email: "",
          service: initialService || "Corporate Website Development",
          budget: "",
          visitDate: "",
          visitTime: "",
          requirement: "",
          message: "",
        });
      } else {
        throw new Error(res.message || "Failed to submit request.");
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : "Could not send request right now. Please try again or call +91 88149 30229.";
      setModalFeedback({
        type: "error",
        message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !isMounted) return null;

  return createPortal(
    <div
      data-lenis-prevent=""
      className={`fixed inset-0 z-[100010] flex items-center justify-center p-4 sm:p-6 bg-[#03050a]/75 backdrop-blur-md transition-opacity duration-200 ${
        entered ? "opacity-100" : "opacity-0"
      }`}
      style={{
        fontFamily: 'var(--font-inter), "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      onKeyDown={(event) => event.key === "Escape" && closeModal()}
    >
      {/* Background Click to Close */}
      <div
        className="absolute inset-0"
        onClick={() => closeModal()}
        aria-hidden="true"
      />

      {/* Reference Editorial Modal Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        aria-describedby="enquiry-modal-description"
        tabIndex={-1}
        className={`relative z-10 flex flex-col w-full max-w-[640px] rounded-[22px] sm:rounded-[24px] bg-white border border-slate-900/10 shadow-[0_32px_90px_-16px_rgba(3,7,24,0.55)] text-left max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-hidden transition-all duration-200 ease-out ${
          entered ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-3 scale-[0.98]"
        }`}
      >
        {/* Obsidian Reference Header Band (pinned at top of dialog) */}
        <div className="relative shrink-0 overflow-hidden bg-[#07090f] px-4 sm:px-7 py-4 sm:pt-5 sm:pb-5 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 85% 15%, rgba(52, 82, 255, 0.34), transparent 58%), radial-gradient(circle at 12% 95%, rgba(52, 82, 255, 0.16), transparent 52%)",
            }}
          />

          {/* Close Button */}
          <button
            type="button"
            onClick={() => closeModal()}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 p-2 rounded-full bg-white/[0.1] border border-white/20 text-white/85 hover:bg-white hover:text-slate-950 hover:border-white transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>

          <div className="relative z-10 text-center px-8">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#3452ff]/20 border border-[#6382ff]/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c7d5ff] mb-2">
              {formMode === "meeting" ? (
                <Calendar size={11} />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-[#6382ff]" />
              )}
              <span>
                {formMode === "meeting" ? "OFFICE VISIT REQUEST" : "PROJECT PROPOSAL REQUEST"}
              </span>
            </div>

            <h3
              id="enquiry-modal-title"
              className="text-base sm:text-[1.35rem] font-medium tracking-[-0.025em] text-white leading-snug"
            >
              {formMode === "meeting"
                ? "Schedule a Visit to Our Delhi NCR Office"
                : "Book Your Project Consultation"}
            </h3>

            <p
              id="enquiry-modal-description"
              className="text-[11.5px] sm:text-[13px] text-white/65 font-normal leading-relaxed mt-1 max-w-md mx-auto"
            >
              {formMode === "meeting"
                ? "Choose a preferred date and time to visit the HiveRift office in Delhi NCR."
                : "Connect with our senior technical architect to discuss your project and next steps."}
            </p>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <form
          onSubmit={handleFormSubmit}
          onFocusCapture={() => {
            if (!hasStartedRef.current) {
              hasStartedRef.current = true;
              trackProposalFormStart(
                formMode === "meeting" ? "enquiry_modal_meeting" : "enquiry_modal_proposal"
              );
            }
          }}
          noValidate
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-2.5 sm:space-y-3.5 bg-white"
        >
          {/* Row 1: Your Name + Phone Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
            <div className="space-y-1 sm:space-y-1.5">
              <label htmlFor="proposal-name" className={FIELD_LABEL_CLS}>
                Your Name *
              </label>
              <div className="relative group">
                <User size={15} strokeWidth={2} className={FIELD_ICON_CLS} />
                <input
                  type="text"
                  id="proposal-name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  required
                  className={`${FIELD_INPUT_CLS} pl-10 pr-3.5 py-2 sm:py-2.5`}
                />
              </div>
            </div>

            <div className="space-y-1 sm:space-y-1.5">
              <label htmlFor="proposal-phone" className={FIELD_LABEL_CLS}>
                Phone Number *
              </label>
              <div className="relative group">
                <Phone size={15} strokeWidth={2} className={FIELD_ICON_CLS} />
                <input
                  type="tel"
                  id="proposal-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter 10-digit mobile number"
                  required
                  className={`${FIELD_INPUT_CLS} pl-10 pr-3.5 py-2 sm:py-2.5`}
                />
              </div>
            </div>
          </div>

          {formMode === "meeting" ? (
            <>
              {/* Row 2: Email + Business / Company Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
                <div className="space-y-1 sm:space-y-1.5">
                  <label htmlFor="meeting-email" className={FIELD_LABEL_CLS}>
                    Email *
                  </label>
                  <div className="relative group">
                    <Mail size={15} strokeWidth={2} className={FIELD_ICON_CLS} />
                    <input
                      id="meeting-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="name@company.com"
                      required
                      className={`${FIELD_INPUT_CLS} pl-10 pr-3.5 py-2 sm:py-2.5`}
                    />
                  </div>
                </div>

                <div className="space-y-1 sm:space-y-1.5">
                  <label htmlFor="proposal-company" className={FIELD_LABEL_CLS}>
                    Business / Company Name
                  </label>
                  <div className="relative group">
                    <Building2 size={15} strokeWidth={2} className={FIELD_ICON_CLS} />
                    <input
                      type="text"
                      id="proposal-company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Enter your business name"
                      className={`${FIELD_INPUT_CLS} pl-10 pr-3.5 py-2 sm:py-2.5`}
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Preferred Date + Preferred Time */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                <div className="space-y-1 sm:space-y-1.5">
                  <label htmlFor="meeting-date" className={FIELD_LABEL_CLS}>
                    Preferred Date *
                  </label>
                  <input
                    id="meeting-date"
                    type="date"
                    name="visitDate"
                    value={formData.visitDate}
                    onChange={handleInputChange}
                    min={new Date().toISOString().slice(0, 10)}
                    required
                    className={`${FIELD_INPUT_CLS} min-w-0 px-3 sm:px-3.5 py-2 sm:py-2.5`}
                  />
                </div>
                <div className="space-y-1 sm:space-y-1.5">
                  <label htmlFor="meeting-time" className={FIELD_LABEL_CLS}>
                    Preferred Time *
                  </label>
                  <input
                    id="meeting-time"
                    type="time"
                    name="visitTime"
                    value={formData.visitTime}
                    onChange={handleInputChange}
                    required
                    className={`${FIELD_INPUT_CLS} min-w-0 px-3 sm:px-3.5 py-2 sm:py-2.5`}
                  />
                </div>
              </div>

              {/* Row 4: Project Requirement */}
              <div className="space-y-1 sm:space-y-1.5">
                <label htmlFor="meeting-requirement" className={FIELD_LABEL_CLS}>
                  Project Requirement *
                </label>
                <textarea
                  id="meeting-requirement"
                  name="requirement"
                  value={formData.requirement}
                  onChange={handleInputChange}
                  placeholder="What would you like to discuss?"
                  required
                  rows={2}
                  className={`${FIELD_INPUT_CLS} px-3.5 py-2 sm:py-2.5 resize-none`}
                />
              </div>

              {/* Row 5: Message (Optional) */}
              <div className="space-y-1 sm:space-y-1.5">
                <label htmlFor="meeting-message" className={FIELD_LABEL_CLS}>
                  Message (Optional)
                </label>
                <input
                  id="meeting-message"
                  type="text"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Any preferred hub, attendees, or additional notes"
                  className={`${FIELD_INPUT_CLS} px-3.5 py-2 sm:py-2.5`}
                />
              </div>
            </>
          ) : (
            <>
              {/* Business / Company Name */}
              <div className="space-y-1 sm:space-y-1.5">
                <label htmlFor="proposal-company" className={FIELD_LABEL_CLS}>
                  Business / Company Name
                </label>
                <div className="relative group">
                  <Building2 size={15} strokeWidth={2} className={FIELD_ICON_CLS} />
                  <input
                    type="text"
                    id="proposal-company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Enter your business name"
                    className={`${FIELD_INPUT_CLS} pl-10 pr-3.5 py-2 sm:py-2.5`}
                  />
                </div>
              </div>

              {/* Select Package or Type + Estimated Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3.5">
                <div className="sm:col-span-7 space-y-1 sm:space-y-1.5">
                  <label htmlFor="proposal-service" className={FIELD_LABEL_CLS}>
                    Select Requirement or Type
                  </label>
                  <div className="relative group">
                    <Layers size={15} strokeWidth={2} className={FIELD_ICON_CLS} />
                    <select
                      id="proposal-service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className={`${FIELD_INPUT_CLS} pl-10 pr-3.5 py-2 sm:py-2.5 cursor-pointer`}
                    >
                      <option value="Corporate Website Development">
                        Corporate Website Development
                      </option>
                      <option value="Business Website Development">
                        Business Website Development
                      </option>
                      <option value="eCommerce Storefront & Payment Gateways">
                        eCommerce Storefront & Payments
                      </option>
                      <option value="Custom Web Application / SaaS">
                        Custom Web Application / SaaS
                      </option>
                      <option value="Mobile App Development (iOS/Android)">
                        Mobile App Development
                      </option>
                      <option value="Digital Marketing & Local SEO">
                        Digital Marketing & Local SEO
                      </option>
                      <option value="AI Automation">AI Automation</option>
                      <option value="Website Redesign & Speed Optimization">
                        Website Redesign & Optimization
                      </option>
                    </select>
                  </div>
                </div>

                <div className="sm:col-span-5 space-y-1 sm:space-y-1.5">
                  <label htmlFor="proposal-budget" className={FIELD_LABEL_CLS}>
                    Estimated Budget (Optional)
                  </label>
                  <input
                    id="proposal-budget"
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    placeholder="e.g. ₹50k – ₹2L"
                    className={`${FIELD_INPUT_CLS} px-3.5 py-2 sm:py-2.5`}
                  />
                </div>
              </div>
            </>
          )}

          {/* Inline Validation / Success Banner */}
          {modalFeedback.type === "error" && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
            >
              <AlertCircle size={15} className="shrink-0 mt-0.5" />
              <span>{modalFeedback.message}</span>
            </div>
          )}

          {modalFeedback.type === "success" && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800"
            >
              <CheckCircle2 size={15} className="shrink-0 mt-0.5" />
              <span>{modalFeedback.message}</span>
            </div>
          )}

          {/* Primary Submit Button (Reference Cobalt) */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-1 rounded-full bg-[#3452ff] hover:bg-[#2440eb] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 px-6 text-sm tracking-[-0.01em] shadow-[0_12px_32px_rgba(52,82,255,0.34)] hover:shadow-[0_16px_36px_rgba(52,82,255,0.45)] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <span>Submitting Request...</span>
            ) : (
              <>
                <span>
                  {formMode === "meeting"
                    ? "Request Office Visit"
                    : "Submit & Get Proposal Blueprint"}
                </span>
                <ArrowRight size={16} strokeWidth={2.2} />
              </>
            )}
          </button>

          {/* Footer Note / Trust Strip */}
          {formMode === "meeting" ? (
            <p className="pt-2.5 border-t border-slate-100 text-xs text-center leading-relaxed text-slate-500">
              Our team will confirm the visit date and time with you.
            </p>
          ) : (
            <div className="pt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 font-medium border-t border-slate-100">
              <span className="flex items-center gap-1.5">
                <Lock size={12} strokeWidth={2} className="text-[#3452ff]" /> 100% Confidential
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={12} strokeWidth={2} className="text-[#3452ff]" /> 30-Min Response
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={12} strokeWidth={2} className="text-[#3452ff]" /> Verified &
                Secure
              </span>
            </div>
          )}
        </form>
      </div>
    </div>,
    document.body
  );
}
