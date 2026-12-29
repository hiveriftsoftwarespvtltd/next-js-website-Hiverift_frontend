"use client";

import React, { useState, useEffect } from "react";
import { Terminal, Copy, Check, Zap, Activity } from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";

export interface TerminalLog {
  text: string;
  type: "cmd" | "info" | "success" | "warning" | "cyan";
  tag?: string;
}

export interface TerminalSpec {
  label: string;
  val: string;
  status: string;
}

export interface ServiceLiveTerminalProps {
  badgeText?: string;
  heading: string;
  highlightHeading: string;
  subheading: string;
  terminalTitle: string;
  branchInfo?: string;
  logs: TerminalLog[];
  specs: TerminalSpec[];
  ctaText?: string;
}

export function ServiceLiveTerminal({
  badgeText = "Live Edge Stream",
  heading,
  highlightHeading,
  subheading,
  terminalTitle,
  branchInfo = "production (fastlane)",
  logs,
  specs,
  ctaText = "Deploy Enterprise Architecture",
}: ServiceLiveTerminalProps) {
  const [copied, setCopied] = useState(false);
  const [visibleCount, setVisibleCount] = useState(logs.length);

  useEffect(() => {
    setVisibleCount(0);
    const interval = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev < logs.length) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 260);
    return () => clearInterval(interval);
  }, [logs]);

  const handleCopy = () => {
    const rawText = logs.map((l) => l.text).join("\n");
    navigator.clipboard?.writeText(rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="hr-srv-section-dark border-t border-white/10">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[340px] rounded-full opacity-30 blur-[140px]"
        style={{ background: "radial-gradient(circle, #3452ff 0%, transparent 72%)" }}
      />

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14" data-srv-reveal="">
          <div className="hr-srv-kicker-dark">
            <Activity size={13} />
            <span>{badgeText}</span>
          </div>

          <h2 className="hr-srv-h2 text-white">
            {heading}{" "}
            <span className="hr-srv-h2-glow">{highlightHeading}</span>
          </h2>

          <p className="hr-srv-lead mt-4 text-slate-300/80">{subheading}</p>
        </div>

        {/* Terminal Window */}
        <div
          data-srv-dark-clip=""
          className="max-w-4xl mx-auto rounded-[24px] bg-[#0b0f1b] border border-white/15 shadow-2xl overflow-hidden font-mono text-xs sm:text-sm"
        >
          {/* Title Bar */}
          <div className="px-4 py-3.5 bg-black/70 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/85" />
              <div className="w-3 h-3 rounded-full bg-[#ffc444]/85" />
              <div className="w-3 h-3 rounded-full bg-[#3452ff]" />
              <span className="ml-3 text-slate-300 text-[11px] sm:text-xs font-medium flex items-center gap-1.5">
                <Terminal size={13} className="text-[#93c5fd]" />
                {terminalTitle}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block text-[11px] text-slate-400">
                branch: <strong className="text-slate-200">{branchInfo}</strong>
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="px-2.5 py-1 rounded-full hover:bg-white/10 text-slate-300 transition-colors flex items-center gap-1.5 text-[11px] border border-white/10"
                title="Copy Terminal Logs"
              >
                {copied ? (
                  <Check size={12} className="text-[#93c5fd]" />
                ) : (
                  <Copy size={12} />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          {/* Logs Area */}
          <div className="p-5 sm:p-7 space-y-2.5 min-h-[290px] overflow-x-auto text-slate-300">
            {logs.slice(0, visibleCount).map((log, index) => {
              let colorClass = "text-slate-300";
              if (log.type === "cmd") colorClass = "text-[#93c5fd] font-semibold";
              else if (log.type === "success")
                colorClass = "text-[#c7d5ff] font-medium";
              else if (log.type === "warning") colorClass = "text-[#ffc444]";
              else if (log.type === "cyan") colorClass = "text-sky-300";

              return (
                <div
                  key={index}
                  className="flex items-start gap-2.5 leading-relaxed"
                >
                  <span className="text-slate-600 select-none text-[11px] shrink-0 mt-0.5">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {log.tag && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/5 text-slate-300 shrink-0 border border-white/10">
                      {log.tag}
                    </span>
                  )}
                  <span className={`${colorClass} break-all sm:break-normal`}>
                    {log.type === "cmd" && (
                      <span className="text-[#3452ff] select-none mr-1.5">$</span>
                    )}
                    {log.text}
                  </span>
                </div>
              );
            })}

            {visibleCount < logs.length && (
              <div className="flex items-center gap-2 text-slate-400 italic pt-2">
                <span className="w-1.5 h-3.5 bg-[#3452ff] animate-pulse" />
                <span>Executing automated pipelines...</span>
              </div>
            )}
          </div>

          {/* Bottom Live Specs Bar */}
          <div className="px-5 py-4 bg-black/75 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {specs.map((spec, sIdx) => (
              <div key={sIdx} className="flex flex-col">
                <span className="text-slate-400 text-[10px] uppercase font-semibold tracking-wider">
                  {spec.label}
                </span>
                <span className="font-semibold text-white mt-0.5">
                  {spec.val}
                </span>
                <span className="text-[10px] text-[#93c5fd] flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3452ff]" />
                  {spec.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Strip */}
        <div className="mt-9 text-center" data-srv-reveal="">
          <button
            type="button"
            onClick={() => openEnquiryModal()}
            className="hr-srv-btn-cobalt"
          >
            <Zap size={15} />
            <span>{ctaText}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
