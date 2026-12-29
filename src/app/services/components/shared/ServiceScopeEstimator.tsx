"use client";

import React, { useState } from "react";
import {
  Calculator,
  CheckCircle2,
  ArrowRight,
  Sliders,
  ShieldCheck,
} from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";

export interface EstimatorTierOption {
  id: string;
  label: string;
  desc: string;
  multiplier: number;
}

export interface EstimatorScaleOption {
  id: string;
  label: string;
  weeksAdd: number;
}

export interface EstimatorAddonOption {
  id: string;
  label: string;
  weeksAdd: number;
}

export interface ServiceScopeEstimatorProps {
  badgeText?: string;
  heading: string;
  highlightHeading: string;
  subheading: string;
  tierLabel?: string;
  tierOptions: EstimatorTierOption[];
  scaleLabel?: string;
  scaleOptions: EstimatorScaleOption[];
  addonsLabel?: string;
  addonOptions: EstimatorAddonOption[];
  baseWeeks?: number;
  basePriceUsd?: number;
  defaultCurrency?: "INR" | "USD";
  recommendedStack: string[];
}

export function ServiceScopeEstimator({
  badgeText = "Interactive Project Estimator",
  heading,
  highlightHeading,
  subheading,
  tierLabel = "Architecture Scope",
  tierOptions,
  scaleLabel = "Team & Capacity Level",
  scaleOptions,
  addonsLabel = "Enterprise Add-ons & Integrations",
  addonOptions,
  baseWeeks = 3,
  basePriceUsd = 2000,
  defaultCurrency = "USD",
  recommendedStack,
}: ServiceScopeEstimatorProps) {
  const [currency, setCurrency] = useState<"INR" | "USD">(defaultCurrency);
  const [selectedTier, setSelectedTier] = useState<string>(
    tierOptions[0]?.id || ""
  );
  const [selectedScale, setSelectedScale] = useState<string>(
    scaleOptions[0]?.id || ""
  );
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentTier =
    tierOptions.find((t) => t.id === selectedTier) || tierOptions[0];
  const currentScale =
    scaleOptions.find((s) => s.id === selectedScale) || scaleOptions[0];

  const totalWeeks = Math.max(
    2,
    Math.round(
      (baseWeeks +
        (currentScale?.weeksAdd || 0) +
        selectedAddons.length * 1.5) *
        (currentTier?.multiplier || 1)
    )
  );

  const estimatedBudgetUsd = Math.round(
    basePriceUsd *
      (currentTier?.multiplier || 1) *
      (1 + (currentScale?.weeksAdd || 0) * 0.15) +
      selectedAddons.length * 750
  );

  const handleUseInBrief = () => {
    const briefText = `Configured Scope: ${currentTier?.label} (${currentScale?.label}) with add-ons: ${
      selectedAddons.length > 0 ? selectedAddons.join(", ") : "Standard"
    }. Estimated ~${totalWeeks} weeks delivery.`;

    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("hr-prefill-brief", { detail: briefText })
      );
    }

    const formElement = document.getElementById("project-brief-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
      const textarea = formElement.querySelector(
        "textarea[name='message']"
      ) as HTMLTextAreaElement | null;
      if (textarea) {
        textarea.value = briefText;
      }
    } else {
      openEnquiryModal();
    }
  };

  return (
    <section className="hr-srv-section-white border-t border-slate-200/70">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        {/* Header */}
        <div
          className="max-w-3xl mx-auto text-center mb-14 lg:mb-16"
          data-srv-reveal=""
        >
          <div className="hr-srv-kicker-light">
            <Sliders size={13} />
            <span>{badgeText}</span>
          </div>

          <h2 className="hr-srv-h2 text-slate-950">
            {heading}{" "}
            <span className="hr-srv-h2-cobalt">{highlightHeading}</span>
          </h2>

          <p className="hr-srv-lead mt-4 text-slate-600">{subheading}</p>
        </div>

        {/* Interactive Estimator Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div
            data-srv-reveal=""
            className="lg:col-span-7 space-y-8 bg-[#f0f2f6] p-6 sm:p-8 rounded-[26px] border border-slate-200/70"
          >
            {/* 1. Architecture Scope Tier */}
            <div>
              <label className="text-xs font-semibold text-slate-800 uppercase tracking-wider block mb-3">
                1. {tierLabel}
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {tierOptions.map((opt) => {
                  const isActive = selectedTier === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedTier(opt.id)}
                      className={`p-4 rounded-2xl text-left border transition-colors duration-200 ${
                        isActive
                          ? "bg-white border-[#3452ff] ring-2 ring-[#3452ff]/15 text-slate-950"
                          : "bg-white/75 border-slate-200/80 text-slate-600 hover:bg-white hover:border-slate-300"
                      }`}
                    >
                      <div className="font-semibold text-sm text-slate-950 mb-1">
                        {opt.label}
                      </div>
                      <div className="text-xs text-slate-500 leading-relaxed">
                        {opt.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Scale / Capacity */}
            <div>
              <label className="text-xs font-semibold text-slate-800 uppercase tracking-wider block mb-3">
                2. {scaleLabel}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {scaleOptions.map((scale) => {
                  const isActive = selectedScale === scale.id;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      onClick={() => setSelectedScale(scale.id)}
                      className={`p-3 rounded-xl text-center border font-semibold text-xs transition-colors ${
                        isActive
                          ? "bg-black border-black text-white"
                          : "bg-white border-slate-200/80 text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      {scale.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Add-ons & Integrations */}
            <div>
              <label className="text-xs font-semibold text-slate-800 uppercase tracking-wider block mb-3">
                3. {addonsLabel}
              </label>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {addonOptions.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between text-xs font-medium transition-colors ${
                        isChecked
                          ? "bg-white border-[#3452ff] text-slate-950"
                          : "bg-white/80 border-slate-200/80 text-slate-700 hover:bg-white"
                      }`}
                    >
                      <span>{addon.label}</span>
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                          isChecked
                            ? "bg-[#3452ff] border-[#3452ff] text-white"
                            : "border-slate-300"
                        }`}
                      >
                        {isChecked && <CheckCircle2 size={12} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Results Summary Box */}
          <div
            data-srv-dark-clip=""
            className="lg:col-span-5 bg-gradient-to-b from-[#0a1026] to-[#000000] text-white p-7 sm:p-9 rounded-[26px] border border-white/15 shadow-2xl relative overflow-hidden"
          >
            <div
              className="pointer-events-none absolute -top-12 -right-12 w-52 h-52 rounded-full opacity-35 blur-3xl"
              style={{ background: "#3452ff" }}
            />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-xs font-semibold text-[#93c5fd] uppercase tracking-wider flex items-center gap-1.5">
                  <Calculator size={14} />
                  Calculated Estimate
                </span>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#3452ff]/20 text-[#c7d5ff] border border-[#3452ff]/40">
                  Fixed-Price SLA
                </span>
              </div>

              {/* Delivery Timeline Projection */}
              <div className="bg-white/[0.04] rounded-2xl p-5 border border-white/10">
                <span className="text-xs text-slate-400 uppercase font-semibold tracking-wider block mb-1">
                  Estimated Delivery Sprint
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-mono font-semibold text-white">
                    ~{totalWeeks}
                  </span>
                  <span className="text-sm font-medium text-[#93c5fd]">
                    Weeks to Production
                  </span>
                </div>
                <div className="mt-2 text-xs text-slate-400">
                  Includes full discovery, architecture, QA validation, and post-launch hypercare.
                </div>
              </div>

              {/* Budget Range Guidance */}
              <div className="bg-white/[0.04] rounded-2xl p-5 border border-white/10">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-400 uppercase font-semibold tracking-wider">
                    Indicative Project Investment
                  </span>
                  <div className="flex items-center bg-black p-0.5 rounded-full border border-white/15 text-[10px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setCurrency("INR")}
                      className={`px-2.5 py-0.5 rounded-full transition-colors ${
                        currency === "INR"
                          ? "bg-[#3452ff] text-white"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      ₹ INR
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrency("USD")}
                      className={`px-2.5 py-0.5 rounded-full transition-colors ${
                        currency === "USD"
                          ? "bg-[#3452ff] text-white"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      $ USD
                    </button>
                  </div>
                </div>

                {currency === "INR" ? (
                  <div>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-2xl sm:text-3xl font-mono font-semibold text-white">
                        ₹
                        {(
                          Math.round((estimatedBudgetUsd * 83 * 0.9) / 10000) *
                          10000
                        ).toLocaleString("en-IN")}{" "}
                        - ₹
                        {(
                          Math.round((estimatedBudgetUsd * 83 * 1.25) / 10000) *
                          10000
                        ).toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">
                        INR
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-slate-400">
                      (Approx. ${(estimatedBudgetUsd * 0.9).toLocaleString()} - $
                      {(estimatedBudgetUsd * 1.25).toLocaleString()} USD equivalent)
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-2xl sm:text-3xl font-mono font-semibold text-white">
                        ${(estimatedBudgetUsd * 0.9).toLocaleString()} - $
                        {(estimatedBudgetUsd * 1.25).toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">
                        USD
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-slate-400">
                      (Or ₹
                      {(
                        Math.round((estimatedBudgetUsd * 83) / 10000) * 10000
                      ).toLocaleString("en-IN")}
                      + INR equivalent)
                    </div>
                  </div>
                )}
              </div>

              {/* Recommended Stack */}
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                  Engineered Tech Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {recommendedStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-full bg-white/[0.06] text-[11px] font-mono text-[#c7d5ff] border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <button
                  type="button"
                  onClick={handleUseInBrief}
                  className="hr-srv-btn-cobalt w-full"
                >
                  <span>Lock In Scope &amp; Request Detailed Proposal</span>
                  <ArrowRight size={16} />
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                  <ShieldCheck size={14} className="text-[#93c5fd]" />
                  <span>
                    No obligation &bull; 1 business day response &bull; NDA protected
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
