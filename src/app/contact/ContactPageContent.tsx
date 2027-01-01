"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Swal from "sweetalert2";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { DwarkaOfficeMap } from "@/app/components/DwarkaOfficeMap";
import { openEnquiryModal } from "@/app/components/EnquiryModal";
import { submitContactForm } from "@/app/actions/contactActions";
import { siteConfig } from "@/app/config/schema";
import { trackLeadConversion } from "@/app/utils/analytics";

const services = [
  "Website Development",
  "eCommerce Development",
  "ERP Development",
  "Mobile App Development",
  "Custom Software",
  "AI Automation",
  "Digital Marketing",
];

export default function ContactPageContent() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    service: "",
    requirement: "",
    budget: "",
    preferredContact: "Email",
    message: "",
  });

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append("name", formData.name.trim());
      payload.append("company", formData.company.trim());
      payload.append("phone", formData.phone.trim());
      payload.append("email", formData.email.trim());
      payload.append("service", formData.service);
      payload.append(
        "message",
        [
          `Project Requirement: ${formData.requirement.trim()}`,
          `Estimated Budget: ${formData.budget.trim() || "Not provided"}`,
          `Preferred Contact Method: ${formData.preferredContact}`,
          `Message: ${formData.message.trim() || "Not provided"}`,
        ].join("\n")
      );

      const result = await submitContactForm(payload);
      if (!result.success) {
        throw new Error(result.message || "Could not submit your request.");
      }
      trackLeadConversion("contact_page", formData.service);
      router.push("/thank-you");
    } catch (error) {
      Swal.fire({
        title: "Submission Failed",
        text:
          error instanceof Error
            ? error.message
            : "Could not submit your request. Please try again.",
        icon: "error",
        confirmButtonColor: "#3452ff",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const phoneHref = siteConfig.phone.replace(/[^+\d]/g, "");
  const officeAddress = `${siteConfig.address.streetAddress}, ${siteConfig.address.addressLocality}, ${siteConfig.address.addressRegion} ${siteConfig.address.postalCode}`;

  const scrollToProposalForm = () => {
    const el = document.getElementById("proposal-form");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <ServiceDetailShell>
      {/* Hero Section with Direct Contact Info + Verified Dwarka Office Map */}
      <ServiceReferenceHero
        accentVariant="midnight"
        backHref="/"
        backLabel="Home"
        breadcrumbLabel="Contact HiveRift"
        badge="Contact HiveRift"
        titleLeading="Let's Build Something That"
        titleHighlight="Moves Your Business Forward"
        description="Tell us what you are planning. Our team can help with website and eCommerce development, ERP, mobile apps, custom software, and digital marketing."
        primaryCtaLabel="Request a project proposal"
        onPrimaryCtaClick={scrollToProposalForm}
        secondaryCtaLabel="Visit Our Office in Delhi NCR"
        onSecondaryCtaClick={() =>
          openEnquiryModal("Office Visit in Delhi NCR", "meeting")
        }
        trustBadges={["Choose a date and time in the form."]}
        showcase={
          <div className="p-4 sm:p-6 space-y-5 text-white">
            <div className="grid sm:grid-cols-2 gap-3.5 text-sm">
              <a
                href={`tel:${phoneHref}`}
                className="flex min-w-0 items-start gap-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#3452ff]/50 p-3.5 text-white transition-all"
              >
                <Phone size={18} className="mt-0.5 shrink-0 text-[#93c5fd]" />
                <span>
                  <span className="block text-[11px] text-white/55">Phone</span>
                  <span className="font-semibold text-white">
                    +91 88149 30229
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="flex min-w-0 items-start gap-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#3452ff]/50 p-3.5 text-white transition-all"
              >
                <Mail size={18} className="mt-0.5 shrink-0 text-[#93c5fd]" />
                <span className="min-w-0">
                  <span className="block text-[11px] text-white/55">Email</span>
                  <span className="break-all font-semibold text-white">
                    {siteConfig.email}
                  </span>
                </span>
              </a>

              <div className="flex min-w-0 items-start gap-3 rounded-xl bg-white/[0.04] border border-white/10 p-3.5 text-white sm:col-span-2">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#93c5fd]" />
                <span>
                  <span className="block text-[11px] text-white/55">
                    HiveRift office
                  </span>
                  <span className="leading-relaxed text-slate-200 text-xs sm:text-sm">
                    {officeAddress}
                  </span>
                </span>
              </div>
            </div>

            <DwarkaOfficeMap variant="dark" accent="cobalt" />
          </div>
        }
      />

      {/* Proposal Form Section */}
      <section
        id="proposal-form"
        aria-labelledby="proposal-form-title"
        className="hr-srv-section-white border-b border-slate-200/80"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div
            data-srv-reveal=""
            className="min-w-0 rounded-[22px] border border-slate-200/85 bg-white p-6 sm:p-9 shadow-[0_20px_56px_-22px_rgba(15,23,42,0.12)]"
          >
            <div className="mb-6">
              <h2
                id="proposal-form-title"
                className="text-2xl font-semibold tracking-[-0.025em] text-[#07090f] sm:text-[1.75rem]"
              >
                Request a project proposal
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Share your requirements and the best way to reach you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-600"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    placeholder="Full Name *"
                    className="w-full rounded-[10px] border border-slate-200/60 bg-[#f4f5f7] px-4 py-3 text-sm font-medium text-slate-900 placeholder:text-slate-500 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#3452ff] focus:bg-white focus:ring-[3px] focus:ring-[#3452ff]/12"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-company"
                    className="mb-1.5 block text-xs font-medium text-slate-600"
                  >
                    Company Name
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    autoComplete="organization"
                    placeholder="Company Name"
                    className="w-full rounded-[10px] border border-slate-200/60 bg-[#f4f5f7] px-4 py-3 text-sm font-medium text-slate-900 placeholder:text-slate-500 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#3452ff] focus:bg-white focus:ring-[3px] focus:ring-[#3452ff]/12"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-medium text-slate-600"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    pattern="[\+0-9\(\) \-]{8,18}"
                    placeholder="Phone Number *"
                    className="w-full rounded-[10px] border border-slate-200/60 bg-[#f4f5f7] px-4 py-3 text-sm font-medium text-slate-900 placeholder:text-slate-500 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#3452ff] focus:bg-white focus:ring-[3px] focus:ring-[#3452ff]/12"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-600"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    placeholder="Email Address *"
                    className="w-full rounded-[10px] border border-slate-200/60 bg-[#f4f5f7] px-4 py-3 text-sm font-medium text-slate-900 placeholder:text-slate-500 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#3452ff] focus:bg-white focus:ring-[3px] focus:ring-[#3452ff]/12"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-1.5 block text-xs font-medium text-slate-600"
                  >
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full rounded-[10px] border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#3452ff] focus:ring-[3px] focus:ring-[#3452ff]/12 cursor-pointer"
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="contact-budget"
                    className="mb-1.5 block text-xs font-medium text-slate-600"
                  >
                    Estimated Budget (Optional)
                  </label>
                  <input
                    id="contact-budget"
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    placeholder="Enter your estimated budget"
                    className="w-full rounded-[10px] border border-slate-200/60 bg-[#f4f5f7] px-4 py-3 text-sm font-medium text-slate-900 placeholder:text-slate-500 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#3452ff] focus:bg-white focus:ring-[3px] focus:ring-[#3452ff]/12"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-requirement"
                  className="mb-1.5 block text-xs font-medium text-slate-600"
                >
                  Project Requirement
                </label>
                <textarea
                  id="contact-requirement"
                  name="requirement"
                  value={formData.requirement}
                  onChange={handleChange}
                  required
                  rows={3}
                  placeholder="Project requirements and goals..."
                  className="w-full rounded-[10px] border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 placeholder:text-slate-500 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#3452ff] focus:ring-[3px] focus:ring-[#3452ff]/12 resize-y"
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-preferred"
                    className="mb-1.5 block text-xs font-medium text-slate-600"
                  >
                    Preferred Contact Method
                  </label>
                  <select
                    id="contact-preferred"
                    name="preferredContact"
                    value={formData.preferredContact}
                    onChange={handleChange}
                    className="w-full rounded-[10px] border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#3452ff] focus:ring-[3px] focus:ring-[#3452ff]/12 cursor-pointer"
                  >
                    <option>Email</option>
                    <option>Phone</option>
                    <option>WhatsApp</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-slate-600"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={2}
                    className="w-full rounded-[10px] border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 placeholder:text-slate-500 outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#3452ff] focus:ring-[3px] focus:ring-[#3452ff]/12 resize-y"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2f4fff] hover:bg-[#2440eb] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(47,79,255,0.45)] transition-all duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>{isSubmitting ? "Sending Request..." : "Get Proposal"}</span>
                  {!isSubmitting && <ArrowRight size={16} />}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </ServiceDetailShell>
  );
}
