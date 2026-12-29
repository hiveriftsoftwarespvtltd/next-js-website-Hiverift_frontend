"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CaseStudyData } from "./types";

interface CaseStudyOverviewProps {
  project: CaseStudyData;
}

export function CaseStudyOverview({ project }: CaseStudyOverviewProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const primaryStory = project.clientStory?.trim() || project.howWeStarted?.trim() || "";
  const hasStory = Boolean(primaryStory);
  const touchPoints = project.humanTouchPoints ?? [];

  useEffect(() => {
    if (!hasStory && touchPoints.length === 0) return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hr-cs-ov-anim", {
        y: 28,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".hr-cs-touchpoint-card", {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".hr-cs-touchpoints-grid",
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [hasStory, touchPoints.length]);

  if (!hasStory && touchPoints.length === 0) {
    return null;
  }

  return (
    <section ref={sectionRef} className="hr-cs-section-white">
      <div className="hr-cs-container">
        <div className="hr-cs-split-grid">
          {/* Left sticky editorial summary */}
          <div className="hr-cs-sticky-col">
            <span className="hr-cs-kicker hr-cs-ov-anim">
              01 &bull; The Client Story
            </span>
            <h2 className="hr-cs-h2 hr-cs-ov-anim">
              {project.storyTheme || "How We Started & Collaboration"}
            </h2>
            <p className="text-[15px] text-slate-500 leading-relaxed hr-cs-ov-anim">
              Prepared specifically for {project.client} within the{" "}
              {project.industry} domain.
            </p>
          </div>

          {/* Right editorial narrative + Touchpoint Pillars */}
          <div className="space-y-10">
            {hasStory && (
              <p className="hr-cs-prose hr-cs-ov-anim">{primaryStory}</p>
            )}

            {touchPoints.length > 0 && (
              <div className="hr-cs-touchpoints-grid grid grid-cols-1 md:grid-cols-3 gap-5">
                {touchPoints.map((tp, idx) => (
                  <div key={`${tp.title}-${idx}`} className="hr-cs-touchpoint-card">
                    <span className="hr-cs-touchpoint-num">0{idx + 1}</span>
                    <h3 className="text-[16.5px] font-semibold text-black leading-snug">
                      {tp.title}
                    </h3>
                    <p className="text-[14px] text-slate-600 leading-relaxed m-0">
                      {tp.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
