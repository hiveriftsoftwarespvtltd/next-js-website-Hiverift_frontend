"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  FileCheck2,
  Mail,
  MapPin,
  Phone,
  Search,
  Send,
  User,
} from "lucide-react";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { IndustryConsultationBanner } from "@/app/components/industry/IndustryConsultationBanner";
import { TechLogoPill } from "@/app/components/ui/TechLogoPill";
import { openEnquiryModal } from "@/app/components/EnquiryModal";
import Link from "next/link";
import Swal from "sweetalert2";
import { submitContactForm } from "@/app/actions/contactActions";
import { trackLeadConversion } from "@/app/utils/analytics";
import {
  RealEstateKeywordData,
  REAL_ESTATE_KEYWORDS_LIST,
  slugifyKeyword,
} from "@/app/data/realEstateKeywordsData";

interface Props {
  data: RealEstateKeywordData;
}

function splitRealEstateHeadline(headline: string): {
  leading: string;
  highlight: string;
} {
  const parts = headline.split(" in ");
  if (parts.length > 1) {
    return {
      leading: `${parts[0]} in`,
      highlight: parts.slice(1).join(" in "),
    };
  }
  const words = headline.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return { leading: "", highlight: words[0] || "" };
  const mid = Math.ceil(words.length / 2);
  return {
    leading: words.slice(0, mid).join(" "),
    highlight: words.slice(mid).join(" "),
  };
}

