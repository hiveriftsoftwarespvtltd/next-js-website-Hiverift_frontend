"use client";

import React, { useState, useEffect } from "react";
import { Check, ShieldCheck, ArrowRight, Zap, ShoppingBag } from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";

const terminalLogs = [
  { text: "$ npx hiverift-commerce deploy --target=headless-store", color: "text-slate-300" },
  { text: "✔ Hydrating Shopify Plus Storefront GraphQL Schema... [READY]", color: "text-[#93c5fd]" },
  { text: "✔ Pre-rendering 12,450 product PDPs to Cloudflare Edge... [0.24s]", color: "text-[#c7d5ff]" },
  { text: "✔ Activating Stripe & Razorpay 1-Click UPI webhooks... [VERIFIED]", color: "text-sky-300" },
  { text: "✔ Syncing multi-location 3PL warehouses with Shiprocket... [CONNECTED]", color: "text-sky-300" },
  { text: "✔ Warming Redis cart cache with 100k+ session capacity... [ACTIVE]", color: "text-[#93c5fd]" },
  { text: "Store preview ready: https://store.brand.com (Checkout configured)", color: "text-white font-semibold" },
  { text: "Payment flow: PCI-DSS Level 1 | Secure checkout configured", color: "text-[#ffc444]" },
];

export function EcommerceLiveTerminal() {
  const [visibleLines, setVisibleLines] = useState<number>(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleLines((prev) => (prev < terminalLogs.length ? prev + 1 : 3));
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hr-srv-section-white border-b border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div
          data-srv-dark-clip=""
          className="bg-black rounded-[26px] p-5 sm:p-8 lg:p-12 text-white relative overflow-hidden shadow-2xl border border-white/10"
        >
          <div
            className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full opacity-35 blur-3xl"
            style={{ background: "#3452ff" }}
          />

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Column */}
            <div className="lg:col-span-6 space-y-5">
              <div className="hr-srv-kicker-dark mb-0">
                CUSTOM HEADLESS ENGINEERING
              </div>

              <h2 className="hr-srv-h2 text-white">
                When Your Store Outgrows{" "}
                <span className="hr-srv-h2-glow">Generic Template Builders</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Standard themes force your brand into rigid templates, slow down with every app plugin installed, and take a punitive percentage cut of your transaction volume.
              </p>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                We decouple your frontend with Next.js Commerce while using Shopify Plus or custom Laravel for the backend. The result: lightning-fast page transitions, infinite UI customization, and smooth omnichannel ERP integration.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-[#3452ff]/25 text-[#93c5fd] flex items-center justify-center shrink-0">
                    <Check size={12} />
                  </div>
                  <span>100% Bespoke Code Ownership</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-[#3452ff]/25 text-[#93c5fd] flex items-center justify-center shrink-0">
                    <Check size={12} />
                  </div>
                  <span>Zero Theme Plugin Bloat</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-[#3452ff]/25 text-[#93c5fd] flex items-center justify-center shrink-0">
                    <Check size={12} />
                  </div>
                  <span>Direct ERP &amp; 3PL Logistics API</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-[#3452ff]/25 text-[#93c5fd] flex items-center justify-center shrink-0">
                    <Check size={12} />
                  </div>
                  <span>Flash-Sale 100k Concurrency</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openEnquiryModal("Headless Commerce Consultation")}
                  className="hr-srv-btn-cobalt w-full sm:w-auto"
                >
                  <span>Discuss Headless Commerce</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Right Column: Animated Terminal */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#070b14] border border-white/15 shadow-2xl overflow-hidden font-mono text-xs">
                <div className="px-4 py-3 bg-black/70 border-b border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ffc444]/85 inline-block shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3452ff] inline-block shrink-0" />
                    <span className="text-[11px] text-slate-400 ml-1.5 truncate">bash - commerce-edge-sync</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#93c5fd] bg-[#3452ff]/15 px-2.5 py-0.5 rounded-full border border-[#3452ff]/35 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3452ff] animate-pulse" />
                    <span>EDGE ACTIVE</span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 space-y-2.5 min-h-[240px] bg-[#070b14] overflow-hidden">
                  {terminalLogs.slice(0, visibleLines).map((log, index) => (
                    <div
                      key={index}
                      className={`leading-relaxed text-[11px] sm:text-xs break-words ${log.color}`}
                    >
                      {log.text}
                    </div>
                  ))}
                  <div className="inline-flex items-center gap-1 text-[#93c5fd]">
                    <span>&#10140;</span>
                    <span className="w-2 h-4 bg-[#3452ff] animate-pulse inline-block" />
                  </div>
                </div>

                <div className="px-4 py-2.5 bg-black/80 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={13} className="text-[#93c5fd]" />
                    <span>PCI-DSS Level 1 Verified</span>
                  </div>
                  <div className="font-mono text-[#ffc444] text-[10px]">
                    CHECKOUT: 24ms
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
