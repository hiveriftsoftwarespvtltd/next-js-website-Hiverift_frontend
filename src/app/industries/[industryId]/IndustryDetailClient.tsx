"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { openEnquiryModal } from "@/app/components/EnquiryModal";
import { submitContactForm } from "@/app/actions/contactActions";
import { trackLeadConversion } from "@/app/utils/analytics";
import Swal from "sweetalert2";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Phone,
  Search,
  Check,
  ArrowUpRight,
  FileCheck2,
  Send,
  User,
  Mail,
  X,
} from "lucide-react";
import { getFullIndustryDetails, FullIndustryDetails } from "@/app/data/industryDetailsFull";
import { getIndustryKeywords, slugifyKeyword } from "@/app/data/industryKeywordsData";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { ServiceProductVideoBand } from "@/app/components/service/ServiceProductVideoBand";
import { IndustryHeroVisual } from "@/app/components/industry/IndustryHeroVisual";
import { IndustryConsultationBanner } from "@/app/components/industry/IndustryConsultationBanner";
import { TechLogoPill } from "@/app/components/ui/TechLogoPill";

function getIndustryShowcaseVideo(industryId: string): {
  videoSrc: string;
  posterSrc: string;
} {
  const id = (industryId || "").toLowerCase();
  if (id.includes("retail") || id.includes("ecommerce") || id.includes("food")) {
    return {
      videoSrc: "/ref-home/hiverift/hr-bento-commerce.mp4",
      posterSrc: "/case-studies/image_15.webp",
    };
  }
  if (
    id.includes("finance") ||
    id.includes("health") ||
    id.includes("manufactur") ||
    id.includes("logistic") ||
    id.includes("insurance") ||
    id.includes("legal")
  ) {
    return {
      videoSrc: "/ref-home/hiverift/hr-sticky-erp.mp4",
      posterSrc: "/case-studies/image_05.webp",
    };
  }
  if (id.includes("health")) {
    return {
      videoSrc: "/ref-home/hiverift/hr-sticky-erp.mp4",
      posterSrc: "/pages/healthcare/clinic-digital.webp",
    };
  }
  if (id.includes("finance")) {
    return {
      videoSrc: "/ref-home/hiverift/hr-sticky-erp.mp4",
      posterSrc: "/pages/finance/secure-portal.webp",
    };
  }
  if (id.includes("saas") || id.includes("startup")) {
    return {
      videoSrc: "/ref-home/hiverift/hr-sticky-erp.mp4",
      posterSrc: "/pages/industries/startups.webp",
    };
  }
  return {
    videoSrc: "/ref-home/hiverift/hr-sticky-websites.mp4",
    posterSrc: "/case-studies/image_13.webp",
  };
}

const getHubHref = (city: string) => {
  const c = city.toLowerCase();
  if (c.includes("gurgaon")) return "/locations/website-development-company-in-gurgaon";
  if (c.includes("noida")) return "/locations/website-development-company-in-noida";
  if (c.includes("delhi")) return "/locations/web-development-company-in-delhi";
  return "/locations";
};

