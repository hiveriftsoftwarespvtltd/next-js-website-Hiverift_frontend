"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { WaveButton } from "@/app/components/home/WaveButton";
import { getRelatedServiceMeta, type CaseStudyData } from "./types";

interface RelatedProjectsSectionProps {
  project: CaseStudyData;
  prevProject: CaseStudyData;
  nextProject: CaseStudyData;
  relatedProjects: CaseStudyData[];
}

export function RelatedProjectsSection({
  project,
  prevProject,
  nextProject,
  relatedProjects,
}: RelatedProjectsSectionProps) {
  const bandRef = useRef<HTMLDivElement>(null);
  const darkPanelRef = useRef<HTMLDivElement>(null);
  const serviceMeta = getRelatedServiceMeta(project.category);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1000px)", () => {
        gsap.fromTo(
          darkPanelRef.current,
          { clipPath: "inset(0px 0px 0px 0px round 0px)" },
          {
            clipPath: "inset(0px 30px 0px 30px round 36px)",
            ease: "none",
            scrollTrigger: {
              trigger: bandRef.current,
              start: "top 88%",
              end: "top 35%",
              scrub: 0.6,
            },
          }
        );
      });

      gsap.from(".hr-cs-rel-anim", {
        y: 30,
        opacity: 0,
        duration: 0.78,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: darkPanelRef.current,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      });
    }, bandRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={bandRef} className="hr-cs-dark-band">
      <div ref={darkPanelRef} className="hr-cs-dark-panel">
        <div className="max-w-[1320px] mx-auto">
          {/* Section Header + Conversion CTA */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/15">
            <div className="max-w-2xl hr-cs-rel-anim">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#7c94ff] mb-3">
                Start Your Project
              </span>
              <h2 className="text-3xl sm:text-5xl font-medium text-white tracking-[-0.03em] leading-[1.1] mb-4">
                Want a similar platform built for your team?
              </h2>
              <p className="text-[16px] text-white/75 leading-relaxed m-0">
                Partner directly with HiveRift senior engineers in Sector 8
                Dwarka, New Delhi. Clear weekly staging sprints and full source
                code ownership.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 hr-cs-rel-anim">
              <WaveButton
                label="Discuss Your Project"
                href="/contact"
                variant="cobalt"
              />
              <WaveButton label={serviceMeta.label} href={serviceMeta.href} />
              <a
                href="https://wa.me/918814930229"
                target="_blank"
                rel="noopener noreferrer"
                className="hr-wave-btn"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle size={15} />
                  <span>WhatsApp Us</span>
                </span>
              </a>
            </div>
          </div>

          {/* Related Case Studies */}
          {relatedProjects.length > 0 && (
            <div className="pt-12">
              <div className="flex items-center justify-between mb-8 hr-cs-rel-anim">
                <h3 className="text-xl sm:text-2xl font-medium text-white tracking-[-0.02em] m-0">
                  More Selected Client Work
                </h3>
                <Link
                  href="/case-studies"
                  className="text-sm font-medium text-white/75 hover:text-white underline underline-offset-4 transition-colors"
                >
                  View All 16 Case Studies
                </Link>
              </div>

              <div className="hr-cs-related-grid">
                {relatedProjects.map((item) => (
                  <Link
                    key={item.id}
                    href={`/case-studies/${item.id}`}
                    className="hr-cs-related-card hr-cs-rel-anim"
                  >
                    <div className="hr-cs-related-thumb">
                      <img
                        src={item.image}
                        alt={item.title}
                        width={1200}
                        height={750}
                      />
                    </div>
                    <div className="text-xs font-medium text-white/60 mb-1">
                      {item.categoryLabel}
                    </div>
                    <div className="hr-cs-related-title">{item.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Previous / Next Navigation Bar */}
          <div className="mt-14 pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 hr-cs-rel-anim">
            <Link
              href={`/case-studies/${prevProject.id}`}
              className="group flex items-center gap-3.5 text-white no-underline py-2"
            >
              <span className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                <ArrowLeft size={16} />
              </span>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-white/55">
                  Previous Case Study
                </span>
                <span className="text-sm sm:text-base font-medium text-white group-hover:underline">
                  {prevProject.title}
                </span>
              </div>
            </Link>

            <Link
              href={`/case-studies/${nextProject.id}`}
              className="group flex items-center gap-3.5 text-white no-underline py-2 text-right ml-auto"
            >
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-white/55">
                  Next Case Study
                </span>
                <span className="text-sm sm:text-base font-medium text-white group-hover:underline">
                  {nextProject.title}
                </span>
              </div>
              <span className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                <ArrowRight size={16} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
