"use client";

import React, { useState, useEffect } from "react";
import { Terminal, Check, ShieldCheck, Zap, Database, ArrowRight } from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";

const terminalLogs = [
  { text: "$ npx hiverift-engine deploy --env=production", color: "text-slate-300" },
  { text: "✔ Validating TypeScript AST & Next.js 15 schemas... [100% PASS]", color: "text-[#93c5fd]" },
  { text: "✔ Compiling edge microservices & Server Actions... [DONE in 180ms]", color: "text-[#c7d5ff]" },
  { text: "✔ Encrypting customer data channels with AES-256 GCM... [SECURE]", color: "text-sky-300" },
  { text: "✔ Establishing multi-region PostgreSQL read-replicas... [CONNECTED]", color: "text-sky-300" },
  { text: "✔ Purging Cloudflare CDN cache across 320 edge nodes... [INSTANT]", color: "text-[#93c5fd]" },
  { text: "Platform deployment preview: https://app.company.com", color: "text-white font-semibold" },
  { text: "Health checks passed | Error monitoring enabled | Uptime monitoring configured", color: "text-[#ffc444]" },
];

export function CustomWebTerminal() {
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
          {/* Subtle Ambient Glow */}
          <div
            className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full opacity-35 blur-3xl"
            style={{ background: "#3452ff" }}
          />

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Column: Value Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="hr-srv-kicker-dark mb-0">
                CUSTOM WEB PLATFORM ENGINEERING
              </div>

              <h2 className="hr-srv-h2 text-white">
                When Your Business Needs More Than a{" "}
                <span className="hr-srv-h2-glow">Standard Website</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Off-the-shelf templates and drag-and-drop site builders hit a ceiling when your business requires bespoke database architectures, client portals, custom booking flows, and multi-system integrations.
              </p>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                We engineer scalable web applications with tailored role-based access control (RBAC), automated payment pipelines, automated WhatsApp customer notifications, and resilient cloud backends that grow with your company.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-[#3452ff]/25 text-[#93c5fd] flex items-center justify-center shrink-0">
                    <Check size={12} />
                  </div>
                  <span>100% Code Ownership</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-[#3452ff]/25 text-[#93c5fd] flex items-center justify-center shrink-0">
                    <Check size={12} />
                  </div>
                  <span>Zero Vendor Lock-in</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-[#3452ff]/25 text-[#93c5fd] flex items-center justify-center shrink-0">
                    <Check size={12} />
                  </div>
                  <span>Direct REST &amp; GraphQL APIs</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-[#3452ff]/25 text-[#93c5fd] flex items-center justify-center shrink-0">
                    <Check size={12} />
                  </div>
                  <span>Enterprise SLA Support</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openEnquiryModal("Custom Web App Scoping")}
                  className="hr-srv-btn-cobalt w-full sm:w-auto"
                >
                  <span>Discuss Custom Solution</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Right Column: High-Tech Animated Terminal */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#070b14] border border-white/15 shadow-2xl overflow-hidden font-mono text-xs">
                {/* Terminal Header */}
                <div className="px-4 py-3 bg-black/70 border-b border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ffc444]/85 inline-block shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3452ff] inline-block shrink-0" />
                    <span className="text-[11px] text-slate-400 ml-1.5 truncate">bash - hiverift-deploy-runner</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#93c5fd] bg-[#3452ff]/15 px-2.5 py-0.5 rounded-full border border-[#3452ff]/35 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3452ff] animate-pulse" />
                    <span>EDGE RUNNING</span>
                  </div>
                </div>

                {/* Terminal Log Output */}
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

                {/* Terminal Footer Bar */}
                <div className="px-4 py-2.5 bg-black/80 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={13} className="text-[#93c5fd]" />
                    <span>OWASP Top 10 Verified</span>
                  </div>
                  <div className="font-mono text-[#ffc444] text-[10px]">
                    LATENCY: 18ms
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
