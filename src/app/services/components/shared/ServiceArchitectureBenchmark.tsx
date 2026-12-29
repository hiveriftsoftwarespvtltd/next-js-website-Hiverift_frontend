"use client";

import React, { useState } from "react";
import { XCircle, CheckCircle2, Zap, ArrowRight } from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";

export interface ComparisonItem {
  title: string;
  legacy: {
    score: string;
    status: string;
    desc: string;
  };
  hiverift: {
    score: string;
    status: string;
    desc: string;
  };
}

export interface ServiceArchitectureBenchmarkProps {
  badgeText?: string;
  heading: string;
  highlightHeading: string;
  subheading: string;
  legacyLabel?: string;
  hiveriftLabel?: string;
  comparisons: ComparisonItem[];
  summaryBadges?: string[];
  ctaText?: string;
}

export function ServiceArchitectureBenchmark({
  badgeText = "Architecture Benchmark",
  heading,
  highlightHeading,
  subheading,
  legacyLabel = "Outdated / Traditional Agency Way",
  hiveriftLabel = "HiveRift Enterprise High-Performance Standard",
  comparisons,
  summaryBadges = [
    "Engineered for Speed",
    "Zero Technical Debt",
    "100% Source Code Ownership",
  ],
  ctaText = "Schedule an Architecture Audit",
}: ServiceArchitectureBenchmarkProps) {
  const [selectedMetric, setSelectedMetric] = useState<number>(0);
  const active = comparisons[selectedMetric] || comparisons[0];

  return (
    <section className="hr-srv-section-dark">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full opacity-35 blur-[130px]"
        style={{ background: "radial-gradient(circle, #3452ff 0%, transparent 70%)" }}
      />

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-16" data-srv-reveal="">
          <div className="hr-srv-kicker-dark">
            <Zap size={13} />
            <span>{badgeText}</span>
          </div>

          <h2 className="hr-srv-h2 text-white">
            {heading}{" "}
            <span className="hr-srv-h2-glow">{highlightHeading}</span>
          </h2>

          <p className="hr-srv-lead mt-4 text-slate-300/80">{subheading}</p>
        </div>

        {/* Comparison Surface */}
        <div
          data-srv-dark-clip=""
          className="p-5 sm:p-8 lg:p-10 rounded-[26px] bg-white/[0.03] border border-white/10"
        >
          <div className="grid lg:grid-cols-12 gap-7 items-start">
            {/* Selector column */}
            <div className="lg:col-span-4 flex lg:flex-col gap-2.5 overflow-x-auto pb-2 lg:pb-0">
              {comparisons.map((item, idx) => {
                const isActive = selectedMetric === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedMetric(idx)}
                    className={`text-left p-4 rounded-2xl w-full shrink-0 lg:shrink flex items-center justify-between border transition-colors duration-200 ${
                      isActive
                        ? "bg-[#3452ff]/20 border-[#3452ff]/60 text-white"
                        : "bg-white/[0.025] border-white/10 text-slate-300/75 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <div className="pr-3">
                      <span
                        className={`text-[11px] font-mono tracking-widest uppercase block mb-1 ${
                          isActive ? "text-[#93c5fd]" : "text-slate-400"
                        }`}
                      >
                        0{idx + 1} // Metric
                      </span>
                      <p className="text-sm sm:text-base font-medium line-clamp-1 text-white">
                        {item.title}
                      </p>
                    </div>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#3452ff] text-white"
                          : "bg-white/10 text-slate-400"
                      }`}
                    >
                      <ArrowRight size={14} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Side-by-side Comparison Cards */}
            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
              {/* Legacy */}
              <div className="p-6 sm:p-7 rounded-2xl bg-black/55 border border-rose-400/25 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-rose-300 uppercase tracking-wider flex items-center gap-1.5">
                      <XCircle size={15} />
                      {legacyLabel}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-rose-500/15 text-rose-200 border border-rose-500/25">
                      Legacy Risk
                    </span>
                  </div>

                  <div className="my-5">
                    <span className="text-2xl sm:text-3xl font-mono font-semibold text-rose-200 block">
                      {active.legacy.score}
                    </span>
                    <span className="text-xs text-rose-300/80 font-medium block mt-1.5">
                      {active.legacy.status}
                    </span>
                  </div>

                  <p className="text-slate-300/85 text-sm leading-relaxed">
                    {active.legacy.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-rose-300 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  <span>High long-term maintenance cost &amp; technical lock-in</span>
                </div>
              </div>

              {/* HiveRift Enterprise Standard */}
              <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-b from-[#0e1942] to-[#080d1f] border border-[#3452ff]/55 flex flex-col justify-between relative overflow-hidden">
                <div
                  className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-35 blur-2xl"
                  style={{ background: "#3452ff" }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-[#93c5fd] uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 size={15} />
                      {hiveriftLabel}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#3452ff]/25 text-[#c7d5ff] border border-[#3452ff]/50">
                      Optimal
                    </span>
                  </div>

                  <div className="my-5">
                    <span className="text-2xl sm:text-3xl font-mono font-semibold text-white block">
                      {active.hiverift.score}
                    </span>
                    <span className="text-xs text-[#93c5fd] font-medium block mt-1.5">
                      {active.hiverift.status}
                    </span>
                  </div>

                  <p className="text-slate-100/90 text-sm leading-relaxed">
                    {active.hiverift.desc}
                  </p>
                </div>

                <div className="relative z-10 mt-8 pt-4 border-t border-white/12 flex items-center gap-2 text-xs text-[#ffc444] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ffc444]" />
                  <span>Engineered for sub-second execution &amp; scale</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Summary Strip */}
          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex flex-wrap items-center gap-2.5">
              {summaryBadges.map((badge, bIdx) => (
                <div
                  key={bIdx}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/12 text-xs font-medium text-slate-200"
                >
                  <CheckCircle2 size={13} className="text-[#93c5fd] shrink-0" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className="hr-srv-btn-cobalt w-full sm:w-auto shrink-0"
            >
              <span>{ctaText}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
