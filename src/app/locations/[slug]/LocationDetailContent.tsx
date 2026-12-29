"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  ArrowRight,
  Phone,
  Calendar,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ChevronDown,
  Code2,
} from "lucide-react";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { ServiceProductVideoBand } from "@/app/components/service/ServiceProductVideoBand";
import { SimplexGradientCanvas } from "@/app/components/home/SimplexGradientCanvas";
import { TechLogoPill } from "@/app/components/ui/TechLogoPill";
import { openEnquiryModal } from "@/app/components/EnquiryModal";
import { LocationDetail, getLocationBySlug } from "@/app/data/locationsData";

interface LocationDetailContentProps {
  location: LocationDetail;
}

function splitLocationHeadline(headline: string): {
  leading: string;
  highlight: string;
} {
  const marker = " in ";
  const markerIdx = headline.indexOf(marker);
  if (markerIdx !== -1) {
    return {
      leading: headline.slice(0, markerIdx + marker.length - 1),
      highlight: headline.slice(markerIdx + marker.length),
    };
  }

  const words = headline.trim().split(/\s+/);
  if (words.length <= 1) {
    return { leading: headline, highlight: "" };
  }
  const splitAt = Math.max(1, Math.ceil(words.length / 2));
  return {
    leading: words.slice(0, splitAt).join(" "),
    highlight: words.slice(splitAt).join(" "),
  };
}

