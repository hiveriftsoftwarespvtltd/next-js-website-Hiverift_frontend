"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CaseStudyData } from "./types";

interface CaseStudyChallengeSolutionProps {
  project: CaseStudyData;
}

export function CaseStudyChallengeSolution({
  project,
}: CaseStudyChallengeSolutionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const hasChallenge = Boolean(project.challenge?.trim());
  const hasApproach = Boolean(project.hiveRiftApproach?.trim());
  const hasSolution = Boolean(project.solution?.trim());

  useEffect(() => {
    if (!hasChallenge && !hasSolution && !hasApproach) return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hr-cs-cs-card", {
        y: 36,
        opacity: 0,
        duration: 0.82,
        stagger: 0.14,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 86%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [hasChallenge, hasSolution, hasApproach]);

  if (!hasChallenge && !hasSolution && !hasApproach) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      className="hr-cs-section-cool"
      aria-label="Challenge and Solution"
    >
      <div className="hr-cs-container">
        <div className="mb-10">
          <span className="hr-cs-kicker">02 &bull; Architecture &amp; Strategy</span>
          <h2 className="hr-cs-h2 m-0">Challenge to Execution</h2>
        </div>

        <div className="hr-cs-bento-2">
          {hasChallenge && (
            <div className="hr-cs-card-white hr-cs-cs-card">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-rose-50 text-rose-600 text-xs font-semibold uppercase tracking-wider mb-5">
                The Business Challenge
              </span>
              <h3 className="text-2xl sm:text-[28px] font-medium text-black tracking-[-0.025em] leading-tight mb-4">
                What Needed to Be Solved
              </h3>
              <p className="hr-cs-prose text-[16px] text-slate-600">
                {project.challenge}
              </p>
            </div>
          )}

          {hasSolution && (
            <div className="hr-cs-card-obsidian hr-cs-cs-card">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#3452ff] text-white text-xs font-semibold uppercase tracking-wider mb-5">
                The Solution We Built
              </span>
              <h3 className="text-2xl sm:text-[28px] font-medium text-white tracking-[-0.025em] leading-tight mb-4">
                Digital Product &amp; Execution
              </h3>
              <p className="text-[16px] leading-[1.72] text-white/80 m-0">
                {project.solution}
              </p>
            </div>
          )}
        </div>

        {hasApproach && (
          <div className="mt-6 rounded-[20px] bg-white border border-slate-200/80 p-8 sm:p-10 hr-cs-cs-card">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#3452ff]/10 text-[#3452ff] text-xs font-semibold uppercase tracking-wider mb-4">
              The HiveRift Approach
            </span>
            <h3 className="text-2xl sm:text-[26px] font-medium text-black tracking-[-0.025em] leading-tight mb-3">
              Strategy, UX &amp; Engineering Perspective
            </h3>
            <p className="hr-cs-prose text-[16px] text-slate-600 max-w-4xl">
              {project.hiveRiftApproach}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
