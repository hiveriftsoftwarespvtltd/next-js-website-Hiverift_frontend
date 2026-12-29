"use client";

import { ArrowRight, MapPin } from "lucide-react";
import { trackHomeEvent } from "./homeAnalytics";

const TRUST_METRICS = [
  { value: "150+", label: "Clients Served" },
  { value: "500+", label: "Projects Delivered" },
  { value: "4.9/5", label: "Customer Rating" },
];

export function HomeHeroAndTrust() {
  return (
    <>
      {/* SECTION 5: HERO */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.22),transparent_55%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-16 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                <span>Dwarka, New Delhi &middot; India &amp; International Clients</span>
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
                Technology That Moves Your Business Forward.
              </h1>

              <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
                We design and develop websites, business software, eCommerce
                platforms and AI-powered solutions that help companies work
                smarter, serve customers better and grow with confidence.
              </p>

              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                From a new business website to a complete enterprise management
                system, HiveRift brings strategy, design, engineering and
                technology together under one roof.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#proposal-section"
                  onClick={() =>
                    trackHomeEvent("consultation_cta_click", {
                      cta_label: "Get a Project Proposal",
                      placement: "hero",
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
                >
                  <span>Get a Project Proposal</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#portfolio"
                  onClick={() =>
                    trackHomeEvent("portfolio_click", {
                      project_name: "Explore Our Work CTA",
                      placement: "hero",
                    })
                  }
                  className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-white hover:border-slate-500 hover:bg-slate-800 transition-colors"
                >
                  Explore Our Work
                </a>
              </div>

              <p className="mt-6 text-xs text-slate-400 sm:text-sm">
                Based in Dwarka, New Delhi &middot; Working with businesses
                across India and international markets.
              </p>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
                <img
                  src="/ref-home/hiverift/landing-toolbar-hr.png"
                  alt="HiveRift digital engineering workspace toolbar"
                  width={2400}
                  height={92}
                  className="block w-full h-auto border-b border-slate-800"
                />
                <img
                  src="/ref-home/hiverift/hero-studio-hr.png"
                  alt="HiveRift web, ERP, eCommerce and AI engineering platform architecture"
                  width={1900}
                  height={714}
                  className="block w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: TRUST SECTION */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                Technology Built Around Real Business Needs
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Every business has different challenges. Some need a better
                digital presence, others need to automate internal processes,
                improve customer experiences or build a technology platform from
                the ground up.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                HiveRift works closely with businesses to understand these
                requirements and deliver practical digital solutions.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-3 gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                {TRUST_METRICS.map((metric) => (
                  <div key={metric.label} className="text-center sm:text-left">
                    <div className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