export default function RealEstateKeywordDetail({ data }: Props) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    propertyType: "Residential & Commercial Projects",
    budget: "",
    brief: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [keywordFilter, setKeywordFilter] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      Swal.fire({
        icon: "warning",
        title: "Required Details Missing",
        text: "Please provide your name, business email, and phone number.",
        confirmButtonColor: "#3452ff",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const formPayload = new FormData();
      formPayload.append("name", formData.name.trim());
      formPayload.append("email", formData.email.trim());
      formPayload.append("phone", formData.phone.trim());
      formPayload.append("service", `Real Estate: ${data.keyword}`);
      formPayload.append(
        "message",
        `Keyword Query: ${data.keyword}\nLocation: ${data.location}\nProperty Focus: ${formData.propertyType}\nEstimated Budget: ${formData.budget.trim() || "Not provided"}\nBrief: ${formData.brief || "Direct keyword page consultation request."}`
      );

      const res = await submitContactForm(formPayload);
      if (res.success) {
        trackLeadConversion("real_estate_keyword_form", data.keyword);
        Swal.fire({
          icon: "success",
          title: "Proposal Request Received!",
          text: `Thank you! Our Real Estate Tech Architect will review your requirements for "${data.keyword}" and share a tailored roadmap within 24 hours.`,
          confirmButtonColor: "#3452ff",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          propertyType: "Residential & Commercial Projects",
          budget: "",
          brief: "",
        });
      } else {
        throw new Error(res.message || "Failed to submit request.");
      }
    } catch (err: unknown) {
      const errMessage =
        err instanceof Error
          ? err.message
          : "Could not submit form right now. Please call or WhatsApp us directly.";
      Swal.fire({
        icon: "error",
        title: "Submission Error",
        text: errMessage,
        confirmButtonColor: "#3452ff",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const otherKeywords = REAL_ESTATE_KEYWORDS_LIST.filter(
    (kw) => kw.toLowerCase() !== data.keyword.toLowerCase()
  );

  const filteredOtherKeywords = otherKeywords.filter((kw) =>
    kw.toLowerCase().includes(keywordFilter.toLowerCase())
  );

  const { leading: titleLeading, highlight: titleHighlight } =
    splitRealEstateHeadline(data.headline);

  return (
    <ServiceDetailShell>
      {/* Hero Section */}
      <ServiceReferenceHero
        backHref="/industries/real-estate"
        backLabel="Real Estate"
        breadcrumbLabel={data.keyword}
        badge={`${data.location} • ${data.category}`}
        titleLeading={titleLeading}
        titleHighlight={titleHighlight}
        description={data.subheadline}
        subDescription={data.overview}
        primaryCtaLabel={`Request ${data.category} Proposal`}
        onPrimaryCtaClick={() =>
          openEnquiryModal(`${data.keyword} Scoping`)
        }
        secondaryCtaLabel="Get Cost & Timeline Estimate"
        secondaryCtaHref="#quote-form"
        metrics={[
          { val: "< 0.5s", label: "Page Load Speed" },
          { val: "100%", label: "RERA Compliant UI" },
          { val: "0s", label: "WhatsApp Lead Sync" },
          { val: "100%", label: "Code Ownership" },
        ]}
        trustBadges={["Real Estate Specialized Solution", data.location]}
        showcase={
          <div className="p-5 sm:p-7 space-y-5 text-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#93c5fd]">
                <span className="w-2 h-2 rounded-full bg-[#3452ff]" />
                <span>Real Estate Specialized Solution</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/15 px-3 py-1 text-[11px] font-medium text-white/80">
                <MapPin size={12} className="text-[#93c5fd]" />
                <span>{data.location}</span>
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {data.deliverables.slice(0, 2).map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-1.5"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#93c5fd]">
                    {item.badge}
                  </div>
                  <div className="text-sm font-bold text-white leading-snug">
                    {item.title}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {data.techHighlights.slice(0, 3).map((tech, idx) => (
                  <TechLogoPill
                    key={idx}
                    label={tech}
                    variant="dark"
                    className="!px-2.5 !py-1 !rounded-lg !text-[11px]"
                  />
                ))}
              </div>
              <Link
                href="/industries/real-estate"
                className="text-xs font-semibold text-[#93c5fd] hover:text-white transition-colors"
              >
                View Real Estate Hub &rarr;
              </Link>
            </div>
          </div>
        }
      />

      {/* Core Architectural Deliverables */}
      <section className="hr-srv-section-white border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="max-w-3xl mb-12" data-srv-reveal="">
            <div className="hr-srv-kicker">TAILORED DELIVERABLES</div>
            <h2 className="hr-srv-h2 text-[#07090f]">
              Engineered Specifically For &ldquo;{data.keyword}&rdquo;
            </h2>
            <p className="hr-srv-lead mt-3">
              Every deliverable is crafted to solve local property marketing
              friction and maximize your lead-to-site-visit ratio.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6" data-srv-stagger="">
            {data.deliverables.map((item, i) => (
              <div
                key={i}
                data-srv-card=""
                className="hr-srv-card-cool p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-bold text-[#3452ff] bg-[#3452ff]/10 px-3 py-1 rounded-full uppercase tracking-wider">
                      {item.badge}
                    </span>
                    <CheckCircle2 size={20} className="text-[#3452ff]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#07090f] mb-2.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack & Feature Checklist */}
      <section className="hr-srv-section-cool border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left: Technology Specifications */}
            <div className="lg:col-span-5 space-y-6" data-srv-reveal="">
              <div className="hr-srv-kicker mb-0">
                PROPTECH TECHNOLOGY STACK
              </div>
              <h2 className="hr-srv-h2 text-[#07090f]">
                Modern Cloud Technologies For High-Concurrency Traffic
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                When you launch a multi-crore residential tower or commercial
                leasing campaign, high ad traffic cannot suffer crashes or slow
                3-second mobile load times. We engineer on zero-bloat Next.js
                15.
              </p>

              <div className="space-y-2.5 pt-2" data-srv-stagger="">
                {data.techHighlights.map((tech, i) => (
                  <div key={i} data-srv-card="">
                    <TechLogoPill label={tech} variant="row" />
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Functional Feature Checklist */}
            <div
              data-srv-reveal=""
              className="lg:col-span-7 hr-srv-card p-6 sm:p-8 space-y-6"
            >
              <div className="border-b border-black/8 pb-4">
                <h3 className="text-lg font-bold text-[#07090f]">
                  Included Real Estate Platform Features
                </h3>
                <p className="text-xs text-[#64748b] mt-1">
                  Everything your sales team and prospective buyers need out of
                  the box.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {data.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-xs text-[#334155] leading-relaxed"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-[#3452ff] shrink-0 mt-0.5"
                    />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Focus Banner */}
      <section className="hr-srv-section-white border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div
            data-srv-dark-clip=""
            className="p-6 sm:p-10 rounded-[26px] bg-[#07090f] text-white border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#93c5fd] uppercase tracking-wider">
                <MapPin size={14} />
                <span>Local Delhi NCR Real Estate Engineering Hub</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Serving Real Estate Clients Across {data.location}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                Builders and property brokers can book in-person scoping at our
                New Delhi office. Ongoing sprint updates are coordinated with
                your team throughout delivery.
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() =>
                  openEnquiryModal("Office Visit in Delhi NCR", "meeting")
                }
                className="hr-srv-btn-cobalt text-xs"
              >
                Visit Our Office in Delhi NCR
              </button>
              <Link
                href="/industries/real-estate"
                className="hr-srv-btn-outline-light text-xs"
              >
                View Real Estate Hub
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Project Requirements Quote Form */}
      <section
        id="quote-form"
        className="hr-srv-section-cool border-b border-black/10"
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="text-center mb-10" data-srv-reveal="">
            <div className="hr-srv-kicker">INSTANT PROJECT ESTIMATION</div>
            <h2 className="hr-srv-h2 text-[#07090f]">
              Get an Architecture Proposal For &ldquo;{data.keyword}&rdquo;
            </h2>
            <p className="hr-srv-lead mx-auto mt-3 max-w-2xl">
              Tell us about your property project, required integrations, and
              target launch timeline. Our senior technical leads will deliver a
              complete scope blueprint and fixed-cost proposal.
            </p>
          </div>

          <div
            data-srv-reveal=""
            className="rounded-[26px] bg-white p-8 sm:p-10 border border-black/10 shadow-[0_24px_56px_-28px_rgba(7,9,15,0.16)]"
          >
            <h3 className="text-lg font-bold text-[#07090f] mb-6 pb-3 border-b border-black/8 flex items-center gap-2">
              <FileCheck2 size={20} className="text-[#3452ff]" />
              <span>Project Requirements: {data.keyword}</span>
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#07090f] uppercase tracking-wider mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      size={16}
                    />
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Rajesh Sharma"
                      className="hr-srv-input pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#07090f] uppercase tracking-wider mb-2">
                    Business Email
                  </label>
                  <div className="relative">
                    <Mail
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      size={16}
                    />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="rajesh@buildergroup.com"
                      className="hr-srv-input pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#07090f] uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      size={16}
                    />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 98765 43210"
                      className="hr-srv-input pl-10"
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#07090f] uppercase tracking-wider mb-2">
                    Property Segment
                  </label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleInputChange}
                    className="hr-srv-input"
                  >
                    <option value="Residential High-Rise Towers">
                      Residential High-Rise Towers
                    </option>
                    <option value="Luxury Villas & Plots">
                      Luxury Villas &amp; Plotted Development
                    </option>
                    <option value="Commercial Office & Retail Leasing">
                      Commercial Office &amp; Retail Leasing
                    </option>
                    <option value="Township Master Planned Project">
                      Township Master Planned Project
                    </option>
                    <option value="Independent Property Brokerage">
                      Independent Property Brokerage
                    </option>
                    <option value="PropTech Startup Portal">
                      PropTech Startup Platform
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#07090f] uppercase tracking-wider mb-2">
                    Estimated Budget (Optional)
                  </label>
                  <input
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    placeholder="Enter your estimated budget"
                    className="hr-srv-input"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#07090f] uppercase tracking-wider mb-2">
                  Project Brief &amp; Required Features
                </label>
                <textarea
                  name="brief"
                  rows={4}
                  value={formData.brief}
                  onChange={handleInputChange}
                  placeholder={`Tell us about your project in ${data.location}, required floor plans, CRM preferences, or existing website improvements...`}
                  className="hr-srv-input resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="hr-srv-btn-cobalt w-full uppercase tracking-wider disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span>Submitting Project Scope...</span>
                  ) : (
                    <>
                      <span>Submit Project Requirements</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="hr-srv-section-white border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="text-center mb-12" data-srv-reveal="">
            <div className="hr-srv-kicker">REAL ESTATE FAQ</div>
            <h2 className="hr-srv-h2 text-[#07090f]">
              Frequently Asked Questions About &ldquo;{data.keyword}&rdquo;
            </h2>
          </div>

          <div className="space-y-4" data-srv-stagger="">
            {data.faqs.map((faq, i) => (
              <div
                key={i}
                data-srv-card=""
                className="hr-srv-faq-card p-6"
              >
                <h3 className="text-base font-bold text-[#07090f] mb-2.5">
                  {faq.question}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed font-normal">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Directory of Related Real Estate Search Terms */}
      <section className="hr-srv-section-dark border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
          <div
            data-srv-dark-clip=""
            className="rounded-[26px] bg-white/[0.03] border border-white/12 p-6 sm:p-8 lg:p-10 space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <h3 className="text-xl font-black text-white flex items-center gap-2">
                  <Search size={18} className="text-[#93c5fd]" />
                  <span>
                    Related Real Estate Search Terms &amp; Specialized Solutions
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300/80 mt-1">
                  Explore other verified real estate technology queries and
                  localized digital services across Delhi NCR.
                </p>
              </div>

              {/* Keyword Filter Bar */}
              <div className="relative min-w-[260px] sm:min-w-[320px]">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Filter search terms..."
                  value={keywordFilter}
                  onChange={(e) => setKeywordFilter(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-full border border-white/15 bg-white/[0.05] text-white focus:bg-white/[0.09] focus:border-[#3452ff] focus:outline-none transition-all placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Keyword Pills Cloud linking to dedicated pages */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {filteredOtherKeywords.map((kw, i) => {
                const kwSlug = slugifyKeyword(kw);
                return (
                  <Link
                    key={i}
                    href={`/industries/real-estate/${kwSlug}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-white/[0.04] hover:bg-[#3452ff]/20 border border-white/12 hover:border-[#3452ff]/55 hover:text-white transition-all group"
                  >
                    <span>{kw}</span>
                    <ArrowUpRight
                      size={11}
                      className="text-slate-400 group-hover:text-[#93c5fd] transition-colors"
                    />
                  </Link>
                );
              })}
            </div>

            {filteredOtherKeywords.length === 0 && (
              <div className="text-center py-6 text-xs text-slate-400">
                No search terms matching &ldquo;{keywordFilter}&rdquo;.
              </div>
            )}

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400 font-mono">
              <span>
                Showing {filteredOtherKeywords.length} of {otherKeywords.length}{" "}
                related real estate search terms
              </span>
              <Link
                href="/industries/real-estate"
                className="text-[#93c5fd] hover:text-white font-bold hover:underline"
              >
                Back to All Real Estate Solutions &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final Consultation Banner */}
      <IndustryConsultationBanner
        eyebrow="Ready to Upgrade Your Real Estate Technology?"
        heading="Transform Your Property Lead Pipeline Today"
        description="Connect directly with our lead solutions architect. We will audit your existing website, review your CRM workflows, and outline a fixed-cost delivery roadmap."
        primaryButtonLabel="Book Free 30-Min Strategy Call"
        enquiryContext={`Final Real Estate Consultation: ${data.keyword}`}
        secondaryHref="/contact"
        secondaryLabel="Contact HiveRift Team"
        whatsappHref={`https://wa.me/918814930229?text=Hi%20HiveRift%2C%20I%20would%20like%20to%20discuss%20${encodeURIComponent(
          data.keyword
        )}`}
      />
    </ServiceDetailShell>
  );
}
