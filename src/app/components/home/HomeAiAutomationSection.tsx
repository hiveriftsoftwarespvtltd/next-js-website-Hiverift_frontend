"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
} from "lucide-react";
import { LottieBox } from "./LottieBox";
import { LazyViewportVideo } from "./LazyViewportVideo";
import { N8nWorkflowCanvas } from "./N8nWorkflowCanvas";
import { prefillProposalScope } from "./HomeEnquirySection";

interface AiPillarSlide {
  id: string;
  num: string;
  badge: string;
  shortLabel: string;
  title: string;
  description: string;
  items: string[];
  theme: "white" | "cobalt" | "amber" | "obsidian";
  mediaType: "video" | "lottie-video";
  videoSrc: string;
  posterSrc?: string;
  lottieSrc?: string;
  visualCaption: string;
  visualTags: string[];
  ctaLabel: string;
  ctaHref: string;
  prefillServices: string[];
}

const AI_PILLAR_SLIDES: AiPillarSlide[] = [
  {
    id: "ai-agents",
    num: "01",
    badge: "AI Agents",
    shortLabel: "AI Agents",
    title: "AI Agents for Sales, Support & Operations",
    description:
      "Agents connected directly to your sales, support, research, and daily workflows, with clear handoffs to your team whenever human judgement is needed.",
    items: [
      "AI Sales Agents",
      "AI Customer Support Agents",
      "AI Research Agents",
      "AI Operations Agents",
      "AI Voice Agents",
      "Multi-Agent Systems",
    ],
    theme: "obsidian",
    mediaType: "video",
    videoSrc: "/ref-home/hiverift/hr-sticky-apps-ai.mp4",
    posterSrc: "/case-studies/image_05.webp",
    visualCaption: "Sales, Support & Operations Agents",
    visualTags: ["Sales", "Support", "Voice", "Multi-Agent"],
    ctaLabel: "Discuss AI Agents",
    ctaHref: "/services/ai-ml",
    prefillServices: ["AI Agents & RAG"],
  },
  {
    id: "chatbots-rag",
    num: "02",
    badge: "AI Chatbots & RAG",
    shortLabel: "Chatbots & RAG",
    title: "Chatbots & Assistants Grounded in Your Data",
    description:
      "Retrieval-based assistants connected to your product catalog, PDFs, policies, and internal documentation.",
    items: [
      "Website AI Chatbots",
      "WhatsApp AI Chatbots",
      "Enterprise Knowledge Assistants",
      "PDF & Document Chatbots",
      "Product Knowledge Assistants",
      "Internal Company Knowledge Systems",
      "RAG-Based Customer Support",
    ],
    theme: "cobalt",
    mediaType: "lottie-video",
    videoSrc: "/ref-home/demo-media/visual-hooks-bg-3.mp4",
    lottieSrc: "/ref-home/lottie/lottie_ai_apis.json",
    visualCaption: "Company Docs, Catalogs & WhatsApp RAG",
    visualTags: ["Website", "WhatsApp", "PDFs", "SOPs"],
    ctaLabel: "Explore RAG Systems",
    ctaHref: "/services/ai-ml",
    prefillServices: ["AI Agents & RAG", "Website & Next.js"],
  },
  {
    id: "n8n-workflows",
    num: "03",
    badge: "n8n & Workflow Automation",
    shortLabel: "n8n Automation",
    title: "Connected n8n Pipelines & Business Automation",
    description:
      "Self-hosted and cloud n8n orchestration connecting websites, CRMs, ERPs, WhatsApp, email, and scheduled reporting.",
    items: [
      "n8n Workflow Development",
      "Self-Hosted n8n Deployment",
      "API & Webhook Integrations",
      "CRM & ERP Automation",
      "WhatsApp & Email Automation",
      "Sales Pipeline Automation",
      "Business Process Automation",
      "Scheduled Reporting Workflows",
    ],
    theme: "amber",
    mediaType: "video",
    videoSrc: "/ref-home/hiverift/hr-sticky-erp.mp4",
    posterSrc: "/case-studies/image_05.webp",
    visualCaption: "Self-Hosted n8n & ERP/CRM Orchestration",
    visualTags: ["n8n", "Webhooks", "CRM/ERP", "WhatsApp"],
    ctaLabel: "Automate Workflows",
    ctaHref: "/solutions",
    prefillServices: ["n8n & WhatsApp Automation", "Custom Software / ERP"],
  },
  {
    id: "custom-ai",
    num: "04",
    badge: "Custom AI Engineering",
    shortLabel: "Custom AI",
    title: "Production AI Systems & Private Infrastructure",
    description:
      "Custom software engineered with OpenAI APIs, private LLMs, vector databases, and document intelligence.",
    items: [
      "OpenAI API Integration",
      "Private LLM Integration",
      "RAG Architecture",
      "Vector Database Integration",
      "AI-Powered Software",
      "Document Intelligence",
      "AI-Powered Internal Tools",
      "Enterprise AI Integration",
    ],
    theme: "white",
    mediaType: "video",
    videoSrc: "/ref-home/hiverift/hr-bento-responsive.mp4",
    posterSrc: "/case-studies/image_13.webp",
    visualCaption: "OpenAI, Private LLMs & Vector Databases",
    visualTags: ["OpenAI API", "Private LLM", "Vector DB", "Internal Tools"],
    ctaLabel: "Scope Custom AI Build",
    ctaHref: "/services/ai-ml",
    prefillServices: ["AI Agents & RAG", "Custom Software / ERP"],
  },
];

