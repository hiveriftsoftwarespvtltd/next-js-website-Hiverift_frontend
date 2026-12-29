"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, type LucideIcon } from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";

export interface ServiceCapabilityFeature {
  icon: LucideIcon;
  title: string;
  desc: string;
  deliverable: string;
  points: string[];
}

export interface ServiceCapabilitiesGridProps {
  id?: string;
  badgeText: string;
  heading: string;
  highlightHeading: string;
  subheading: string;
  features: ServiceCapabilityFeature[];
  indexPrefix?: string;
  cardCtaLabel?: string;
}

export function ServiceCapabilitiesGrid({
  id = "capabilities",
  badgeText,
  heading,
  highlightHeading,
  subheading,
  features,
  indexPrefix = "DISCIPLINE",
  cardCtaLabel = "Consult Architect",
}: ServiceCapabilitiesGridProps) {
  return (
    <section id={id} className="hr-srv-section-white">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-16" data-srv-reveal="">
          <div className="hr-srv-kicker-light">
            <Layers size={13} />
            <span>{badgeText}</span>
          </div>

          <h2 className="hr-srv-h2 text-slate-950">
            {heading}{" "}
            <span className="hr-srv-h2-cobalt">{highlightHeading}</span>
          </h2>

          <p className="hr-srv-lead mt-4 text-slate-600">{subheading}</p>
        </div>

        {/* Bento Feature Cards */}
        <div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
          data-srv-stagger=""
        >
          {features.map((feat, idx) => (
            <div
              key={idx}
              data-srv-card=""
              className="hr-srv-card p-7 sm:p-8 flex flex-col justify-between group"
            >
              <div>
                <div className="hr-srv-icon-box mb-6">
                  <feat.icon size={23} />
                </div>

                <h3 className="text-xl font-medium text-slate-950 tracking-tight mb-3 group-hover:text-[#3452ff] transition-colors">
                  {feat.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-5">
                  {feat.desc}
                </p>

                <div className="p-3.5 rounded-xl bg-[#f0f2f6] border border-slate-200/70 text-xs font-semibold text-slate-900 mb-5 flex items-center gap-2">
                  <ShieldCheck size={14} className="text-[#3452ff] shrink-0" />
                  <span>{feat.deliverable}</span>
                </div>

                <ul className="space-y-2.5">
                  {feat.points.map((pt, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-2.5 text-xs text-slate-700 font-medium"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-[#3452ff] shrink-0 mt-0.5"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-mono font-semibold text-slate-400 tracking-wider">
                  {indexPrefix} 0{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => openEnquiryModal()}
                  className="text-xs font-semibold text-[#3452ff] hover:text-[#2440eb] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>{cardCtaLabel}</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