export default function LocationDetailContent({ location }: LocationDetailContentProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Retrieve nearby location objects for cross-linking
  const nearbyLocations = location.nearbySlugs
    .map((slug) => getLocationBySlug(slug))
    .filter((item): item is LocationDetail => item !== undefined);

  const { leading, highlight } = splitLocationHeadline(location.h1);

  return (
    <ServiceDetailShell>
      {/* ========================================================================= */}
      {/* 1. DEDICATED LOCATION HERO SECTION (REFERENCE OBSIDIAN + COBALT)          */}
      {/* ========================================================================= */}
      <div className="hr-loc-hero">
        <ServiceReferenceHero
          backHref="/locations"
          backLabel="Locations We Serve"
          breadcrumbLabel={location.keyword}
          badge={`${location.heroBadge} • ${location.region} Hub`}
          titleLeading={leading}
          titleHighlight={highlight}
          description={location.heroDescription}
          subDescription={`Coverage Area: ${location.district}`}
          primaryCtaLabel="Book In-Person Technical Audit"
          onPrimaryCtaClick={() => openEnquiryModal(`Location Scoping: ${location.keyword}`)}
          secondaryCtaLabel="Direct Call: 88149 30229"
          secondaryCtaHref="tel:+918814930229"
          metrics={[
            { val: "By Appointment", label: "Delhi NCR Office Visits" },
            { val: location.turnaround, label: "Delivery Timeline" },
            { val: "100% IP", label: "Code Ownership" },
            { val: "150+", label: "Clients Served" },
          ]}
          showcase={
            <div className="bg-[#07090f] rounded-[16px] p-6 sm:p-8 text-white relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-56 h-56 bg-[#3452ff]/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Zap size={16} className="text-[#93c5fd]" />
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                      Delhi NCR Office Visit
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-[#c7d5ff] bg-[#3452ff]/25 border border-[#6382ff]/40 px-2.5 py-0.5 rounded-full">
                    By Appointment
                  </span>
                </div>

                <div>
                  <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-white leading-snug">
                    Schedule a Visit to Our Delhi NCR Office
                  </h2>
                  <p className="text-sm text-white/65 leading-relaxed mt-2">
                    Meet a lead solutions architect at our New Delhi office to review your requirements and discuss system architecture.
                  </p>
                </div>

                <div className="space-y-2.5 text-xs bg-white/[0.04] rounded-2xl p-4 sm:p-5 border border-white/10">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/55">Target Location:</span>
                    <span className="font-semibold text-[#93c5fd] text-right">{location.district}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/55">Typical Pricing:</span>
                    <span className="font-semibold text-white text-right">{location.pricingRange}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/55">Delivery Velocity:</span>
                    <span className="font-semibold text-white text-right">{location.turnaround}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/55">Consultation:</span>
                    <span className="font-semibold text-[#93c5fd] text-right">By Appointment</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openEnquiryModal("Office Visit in Delhi NCR", "meeting")}
                  className="hr-srv-btn-cobalt w-full"
                >
                  <Calendar size={15} />
                  <span>Visit Our Office in Delhi NCR</span>
                </button>

                <p className="text-[11px] text-center text-white/50 font-medium">
                  Strict NDA signed prior to code review • Zero sales obligation
                </p>
              </div>
            </div>
          }
        />
      </div>

      {/* ========================================================================= */}
      {/* 2. CORE DELIVERABLES FOR THIS SERVICE & LOCATION                          */}
      {/* ========================================================================= */}
      <section className="hr-srv-section-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14" data-srv-reveal="">
            <div className="hr-srv-kicker-light">
              <Code2 size={13} />
              <span>Verified Engineering Deliverables</span>
            </div>
            <h2 className="hr-srv-h2 text-slate-950">
              Architectural Deliverables for{" "}
              <span className="hr-srv-h2-cobalt">{location.keyword}</span>
            </h2>
            <p className="hr-srv-lead text-slate-600 mt-4 leading-relaxed">
              Every project built by HiveRift follows enterprise coding standards with clean modular components, maintainable architecture, and Core Web Vitals performance optimization.
            </p>
          </div>

          {/* Deliverables Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-srv-stagger="">
            {location.deliverables.map((item, idx) => (
              <div
                key={idx}
                data-srv-card=""
                className="hr-srv-card-cool p-7 space-y-4"
              >
                <div className="hr-srv-icon-box">
                  <CheckCircle2 size={20} />
                </div>
                <h3 className="text-lg font-medium tracking-tight text-slate-950">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Tech Stack Banner with Real PNG Logos */}
          <div
            className="hr-srv-card mt-12 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            data-srv-reveal=""
          >
            <div className="space-y-3">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-[0.14em] block">
                Core Technologies Deployed
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {location.techStack.map((tech, tIdx) => (
                  <TechLogoPill key={tIdx} label={tech} variant="cool" />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 shrink-0 pt-2 lg:pt-0">
              <div className="text-left lg:text-right">
                <span className="text-xs text-slate-500 block">Typical Pricing</span>
                <span className="text-base font-semibold text-slate-950 tracking-tight">
                  {location.pricingRange}
                </span>
              </div>
              <button
                type="button"
                onClick={() => openEnquiryModal(`Quote: ${location.keyword}`)}
                className="hr-srv-btn-cobalt"
              >
                <span>Request Exact Quote</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Product Motion Band */}
      <ServiceProductVideoBand
        eyebrow={`${location.region} Engineering Studio`}
        heading={`Modern web & software delivery for ${location.district}`}
        description={`Every ${location.keyword.toLowerCase()} engagement is built by our Sector 8, Dwarka engineering team with milestone staging links, clean TypeScript codebases, and full repository ownership.`}
        videoSrc="/ref-home/hiverift/hr-sticky-websites.mp4"
        posterSrc="/case-studies/image_13.webp"
        highlights={[
          `Serving ${location.district} & Delhi NCR`,
          `Typical delivery timeline: ${location.turnaround}`,
          "Direct engineering communication & staging demos",
          "100% source code & cloud account ownership",
        ]}
      />

      {/* ========================================================================= */}
      {/* 3. REGIONAL NETWORK MAP SPOTLIGHT                                         */}
      {/* ========================================================================= */}
      <section className="hr-srv-section-cool border-b border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6" data-srv-reveal="">
              <div className="hr-srv-kicker-light !mb-0">
                <MapPin size={13} />
                <span>Regional Corridor Connection</span>
              </div>

              <h2 className="hr-srv-h2 text-slate-950 text-[clamp(1.75rem,3vw,2.5rem)]">
                In-Person Consultations at Our Delhi NCR Office
              </h2>

              <p className="hr-srv-lead text-slate-600 text-sm sm:text-base leading-relaxed">
                Businesses in {location.district}{" "}can schedule an in-person consultation at HiveRift&apos;s New Delhi office for whiteboarding, code discussions, and project planning.
              </p>

              <div className="space-y-3 pt-1">
                {location.localHighlights.map((hl, hlIdx) => (
                  <div
                    key={hlIdx}
                    className="hr-srv-card p-4 flex items-start gap-3 !rounded-2xl"
                  >
                    <div className="w-6 h-6 rounded-lg bg-[#3452ff]/10 text-[#3452ff] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 size={14} />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                      {hl}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openEnquiryModal("Office Visit in Delhi NCR", "meeting")}
                  className="hr-srv-btn-dark"
                >
                  <Calendar size={14} />
                  <span>Visit Our Office in Delhi NCR</span>
                </button>
              </div>
            </div>

            {/* Map Preview Frame */}
            <div className="lg:col-span-7" data-srv-img-clip="">
              <div className="hr-srv-card p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100 text-xs">
                  <span className="font-semibold text-slate-950">
                    Delhi NCR Service Matrix Map
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#3452ff]/10 text-[#2440eb] font-semibold text-[11px] border border-[#3452ff]/20">
                    Active Hub: {location.region}
                  </span>
                </div>
                <div className="overflow-hidden rounded-2xl bg-white flex items-center justify-center p-2 sm:p-4 border border-slate-100">
                  <img
                    src="/delhi-ncr-network-map.png"
                    alt="Delhi NCR Network Coverage Map"
                    width={1024}
                    height={341}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto max-h-[380px] object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. LOCALIZED FAQS ACCORDION                                               */}
      {/* ========================================================================= */}
      <section className="hr-srv-section-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="text-center mb-12" data-srv-reveal="">
            <h2 className="hr-srv-h2 text-slate-950 text-[clamp(1.75rem,3vw,2.5rem)]">
              Frequently Asked Questions: {location.keyword}
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-3 max-w-2xl mx-auto">
              Common questions from businesses in {location.district} regarding delivery, timelines, and technical architecture.
            </p>
          </div>

          <div className="space-y-3.5" data-srv-reveal="">
            {location.faqs.map((faq, fIdx) => (
              <div key={fIdx} className="hr-srv-card overflow-hidden !rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === fIdx ? null : fIdx)}
                  aria-expanded={openFaq === fIdx}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-medium text-sm sm:text-base text-slate-950 hover:text-[#3452ff] transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={17}
                    className={`text-slate-400 shrink-0 transition-transform duration-200 ${
                      openFaq === fIdx ? "rotate-180 text-[#3452ff]" : ""
                    }`}
                  />
                </button>
                {openFaq === fIdx && (
                  <div className="px-6 pb-5 pt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-[#f8fafc]">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. RELATED REGIONAL LOCATIONS (SEO CROSS-LINKING)                         */}
      {/* ========================================================================= */}
      {nearbyLocations.length > 0 && (
        <section className="hr-srv-section-cool border-b border-slate-200/80">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <div
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
              data-srv-reveal=""
            >
              <div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-950">
                  Explore Adjacent Regional Hubs & Services
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                  Related web development and digital solutions across Delhi NCR.
                </p>
              </div>
              <Link
                href="/locations"
                className="text-xs sm:text-sm font-semibold text-[#3452ff] hover:text-[#2440eb] flex items-center gap-1.5 transition-colors shrink-0"
              >
                <span>View All 30 Locations</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" data-srv-stagger="">
              {nearbyLocations.map((nearby) => (
                <Link
                  key={nearby.slug}
                  href={`/locations/${nearby.slug}`}
                  data-srv-card=""
                  className="hr-srv-card p-6 group block"
                >
                  <div className="text-[11px] font-semibold text-[#3452ff] uppercase tracking-[0.08em] mb-2">
                    {nearby.region} • {nearby.turnaround}
                  </div>
                  <h4 className="text-base font-medium text-slate-950 group-hover:text-[#3452ff] transition-colors leading-snug">
                    {nearby.keyword}
                  </h4>
                  <p className="text-xs text-slate-500 mt-3 truncate">{nearby.district}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 6. BOTTOM CONSULTATION BANNER                                             */}
      {/* ========================================================================= */}
      <section className="hr-srv-section-white !py-16 sm:!py-20">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div
            data-srv-dark-clip=""
            className="hr-srv-dark-panel relative p-8 sm:p-12 lg:p-14 shadow-2xl"
          >
            <SimplexGradientCanvas color1="#000775" speed={750} blendingMode="organic" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl space-y-4">
                <div className="hr-srv-kicker-dark !mb-0">
                  <ShieldCheck size={13} />
                  <span>Ready for Scalable Web Engineering?</span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-medium tracking-tight text-white leading-tight">
                  Let&apos;s Build Your Digital Presence in{" "}
                  <span className="hr-srv-h2-glow">{location.district}</span>
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  Book a direct consultation with a senior technical architect. Get an architectural scope analysis, tech stack roadmap, and fixed quote within 24 hours.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full lg:w-auto shrink-0">
                <button
                  type="button"
                  onClick={() => openEnquiryModal(`Location Footer: ${location.keyword}`)}
                  className="hr-srv-btn-cobalt w-full sm:w-auto"
                >
                  <span>Schedule Location Scoping Call</span>
                  <ArrowRight size={15} />
                </button>
                <a
                  href="tel:+918814930229"
                  className="hr-srv-btn-outline-light w-full sm:w-auto"
                >
                  <Phone size={14} />
                  <span>Call 88149 30229</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ServiceDetailShell>
  );
}