const AUTOPLAY_MS = 6500;

export function HomeAiAutomationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentAnimRef = useRef<HTMLDivElement>(null);
  const visualAnimRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlide = AI_PILLAR_SLIDES[activeIdx];

  const goToSlide = useCallback((nextIndex: number) => {
    setActiveIdx(
      ((nextIndex % AI_PILLAR_SLIDES.length) + AI_PILLAR_SLIDES.length) %
        AI_PILLAR_SLIDES.length
    );
  }, []);

  // Animate slide content + clip-path curtain visual on every slide change
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (contentAnimRef.current) {
        const items = contentAnimRef.current.querySelectorAll(".hr-slide-stagger");
        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.045,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      }

      if (visualAnimRef.current) {
        gsap.fromTo(
          visualAnimRef.current,
          {
            clipPath: "inset(0% 0% 0% 100% round 18px)",
            scale: 1.04,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 18px)",
            scale: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,clipPath",
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [activeIdx]);

  // Smooth progress bar & auto-advance (respects reduced motion and hover/pause)
  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    if (progressBarRef.current) {
      gsap.killTweensOf(progressBarRef.current);
      gsap.fromTo(
        progressBarRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: AUTOPLAY_MS / 1000,
          ease: "none",
          transformOrigin: "left center",
        }
      );
    }

    const timer = window.setTimeout(() => {
      goToSlide(activeIdx + 1);
    }, AUTOPLAY_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [activeIdx, isPaused, goToSlide]);

  // Theme tokens for active slide card
  const stageStyles =
    activeSlide.theme === "cobalt"
      ? "bg-[#3452ff] text-white border-[#3452ff]"
      : activeSlide.theme === "amber"
        ? "bg-[#ffc444] text-black border-[#eab034]"
        : activeSlide.theme === "obsidian"
          ? "bg-[#07090f] text-white border-white/10"
          : "bg-white text-black border-slate-200/90";

  const badgeStyles =
    activeSlide.theme === "cobalt"
      ? "bg-white/15 text-white"
      : activeSlide.theme === "amber"
        ? "bg-black/10 text-black"
        : activeSlide.theme === "obsidian"
          ? "bg-[#3452ff]/25 border border-[#6382ff]/35 text-[#c7d5ff]"
          : "bg-[#f0f2f6] text-[#3452ff]";

  const descStyles =
    activeSlide.theme === "cobalt"
      ? "text-white/85"
      : activeSlide.theme === "amber"
        ? "text-black/80"
        : activeSlide.theme === "obsidian"
          ? "text-white/75"
          : "text-slate-600";

  const chipStyles =
    activeSlide.theme === "cobalt"
      ? "bg-white/12 border-white/18 text-white"
      : activeSlide.theme === "amber"
        ? "bg-black/8 border-black/12 text-black"
        : activeSlide.theme === "obsidian"
          ? "bg-white/[0.05] border-white/12 text-white/90"
          : "bg-[#f4f6fa] border-slate-200/80 text-slate-900";

  const iconColor =
    activeSlide.theme === "cobalt"
      ? "text-white/90"
      : activeSlide.theme === "amber"
        ? "text-black/80"
        : activeSlide.theme === "obsidian"
          ? "text-[#93c5fd]"
          : "text-[#3452ff]";

  const linkStyles =
    activeSlide.theme === "cobalt" || activeSlide.theme === "obsidian"
      ? "text-white underline decoration-white/45 underline-offset-4 hover:decoration-white"
      : "text-black underline decoration-black/40 underline-offset-4 hover:decoration-black";

  return (
    <section
      ref={sectionRef}
      id="ai-automation"
      aria-labelledby="home-ai-automation-heading"
      className="bg-[#f0f2f6] px-[18px] lg:px-[5%] py-8 sm:py-12"
    >
      <div className="max-w-[1700px] mx-auto space-y-6">
        {/* Section Header + Slider Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 pt-2 pb-1">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3452ff] mb-2">
              Dedicated AI Automation &amp; Engineering
            </p>
            <h2
              id="home-ai-automation-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.03em] leading-[1.12] text-black m-0"
            >
              AI Agents, RAG Assistants &amp; n8n Workflow Automation
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start lg:self-auto">
            <span className="text-xs font-mono font-semibold text-slate-500 mr-1">
              {activeSlide.num} / 0{AI_PILLAR_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume slider autoplay" : "Pause slider autoplay"}
              className="w-10 h-10 rounded-full border border-slate-300 bg-white text-slate-800 hover:border-[#3452ff] hover:text-[#3452ff] flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIdx - 1)}
              aria-label="Previous AI capability slide"
              className="w-10 h-10 rounded-full border border-slate-300 bg-white text-slate-900 hover:bg-[#07090f] hover:text-white hover:border-[#07090f] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIdx + 1)}
              aria-label="Next AI capability slide"
              className="w-10 h-10 rounded-full bg-[#3452ff] text-white hover:bg-[#2440e8] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Interactive 4-Pillar Animated Visual Showcase Slider */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="space-y-4"
        >
          {/* Pillar Selector Tabs */}
          <div
            role="tablist"
            aria-label="AI Automation Service Pillars"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5"
          >
            {AI_PILLAR_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goToSlide(idx)}
                  className={`relative overflow-hidden text-left rounded-2xl px-4 py-3.5 border transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#07090f] text-white border-[#07090f] shadow-lg"
                      : "bg-white text-slate-700 border-slate-200/90 hover:border-[#3452ff]/45 hover:text-black"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm sm:text-[15px] font-medium truncate">
                      {slide.shortLabel}
                    </div>
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-opacity shrink-0 ${
                        isActive ? "bg-[#3452ff] opacity-100" : "opacity-0"
                      }`}
                    />
                  </div>
                  {isActive && (
                    <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15">
                      <div
                        ref={progressBarRef}
                        className="h-full w-full bg-[#3452ff] origin-left"
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Animated Split Stage: Left Details + Right Clip-Path Motion Visual */}
          <div
            className={`rounded-[24px] border p-6 sm:p-9 lg:p-11 transition-colors duration-500 ${stageStyles}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: Pillar Details & Capability Checklist */}
              <div
                ref={contentAnimRef}
                className="lg:col-span-6 flex flex-col justify-between gap-6"
              >
                <div>
                  <span
                    className={`hr-slide-stagger inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.12em] mb-4 ${badgeStyles}`}
                  >
                    {activeSlide.badge}
                  </span>
                  <h3 className="hr-slide-stagger text-2xl sm:text-3xl lg:text-[34px] font-medium tracking-[-0.025em] leading-[1.14] mb-3">
                    {activeSlide.title}
                  </h3>
                  <p
                    className={`hr-slide-stagger text-[15.5px] leading-relaxed m-0 ${descStyles}`}
                  >
                    {activeSlide.description}
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 list-none p-0 m-0">
                  {activeSlide.items.map((item) => (
                    <li
                      key={item}
                      className={`hr-slide-stagger flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-[13.5px] font-medium ${chipStyles}`}
                    >
                      <CheckCircle2 size={14} className={`shrink-0 ${iconColor}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="hr-slide-stagger pt-2 flex flex-wrap items-center gap-5">
                  <Link
                    href={activeSlide.ctaHref}
                    className={`text-sm font-medium transition-colors ${linkStyles}`}
                  >
                    {activeSlide.ctaLabel} →
                  </Link>
                  <button
                    type="button"
                    onClick={() => prefillProposalScope(activeSlide.prefillServices)}
                    className={`text-sm font-medium opacity-80 hover:opacity-100 transition-opacity cursor-pointer bg-transparent border-0 p-0 ${linkStyles}`}
                  >
                    Request a Scoping Call
                  </button>
                </div>
              </div>

              {/* Right Column: Clip-Path Animated Visual Showcase Frame */}
              <div className="lg:col-span-6">
                <div
                  ref={visualAnimRef}
                  className="relative rounded-[18px] overflow-hidden bg-[#07090f] aspect-[16/11] border border-black/15 shadow-2xl"
                >
                  {activeSlide.mediaType === "lottie-video" ? (
                    <>
                      <LazyViewportVideo
                        key={activeSlide.videoSrc}
                        src={activeSlide.videoSrc}
                        poster={activeSlide.posterSrc || "/case-studies/image_05.webp"}
                        className="absolute inset-0 w-full h-full object-cover opacity-55"
                      />
                      <div className="relative z-10 w-full h-full flex items-center justify-center p-6 sm:p-10">
                        <div className="w-full max-w-[360px]">
                          {activeSlide.lottieSrc && (
                            <LottieBox src={activeSlide.lottieSrc} loop />
                          )}
                        </div>
                      </div>
                    </>
                  ) : (
                    <LazyViewportVideo
                      key={activeSlide.videoSrc}
                      src={activeSlide.videoSrc}
                      poster={activeSlide.posterSrc || "/case-studies/image_13.webp"}
                      ariaHidden={false}
                      aria-label={activeSlide.visualCaption}
                      className="w-full h-full object-cover"
                    />
                  )}

                  {/* Bottom Frosted Studio Caption Bar */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-6">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#93c5fd] m-0">
                          Studio Preview
                        </p>
                        <p className="text-sm sm:text-base font-medium text-white mt-1 m-0">
                          {activeSlide.visualCaption}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeSlide.visualTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full bg-white/12 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Connected Business Workflow Demonstration (n8n Node Canvas Screen) */}
        <N8nWorkflowCanvas />

        {/* Forward Deployed Engineering (FDE) & Enterprise RAG */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* FDE Card */}
          <div className="rounded-[20px] bg-white text-black p-7 sm:p-10 border border-slate-200/80 flex flex-col justify-between gap-6">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#3452ff]/10 text-[#3452ff] text-xs font-semibold uppercase tracking-[0.12em] mb-4">
                Enterprise Capability · FDE
              </span>
              <h3 className="text-2xl sm:text-[28px] font-medium tracking-[-0.025em] leading-snug text-black mb-3">
                Forward Deployed Engineering (FDE)
              </h3>
              <p className="text-[15.5px] leading-relaxed text-slate-700 mb-5">
                HiveRift engineers embed directly alongside your operational and
                technical teams to understand existing systems, uncover practical
                automation opportunities, build custom integrations, deploy AI
                solutions and iteratively refine live workflows.
              </p>
              <ul className="space-y-2.5 list-none p-0 m-0 text-sm text-slate-800">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-[#3452ff] shrink-0 mt-0.5" />
                  <span>Hands-on audit of existing ERPs, CRMs, databases and manual bottlenecks</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-[#3452ff] shrink-0 mt-0.5" />
                  <span>Direct integration, deployment and iteration inside your cloud environment</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-[#3452ff] shrink-0 mt-0.5" />
                  <span>Full documentation, internal team enablement and 100% source ownership</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <Link
                href="/solutions"
                className="hr-inline-underline-link text-sm font-medium"
              >
                Explore Enterprise Solutions →
              </Link>
            </div>
          </div>

          {/* Enterprise RAG Card */}
          <div className="rounded-[20px] bg-[#07090f] text-white p-7 sm:p-10 border border-white/10 flex flex-col justify-between gap-6">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#ffc444]/15 text-[#ffc444] text-xs font-semibold uppercase tracking-[0.12em] mb-4">
                Enterprise Technical Capability
              </span>
              <h3 className="text-2xl sm:text-[28px] font-medium tracking-[-0.025em] leading-snug text-white mb-3">
                Enterprise RAG &amp; Internal Knowledge Search
              </h3>
              <p className="text-[15.5px] leading-relaxed text-white/80 mb-5">
                Give your teams accurate, cited answers from internal PDFs,
                SOPs, product specs, and company knowledge bases while
                respecting user roles and access permissions.
              </p>
              <ul className="space-y-2.5 list-none p-0 m-0 text-sm text-white/85">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-[#ffc444] shrink-0 mt-0.5" />
                  <span>Role- and permission-aware document retrieval with source citations</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-[#ffc444] shrink-0 mt-0.5" />
                  <span>Vector database indexing across PDFs, catalogs, wikis and databases</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-[#ffc444] shrink-0 mt-0.5" />
                  <span>Deployable with OpenAI APIs or private self-hosted LLMs in your VPC</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10">
              <Link
                href="/services/ai-ml"
                className="text-sm font-medium text-white underline decoration-white/45 underline-offset-4 hover:decoration-white transition-colors"
              >
                Discuss Enterprise RAG Architecture →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