export default function IndustryDetailClient() {
  const { industryId } = useParams();
  const router = useRouter();

  const id = Array.isArray(industryId) ? industryId[0] : (industryId as string);
  const data: FullIndustryDetails = getFullIndustryDetails(id || "healthcare");

  const [keywordFilter, setKeywordFilter] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    segment: data.targetSegments[0]?.title || "Enterprise Platform",
    budget: "",
    brief: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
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
      formPayload.append("service", `Industry: ${data.title}`);
      formPayload.append(
        "message",
        `Industry: ${data.title}\nSector Segment: ${formData.segment}\nEstimated Budget: ${formData.budget.trim() || "Not provided"}\nBrief: ${formData.brief || "Direct industry scoping request."}`
      );

      const res = await submitContactForm(formPayload);
      if (res.success) {
        trackLeadConversion("industry_detail_form", data.title);
        Swal.fire({
          icon: "success",
          title: "Proposal Request Received!",
          text: `Thank you! Our ${data.title} Solutions Architect will review your requirements and connect with you within 24 hours.`,
          confirmButtonColor: "#3452ff",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          segment: data.targetSegments[0]?.title || "Enterprise Platform",
          budget: "",
          brief: "",
        });
      } else {
        throw new Error(res.message || "Failed to submit request.");
      }
    } catch (err: any) {
      Swal.fire({
        icon: "error",
        title: "Submission Error",
        text: err?.message || "Could not submit form right now. Please call or WhatsApp us directly.",
        confirmButtonColor: "#3452ff",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const validKeywordSlugs = new Set(
    getIndustryKeywords(id || "").map((item) => item.slug)
  );

  const filteredKeywords = data.searchTerms.filter((kw) =>
    kw.toLowerCase().includes(keywordFilter.toLowerCase())
  );

  return (
    <ServiceDetailShell>
      {/* Hero Section */}
      <ServiceReferenceHero
        badge={`Sector Architecture • ${data.title}`}
        breadcrumbLabel={data.title}
        backHref="/industries"
        backLabel="All Industries"
        titleLeading="Tailored Digital Solutions for"
        titleHighlight={data.title}
        description={data.subtitle}
        subDescription={data.description}
        primaryCtaLabel={`Request ${data.title} Proposal`}
        onPrimaryCtaClick={() => openEnquiryModal(`${data.title} Scoping Call`)}
        secondaryCtaLabel="Instant Scope & Cost Estimator"
        secondaryCtaHref="#quote-form"
        showcase={
          <IndustryHeroVisual
            image={data.heroImage}
            title={data.title}
            badge={data.badge}
            metrics={data.proofMetrics}
          />
        }
      />

      {/* Section 2: Specialized Sector Solutions Bento Grid */}
      <section className="hr-srv-section-white border-b border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3" data-srv-reveal="">
            <div className="hr-srv-kicker-light">SPECIALIZED CAPABILITIES</div>
            <h2 className="hr-srv-h2 text-slate-950">
              Bespoke Digital Solutions for{" "}
              <span className="hr-srv-h2-cobalt">{data.title}</span>
            </h2>
            <p className="hr-srv-lead text-slate-600">
              Engineered from the ground up for high concurrency, industry compliance, sub-second latency, and commercial conversion.
            </p>
          </div>

          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
            data-srv-stagger=""
          >
            {data.specializedServices.map((service, idx) => (
              <div
                key={idx}
                data-srv-card=""
                className="hr-srv-card-cool p-7 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 gap-2">
                    <span className="text-[11px] font-semibold text-[#2440eb] bg-[#3452ff]/10 border border-[#3452ff]/20 px-3 py-1 rounded-full uppercase tracking-wider">
                      {service.badge}
                    </span>
                    <CheckCircle2 size={18} className="text-[#3452ff] shrink-0" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-950 mb-2 leading-snug group-hover:text-[#3452ff] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-5">
                    {service.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/70">
                  <ul className="space-y-2">
                    {service.deliverables.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2 text-xs text-slate-700 leading-snug">
                        <Check size={13} className="text-[#3452ff] shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain-Matched Product Motion Band */}
      <ServiceProductVideoBand
        eyebrow={`${data.title} Engineering`}
        heading={`Production platforms tailored for ${data.title}`}
        description={`We design and engineer custom websites, portals, CRM/ERP workflows, and integrations built specifically around how ${data.title.toLowerCase()} teams operate.`}
        videoSrc={getIndustryShowcaseVideo(id || "").videoSrc}
        posterSrc={getIndustryShowcaseVideo(id || "").posterSrc}
        highlights={data.specializedServices.slice(0, 4).map((s) => s.title)}
      />

      {/* Section 3: Target Segments (Who We Serve) */}
      <section className="hr-srv-section-cool border-b border-slate-200/70">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3" data-srv-reveal="">
            <div className="hr-srv-kicker-light">TARGET SEGMENTS</div>
            <h2 className="hr-srv-h2 text-slate-950">
              Who We Serve Across{" "}
              <span className="hr-srv-h2-cobalt">{data.title}</span>
            </h2>
            <p className="hr-srv-lead text-slate-600">
              Sector-specific architectures tailored to distinct customer journeys and regulatory mandates.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" data-srv-stagger="">
            {data.targetSegments.map((seg, idx) => (
              <div
                key={idx}
                data-srv-card=""
                className="hr-srv-card p-6 group"
              >
                <div className="hr-srv-icon-box mb-4">
                  <Building2 size={20} />
                </div>
                <h3 className="text-base font-semibold text-slate-950 mb-2 leading-snug">
                  {seg.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {seg.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Operational Challenges vs HiveRift Solutions */}
      <section className="hr-srv-section-white border-b border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3" data-srv-reveal="">
            <div className="hr-srv-kicker-light">SOLVING DOMAIN FRICTION</div>
            <h2 className="hr-srv-h2 text-slate-950">
              Operational Challenges vs.{" "}
              <span className="hr-srv-h2-cobalt">HiveRift Engineering</span>
            </h2>
            <p className="hr-srv-lead text-slate-600">
              Replacing legacy bottlenecks, manual paperwork, and clunky templates with robust cloud-native systems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto" data-srv-stagger="">
            {data.challengesVsSolutions.map((item, idx) => (
              <div
                key={idx}
                data-srv-card=""
                className="hr-srv-card-cool p-6 space-y-4"
              >
                <div className="p-4 bg-white rounded-2xl border border-rose-200/80 text-xs text-slate-700 font-medium">
                  <span className="font-semibold text-rose-600 block uppercase tracking-wider text-[10px] mb-1.5">
                    Industry Challenge
                  </span>
                  {item.challenge}
                </div>
                <div className="p-4 bg-black rounded-2xl border border-[#3452ff]/40 text-xs text-slate-200 font-medium">
                  <span className="font-semibold text-[#93c5fd] block uppercase tracking-wider text-[10px] mb-1.5">
                    HiveRift Solution
                  </span>
                  {item.solution}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Technologies We Work With */}
      <section className="hr-srv-section-cool border-b border-slate-200/70">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3" data-srv-reveal="">
            <div className="hr-srv-kicker-light">TECHNOLOGY STACK</div>
            <h2 className="hr-srv-h2 text-slate-950">
              Modern Full-Stack{" "}
              <span className="hr-srv-h2-cobalt">Technology Stack</span>
            </h2>
            <p className="hr-srv-lead text-slate-600">
              Battle-tested frameworks built for maintainability, fast response times, and high concurrency.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto" data-srv-stagger="">
            {data.techStack.map((tech, idx) => (
              <div
                key={idx}
                data-srv-card=""
                className="hr-srv-card p-6"
              >
                <h3 className="text-base font-semibold text-slate-950 mb-4">{tech.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {tech.items.map((item, itemIdx) => (
                    <TechLogoPill key={itemIdx} label={item} variant="cool" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Regional Delhi NCR & Global Coverage Hubs */}
      <section className="hr-srv-section-white border-b border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3" data-srv-reveal="">
            <div className="hr-srv-kicker-light">REGIONAL COVERAGE</div>
            <h2 className="hr-srv-h2 text-slate-950">
              Localized Delivery Across{" "}
              <span className="hr-srv-h2-cobalt">Delhi NCR &amp; Global Enterprise</span>
            </h2>
            <p className="hr-srv-lead text-slate-600">
              Headquartered in New Delhi, we offer in-person scoping by appointment at our office and coordinate agile sprint delivery with your team.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" data-srv-stagger="">
            {data.regionalHubs.map((hub, idx) => (
              <div
                key={idx}
                data-srv-card=""
                className="hr-srv-card-cool p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-sm font-semibold text-slate-950">{hub.city}</span>
                    <span className="text-[10px] font-semibold text-[#2440eb] bg-[#3452ff]/10 border border-[#3452ff]/20 px-2.5 py-0.5 rounded-full">
                      {hub.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mb-3">
                    {hub.areas}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {hub.focus}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/70 mt-4">
                  <Link
                    href={getHubHref(hub.city)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3452ff] hover:text-[#2440eb] transition-colors group/link"
                  >
                    <span>View {hub.city.split(" ")[0]} Hub</span>
                    <ArrowRight size={13} className="transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Search Terms & Specialized Solutions Directory (Obsidian Panel) */}
      <section className="hr-srv-section-dark border-y border-white/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div
            data-srv-dark-clip=""
            className="rounded-[26px] p-6 sm:p-8 lg:p-10 bg-white/[0.03] border border-white/12 space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <h3 className="text-xl font-medium text-white flex items-center gap-2.5">
                  <Search size={18} className="text-[#93c5fd]" />
                  <span>{data.title} Search Terms &amp; Specialized Solutions</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Explore tailored technology capabilities and localized solutions across Delhi NCR.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (filteredKeywords.length > 0) {
                    const firstSlug = slugifyKeyword(filteredKeywords[0]);
                    if (id && validKeywordSlugs.has(firstSlug)) {
                      router.push(`/industries/${id}/${firstSlug}`);
                    } else {
                      document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth" });
                    }
                  }
                }}
                className="flex items-center gap-2 w-full md:w-auto"
              >
                <div className="relative flex-1 min-w-[220px] sm:min-w-[290px]">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Filter keywords (e.g. Delhi, Portal, App)..."
                    value={keywordFilter}
                    onChange={(e) => setKeywordFilter(e.target.value)}
                    className="w-full pl-9 pr-9 py-2.5 text-xs rounded-full border border-white/15 bg-black text-white focus:border-[#3452ff] focus:outline-none transition-colors placeholder:text-slate-400 font-medium"
                  />
                  {keywordFilter && (
                    <button
                      type="button"
                      onClick={() => setKeywordFilter("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="hr-srv-btn-cobalt py-2.5 px-5 text-xs shrink-0"
                >
                  <Search size={12} />
                  <span>Search</span>
                </button>
              </form>
            </div>

            {/* Keyword Pills Cloud */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {filteredKeywords.map((kw, i) => {
                const slug = slugifyKeyword(kw);
                if (id && validKeywordSlugs.has(slug)) {
                  return (
                    <Link
                      key={i}
                      href={`/industries/${id}/${slug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-200 bg-white/[0.04] hover:bg-[#3452ff] border border-white/12 hover:border-[#3452ff] hover:text-white transition-colors group"
                    >
                      <span>{kw}</span>
                      <ArrowUpRight size={11} className="text-slate-400 group-hover:text-white transition-colors" />
                    </Link>
                  );
                }
                return (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-200 bg-white/[0.04] border border-white/12"
                  >
                    <span>{kw}</span>
                  </span>
                );
              })}
            </div>

            {filteredKeywords.length === 0 && (
              <div className="text-center py-6 text-xs text-slate-400">
                No keywords matching &ldquo;{keywordFilter}&rdquo;.
              </div>
            )}

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400 font-mono">
              <span>Showing {filteredKeywords.length} of {data.searchTerms.length} verified search terms</span>
              <Link
                href="/industries"
                className="text-[#93c5fd] hover:text-white font-semibold hover:underline"
              >
                View All Industries Hub &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Interactive Project Requirements & Scope Form */}
      <section id="quote-form" className="hr-srv-section-cool border-b border-slate-200/70">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="text-center mb-10 space-y-3" data-srv-reveal="">
            <div className="hr-srv-kicker-light">PROJECT SCOPING &amp; PROPOSAL</div>
            <h2 className="hr-srv-h2 text-slate-950">
              Request a Project Proposal for{" "}
              <span className="hr-srv-h2-cobalt">{data.title}</span>
            </h2>
            <p className="hr-srv-lead text-slate-600 max-w-2xl mx-auto">
              Tell us about your organization, required integrations, and timeline. Our technical leads will deliver a complete scope analysis and fixed-cost quotation.
            </p>
          </div>

          <div
            data-srv-reveal=""
            className="bg-white rounded-[26px] p-7 sm:p-10 border border-slate-200/80 shadow-[0_24px_64px_-24px_rgba(15,23,42,0.12)]"
          >
            <h3 className="text-lg font-semibold text-slate-950 mb-6 pb-3 border-b border-slate-100 flex items-center gap-2">
              <FileCheck2 size={20} className="text-[#3452ff]" />
              <span>Project Requirements: {data.title}</span>
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className="hr-srv-input pl-10 pr-4 py-3"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Business Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@company.com"
                      className="hr-srv-input pl-10 pr-4 py-3"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 00000 00000"
                      className="hr-srv-input pl-10 pr-4 py-3"
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Sector Segment
                  </label>
                  <select
                    name="segment"
                    value={formData.segment}
                    onChange={handleInputChange}
                    className="hr-srv-input px-4 py-3"
                  >
                    {data.targetSegments.map((seg, idx) => (
                      <option key={idx} value={seg.title}>
                        {seg.title}
                      </option>
                    ))}
                    <option value="Custom Enterprise Solution">Custom Enterprise Solution</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Estimated Budget (Optional)
                  </label>
                  <input
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    placeholder="Enter your estimated budget"
                    className="hr-srv-input px-4 py-3"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Project Brief &amp; Technical Requirements
                </label>
                <textarea
                  name="brief"
                  rows={4}
                  value={formData.brief}
                  onChange={handleInputChange}
                  placeholder={`Tell us about your ${data.title} platform requirements, existing systems, or launch timeline...`}
                  className="hr-srv-input p-4 resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="hr-srv-btn-cobalt w-full py-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span>Submitting Requirements...</span>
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

      {/* Section 9: Frequently Asked Questions */}
      <section className="hr-srv-section-white border-b border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="text-center mb-12 space-y-3" data-srv-reveal="">
            <div className="hr-srv-kicker-light">INDUSTRY FAQ</div>
            <h2 className="hr-srv-h2 text-slate-950">
              Frequently Asked Questions About{" "}
              <span className="hr-srv-h2-cobalt">{data.title}</span>
            </h2>
          </div>

          <div className="space-y-4" data-srv-stagger="">
            {data.faqs.map((faq, i) => (
              <div
                key={i}
                data-srv-card=""
                className="p-6 rounded-2xl bg-[#f0f2f6] border border-slate-200/70 hover:border-[#3452ff]/35 transition-colors"
              >
                <h3 className="text-base font-semibold text-slate-950 mb-2.5">
                  {faq.question}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: Final Signature Consultation Banner */}
      <IndustryConsultationBanner
        eyebrow={`Ready to Transform Your ${data.title} Operations?`}
        heading="Let's Build a High-Performance Digital Solution"
        description="Connect directly with our senior industry architects. We will audit your current workflows, provide a technical blueprint, and share a transparent milestone roadmap."
        primaryButtonLabel="Book Free 30-Min Strategy Call"
        enquiryContext={`Consultation: ${data.title}`}
      />
    </ServiceDetailShell>
  );
}
