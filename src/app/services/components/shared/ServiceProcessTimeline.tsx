"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  LucideIcon,
} from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";

export interface ServiceProcessStep {
  step: string;
  title: string;
  timeline: string;
  desc: string;
  icon?: LucideIcon;
  tools: string[];
  deliverables: string[];
}

export interface ServiceProcessTimelineProps {
  badgeText?: string;
  heading: string;
  highlightHeading: string;
  subheading: string;
  steps: ServiceProcessStep[];
  qualityGates?: string[];
}

export function ServiceProcessTimeline({
  badgeText = "Execution Lifecycle",
  heading,
  highlightHeading,
  subheading,
  steps,
  qualityGates = [
    "Dedicated Scrum Master & Slack Access",
    "Continuous CI/CD Preview Environments",
    "Zero-Downtime Deployment SLA",
    "Comprehensive IP & Source Code Transfer",
  ],
}: ServiceProcessTimelineProps) {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = steps[activeStep] || steps[0];

  return (
    <section className="hr-srv-section-cool border-y border-slate-200/70">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-16" data-srv-reveal="">
          <div className="hr-srv-kicker-light">
            <Clock size={13} />
            <span>{badgeText}</span>
          </div>

          <h2 className="hr-srv-h2 text-slate-950">
            {heading}{" "}
            <span className="hr-srv-h2-cobalt">{highlightHeading}</span>
          </h2>

          <p className="hr-srv-lead mt-4 text-slate-600">{subheading}</p>
        </div>

        {/* Phase selector tabs */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3 mb-8"
          data-srv-stagger=""
        >
          {steps.map((item, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={idx}
                type="button"
                data-srv-card=""
                onClick={() => setActiveStep(idx)}
                className={`p-4 rounded-2xl text-left transition-colors duration-200 border flex flex-col justify-between ${
                  isSelected
                    ? "bg-black border-black text-white shadow-lg"
                    : "bg-white border-slate-200/80 text-slate-700 hover:border-[#3452ff]/45 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2.5 gap-1">
                  <span
                    className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      isSelected
                        ? "bg-[#3452ff] text-white"
                        : "bg-[#f0f2f6] text-slate-600"
                    }`}
                  >
                    PHASE {item.step}
                  </span>
                  <span
                    className={`text-[11px] font-medium truncate ${
                      isSelected ? "text-[#93c5fd]" : "text-slate-400"
                    }`}
                  >
                    {item.timeline}
                  </span>
                </div>
                <p
                  className={`text-xs sm:text-sm font-medium line-clamp-1 ${
                    isSelected ? "text-white" : "text-slate-900"
                  }`}
                >
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detailed Panel */}
        <div
          data-srv-reveal=""
          className="bg-white rounded-[26px] border border-slate-200/80 shadow-[0_24px_56px_-22px_rgba(15,23,42,0.12)] overflow-hidden p-6 sm:p-10 lg:p-12"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="text-3xl sm:text-4xl font-mono font-semibold text-[#3452ff]">
                    Phase {currentStep.step}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3452ff]/10 border border-[#3452ff]/25 text-[#2440eb] text-xs font-semibold">
                    <Clock size={12} />
                    {currentStep.timeline}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-medium text-slate-950 tracking-tight">
                  {currentStep.title}
                </h3>

                <p className="text-slate-600 text-base leading-relaxed">
                  {currentStep.desc}
                </p>

                {/* Toolchain Badges */}
                <div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2.5">
                    Toolchain &amp; Methodologies
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {currentStep.tools.map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-full bg-[#f0f2f6] border border-slate-200/70 text-xs font-medium text-slate-700"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-6 bg-[#f0f2f6] rounded-2xl p-6 sm:p-7 border border-slate-200/60 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                      <ShieldCheck size={15} className="text-[#3452ff]" />
                      Milestone Deliverables &amp; QA Gate
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white text-[#2440eb] border border-[#3452ff]/25">
                      Sign-off Required
                    </span>
                  </div>

                  <ul className="space-y-3.5 my-4">
                    {currentStep.deliverables.map((item, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-3">
                        <CheckCircle2
                          size={18}
                          className="text-[#3452ff] shrink-0 mt-0.5"
                        />
                        <span className="text-sm font-medium text-slate-800 leading-snug">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 font-medium">
                    Stage {activeStep + 1} of {steps.length} in project lifecycle
                  </div>
                  <button
                    type="button"
                    onClick={() => openEnquiryModal()}
                    className="hr-srv-btn-dark shrink-0"
                  >
                    <span>Request Custom Roadmap</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Quality Gates Strip */}
        <div
          data-srv-reveal=""
          className="mt-6 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {qualityGates.map((gate, gIdx) => (
              <div
                key={gIdx}
                className="flex items-center gap-2.5 text-xs font-medium text-slate-800"
              >
                <ShieldCheck size={16} className="text-[#3452ff] shrink-0" />
                <span>{gate}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
