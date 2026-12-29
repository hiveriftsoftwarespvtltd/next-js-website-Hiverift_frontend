"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import Swal from "sweetalert2";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import {
  ServiceReferenceHero,
  type HeroAccentVariant,
  type ServiceHeroMetric,
} from "@/app/components/service/ServiceReferenceHero";
import { ServiceProductVideoBand } from "@/app/components/service/ServiceProductVideoBand";
import { ServiceFaqAccordion } from "@/app/services/components/shared/ServiceFaqAccordion";
import { openEnquiryModal } from "@/app/components/EnquiryModal";
import { submitContactForm } from "@/app/actions/contactActions";
import { trackLeadConversion } from "@/app/utils/analytics";
import { portfolioProjects } from "@/app/data/portfolioProjects";

export interface StudioHeroSlide {
  id: string;
  title: string;
  sector: string;
  url: string;
  image: string;
}

export interface StudioCapability {
  num: string;
  title: string;
  description: string;
}

export interface StudioProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface StudioTechItem {
  name: string;
  logo?: string;
}

export interface StudioFaqItem {
  question: string;
  answer: string;
}

export interface ServiceStudioTemplateProps {
  serviceKey: string;
  accentVariant: HeroAccentVariant;
  badge: string;
  breadcrumbLabel: string;
  titleLeading: string;
  titleHighlight: string;
  titleTrailing?: string;
  description: string;
  primaryCtaLabel: string;
  secondaryCtaLabel?: string;
  metrics: ServiceHeroMetric[];
  heroSlides: StudioHeroSlide[];
  videoBand?: {
    eyebrow: string;
    heading: string;
    description: string;
    videoSrc: string;
    posterSrc?: string;
    ctaLabel: string;
    highlights: string[];
  };
  capabilitiesKicker: string;
  capabilitiesHeading: string;
  capabilitiesIntro: string;
  capabilities: StudioCapability[];
  selectedProjectIds: string[];
  workHeading: string;
  bentoWhiteKicker: string;
  bentoWhiteHeading: string;
  bentoWhiteIntro: string;
  bentoWhitePoints: string[];
  bentoCobaltKicker: string;
  bentoCobaltHeading: string;
  bentoCobaltIntro: string;
  techStack: StudioTechItem[];
  bentoAmberKicker: string;
  bentoAmberHeading: string;
  bentoAmberIntro: string;
  processHeading: string;
  processSteps: StudioProcessStep[];
  faqBadge: string;
  faqHeading: string;
  faqHighlight: string;
  faqSubheading: string;
  faqs: StudioFaqItem[];
  formHeading: string;
  formIntro: string;
  formTypeLabel: string;
  formTypeOptions: string[];
}

