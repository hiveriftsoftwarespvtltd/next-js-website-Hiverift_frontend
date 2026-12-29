"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  BellRing,
  Bot,
  Check,
  Database,
  Filter,
  Globe,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { WaveButton } from "./WaveButton";
import { prefillProposalScope } from "./HomeEnquirySection";

interface WorkflowNode {
  step: string;
  label: string;
  sublabel: string;
  tag: string;
  icon: LucideIcon;
  accentBg: string;
  accentText: string;
  eventSummary: string;
  sampleFields: { key: string; value: string }[];
}

const N8N_NODES: WorkflowNode[] = [
  {
    step: "01",
    label: "Website Visitor",
    sublabel: "Webhook Trigger",
    tag: "Entry Touchpoint",
    icon: Globe,
    accentBg: "bg-sky-500/15 border-sky-400/35",
    accentText: "text-sky-300",
    eventSummary:
      "Visitor explores a website or eCommerce page and initiates an enquiry or assistant chat.",
    sampleFields: [
      { key: "source", value: "hiverift.com / web" },
      { key: "trigger", value: "chat_or_form_open" },
    ],
  },
  {
    step: "02",
    label: "AI Chatbot",
    sublabel: "RAG Knowledge Node",
    tag: "Conversational AI",
    icon: Bot,
    accentBg: "bg-[#3452ff]/20 border-[#6382ff]/45",
    accentText: "text-[#93c5fd]",
    eventSummary:
      "RAG assistant answers service, pricing, or catalog questions grounded in approved company documents.",
    sampleFields: [
      { key: "retrieval", value: "enterprise_rag_index" },
      { key: "handoff", value: "human_escalation_ready" },
    ],
  },
  {
    step: "03",
    label: "Lead Qualification",
    sublabel: "AI Structured Parser",
    tag: "Structured Capture",
    icon: Filter,
    accentBg: "bg-violet-500/15 border-violet-400/35",
    accentText: "text-violet-300",
    eventSummary:
      "Extracts structured intent, service category, company details, and contact information.",
    sampleFields: [
      { key: "intent", value: "erp_or_ai_automation" },
      { key: "status", value: "qualified_enquiry" },
    ],
  },
  {
    step: "04",
    label: "CRM Entry",
    sublabel: "Upsert Contact & Deal",
    tag: "CRM Sync",
    icon: Database,
    accentBg: "bg-indigo-500/20 border-indigo-400/40",
    accentText: "text-indigo-300",
    eventSummary:
      "Logs or updates the contact, company, and opportunity stage directly in your CRM.",
    sampleFields: [
      { key: "action", value: "crm.contacts.upsert" },
      { key: "stage", value: "new_qualified_lead" },
    ],
  },
  {
    step: "05",
    label: "n8n Automation",
    sublabel: "IF / Switch Router",
    tag: "n8n Orchestration",
    icon: Workflow,
    accentBg: "bg-[#ffc444]/18 border-[#ffc444]/45",
    accentText: "text-[#ffc444]",
    eventSummary:
      "Self-hosted n8n workflow validates payload rules, assigns the right owner, and branches actions.",
    sampleFields: [
      { key: "engine", value: "self_hosted_n8n" },
      { key: "branches", value: "whatsapp + sales + bi" },
    ],
  },
  {
    step: "06",
    label: "WhatsApp Follow-up",
    sublabel: "WhatsApp Business API",
    tag: "WhatsApp API",
    icon: MessageCircle,
    accentBg: "bg-emerald-500/15 border-emerald-400/35",
    accentText: "text-emerald-300",
    eventSummary:
      "Sends an approved opt-in WhatsApp confirmation with next steps or a calendar booking link.",
    sampleFields: [
      { key: "channel", value: "whatsapp_cloud_api" },
      { key: "template", value: "enquiry_ack_v1" },
    ],
  },
  {
    step: "07",
    label: "Sales Team Alert",
    sublabel: "Slack / Email Notify",
    tag: "Team Alert",
    icon: BellRing,
    accentBg: "bg-rose-500/15 border-rose-400/35",
    accentText: "text-rose-300",
    eventSummary:
      "Notifies the assigned sales engineer with a concise summary so follow-up happens fast.",
    sampleFields: [
      { key: "notify", value: "slack_sales + email" },
      { key: "owner", value: "assigned_by_region" },
    ],
  },
  {
    step: "08",
    label: "Management Report",
    sublabel: "Scheduled BI Sync",
    tag: "Executive Visibility",
    icon: BarChart3,
    accentBg: "bg-cyan-500/15 border-cyan-400/35",
    accentText: "text-cyan-300",
    eventSummary:
      "Updates lead source attribution, response tracking, and pipeline summaries on schedule.",
    sampleFields: [
      { key: "output", value: "weekly_pipeline_digest" },
      { key: "mode", value: "configurable_per_client" },
    ],
  },
];

