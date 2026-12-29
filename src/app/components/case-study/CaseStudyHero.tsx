"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SimplexGradientCanvas } from "@/app/components/home/SimplexGradientCanvas";
import { WaveButton } from "@/app/components/home/WaveButton";
import { trackCaseStudyView, trackProjectCtaClick } from "@/app/utils/analytics";
import {
  extractDomain,
  getRelatedServiceMeta,
  type CaseStudyData,
} from "./types";

interface CaseStudyHeroProps {
  project: CaseStudyData;
}

export function CaseStudyHero({ project }: CaseStudyHeroProps) {
  const stageRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const trackedRef = useRef<string | null>(null);

  const isOwnedProduct =
    project.projectOwnership === "hiverift-product" ||
    project.id === "hiverift-sales-agent" ||
    project.id === "hiverift-desk";
  const domain = extractDomain(project.projectUrl);
  const serviceMeta = getRelatedServiceMeta(project.category);
  const titleWords = project.title.split(" ");

  useEffect(() => {
    if (trackedRef.current === project.id) return;
    trackedRef.current = project.id;
    trackCaseStudyView(
      project.id,
      project.title,
      isOwnedProduct ? "hiverift-product" : "client"
    );
  }, [project.id, project.title, isOwnedProduct]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Word-by-word masked reveal on large editorial H1
      gsap.from(".hr-cs-word", {
        yPercent: 110,
        opacity: 0,
        duration: 0.8,
        stagger: 0.06,
        ease: "power4.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".hr-cs-hero-fade", {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.07,
        delay: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        gsap.to(innerRef.current, {
          y: 65,
          opacity: 0.82,
          ease: "none",
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={stageRef} className="hr-cs-hero-stage" aria-label={project.title}>
      <div className="hr-cs-hero-panel">
        <SimplexGradientCanvas
          color1="#000775"
          speed={850}
          blendingMode="organic"
        />

        <div ref={innerRef} className="relative z-10 max-w-[1220px] mx-auto">
          {/* Breadcrumb row */}
          <div className="hr-cs-breadcrumb hr-cs-hero-fade">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link href="/case-studies" className="hr-cs-back-link">
                <ArrowLeft size={14} />
                <span>All Case Studies</span>
              </Link>
              <Link href={serviceMeta.href} className="hr-cs-back-link">
                <span>{serviceMeta.label}</span>
              </Link>
            </div>

            {domain && project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hr-cs-back-link"
              >
                <span>{domain}</span>
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          {/* Editorial Title */}
          <span className="hr-cs-eyebrow hr-cs-hero-fade">
            {isOwnedProduct ? "HiveRift Owned Product • " : ""}
            {project.categoryLabel}
            {domain ? ` • ${domain}` : ""}
          </span>

          <h1 className="hr-cs-hero-title">
            {titleWords.map((word, idx) => (
              <span key={`${word}-${idx}`}>
                <span className="hr-cs-hero-word-mask">
                  <span className="hr-cs-word inline-block">{word}</span>
                </span>
                {idx < titleWords.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>

          <p className="hr-cs-hero-lead hr-cs-hero-fade">{project.description}</p>

          <div className="flex flex-wrap items-center gap-4 hr-cs-hero-fade">
            <div onClick={() => trackProjectCtaClick("case_study_hero", project.title)}>
              <WaveButton
                label="Discuss Similar Project"
                href="/contact"
                variant="cobalt"
              />
            </div>
            {project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hr-wave-btn"
              >
                <span className="inline-flex items-center gap-2">
                  <span>Visit Live Platform</span>
                  <ArrowUpRight size={15} />
                </span>
              </a>
            )}
          </div>

          {/* 4-column Metadata Strip strictly from existing project fields */}
          <div className="hr-cs-meta-grid">
            <div className="hr-cs-stat-box hr-cs-hero-fade">
              <div className="hr-cs-stat-label">
                {isOwnedProduct ? "Ownership" : "Client"}
              </div>
              <div className="hr-cs-stat-val">
                {isOwnedProduct ? "HiveRift Softwares (Owned Product)" : project.client}
              </div>
            </div>
            <div className="hr-cs-stat-box hr-cs-hero-fade">
              <div className="hr-cs-stat-label">Industry</div>
              <div className="hr-cs-stat-val">{project.industry}</div>
            </div>
            <div className="hr-cs-stat-box hr-cs-hero-fade">
              <div className="hr-cs-stat-label">Timeline</div>
              <div className="hr-cs-stat-val">{project.timeline}</div>
            </div>
            <div className="hr-cs-stat-box hr-cs-hero-fade">
              <div className="hr-cs-stat-label">Status</div>
              <div className="hr-cs-stat-val">
                {domain ? domain : "Production Live"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
