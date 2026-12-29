"use client";

import React, { useState } from "react";
import {
  Search,
  Layout,
  Code2,
  CreditCard,
  Gauge,
  Rocket,
  Clock,
  CheckCircle2
} from "lucide-react";

interface ProcessStep {
  step: string;
  title: string;
  desc: string;
  icon: any;
  tools: string[];
  deliverables: string[];
  timeline: string;
}

const stepsData: ProcessStep[] = [
  {
    step: "01",
    icon: Search,
    title: "Discovery & SKU Architecture",
    timeline: "Days 1–3",
    desc: "We analyze product catalogs, variant structures, payment gateway fees, tax compliance rules, and third-party logistics to design the scalable commerce blueprint.",
    tools: ["Catalog Audit", "Notion", "Logistics Matrix", "Miro"],
    deliverables: ["Product Taxonomy Map", "Payment API Specs", "Architecture PRD"]
  },
  {
    step: "02",
    icon: Layout,
    title: "Conversion-First UI/UX Design",
    timeline: "Week 1–2",
    desc: "Designing high-converting product pages, sticky mobile add-to-cart bars, trust-maximizing checkouts, and 1-click buy pathways in interactive Figma mockups.",
    tools: ["Figma", "Design Tokens", "Heatmap Data", "Prototype Testing"],
    deliverables: ["Interactive Store Prototype", "Mobile Checkout Specs", "Design Kit"]
  },
  {
    step: "03",
    icon: Code2,
    title: "Headless Storefront Engineering",
    timeline: "Weeks 3–4",
    desc: "Building custom Shopify Liquid or Next.js Commerce storefronts with sub-second page rendering, intelligent product filters, and live stock webhooks.",
    tools: ["Shopify Plus", "Next.js 15", "GraphQL", "Tailwind CSS", "WooCommerce"],
    deliverables: ["Clean Source Repo", "Private Staging URL", "Edge CDN Config"]
  },
  {
    step: "04",
    icon: CreditCard,
    title: "Payments, Shipping & ERP Sync",
    timeline: "Week 5",
    desc: "Integrating global payment gateways (Stripe, Razorpay, Apple Pay, UPI), multi-currency routing, automated invoice generation, and real-time shipping tracking.",
    tools: ["Stripe", "Razorpay", "Shiprocket", "NetSuite", "WhatsApp API"],
    deliverables: ["PCI-DSS Compliance", "Warehouse 3PL Sync", "Automated Taxes"]
  },
  {
    step: "05",
    icon: Gauge,
    title: "Flash Sale Load Testing & QA",
    timeline: "Week 6",
    desc: "Simulating 50,000+ concurrent shoppers to ensure zero database locking, testing payment fallbacks, and auditing 100/100 Core Web Vitals across iOS and Android.",
    tools: ["k6 Load Testing", "Playwright", "BrowserStack", "Lighthouse"],
    deliverables: ["Concurrency Stress Report", "Zero-Drop Payment Signoff", "QA Pass"]
  },
  {
    step: "06",
    icon: Rocket,
    title: "Zero-Downtime Launch & Scale",
    timeline: "Launch Day",
    desc: "Smooth live DNS cutover with minimal cart interruption, Google Merchant Center product feed sync, GA4 Enhanced eCommerce tracking, and ongoing CRO.",
    tools: ["Cloudflare", "Google Merchant", "GA4 eCommerce", "Klaviyo"],
    deliverables: ["Live Production Store", "Feed Approvals", "24/7 Priority SLA"]
  }
];

export function EcommerceProcessTimeline() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = stepsData[activeStepIndex];

  return (
    <section className="hr-srv-section-white border-b border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3" data-srv-reveal="">
          <div className="hr-srv-kicker-light">
            COMMERCE EXECUTION ROADMAP
          </div>
          <h2 className="hr-srv-h2 text-slate-950">
            From Store Architecture to{" "}
            <span className="hr-srv-h2-cobalt">High-Volume Revenue</span>
          </h2>
          <p className="hr-srv-lead text-slate-600">
            A milestone-based 6-stage engineering roadmap built for smooth checkout flows, reliable 3PL sync, and fast storefront performance.
          </p>
        </div>

        {/* Step Selector Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-8" data-srv-stagger="">
          {stepsData.map((step, idx) => {
            const StepIcon = step.icon;
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                data-srv-card=""
                onClick={() => setActiveStepIndex(idx)}
                className={`p-3 rounded-2xl border text-left transition-colors duration-200 flex flex-col justify-between cursor-pointer ${
                  isActive
                    ? "bg-black text-white border-black shadow-lg"
                    : "bg-[#f0f2f6] hover:bg-white border-slate-200/80 text-slate-700"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full ${
                      isActive ? "bg-[#3452ff] text-white" : "bg-white text-slate-700"
                    }`}
                  >
                    {step.step}
                  </span>
                  <StepIcon size={13} className={isActive ? "text-[#93c5fd]" : "text-slate-400"} />
                </div>
                <div className="text-xs font-medium truncate leading-snug">
                  {step.title.split(" ")[0]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Spotlight Card */}
        <div
          key={activeStepIndex}
          className="p-5 sm:p-8 lg:p-10 rounded-[26px] bg-black text-white border border-white/10 shadow-2xl relative overflow-hidden"
        >
          <div
            className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-30 blur-3xl"
            style={{ background: "#3452ff" }}
          />

          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#3452ff]/20 text-[#93c5fd] border border-[#3452ff]/40 text-xs font-mono font-semibold">
                  PHASE {activeStep.step}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                  <Clock size={12} className="text-[#93c5fd]" />
                  <span>{activeStep.timeline}</span>
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-3xl font-medium text-white tracking-tight">
                {activeStep.title}
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {activeStep.desc}
              </p>

              <div className="pt-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#93c5fd] mb-2.5">
                  Key Phase Deliverables
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {activeStep.deliverables.map((item, i) => (
                    <div
                      key={i}
                      className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-slate-200 flex items-center gap-2"
                    >
                      <CheckCircle2 size={13} className="text-[#93c5fd] shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/[0.03] p-5 sm:p-6 rounded-2xl border border-white/10 space-y-5">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                  Industry Tools &amp; APIs
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeStep.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-white/[0.05] text-[#c7d5ff] text-xs font-mono rounded-full border border-white/10"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>Quality Signoff Gate</span>
                  <span className="text-[#ffc444] font-semibold">100% Verified</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#3452ff] h-full rounded-full transition-all duration-500"
                    style={{ width: `${((activeStepIndex + 1) / stepsData.length) * 100}%` }}
                  />
                </div>
                <div className="text-[11px] text-slate-400 mt-2">
                  Stage {activeStepIndex + 1} of 6 in our automated commerce deployment pipeline.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