// Normalized 1000x340 coordinate system for the 2-row 4-column desktop n8n canvas
// Row 1 centers: y = 84; Row 2 centers: y = 256
// Column centers (4 cols): x = 125, 375, 625, 875; node half-width ≈ 96
const WIRE_PATHS = [
  // 01 -> 02
  "M 222 84 C 252 84, 248 84, 278 84",
  // 02 -> 03
  "M 472 84 C 502 84, 498 84, 528 84",
  // 03 -> 04
  "M 722 84 C 752 84, 748 84, 778 84",
  // 04 -> 05 (smooth n8n S-curve from Row 1 right down to Row 2 left)
  "M 972 84 C 995 84, 995 170, 500 170 C 5 170, 5 256, 28 256",
  // 05 -> 06
  "M 222 256 C 252 256, 248 256, 278 256",
  // 06 -> 07
  "M 472 256 C 502 256, 498 256, 528 256",
  // 07 -> 08
  "M 722 256 C 752 256, 748 256, 778 256",
];

const STEP_INTERVAL_MS = 2100;

export function N8nWorkflowCanvas() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const current = N8N_NODES[activeStep];

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % N8N_NODES.length);
    }, STEP_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [isPaused]);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="rounded-[24px] bg-[#07090f] text-white p-6 sm:p-9 lg:p-11 border border-white/10 relative overflow-hidden"
    >
      {/* Header Row */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
        <div className="max-w-3xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#3452ff]/25 border border-[#6382ff]/35 text-[#c7d5ff] text-xs font-semibold uppercase tracking-[0.12em] mb-3">
            Connected Business Workflow Example
          </span>
          <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-medium tracking-[-0.025em] leading-tight text-white mb-2">
            How Websites, AI Chatbots, CRM &amp; n8n Work Together
          </h3>
          <p className="text-sm sm:text-[15.5px] text-white/75 leading-relaxed m-0">
            Interactive n8n-style node canvas showing how a website enquiry
            flows through AI qualification, CRM sync, WhatsApp follow-up, and
            management reporting.
          </p>
        </div>

        <div
          className="shrink-0"
          onClick={() =>
            prefillProposalScope([
              "n8n & WhatsApp Automation",
              "AI Agents & RAG",
            ])
          }
        >
          <WaveButton
            label="Scope Your Workflow"
            href="#project-enquiry"
            variant="cobalt"
          />
        </div>
      </div>

      {/* Authentic n8n-Style Automation Screen Frame */}
      <div className="relative z-10 rounded-[20px] border border-white/12 bg-[#0b0f19] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
        {/* Top n8n Canvas Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#0f1422] border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#ffc444]/15 border border-[#ffc444]/35 text-[#ffc444] text-[11px] font-mono font-semibold">
              <Workflow size={12} />
              <span>n8n</span>
            </span>
            <span className="text-xs sm:text-[13px] font-medium text-white/90">
              lead-to-whatsapp-crm-pipeline.json
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10.5px] font-mono text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Active</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-white/55 mr-1">
              Node {current.step} / 08
            </span>
            <button
              type="button"
              onClick={() => setActiveStep(0)}
              aria-label="Restart workflow simulation"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[11px] font-medium text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw size={12} />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused ? "Play workflow simulation" : "Pause workflow simulation"
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3452ff] hover:bg-[#2440e8] text-[11px] font-semibold text-white transition-colors cursor-pointer"
            >
              {isPaused ? <Play size={12} /> : <Pause size={12} />}
              <span>{isPaused ? "Execute Flow" : "Running"}</span>
            </button>
          </div>
        </div>

        {/* Dotted n8n Node Graph Canvas */}
        <div
          className="relative px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.13) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        >
          {/* Desktop Curved Bézier SVG Wire Overlay */}
          <svg
            viewBox="0 0 1000 340"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-x-8 inset-y-8 w-[calc(100%-64px)] h-[calc(100%-64px)] z-0"
          >
            {WIRE_PATHS.map((d, wireIdx) => {
              const isCompletedWire = wireIdx < activeStep;
              const isCurrentWire = wireIdx === activeStep - 1;
              return (
                <g key={wireIdx}>
                  {/* Base subtle wire */}
                  <path
                    d={d}
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth={2}
                    strokeLinecap="round"
                  />
                  {/* Active / Completed highlighted wire */}
                  {isCompletedWire && (
                    <path
                      d={d}
                      fill="none"
                      stroke={isCurrentWire ? "#6382ff" : "rgba(52,82,255,0.6)"}
                      strokeWidth={isCurrentWire ? 2.75 : 2}
                      strokeLinecap="round"
                    />
                  )}
                  {/* Traveling animated packet dot on the active wire */}
                  {isCurrentWire && (
                    <circle r="4.5" fill="#ffc444">
                      <animateMotion
                        dur="1.1s"
                        repeatCount="indefinite"
                        path={d}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* 2-Row × 4-Col n8n Node Grid */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-x-10 lg:gap-y-12">
            {N8N_NODES.map((node, idx) => {
              const Icon = node.icon;
              const isActive = idx === activeStep;
              const isPassed = idx < activeStep;

              return (
                <button
                  key={node.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  aria-pressed={isActive}
                  className={`group relative text-left rounded-2xl p-4 transition-all duration-300 cursor-pointer border backdrop-blur-sm ${
                    isActive
                      ? "bg-[#131b30] border-[#6382ff] shadow-[0_0_0_1px_rgba(99,130,255,0.4),0_14px_34px_-10px_rgba(52,82,255,0.6)] -translate-y-0.5"
                      : isPassed
                        ? "bg-[#101625]/95 border-[#3452ff]/45 hover:border-[#6382ff]"
                        : "bg-[#0f1422]/95 border-white/12 hover:border-white/30"
                  }`}
                >
                  {/* Left Input Port Handle (n8n style) */}
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className={`hidden lg:block absolute -left-[6px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 transition-colors ${
                        isActive || isPassed
                          ? "bg-[#3452ff] border-[#93c5fd]"
                          : "bg-[#0b0f19] border-white/35"
                      }`}
                    />
                  )}

                  {/* Right Output Port Handle (n8n style) */}
                  {idx < N8N_NODES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`hidden lg:block absolute -right-[6px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 transition-colors ${
                        isPassed
                          ? "bg-[#3452ff] border-[#93c5fd]"
                          : isActive
                            ? "bg-[#ffc444] border-white"
                            : "bg-[#0b0f19] border-white/35"
                      }`}
                    />
                  )}

                  {/* Node Top Row: Square Icon Tile + Execution Status */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isActive ? "scale-105" : ""
                      } ${node.accentBg} ${node.accentText}`}
                    >
                      <Icon size={18} />
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono text-white/50">
                        #{node.step}
                      </span>
                      {isPassed ? (
                        <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center">
                          <Check size={11} strokeWidth={2.5} />
                        </span>
                      ) : isActive ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#3452ff] text-white text-[10px] font-mono font-semibold">
                          Active
                        </span>
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-white/20" />
                      )}
                    </div>
                  </div>

                  {/* Node Title & n8n Sub-type */}
                  <div className="text-[15px] font-medium text-white leading-snug">
                    {node.label}
                  </div>
                  <div className="text-[11.5px] font-mono text-white/55 mt-0.5">
                    {node.sublabel}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Node Execution Output / Payload Bar */}
        <div className="px-4 sm:px-6 py-4 bg-[#0f1422] border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#3452ff]/25 border border-[#6382ff]/40 text-[#c7d5ff] text-[11px] font-mono font-semibold shrink-0">
              {current.step} · {current.tag}
            </span>
            <p className="text-xs sm:text-[13.5px] text-white/85 m-0 leading-relaxed">
              <strong className="text-white">{current.label}:</strong>{" "}
              {current.eventSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {current.sampleFields.map((field) => (
              <span
                key={field.key}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/45 border border-white/10 text-[11px] font-mono"
              >
                <span className="text-white/45">{field.key}:</span>
                <span className="text-[#93c5fd]">{field.value}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Configurable Solution Note */}
      <p className="relative z-10 mt-5 text-xs sm:text-[13px] text-white/60 m-0 leading-relaxed">
        <strong className="text-white/85">Example workflow:</strong> Each stage
        is configured around your existing CRM, WhatsApp Business API, and
        reporting tools when scoped for a project.
      </p>
    </div>
  );
}
