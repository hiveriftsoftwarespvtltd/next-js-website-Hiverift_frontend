"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { TechLogoPill } from "@/app/components/ui/TechLogoPill";
import { openEnquiryModal } from "@/app/components/EnquiryModal";
import { submitContactForm } from "@/app/actions/contactActions";
import { trackLeadConversion } from "@/app/utils/analytics";
import Swal from "sweetalert2";
import {
  ArrowUpRight,
  CheckCircle2,
  FileCheck2,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
  Search,
  Send,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import {
  IndustryKeywordData,
  getIndustryKeywords,
} from "@/app/data/industryKeywordsData";

interface Props {
  data: IndustryKeywordData;
}

function splitHeadline(text: string): { leading: string; highlight: string } {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return { leading: "", highlight: words[0] || "" };
  const mid = Math.ceil(words.length / 2);
  return {
    leading: words.slice(0, mid).join(" "),
    highlight: words.slice(mid).join(" "),
  };
}

export default function IndustryKeywordDetail({ data }: Props) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectScope: "New Platform Development",
    budget: "",
    timeline: "3 to 4 Weeks",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [keywordFilter, setKeywordFilter] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const relatedKeywords = getIndustryKeywords(data.industryId).filter(
    (k) => k.slug !== data.slug
  );

  const filteredRelated = relatedKeywords.filter((k) =>
    k.keyword.toLowerCase().includes(keywordFilter.toLowerCase())
  );

  const { leading: titleLeading, highlight: titleHighlight } = splitHeadline(
    data.keyword
  );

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
      formPayload.append("service", `${data.industryTitle}: ${data.keyword}`);
      formPayload.append(
        "message",
        `Keyword Query: ${data.keyword}
Industry: ${data.industryTitle}
Location: ${data.location}
Project Scope: ${formData.projectScope}
Estimated Budget: ${formData.budget.trim() || "Not provided"}
Timeline: ${formData.timeline}
Notes: ${formData.message || "Direct keyword page consultation request."}`
      );

      const res = await submitContactForm(formPayload);
      if (res.success) {
        trackLeadConversion(
          "industry_keyword_form",
          `${data.industryTitle}: ${data.keyword}`
        );
        Swal.fire({
          icon: "success",
          title: "Proposal Request Received!",
          text: `Thank you! Our ${data.industryTitle} Technical Architect will review your scope for "${data.keyword}" and share a tailored roadmap within 24 hours.`,
          confirmButtonColor: "#3452ff",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          projectScope: "New Platform Development",
          budget: "",
          timeline: "3 to 4 Weeks",
          message: "",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Submission Error",
          text:
            res.message ||
            "Failed to submit proposal request. Please reach us directly at info@hiverift.com",
          confirmButtonColor: "#3452ff",
        });
      }
    } catch {
      Swal.fire({
        icon: "error",
        title: "Connection Error",
        text: "Could not submit your request. Please try calling us at 88149 30229.",
        confirmButtonColor: "#3452ff",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToQuoteForm = () => {
    const el = document.getElementById("quote-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      openEnquiryModal(`${data.keyword} Consultation`);
    }
  };

  return (
    <ServiceDetailShell>
      {/* Hero Section */}
      <ServiceReferenceHero
        backHref={`/industries/${data.industryId}`}
        backLabel={data.industryTitle}
        breadcrumbLabel={data.keyword}
        badge={`${data.badge} • ${data.category}`}
        titleLeading={titleLeading}
        titleHighlight={titleHighlight}
        description={data.subheadline}
        primaryCtaLabel="Request Scope & Quotation"
        onPrimaryCtaClick={scrollToQuoteForm}
        secondaryCtaLabel="Book Discovery Workshop"
        onSecondaryCtaClick={() =>
          openEnquiryModal(`${data.keyword} Consultation`)
        }
        metrics={data.proofMetrics.map((m) => ({
          val: m.value,
          label: m.label,
        }))}
        trustBadges={[
          "In-Person Office Consultations by Appointment",
          "88149 30229",
        ]}
        showcase={
          <div className="p-5 sm:p-7 space-y-5 text-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#93c5fd]">
                <span className="w-2 h-2 rounded-full bg-[#3452ff]" />
                <span>{data.industryTitle} Blueprint</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/15 px-3 py-1 text-[11px] font-medium text-white/80">
                <MapPin size={12} className="text-[#93c5fd]" />
                <span>{data.location}</span>
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/50">
                Engineered Capabilities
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
              <a
                href="tel:+918814930229"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93c5fd] hover:text-white transition-colors"
              >
                <PhoneCall size={13} />
                <span>88149 30229</span>
              </a>
            </div>
          </div>
        }
      />

      {/* Section 2: Specialized Capabilities Bento Grid */}
      <section className="hr-srv-section-white border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12" data-srv-reveal="">
            <div className="hr-srv-kicker">SCOPE &amp; DELIVERABLES</div>
            <h2 className="hr-srv-h2 text-[#07090f]">
              Engineered Capabilities for {data.keyword}
            </h2>
            <p className="hr-srv-lead mx-auto mt-3">
              Every deliverable is crafted for longevity, speed, conversion, and
              complete code ownership.
            </p>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-srv-stagger=""
          >
            {data.deliverables.map((item, idx) => (
              <div
                key={idx}
                data-srv-card=""
                className="hr-srv-card-cool p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-bold text-[#3452ff] bg-[#3452ff]/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {item.badge}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#07090f] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-black/8 flex items-center gap-2 text-xs font-semibold text-[#3452ff]">
                  <CheckCircle2 size={14} className="text-[#3452ff]" />
                  <span>Production Ready SLA</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Domain Challenge vs HiveRift Engineered Solution */}
      <section className="hr-srv-section-cool border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div
            data-srv-reveal=""
            className="hr-srv-card p-8 sm:p-12 space-y-6"
          >
            <div className="hr-srv-kicker mb-0">THE HIVERIFT ADVANTAGE</div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#07090f] tracking-tight">
              Why Traditional Solutions Fall Short For {data.keyword}
            </h3>

            <div className="grid md:grid-cols-2 gap-6 pt-2">
              <div className="p-6 rounded-2xl bg-[#f8f9fc] border border-rose-200/90">
                <div className="font-bold text-xs uppercase tracking-wider text-rose-700 mb-2 flex items-center gap-1.5">
                  <span>Industry Friction &amp; Obstacle</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#475569]">
                  {data.challengeVsSolution.challenge}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#07090f] border border-[#3452ff]/35 text-white">
                <div className="font-bold text-xs uppercase tracking-wider text-[#93c5fd] mb-2 flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#93c5fd]" />
                  <span>HiveRift Engineered Solution</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                  {data.challengeVsSolution.solution}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Modern Full-Stack Technology Stack */}
      <section className="hr-srv-section-white border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-10" data-srv-reveal="">
            <div className="hr-srv-kicker">TECHNOLOGY STACK</div>
            <h2 className="hr-srv-h2 text-[#07090f]">
              Production Frameworks Behind {data.keyword}
            </h2>
            <p className="hr-srv-lead mx-auto mt-3">
              Engineered with sub-second response times, bank-grade encryption,
              and zero proprietary lock-in.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto"
            data-srv-stagger=""
          >
            {data.techHighlights.map((tech, idx) => (
              <div key={idx} data-srv-card="">
                <TechLogoPill
                  label={tech}
                  variant="cool"
                  className="px-4 py-2.5 text-xs sm:text-sm font-semibold"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Regional Coverage & On-Site Scoping */}
      <section className="hr-srv-section-cool border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-10" data-srv-reveal="">
            <div className="hr-srv-kicker">REGIONAL PRESENCE</div>
            <h2 className="hr-srv-h2 text-[#07090f]">
              Localized Delivery Across Delhi NCR &amp; Global Enterprise
            </h2>
            <p className="hr-srv-lead mx-auto mt-3">
              Headquartered in New Delhi, we provide in-person discovery
              sessions and agile delivery across NCR.
            </p>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            data-srv-stagger=""
          >
            <div data-srv-card="" className="hr-srv-card p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-[#07090f]">
                  Delhi Hub
                </span>
                <span className="text-[10px] font-bold text-[#3452ff] bg-[#3452ff]/10 px-2.5 py-0.5 rounded-full">
                  Central &amp; South
                </span>
              </div>
              <p className="text-xs text-[#64748b] mb-2">
                Karol Bagh, CP, South Ex, Dwarka
              </p>
              <p className="text-xs text-[#475569] leading-relaxed">
                Corporate headquarters, in-person discovery meetings, and
                high-trust engineering.
              </p>
            </div>

            <div data-srv-card="" className="hr-srv-card p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-[#07090f]">
                  Gurgaon Hub
                </span>
                <span className="text-[10px] font-bold text-[#3452ff] bg-[#3452ff]/10 px-2.5 py-0.5 rounded-full">
                  Cyber City
                </span>
              </div>
              <p className="text-xs text-[#64748b] mb-2">
                Cyber City, Golf Course Rd, Sohna Rd
              </p>
              <p className="text-xs text-[#475569] leading-relaxed">
                Enterprise FinTech, rapid SaaS development, and high-growth
                venture architectures.
              </p>
            </div>

            <div data-srv-card="" className="hr-srv-card p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-[#07090f]">
                  Noida Hub
                </span>
                <span className="text-[10px] font-bold text-[#3452ff] bg-[#3452ff]/10 px-2.5 py-0.5 rounded-full">
                  Sec 62 &amp; 137
                </span>
              </div>
              <p className="text-xs text-[#64748b] mb-2">
                Sector 62, Sector 18, Expressway
              </p>
              <p className="text-xs text-[#475569] leading-relaxed">
                Custom ERP systems, cloud databases, and B2B portal
                integrations.
              </p>
            </div>

            <div data-srv-card="" className="hr-srv-card p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-[#07090f]">
                  Pan-India &amp; Global
                </span>
                <span className="text-[10px] font-bold text-[#3452ff] bg-[#3452ff]/10 px-2.5 py-0.5 rounded-full">
                  Worldwide
                </span>
              </div>
              <p className="text-xs text-[#64748b] mb-2">
                Mumbai, Bengaluru, USA, UK, UAE
              </p>
              <p className="text-xs text-[#475569] leading-relaxed">
                Global edge CDN delivery, multi-currency payments, and 99.99%
                uptime SLA.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Interactive Scoping & Quotation Form */}
      <section
        id="quote-form"
        className="hr-srv-section-white border-b border-black/10"
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="text-center mb-10" data-srv-reveal="">
            <div className="hr-srv-kicker">PROJECT SCOPING &amp; PROPOSAL</div>
            <h2 className="hr-srv-h2 text-[#07090f]">
              Request a Formal Scope for {data.keyword}
            </h2>
            <p className="hr-srv-lead mx-auto mt-3 max-w-2xl">
              Share your project goals, required integrations, and timeline. Our
              technical leads will prepare a detailed roadmap and fixed
              milestone estimate.
            </p>
          </div>

          <div
            data-srv-reveal=""
            className="rounded-[26px] bg-[#f8f9fc] p-8 sm:p-10 border border-black/10 shadow-[0_24px_56px_-28px_rgba(7,9,15,0.16)]"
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
                      placeholder="Enter your name"
                      className="hr-srv-input pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#07090f] uppercase tracking-wider mb-2">
                    Work Email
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
                      placeholder="you@company.com"
                      className="hr-srv-input pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#07090f] uppercase tracking-wider mb-2">
                    Phone / WhatsApp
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
                      placeholder="+91-9876543210"
                      className="hr-srv-input pl-10"
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#07090f] uppercase tracking-wider mb-2">
                    Project Scope
                  </label>
                  <select
                    name="projectScope"
                    value={formData.projectScope}
                    onChange={handleInputChange}
                    className="hr-srv-input"
                  >
                    <option value="New Platform Development">
                      New Platform Development
                    </option>
                    <option value="Redesign & Modernization">
                      Redesign &amp; Modernization
                    </option>
                    <option value="Custom Portal / Software">
                      Custom Portal / Software
                    </option>
                    <option value="CRM & API Automation">
                      CRM &amp; API Automation
                    </option>
                    <option value="High-Intent SEO & Growth">
                      High-Intent SEO &amp; Growth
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

                <div>
                  <label className="block text-xs font-bold text-[#07090f] uppercase tracking-wider mb-2">
                    Target Timeline
                  </label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleInputChange}
                    className="hr-srv-input"
                  >
                    <option value="2 to 3 Weeks">
                      2 to 3 Weeks (Sprint Fast-Track)
                    </option>
                    <option value="3 to 4 Weeks">
                      3 to 4 Weeks (Standard Delivery)
                    </option>
                    <option value="1 to 2 Months">
                      1 to 2 Months (Comprehensive MVP)
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#07090f] uppercase tracking-wider mb-2">
                  Project Brief &amp; Required Features (Optional)
                </label>
                <textarea
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={`Mention specific integrations, design references, or milestones for ${data.keyword}...`}
                  className="hr-srv-input resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#64748b]">
                  <ShieldCheck size={16} className="text-[#3452ff]" />
                  <span>
                    Strict NDA Protected • Zero Spam • 24hr Direct Architect
                    Callback
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="hr-srv-btn-cobalt w-full sm:w-auto disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Submitting Scope...</span>
                  ) : (
                    <>
                      <span>Submit Scoping Request</span>
                      <Send size={15} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Section 7: FAQs Accordion */}
      <section className="hr-srv-section-cool border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="text-center mb-10" data-srv-reveal="">
            <div className="hr-srv-kicker">FREQUENTLY ASKED QUESTIONS</div>
            <h2 className="hr-srv-h2 text-[#07090f]">
              Questions Regarding {data.keyword}
            </h2>
            <p className="hr-srv-lead mx-auto mt-3">
              Clear answers on engineering timelines, source code ownership,
              and integrations.
            </p>
          </div>

          <div className="space-y-4" data-srv-stagger="">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  data-srv-card=""
                  className="hr-srv-faq-card overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-[#07090f] text-sm sm:text-base hover:text-[#3452ff] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <span className="text-[#3452ff] text-lg font-bold shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-black/8 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Related Industry Search Terms Directory */}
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
                    Related {data.industryTitle} Search Terms &amp; Capabilities
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300/80 mt-1">
                  Explore tailored solutions and dedicated regional pages across
                  Delhi NCR.
                </p>
              </div>

              {/* Keyword Filter Input with Active Search Button */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (filteredRelated.length > 0) {
                    router.push(
                      `/industries/${data.industryId}/${filteredRelated[0].slug}`
                    );
                  }
                }}
                className="flex items-center gap-2 w-full md:w-auto"
              >
                <div className="relative flex-1 min-w-[240px] sm:min-w-[300px]">
                  <Search
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    placeholder="Filter keywords (e.g. Delhi, Portal, App)..."
                    value={keywordFilter}
                    onChange={(e) => setKeywordFilter(e.target.value)}
                    className="w-full pl-9 pr-9 py-2.5 text-xs rounded-full border border-white/15 bg-white/[0.05] text-white focus:bg-white/[0.09] focus:border-[#3452ff] focus:outline-none transition-all placeholder:text-slate-400 font-medium"
                  />
                  {keywordFilter && (
                    <button
                      type="button"
                      onClick={() => setKeywordFilter("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#3452ff] hover:bg-[#2440eb] text-white rounded-full font-bold text-xs shadow-sm transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
                >
                  <Search size={12} />
                  <span>Search</span>
                </button>
              </form>
            </div>

            {/* Keyword Pills Cloud */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {filteredRelated.map((item, i) => (
                <Link
                  key={i}
                  href={`/industries/${data.industryId}/${item.slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-white/[0.04] hover:bg-[#3452ff]/20 border border-white/12 hover:border-[#3452ff]/55 hover:text-white transition-all group"
                >
                  <span>{item.keyword}</span>
                  <ArrowUpRight
                    size={11}
                    className="text-slate-400 group-hover:text-[#93c5fd] transition-colors"
                  />
                </Link>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400 font-mono">
              <span>
                Showing {filteredRelated.length} related capabilities in{" "}
                {data.industryTitle}
              </span>
              <Link
                href={`/industries/${data.industryId}`}
                className="text-[#93c5fd] hover:text-white font-bold hover:underline"
              >
                Back to {data.industryTitle} Hub &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final Consultation Strip */}
      <section className="hr-srv-section-dark border-t border-white/10">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[760px] h-[340px] rounded-full opacity-35 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #3452ff 0%, transparent 72%)",
          }}
        />
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl text-center space-y-6 relative z-10">
          <div
            data-srv-dark-clip=""
            className="rounded-[26px] bg-white/[0.03] border border-white/12 p-7 sm:p-12 space-y-5"
          >
            <div className="hr-srv-kicker-dark mb-0">DIRECT CONSULTATION</div>
            <h2 className="hr-srv-h2 text-white max-w-3xl mx-auto">
              Ready to Build Your Platform for {data.keyword}?
            </h2>
            <p className="hr-srv-lead text-slate-300/85 max-w-2xl mx-auto">
              Connect with our senior technology leads. In-person scoping is
              available by appointment at HiveRift&apos;s New Delhi office.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a href="tel:+918814930229" className="hr-srv-btn-cobalt">
                <Phone size={16} />
                <span>Call 88149 30229</span>
              </a>

              <a
                href={`https://wa.me/918814930229?text=Hello%20HiveRift%2C%20I%20am%20inquiring%20about%20${encodeURIComponent(
                  data.keyword
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hr-srv-btn-outline-light"
              >
                <span>WhatsApp Chat</span>
                <ArrowUpRight size={15} />
              </a>

              <button
                type="button"
                onClick={() => openEnquiryModal(`${data.keyword} Workshop`)}
                className="hr-srv-btn-outline-light bg-white text-[#07090f] hover:bg-slate-100 border-white"
              >
                Book In-Person Workshop
              </button>
            </div>
          </div>
        </div>
      </section>
    </ServiceDetailShell>
  );
}
