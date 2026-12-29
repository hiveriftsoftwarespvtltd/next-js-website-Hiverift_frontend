"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { CaseStudyData } from "./types";
import { TechLogoPill } from "@/app/components/ui/TechLogoPill";

interface CaseStudyFeaturesAndStackProps {
  project: CaseStudyData;
}

function getCategoryShowcaseVideo(category: string): {
  src: string;
  label: string;
} {
  const normalized = (category || "").toLowerCase();
  if (normalized === "software") {
    return {
      src: "/ref-home/hiverift/hr-sticky-erp.mp4",
      label: "Custom Software & Operations Workflow",
    };
  }
  if (normalized === "ecommerce") {
    return {
      src: "/ref-home/hiverift/hr-bento-commerce.mp4",
      label: "eCommerce Storefront & Checkout Experience",
    };
  }
  if (normalized === "app" || normalized === "mobile") {
    return {
      src: "/ref-home/hiverift/hr-sticky-apps-ai.mp4",
      label: "Mobile Application & Interactive Product Motion",
    };
  }
  return {
    src: "/ref-home/hiverift/hr-sticky-websites.mp4",
    label: "Responsive Web Engineering Showcase",
  };
}

export function CaseStudyFeaturesAndStack({
  project,
}: CaseStudyFeaturesAndStackProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);

  const features = project.keyFeatures ?? [];
  const techStack = project.techStack ?? [];
  const services = project.services ?? [];
  const showcaseVideo = getCategoryShowcaseVideo(project.category);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (features.length > 0) {
        gsap.from(".hr-cs-feature-row", {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".hr-cs-features-grid",
            start: "top 86%",
            once: true,
          },
        });
      }

      gsap.from(".hr-cs-stack-bento", {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".hr-cs-stack-row",
          start: "top 86%",
          once: true,
        },
      });

      if (mediaWrapRef.current) {
        gsap.from(mediaWrapRef.current, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: mediaWrapRef.current,
            start: "top 86%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [features.length]);

  return (
    <section
      ref={sectionRef}
      className="hr-cs-section-cool pt-0"
      aria-label="Features and Technology Stack"
    >
      <div className="hr-cs-container space-y-12">
        {/* Key Features Grid + Editorial Detail Framing */}
        {features.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
            <div className="lg:col-span-7">
              <span className="hr-cs-kicker">
                03 &bull; Capabilities &amp; Functionalities
              </span>
              <h2 className="hr-cs-h2 mb-6">Key Features Engineered</h2>

              <div className="hr-cs-features-grid grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {features.map((feat, idx) => (
                  <div key={`${feat}-${idx}`} className="hr-cs-feature-row">
                    <div className="w-7 h-7 rounded-full bg-[#3452ff]/10 text-[#3452ff] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 size={15} />
                    </div>
                    <span className="text-[14.5px] font-medium text-slate-800 leading-snug">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Category-matched real product showcase video with project poster fallback */}
            <div ref={mediaWrapRef} className="lg:col-span-5">
              <div className="rounded-[20px] overflow-hidden bg-[#0b1020] aspect-[4/3] relative border border-slate-900/10 shadow-xl">
                <video
                  src={showcaseVideo.src}
                  poster={project.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label={`${project.title} - ${showcaseVideo.label}`}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <p className="mt-3 text-xs font-medium tracking-[0.04em] text-slate-500">
                {showcaseVideo.label}
              </p>
            </div>
          </div>
        )}

        {/* Bento Row: Cobalt Tech Stack + Amber Delivery Scope */}
        <div className="hr-cs-stack-row hr-cs-bento-2">
          {techStack.length > 0 && (
            <div className="hr-cs-card-cobalt hr-cs-stack-bento flex flex-col justify-between gap-8">
              <div>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.12em] text-white/75 mb-3">
                  Technology Stack
                </span>
                <h3 className="text-2xl sm:text-[28px] font-medium text-white tracking-[-0.025em] leading-tight mb-4">
                  Production Architecture Built Without Lock-In
                </h3>
                <p className="text-[15.5px] leading-relaxed text-white/85 m-0">
                  Engineered for {project.client} using clean typed tooling and
                  production cloud infrastructure.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {techStack.map((tech) => (
                  <TechLogoPill key={tech} label={tech} variant="cobalt" />
                ))}
              </div>
            </div>
          )}

          <div className="hr-cs-card-amber hr-cs-stack-bento flex flex-col justify-between gap-8">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.12em] text-black/70 mb-3">
                Delivery &amp; Outcome
              </span>
              <h3 className="text-2xl sm:text-[28px] font-medium text-black tracking-[-0.025em] leading-tight mb-4">
                Shipped in {project.timeline}
              </h3>

              {services.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {services.map((srv) => (
                    <span
                      key={srv}
                      className="px-3.5 py-1.5 rounded-full bg-black/10 text-black text-xs sm:text-[13px] font-medium"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {project.projectUrl && (
              <div>
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white text-sm font-medium hover:bg-[#3452ff] transition-colors no-underline"
                >
                  <span>Inspect Live Platform</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