export function ServiceStudioTemplate(props: ServiceStudioTemplateProps) {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: props.formTypeOptions[0] || props.breadcrumbLabel,
    budget: "",
    brief: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeSlide = props.heroSlides[activeSlideIdx] || props.heroSlides[0];
  const activeSlideIsCaseStudy = portfolioProjects.some(
    (p) => p.id === activeSlide.id
  );
  const activeSlideHref = activeSlide.id.startsWith("/")
    ? activeSlide.id
    : activeSlideIsCaseStudy
      ? `/case-studies/${activeSlide.id}`
      : "/case-studies";

  const selectedProjects = props.selectedProjectIds
    .map((id) => portfolioProjects.find((p) => p.id === id))
    .filter(Boolean) as typeof portfolioProjects;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Required Information Missing",
        text: "Please provide your name, business email, and phone number.",
        confirmButtonColor: "#3452ff",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const data = new FormData();
      data.append("name", formData.name.trim());
      data.append("email", formData.email.trim());
      data.append("phone", formData.phone.trim());
      data.append("service", `${props.breadcrumbLabel}: ${formData.projectType}`);
      data.append(
        "message",
        `Project Type: ${formData.projectType}\nEstimated Budget: ${formData.budget.trim() || "Not provided"}\nProject Brief: ${formData.brief || "Not provided"}`
      );

      const res = await submitContactForm(data);
      if (res.success) {
        trackLeadConversion(`${props.serviceKey}_page`, formData.projectType);
        Swal.fire({
          icon: "success",
          title: "Project Brief Received",
          text: "Thank you. Our engineering team will review your requirements and get back to you shortly.",
          confirmButtonColor: "#3452ff",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          projectType: props.formTypeOptions[0] || props.breadcrumbLabel,
          budget: "",
          brief: "",
        });
      } else {
        throw new Error(res.message || "Submission failed");
      }
    } catch {
      Swal.fire({
        icon: "error",
        title: "Unable to Submit",
        text: "Please try again or call +91 88149 30229 directly.",
        confirmButtonColor: "#3452ff",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ServiceDetailShell>
      {/* 1. EDITORIAL HERO WITH REAL SHIPPED WORK SHOWCASE */}
      <ServiceReferenceHero
        accentVariant={props.accentVariant}
        badge={props.badge}
        breadcrumbLabel={props.breadcrumbLabel}
        titleLeading={props.titleLeading}
        titleHighlight={props.titleHighlight}
        titleTrailing={props.titleTrailing}
        description={props.description}
        primaryCtaLabel={props.primaryCtaLabel}
        onPrimaryCtaClick={() => openEnquiryModal(`${props.breadcrumbLabel} Consultation`)}
        secondaryCtaLabel={props.secondaryCtaLabel || "Submit Project Brief"}
        secondaryCtaHref="#project-form"
        metrics={props.metrics}
        showcase={
          <div className="bg-[#0b0e17] overflow-hidden rounded-[20px]">
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              </div>
              <span className="text-[11px] font-medium text-white/60 tracking-wide truncate">
                {activeSlide.url}
              </span>
              <Link
                href={activeSlideHref}
                className="text-[11px] font-medium text-white/80 hover:text-white inline-flex items-center gap-1 no-underline shrink-0"
              >
                <span>{activeSlideIsCaseStudy ? "Case Study" : "Explore"}</span>
                <ArrowUpRight size={12} />
              </Link>
            </div>

            <Link
              href={activeSlideHref}
              className="block relative overflow-hidden bg-[#0b0e17] group"
            >
              <img
                src={activeSlide.image}
                alt={`${activeSlide.title} - ${activeSlide.sector}`}
                width={1918}
                height={909}
                className="w-full h-auto max-h-[420px] block object-contain object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </Link>

            {props.heroSlides.length > 1 && (
              <div
                className="grid border-t border-white/10"
                style={{
                  gridTemplateColumns: `repeat(${props.heroSlides.length}, minmax(0, 1fr))`,
                }}
              >
                {props.heroSlides.map((item, idx) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`px-3 py-3 text-left transition-colors border-r last:border-r-0 border-white/10 ${
                      activeSlideIdx === idx
                        ? "bg-white/10 text-white"
                        : "bg-transparent text-white/55 hover:text-white/85"
                    }`}
                  >
                    <div className="text-xs font-medium truncate">{item.title}</div>
                    <div className="text-[10.5px] opacity-65 truncate mt-0.5">
                      {item.url}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        }
      />

      {/* 2. OPTIONAL PRODUCT VIDEO WALKTHROUGH BAND */}
      {props.videoBand && (
        <ServiceProductVideoBand
          eyebrow={props.videoBand.eyebrow}
          heading={props.videoBand.heading}
          description={props.videoBand.description}
          videoSrc={props.videoBand.videoSrc}
          posterSrc={props.videoBand.posterSrc}
          ctaLabel={props.videoBand.ctaLabel}
          ctaHref="#project-form"
          highlights={props.videoBand.highlights}
        />
      )}

      {/* 3. ASYMMETRIC EDITORIAL CAPABILITIES SPLIT */}
      <section id="capabilities" className="hr-srv-section-white border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start" data-srv-reveal="">
              <div className="hr-srv-kicker-light">{props.capabilitiesKicker}</div>
              <h2 className="hr-srv-h2 text-black">{props.capabilitiesHeading}</h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                {props.capabilitiesIntro}
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => openEnquiryModal(`${props.breadcrumbLabel} Capabilities`)}
                  className="hr-srv-btn-dark"
                >
                  <span>Discuss Your Requirements</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200" data-srv-stagger="">
              {props.capabilities.map((item) => (
                <div
                  key={item.num}
                  data-srv-card=""
                  className="py-7 first:pt-0 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8"
                >
                  <span className="text-xs font-semibold tracking-widest text-[#3452ff] pt-1 shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-xl font-medium tracking-tight text-black">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. REAL SHIPPED BUILDS GALLERY (OBSIDIAN DARK) */}
      {selectedProjects.length > 0 && (
        <section className="bg-[#f0f2f6] py-6 sm:py-10">
          <div className="mx-auto max-w-[1440px] px-3 sm:px-6">
            <div
              data-srv-dark-clip=""
              className="rounded-[28px] bg-black px-6 py-16 text-white sm:px-10 lg:px-14 lg:py-24"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-14">
                <div className="max-w-2xl">
                  <div className="hr-srv-kicker-dark">Selected Production Work</div>
                  <h2 className="hr-srv-h2 text-white">{props.workHeading}</h2>
                </div>
                <Link
                  href="/case-studies"
                  className="hr-wave-btn self-start sm:self-auto"
                >
                  <span className="hr-wave-btn-inner">View All Case Studies</span>
                  <ArrowRight size={15} className="ml-2" />
                </Link>
              </div>

              <div
                className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2"
                data-srv-stagger=""
              >
                {selectedProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/case-studies/${project.id}`}
                    data-srv-card=""
                    className="hr-work-card group block no-underline"
                  >
                    <div className="hr-work-card-img-wrap">
                      <img
                        src={project.image}
                        alt={`${project.title} - ${project.categoryLabel}`}
                        width={1200}
                        height={750}
                        loading="lazy"
                      />
                      <span className="hr-work-view-pill">View</span>
                    </div>
                    <h3 className="hr-work-card-title">{project.title}</h3>
                    <div className="hr-work-card-cat">{project.categoryLabel}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. REFERENCE BENTO GRID: WHITE + COBALT STACK + AMBER DELHI NCR */}
      <section className="bg-[#f0f2f6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12" data-srv-stagger="">
            <div
              data-srv-card=""
              className="lg:col-span-5 rounded-[22px] bg-white p-8 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="hr-srv-kicker-light">{props.bentoWhiteKicker}</div>
                <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-black leading-tight">
                  {props.bentoWhiteHeading}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  {props.bentoWhiteIntro}
                </p>

                <ul className="mt-6 space-y-3">
                  {props.bentoWhitePoints.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-slate-800">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3452ff]/10 text-[#3452ff]">
                        <Check size={12} strokeWidth={2.8} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5">
              <div
                data-srv-card=""
                className="rounded-[22px] bg-[#3452ff] p-8 sm:p-10 text-white"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
                  {props.bentoCobaltKicker}
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-white">
                  {props.bentoCobaltHeading}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-white/85 max-w-xl">
                  {props.bentoCobaltIntro}
                </p>

                <div className="mt-7 flex flex-wrap gap-2.5">
                  {props.techStack.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-xs px-3.5 py-2 text-xs font-medium text-white border border-white/15"
                    >
                      {tech.logo && (
                        <img
                          src={tech.logo}
                          alt={`${tech.name} logo`}
                          width={16}
                          height={16}
                          loading="lazy"
                          className="h-4 w-4 object-contain"
                        />
                      )}
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div
                data-srv-card=""
                className="rounded-[22px] bg-[#ffc444] p-8 sm:p-10 text-black flex-1"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70">
                  {props.bentoAmberKicker}
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-black">
                  {props.bentoAmberHeading}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-black/80">
                  {props.bentoAmberIntro}
                </p>
                <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
                  <Link href="/contact" className="hr-inline-underline-link">
                    Schedule Consultation &rarr;
                  </Link>
                  <Link href="/locations" className="hr-inline-underline-link">
                    Delhi NCR Service Areas &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CLEAN 4-STAGE EDITORIAL PROCESS */}
      <section className="hr-srv-section-white border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14" data-srv-reveal="">
            <div className="hr-srv-kicker-light">How We Deliver</div>
            <h2 className="hr-srv-h2 text-black">{props.processHeading}</h2>
          </div>

          <div
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 border-t border-slate-200 pt-10"
            data-srv-stagger=""
          >
            {props.processSteps.map((stage) => (
              <div key={stage.step} data-srv-card="" className="space-y-3">
                <span className="text-xs font-semibold tracking-widest text-[#3452ff]">
                  {stage.step}
                </span>
                <h3 className="text-xl font-medium tracking-tight text-black">
                  {stage.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <ServiceFaqAccordion
        badgeText={props.faqBadge}
        heading={props.faqHeading}
        highlightHeading={props.faqHighlight}
        subheading={props.faqSubheading}
        faqs={props.faqs}
      />

      {/* 8. CLEAN SPLIT PROJECT BRIEF FORM */}
      <section id="project-form" className="hr-srv-section-white border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-5" data-srv-reveal="">
              <div className="hr-srv-kicker-light">Start Your Project</div>
              <h2 className="hr-srv-h2 text-black">{props.formHeading}</h2>
              <p className="text-base leading-relaxed text-slate-600">
                {props.formIntro}
              </p>

              <div className="pt-4 space-y-3 text-sm text-slate-700 border-t border-slate-200">
                <a
                  href="tel:+918814930229"
                  className="flex items-center gap-3 hover:text-[#3452ff] no-underline text-slate-900 font-medium"
                >
                  <Phone size={16} className="text-[#3452ff]" />
                  <span>+91 88149 30229</span>
                </a>
                <a
                  href="mailto:info@hiverift.com"
                  className="flex items-center gap-3 hover:text-[#3452ff] no-underline text-slate-900 font-medium"
                >
                  <Mail size={16} className="text-[#3452ff]" />
                  <span>info@hiverift.com</span>
                </a>
                <div className="flex items-start gap-3 text-slate-600">
                  <MapPin size={16} className="text-[#3452ff] mt-0.5 shrink-0" />
                  <span>
                    4th Floor, A-49, CRPF Road, Sector 8, Dwarka, New Delhi 110077
                  </span>
                </div>
              </div>
            </div>

            <div
              data-srv-reveal=""
              className="lg:col-span-7 rounded-[24px] bg-[#f0f2f6] p-6 sm:p-10"
            >
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor={`${props.serviceKey}-name`}
                      className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id={`${props.serviceKey}-name`}
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      className="hr-srv-input bg-white px-4 py-3"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`${props.serviceKey}-email`}
                      className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
                    >
                      Business Email *
                    </label>
                    <input
                      id={`${props.serviceKey}-email`}
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="name@company.com"
                      className="hr-srv-input bg-white px-4 py-3"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor={`${props.serviceKey}-phone`}
                      className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id={`${props.serviceKey}-phone`}
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 98XXXXXXXX"
                      className="hr-srv-input bg-white px-4 py-3"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`${props.serviceKey}-type`}
                      className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
                    >
                      {props.formTypeLabel}
                    </label>
                    <select
                      id={`${props.serviceKey}-type`}
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      className="hr-srv-input bg-white px-4 py-3"
                    >
                      {props.formTypeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${props.serviceKey}-budget`}
                    className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
                  >
                    Estimated Budget (Optional)
                  </label>
                  <input
                    id={`${props.serviceKey}-budget`}
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    placeholder="Optional budget range"
                    className="hr-srv-input bg-white px-4 py-3"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`${props.serviceKey}-brief`}
                    className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id={`${props.serviceKey}-brief`}
                    name="brief"
                    rows={4}
                    value={formData.brief}
                    onChange={handleInputChange}
                    placeholder="Share your objectives, timeline or existing systems..."
                    className="hr-srv-input bg-white p-4 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="hr-srv-btn-cobalt w-full py-3.5 disabled:opacity-60"
                >
                  <span>
                    {isSubmitting ? "Submitting Requirements..." : "Submit Project Brief"}
                  </span>
                  <Send size={15} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </ServiceDetailShell>
  );
}
