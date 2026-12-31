"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { apiClient, ENDPOINTS } from "@/app/config/api.config";
import { submitContactForm } from "@/app/actions/contactActions";
import { HOME_FAQS } from "./homeFaqsData";
import { trackHomeEvent } from "./homeAnalytics";

const SERVICE_OPTIONS = [
  "Custom Web Development",
  "Custom Software / ERP & CRM",
  "eCommerce & D2C Development",
  "Mobile App Development",
  "AI & Business Automation",
  "Cloud & DevOps",
  "UI/UX & Product Design",
  "SEO & Digital Marketing",
];

const FOOTER_COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
  { label: "Portfolio", href: "/case-studies" },
];

const FOOTER_SERVICES_LINKS = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "Software Development", href: "/services/software-development" },
  { label: "ERP & CRM Development", href: "/services/software-development" },
  { label: "eCommerce Development", href: "/services/ecommerce" },
  { label: "Mobile App Development", href: "/services/mobile-development" },
  { label: "AI & Machine Learning", href: "/services/ai-ml" },
  { label: "Cloud & DevOps", href: "/services/cloud-devops" },
  { label: "SEO & Digital Marketing", href: "/services/digital-marketing" },
];

const FOOTER_RESOURCES_LINKS = [
  { label: "Blog & Insights", href: "/blog" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Industry Solutions", href: "/industries" },
  { label: "FAQs", href: "#faq" },
];

export function HomeFaqProposalAndFooter() {
  // FAQ Accordion state
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Proposal form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formState, setFormState] = useState<{
    status: "idle" | "submitting" | "success" | "error";
    feedback: string;
  }>({ status: "idle", feedback: "" });

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterState, setNewsletterState] = useState<{
    status: "idle" | "submitting" | "success" | "error";
    feedback: string;
  }>({ status: "idle", feedback: "" });

  const handleProposalSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Honeypot spam protection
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
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setFormState({
        status: "error",
        feedback: "Please enter your name.",
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormState({
        status: "error",
        feedback: "Please enter a valid business email address.",
      });
      return;
    }
    if (cleanPhone.length < 7) {
      setFormState({
        status: "error",
        feedback: "Please enter a valid phone or WhatsApp number.",
      });
      return;
    }
    if (cleanMessage.length < 10) {
      setFormState({
        status: "error",
        feedback: "Please share a short summary of your project requirements (at least 10 characters).",
      });
      return;
    }

    setFormState({ status: "submitting", feedback: "" });
    try {
      const fd = new FormData();
      fd.set("name", cleanName);
      fd.set("email", cleanEmail);
      fd.set("phone", cleanPhone);
      fd.set("service", service);
      fd.set("message", cleanMessage);
      fd.set("sourcePage", "/");

      const result = await submitContactForm(fd);
      if (!result.success) {
        throw new Error(result.message || "Submission failed");
      }

      // Track non-PII conversion event
      trackHomeEvent("proposal_form_submit", {
        service_category: service,
        form_source: "homepage_proposal_form",
      });

      setFormState({
        status: "success",
        feedback:
          "Thank you for reaching out. Our team has received your enquiry and will respond with next steps shortly.",
      });
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setFormState({
        status: "error",
        feedback:
          "We could not submit your enquiry right now. Please try again or call +91 88149 30229 directly.",
      });
    }
  };

  const handleNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterState({
        status: "error",
        feedback: "Please enter a valid email address.",
      });
      return;
    }

    setNewsletterState({ status: "submitting", feedback: "" });
    try {
      await apiClient.post(ENDPOINTS.SUBMIT_FORM, {
        name: "Newsletter Subscriber",
        email: trimmed,
        phone: "N/A",
        service: "Newsletter Insights",
        message: "Subscribed from HiveRift homepage footer.",
      });
      setNewsletterState({
        status: "success",
        feedback: "Subscribed. Thank you for joining HiveRift insights.",
      });
      setNewsletterEmail("");
    } catch {
      setNewsletterState({
        status: "error",
        feedback: "Subscription could not be processed right now. Please try again.",
      });
    }
  };

  return (
    <>
      {/* SECTION 22: FAQ SECTION */}
      <section id="faq" className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Common Questions About HiveRift and Our Services
            </h2>
          </div>

          <div className="mt-12 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-2xs">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.id} className="px-6 py-5">
                  <h3 className="m-0">
                    <button
                      type="button"
                      id={`faq-btn-${faq.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left text-base font-semibold text-slate-900 hover:text-blue-700 transition-colors"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-blue-700" : ""
                        }`}
                      />
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${faq.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${faq.id}`}
                    hidden={!isOpen}
                    className="mt-3 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 23 & 26: FINAL CTA + PROPOSAL ENQUIRY FORM */}
      <section id="proposal-section" className="border-t border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 rounded-2xl border border-slate-200 bg-slate-950 p-8 text-white sm:p-12 lg:grid-cols-12 lg:items-start">
            {/* Left Final CTA Copy */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                Start a Conversation
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Have a Business Idea or a Project in Mind?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Whether you&apos;re planning a new website, building custom
                software, improving your eCommerce business or exploring AI
                automation, our team is ready to understand your requirements.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Tell us what you want to achieve. We&apos;ll help you identify
                the right approach, technology and next steps.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#proposal-name"
                  onClick={() =>
                    trackHomeEvent("consultation_cta_click", {
                      cta_label: "Request a Project Proposal",
                      placement: "final_cta",
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
                >
                  <span>Request a Project Proposal</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="tel:+918814930229"
                  onClick={() =>
                    trackHomeEvent("phone_click", { placement: "final_cta" })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:border-slate-500 transition-colors"
                >
                  <Phone className="h-4 w-4 text-blue-400" />
                  <span>Call +91 88149 30229</span>
                </a>
              </div>

              <div className="mt-8 space-y-3 border-t border-slate-800 pt-6 text-sm text-slate-300">
                <a
                  href="mailto:info@hiverift.com"
                  onClick={() =>
                    trackHomeEvent("email_click", { placement: "final_cta" })
                  }
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>info@hiverift.com</span>
                </a>
                <a
                  href="https://wa.me/918814930229?text=Hi%20HiveRift%2C%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackHomeEvent("whatsapp_click", { placement: "final_cta" })
                  }
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Chat on WhatsApp (+91 88149 30229)</span>
                </a>
                <div className="flex items-start gap-2.5 text-slate-400">
                  <MapPin className="mt-0.5 h-4 w-4 text-blue-400 shrink-0" />
                  <span>
                    4th Floor, A-49, CRPF Road, Sector 8, Dwarka, New Delhi, India.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Proposal Enquiry Form */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleProposalSubmit}
                noValidate
                className="rounded-xl border border-slate-800 bg-white p-6 text-slate-900 sm:p-7"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  Request a Project Proposal
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Share your requirements and our engineering team will follow up
                  with a structured scope and timeline.
                </p>

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="proposal-company-website">Website</label>
                  <input
                    id="proposal-company-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="proposal-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Your Name *
                    </label>
                    <input
                      id="proposal-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="proposal-email"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Business Email *
                    </label>
                    <input
                      id="proposal-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="proposal-phone"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="proposal-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="proposal-service"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Primary Requirement
                    </label>
                    <select
                      id="proposal-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="proposal-message"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Project Overview *
                  </label>
                  <textarea
                    id="proposal-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe your goals, timeline or systems to integrate..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                {formState.feedback && (
                  <div
                    role="status"
                    className={`mt-4 flex items-start gap-2 rounded-lg p-3 text-xs font-medium ${
                      formState.status === "success"
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-red-50 text-red-800 border border-red-200"
                    }`}
                  >
                    {formState.status === "success" && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                    )}
                    <span>{formState.feedback}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formState.status === "submitting"}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 transition-colors"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {formState.status === "submitting"
                      ? "Submitting Enquiry..."
                      : "Submit Project Enquiry"}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 24: FOOTER */}
      <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand & Newsletter */}
            <div className="lg:col-span-4">
              <Link href="/" className="inline-block" aria-label="HiveRift Home">
                <img
                  src="/ref-home/hiverift/logo-light.png"
                  alt="HiveRift Softwares Pvt. Ltd."
                  className="h-8 w-auto"
                />
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Building digital products, software platforms and technology
                solutions that help businesses operate better and grow.
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                  Newsletter
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Get useful insights on software development, business
                  automation, digital growth and technology.
                </p>
                <form
                  onSubmit={handleNewsletterSubmit}
                  noValidate
                  className="mt-3 flex gap-2"
                >
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={newsletterState.status === "submitting"}
                    className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-60 transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
                {newsletterState.feedback && (
                  <p
                    className={`mt-2 text-xs ${
                      newsletterState.status === "error"
                        ? "text-red-400"
                        : "text-emerald-400"
                    }`}
                  >
                    {newsletterState.feedback}
                  </p>
                )}
              </div>
            </div>

            {/* Company Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_SERVICES_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() =>
                        trackHomeEvent("service_page_click", {
                          service_name: item.label,
                          placement: "footer",
                        })
                      }
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_RESOURCES_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                <li>
                  <a
                    href="tel:+918814930229"
                    onClick={() =>
                      trackHomeEvent("phone_click", { placement: "footer" })
                    }
                    className="hover:text-white transition-colors"
                  >
                    +91 88149 30229
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@hiverift.com"
                    onClick={() =>
                      trackHomeEvent("email_click", { placement: "footer" })
                    }
                    className="hover:text-white transition-colors"
                  >
                    info@hiverift.com
                  </a>
                </li>
                <li className="leading-relaxed">
                  4th Floor, A-49, CRPF Road, Sector 8, Dwarka, New Delhi, India.
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-medium text-slate-400">
                <a
                  href="https://www.instagram.com/hiverift.global/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="HiveRift on Instagram"
                  className="hover:text-white transition-colors"
                >
                  Instagram
                </a>
                <span>&middot;</span>
                <a
                  href="https://www.facebook.com/hiveriftsoftware"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="HiveRift on Facebook"
                  className="hover:text-white transition-colors"
                >
                  Facebook
                </a>
                <span>&middot;</span>
                <a
                  href="https://youtube.com/@hiveriftsoftwaresprivatelimite"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="HiveRift on YouTube"
                  className="hover:text-white transition-colors"
                >
                  YouTube
                </a>
                <span>&middot;</span>
                <a
                  href="https://www.linkedin.com/company/hiverift-softwares"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="HiveRift on LinkedIn"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
            <p className="m-0">
              &copy; 2026 HiveRift Softwares Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
