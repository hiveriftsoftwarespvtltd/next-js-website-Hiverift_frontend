"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  FileText,
  Layout,
  Code2,
  CheckCircle2,
  Gauge,
  Rocket,
  LifeBuoy,
  ArrowRight,
  Clock,
  Layers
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
    title: "Discovery & Requirements",
    timeline: "Days 1–3",
    desc: "We analyze your business model, customer psychology, competitive landscape, and technical specifications to map out the foundational blueprint.",
    tools: ["Miro", "Analytics Audit", "Market Research", "Notion"],
    deliverables: ["Technical PRD", "Feature Matrix", "Target ICP Mapping"]
  },
  {
    step: "02",
    icon: FileText,
    title: "Information Architecture",
    timeline: "Days 4–6",
    desc: "Structuring the sitemap, database schema, user flows, content strategy, and API contract specifications before a single pixel is styled.",
    tools: ["Whimsical", "Database Schemas", "Sitemap Visualizer"],
    deliverables: ["Visual Sitemap", "Clickable Low-Fi Wireframe", "Data Flow Specs"]
  },
  {
    step: "03",
    icon: Layout,
    title: "UI/UX & Design Systems",
    timeline: "Week 2",
    desc: "Designing responsive, high-converting interfaces in Figma tailored with bespoke typography, micro-interactions, dark/light themes, and atomic design tokens.",
    tools: ["Figma", "Atomic Design", "Prototype Testing", "Tokens Studio"],
    deliverables: ["High-Fidelity Mockups", "Interactive Prototype", "Design System Kit"]
  },
  {
    step: "04",
    icon: Code2,
    title: "Modern Front & Back Development",
    timeline: "Weeks 3–5",
    desc: "Converting approved designs into high-velocity Next.js / Laravel code with server components, clean database schemas, and robust backend integrations.",
    tools: ["Next.js 15", "TypeScript", "Tailwind CSS", "Laravel", "Node.js"],
    deliverables: ["Clean Git Repo", "Private Staging URL", "Component Documentation"]
  },
  {
    step: "05",
    icon: CheckCircle2,
    title: "Testing & Quality Assurance",
    timeline: "Week 6",
    desc: "Rigorous cross-device testing, responsive layout verification, form validation, edge latency profiling, and security vulnerability scanning.",
    tools: ["Playwright", "Jest", "BrowserStack", "OWASP ZAP", "Lighthouse"],
    deliverables: ["QA Audit Report", "Cross-Browser Signoff", "Security Pass Certificate"]
  },
  {
    step: "06",
    icon: Gauge,
    title: "SEO & Speed Optimization",
    timeline: "Week 7",
    desc: "Fine-tuning Core Web Vitals, generating automated XML sitemaps, JSON-LD schema breadcrumbs, WebP image asset compression, and metadata tags.",
    tools: ["Google Search Console", "PageSpeed Insights", "Schema.org", "CDN Cache"],
    deliverables: ["100/100 Lighthouse SLA", "Structured Schema Validation", "CDN Edge Config"]
  },
  {
    step: "07",
    icon: Rocket,
    title: "Zero-Downtime Deployment",
    timeline: "Launch Day",
    desc: "Controlled live deployment to enterprise cloud hosting with automated SSL certificates, DNS switchover, and live traffic smoke tests.",
    tools: ["AWS", "Vercel Enterprise", "Cloudflare", "GitHub Actions CI/CD"],
    deliverables: ["Production Handover", "DNS Switchover", "Smoke Test Signoff"]
  },
  {
    step: "08",
    icon: LifeBuoy,
    title: "Continuous Support & Evolution",
    timeline: "Ongoing SLA",
    desc: "Active server health monitoring, periodic security patches, daily automated database backups, and feature iterations as your company expands.",
    tools: ["Sentry", "Uptime Robot", "Automated Backups", "Dedicated Tech Lead"],
    deliverables: ["Structured Support SLA", "Monthly Performance Reports", "Priority Support Desk"]
  }
];

export function InteractiveProcessTimeline() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = stepsData[activeStepIndex];
  const IconComponent = activeStep.icon;

  return (
    <section className="hr-srv-section-white border-b border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3" data-srv-reveal="">
          <div className="hr-srv-kicker-light">
            OUR PROVEN EXECUTION METHODOLOGY
          </div>
          <h2 className="hr-srv-h2 text-slate-950">
            From Initial Blueprint to{" "}
            <span className="hr-srv-h2-cobalt">Live Scalable Platform</span>
          </h2>
          <p className="hr-srv-lead text-slate-600">
            A transparent, 8-phase milestone roadmap ensuring 100% code quality, predictable timelines, and zero unexpected launch delays.
          </p>
        </div>

        {/* Interactive Step Selector Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-8" data-srv-stagger="">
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
                    className={`text-[10px] sm:text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full ${
                      isActive ? "bg-[#3452ff] text-white" : "bg-white text-slate-700"
                    }`}
                  >
                    {step.step}
                  </span>
                  <StepIcon size={13} className={isActive ? "text-[#93c5fd]" : "text-slate-400"} />
                </div>
                <div className="text-[11px] sm:text-xs font-medium truncate leading-snug">
                  {step.title.split(" ")[0]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Active Step Spotlight Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStepIndex}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="p-5 sm:p-8 lg:p-10 rounded-[26px] bg-black text-white border border-white/10 shadow-2xl relative overflow-hidden"
          >
            {/* Ambient Corner Radial Glow */}
            <div
              className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-30 blur-3xl"
              style={{ background: "#3452ff" }}
            />

            <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
              {/* Left Column */}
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

                {/* Deliverables Checklist */}
                <div className="pt-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#93c5fd] mb-2.5">
                    Phase Milestones &amp; Deliverables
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

              {/* Right Column */}
              <div className="lg:col-span-5 bg-white/[0.03] p-5 sm:p-6 rounded-2xl border border-white/10 space-y-5">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                    Industry-Standard Tools Used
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
                    <span className="text-[#ffc444] font-semibold">100% Mandatory</span>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#3452ff] h-full rounded-full transition-all duration-500"
                      style={{ width: `${((activeStepIndex + 1) / stepsData.length) * 100}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-slate-400 mt-2">
                    Step {activeStepIndex + 1} of 8 in our automated CI/CD pipeline.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 8 Compact Step Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-srv-stagger="">
          {stepsData.map((proc, idx) => {
            const Icon = proc.icon;
            const isCurrent = activeStepIndex === idx;
            return (
              <div
                key={idx}
                data-srv-card=""
                onClick={() => setActiveStepIndex(idx)}
                className={`p-5 rounded-2xl border transition-colors cursor-pointer ${
                  isCurrent
                    ? "bg-[#f0f2f6] border-[#3452ff] shadow-sm"
                    : "bg-white border-slate-200/80 hover:border-[#3452ff]/45"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full ${
                      isCurrent ? "bg-[#3452ff] text-white" : "bg-black text-white"
                    }`}
                  >
                    {proc.step}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isCurrent ? "bg-[#3452ff] text-white" : "bg-[#f0f2f6] text-[#3452ff]"
                    }`}
                  >
                    <Icon size={15} />
                  </div>
                </div>
                <h4 className="text-sm font-semibold text-slate-950 mb-1 leading-snug">
                  {proc.title}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {proc.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
