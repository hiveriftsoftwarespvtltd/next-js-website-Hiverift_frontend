"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CaseStudyData } from "./types";

interface CaseStudyGalleryProps {
  project: CaseStudyData;
}

export function CaseStudyGallery({ project }: CaseStudyGalleryProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Smooth clip-path mask entrance on hero banner
      gsap.fromTo(
        frameRef.current,
        {
          clipPath: "inset(6% 3% 6% 3% round 28px)",
          y: 36,
          opacity: 0.9,
        },
        {
          clipPath: "inset(0% 0% 0% 0% round 22px)",
          y: 0,
          opacity: 1,
          duration: 0.95,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "clipPath,transform,opacity",
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="hr-cs-banner-wrap">
      <div ref={frameRef} className="hr-cs-banner-frame">
        <div ref={parallaxRef} className="hr-cs-banner-parallax">
          <img
            src={project.image}
            alt={`${project.title} showcase preview`}
            width={1920}
            height={906}
            className="hr-cs-banner-img"
          />
        </div>
      </div>

      {/* Horizontal Services & Tech Ribbon from project data */}
      {project.services && project.services.length > 0 && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
            Scope Delivered
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {project.services.map((srv) => (
              <span
                key={srv}
                className="px-3.5 py-1.5 rounded-full bg-[#f0f2f6] text-[#0f172a] text-xs font-medium"
              >
                {srv}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
