"use client";

import React from "react";
import {
  XCircle,
  CheckCircle2,
  Zap,
  ShieldAlert,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  ShoppingCart,
  ArrowRight
} from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";

export function EcommerceArchitectureComparison() {
  const comparisons = [
    {
      title: "Mobile Catalog Speed & TTFB",
      legacy: {
        score: "3.8s - 5.5s",
        status: "High Bounce Rate (>58%)",
        desc: "Overloaded theme liquid scripts and unoptimized image libraries stall the critical rendering path on mobile 4G networks.",
      },
      hiverift: {
        score: "< 0.3s Instant",
        status: "Sub-Second Global Edge",
        desc: "Edge-rendered product catalogs with automated Modern WebP/AVIF compression and predictive instant page prefetching.",
      },
    },
    {
      title: "Checkout Flow & Cart Abandonment",
      legacy: {
        score: "72% - 78% Abandoned",
        status: "Multi-Step Friction",
        desc: "Clunky 4-step checkouts requiring tedious account creation and slow OTP redirects cause buyers to drop off before paying.",
      },
      hiverift: {
        score: "28% - 35% Only",
        status: "1-Click UPI & Express Checkout",
        desc: "Accelerated 1-tap checkout (Apple Pay, Google Pay, UPI, Cards) with automated WhatsApp cart recovery triggers.",
      },
    },
    {
      title: "High-Traffic Flash Sale Stability",
      legacy: {
        score: "Crashes at 2k Users",
        status: "Server 504 Gateway Timeouts",
        desc: "Shared hosting databases crash under surge traffic during festive sales, leading to lost revenue and customer frustration.",
      },
      hiverift: {
        score: "100k+ Concurrency",
        status: "Auto-Scaling Serverless Edge",
        desc: "Elastic cloud infrastructure with Redis edge caching designed to handle millions of transactions without a single drop.",
      },
    },
    {
      title: "ERP, Inventory & Omnichannel Sync",
      legacy: {
        score: "Manual / Delayed",
        status: "Overselling & Inventory Errors",
        desc: "Fragile third-party plugins lose synchronization with warehouse 3PLs, creating out-of-stock orders and customer complaints.",
      },
      hiverift: {
        score: "Real-Time Webhooks",
        status: "Automated 2-Way Sync",
        desc: "Direct integration with SAP, NetSuite, Shiprocket, and custom ERPs with real-time stock allocation webhooks.",
      },
    },
  ];

  return (
    <section className="hr-srv-section-cool border-b border-slate-200/70">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3" data-srv-reveal="">
          <div className="hr-srv-kicker-light">
            THE COMMERCE ADVANTAGE
          </div>
          <h2 className="hr-srv-h2 text-slate-950">
            Bloated Storefronts vs{" "}
            <span className="hr-srv-h2-cobalt">HiveRift Engineered Commerce</span>
          </h2>
          <p className="hr-srv-lead text-slate-600">
            Why high-growth D2C brands migrate from sluggish off-the-shelf templates to custom headless architectures.
          </p>
        </div>

        {/* Side-by-Side Comparison Container */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch max-w-5xl mx-auto" data-srv-stagger="">
          
          {/* Card 1: Traditional Bloated Store */}
          <div data-srv-card="" className="p-5 sm:p-7 lg:p-8 rounded-[26px] bg-white border border-rose-200/80 flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-slate-200/80 mb-5 sm:mb-6 gap-2">
                <div>
                  <span className="text-[11px] font-semibold text-rose-600 uppercase tracking-wider">
                    The Outdated Storefront
                  </span>
                  <h3 className="text-lg sm:text-xl font-medium text-slate-950 mt-0.5">
                    Bloated Theme + 30 Plugins
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                  <XCircle size={20} />
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {comparisons.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 sm:p-4 rounded-2xl bg-[#f8fafc] border border-rose-100"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1">
                      <span className="text-xs font-semibold text-slate-800">{item.title}</span>
                      <span className="text-[11px] sm:text-xs font-mono font-semibold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200/60">
                        {item.legacy.score}
                      </span>
                    </div>
                    <div className="text-[11px] font-semibold text-rose-700 mb-1 flex items-center gap-1">
                      <TrendingDown size={12} /> {item.legacy.status}
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {item.legacy.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/80 text-xs text-slate-500 flex items-center gap-2">
              <ShieldAlert size={14} className="text-rose-500 shrink-0" />
              <span>Result: Up to 50% of ad spend lost to checkout drop-offs and slow loading.</span>
            </div>
          </div>

          {/* Card 2: HiveRift Engineered Commerce */}
          <div data-srv-card="" className="p-5 sm:p-7 lg:p-8 rounded-[26px] bg-black text-white border border-white/15 shadow-2xl flex flex-col justify-between relative overflow-hidden">
            <div
              className="pointer-events-none absolute -top-14 -right-14 w-52 h-52 rounded-full opacity-35 blur-3xl"
              style={{ background: "#3452ff" }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-white/12 mb-5 sm:mb-6 gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold text-[#93c5fd] uppercase tracking-wider">
                      The Modern Architecture
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#3452ff] text-white font-semibold text-[9px] uppercase tracking-wider">
                      HIGH VELOCITY
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-medium text-white mt-0.5">
                    HiveRift Headless &amp; Shopify Plus
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#3452ff]/20 border border-[#3452ff]/40 text-[#93c5fd] flex items-center justify-center shrink-0">
                  <CheckCircle2 size={20} />
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {comparisons.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#3452ff]/50 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1">
                      <span className="text-xs font-semibold text-white">{item.title}</span>
                      <span className="text-[11px] sm:text-xs font-mono font-semibold text-[#c7d5ff] bg-[#3452ff]/25 px-2.5 py-0.5 rounded-full border border-[#3452ff]/40">
                        {item.hiverift.score}
                      </span>
                    </div>
                    <div className="text-[11px] font-semibold text-[#ffc444] mb-1 flex items-center gap-1">
                      <TrendingUp size={12} /> {item.hiverift.status}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {item.hiverift.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-6 pt-4 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="text-xs text-slate-300 font-medium flex items-center gap-2">
                <ShieldCheck size={16} className="text-[#93c5fd] shrink-0" />
                <span>Result: Highest average order value and instant flash sale scaling.</span>
              </div>
              <button
                type="button"
                onClick={() => openEnquiryModal("eCommerce Migration Audit")}
                className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#3452ff] hover:bg-[#2440eb] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                <span>Audit My Store</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
