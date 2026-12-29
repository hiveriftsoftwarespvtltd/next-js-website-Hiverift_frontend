"use client";

import React, { useState } from "react";
import {
  Check,
  Layers,
  ArrowRight,
  ShoppingCart,
  Zap,
  CreditCard
} from "lucide-react";

interface FeatureOption {
  id: string;
  name: string;
  tier: "essential" | "scale";
}

const availableFeatures: FeatureOption[] = [
  { id: "checkout", name: "1-Click Accelerated Checkout (Apple Pay, UPI, Cards)", tier: "essential" },
  { id: "speed", name: "Sub-Second Mobile PDP Speed & Core Web Vitals 100", tier: "essential" },
  { id: "recovery", name: "Automated WhatsApp & Email Abandoned Cart Recovery", tier: "essential" },
  { id: "multicurrency", name: "Multi-Currency & Automated Geo-Tax Calculation", tier: "scale" },
  { id: "erp", name: "Real-Time 3PL Logistics & ERP Inventory Sync", tier: "scale" },
  { id: "search", name: "AI Predictive Product Search & Dynamic Filters", tier: "scale" },
  { id: "subscription", name: "Recurring Billing & Subscription Engine", tier: "scale" },
  { id: "app", name: "Native Mobile Commerce App (iOS & Android)", tier: "scale" },
];

export function EcommerceScopeEstimator({
  onSelectScope,
}: {
  onSelectScope?: (summary: { type: string; features: string[]; estimatedDays: string; tech: string }) => void;
}) {
  const [selectedType, setSelectedType] = useState<string>("Shopify Plus Store");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "checkout",
    "speed",
    "recovery",
  ]);

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const isHeadless = selectedType === "Headless Next.js Commerce";
  const isMarketplace = selectedType === "B2B Wholesale Portal";
  const count = selectedFeatures.length;

  let timeline = "3 - 4 Weeks";
  let recommendedTech = "Shopify Plus, Liquid & Tailwind CSS";

  if (isHeadless) {
    timeline = count > 5 ? "6 - 8 Weeks" : "4 - 5 Weeks";
    recommendedTech = "Next.js 15 Commerce, Shopify Storefront API & Redis";
  } else if (isMarketplace) {
    timeline = count > 5 ? "8 - 10 Weeks" : "6 - 7 Weeks";
    recommendedTech = "Custom Laravel / Next.js, PostgreSQL & Stripe Connect";
  } else {
    timeline = count > 5 ? "4 - 5 Weeks" : "3 - 4 Weeks";
    recommendedTech = "Shopify Plus / WooCommerce Custom Theme";
  }

  const handleApplyToForm = () => {
    const featureNames = selectedFeatures.map(
      (id) => availableFeatures.find((f) => f.id === id)?.name || id
    );

    if (onSelectScope) {
      onSelectScope({
        type: selectedType,
        features: featureNames,
        estimatedDays: timeline,
        tech: recommendedTech,
      });
    }

    const el = document.getElementById("project-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hr-srv-section-cool border-b border-slate-200/70">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3" data-srv-reveal="">
          <div className="hr-srv-kicker-light">
            INTERACTIVE COMMERCE CONFIGURATOR
          </div>
          <h2 className="hr-srv-h2 text-slate-950">
            Configure Your{" "}
            <span className="hr-srv-h2-cobalt">eCommerce Storefront Architecture</span>
          </h2>
          <p className="hr-srv-lead text-slate-600">
            Choose your desired commerce platform and critical revenue capabilities to receive an instant technical recommendation.
          </p>
        </div>

        <div
          data-srv-reveal=""
          className="max-w-4xl mx-auto bg-white rounded-[26px] border border-slate-200/80 shadow-[0_24px_64px_-24px_rgba(15,23,42,0.12)] overflow-hidden"
        >
          <div className="p-5 sm:p-8 space-y-8">
            {/* Step 1: Select Platform */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-3">
                1. Select eCommerce Store Model
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  "Shopify Plus Store",
                  "Headless Next.js Commerce",
                  "WooCommerce Platform",
                  "B2B Wholesale Portal",
                ].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`p-3.5 rounded-2xl border text-xs font-semibold transition-colors text-center cursor-pointer ${
                      selectedType === type
                        ? "bg-black text-white border-black"
                        : "bg-[#f0f2f6] hover:bg-slate-200/70 border-slate-200/80 text-slate-700"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Select Features */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-3">
                2. Select Core Capabilities &amp; Revenue Funnels
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {availableFeatures.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <div
                      key={feat.id}
                      onClick={() => toggleFeature(feat.id)}
                      className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                        isChecked
                          ? "bg-[#f0f2f6] border-[#3452ff] text-slate-950"
                          : "bg-white border-slate-200/80 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0 pr-2">
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                            isChecked
                              ? "bg-[#3452ff] text-white"
                              : "border border-slate-300 bg-white"
                          }`}
                        >
                          {isChecked && <Check size={12} strokeWidth={3} />}
                        </div>
                        <span className="text-xs font-medium leading-snug">{feat.name}</span>
                      </div>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-white text-slate-500 border border-slate-200 shrink-0">
                        {feat.tier}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recommendation Output */}
            <div className="p-5 sm:p-6 rounded-2xl bg-black text-white border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-[11px] font-mono text-[#93c5fd] font-semibold uppercase tracking-wider flex items-center gap-1.5">
                  <Layers size={12} />
                  <span>Commerce Architecture Specification</span>
                </div>
                <div className="text-xs sm:text-sm font-medium text-white">
                  Estimated Delivery: <span className="text-[#ffc444] font-mono font-semibold">{timeline}</span>
                </div>
                <div className="text-[11px] sm:text-xs text-slate-400">
                  Recommended Stack: <span className="text-slate-200 font-mono">{recommendedTech}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleApplyToForm}
                className="hr-srv-btn-cobalt w-full sm:w-auto shrink-0"
              >
                <span>Pre-fill Project Scope</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
