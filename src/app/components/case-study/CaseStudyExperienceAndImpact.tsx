"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Monitor, Smartphone } from "lucide-react";
import { EnquiryModal, openEnquiryModal } from "@/app/components/EnquiryModal";
import { trackProjectCtaClick } from "@/app/utils/analytics";
import type { CaseStudyData } from "./types";

interface CaseStudyExperienceAndImpactProps {
  project: CaseStudyData;
}

export function CaseStudyExperienceAndImpact({
  project,
}: CaseStudyExperienceAndImpactProps) {
  const hasImpact = Array.isArray(project.businessImpact) && project.businessImpact.length > 0;
  const hasVisuals = Boolean(project.secondaryImage || project.mobileImage);

  return (
    <>
      <EnquiryModal />
      {/* E. Business Impact & F. Final Experience (Desktop + Mobile Device Showcase) */}
      {(hasImpact || hasVisuals) && (
        <section className="hr-cs-section-white border-t border-slate-200/80">
          <div className="hr-cs-container space-y-16">
            {hasImpact && (
              <div>
                <span className="hr-cs-kicker">04 &bull; Business Value &amp; Impact</span>
                <h2 className="hr-cs-h2 mb-3">How the Digital Experience Supports {project.title}</h2>
                <p className="hr-cs-prose max-w-3xl mb-8">
                  Practical business outcomes built around {project.client}&apos;s real customers and day-to-day workflows.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.businessImpact!.map((point, idx) => (
                    <div
                      key={`${point}-${idx}`}
                      className="rounded-[18px] bg-[#f6f8fc] border border-slate-200/80 p-6 flex items-start gap-3.5"
                    >
                      <span className="w-8 h-8 rounded-full bg-[#3452ff]/10 text-[#3452ff] flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={16} />
                      </span>
                      <p className="text-[15.5px] font-medium text-slate-900 leading-relaxed m-0">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {hasVisuals && (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                  <div>
                    <span className="hr-cs-kicker">05 &bull; The Final Experience</span>
                    <h2 className="hr-cs-h2 m-0">Live Desktop &amp; Mobile Preview</h2>
                  </div>
                  {project.projectUrl && (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3452ff] hover:text-[#2440eb] no-underline"
                    >
                      <span>Open Live Website</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {project.secondaryImage && (
                    <div className="lg:col-span-8 space-y-3">
                      <div className="rounded-[20px] overflow-hidden border border-slate-200 bg-[#07090f] shadow-xl">
                        <div className="px-4 py-2.5 bg-[#0f1422] border-b border-white/10 flex items-center justify-between text-xs text-white/65">
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            <Monitor size={13} className="text-[#93c5fd]" />
                            <span>Desktop Experience</span>
                          </span>
                          <span className="font-mono text-[11px] truncate max-w-[240px]">
                            {project.projectUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                          </span>
                        </div>
                        <div className="aspect-[16/10] w-full overflow-hidden bg-black">
                          <img
                            src={project.secondaryImage}
                            alt={`${project.title} internal desktop view`}
                            loading="lazy"
                            className="w-full h-full object-cover object-top block"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {project.mobileImage && (
                    <div className="lg:col-span-4 flex flex-col items-center">
                      <div className="w-full max-w-[290px] rounded-[30px] overflow-hidden border-[6px] border-[#07090f] bg-[#07090f] shadow-2xl">
                        <div className="px-4 py-2 bg-[#07090f] flex items-center justify-center gap-1.5 text-[11px] font-medium text-white/70">
                          <Smartphone size={12} className="text-[#93c5fd]" />
                          <span>Mobile View</span>
                        </div>
                        <div className="aspect-[9/17] w-full overflow-hidden bg-black">
                          <img
                            src={project.mobileImage}
                            alt={`${project.title} mobile responsive interface`}
                            loading="lazy"
                            className="w-full h-full object-cover object-top block"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* G. Final Conversion CTA */}
      <section className="hr-cs-section-cool !py-14 sm:!py-16">
        <div className="hr-cs-container">
          <div className="rounded-[24px] bg-[#07090f] text-white p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border border-white/10 shadow-2xl">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#3452ff]/25 border border-[#6382ff]/35 text-[#c7d5ff] text-xs font-semibold uppercase tracking-[0.12em]">
                Start Your Project
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-medium tracking-[-0.025em] leading-[1.15] text-white m-0">
                Have a similar business challenge? Let&apos;s build your digital solution.
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed m-0">
                Your business has a vision. We have the technology, strategy and execution to bring it to life.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  trackProjectCtaClick("case_study_footer_cta", project.title);
                  openEnquiryModal(`Similar to ${project.title}`);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#3452ff] hover:bg-[#2440e8] px-7 py-3.5 text-sm font-medium text-white transition-colors cursor-pointer"
              >
                <span>Discuss Your Project</span>
                <ArrowRight size={15} />
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] hover:bg-white/[0.12] px-6 py-3.5 text-sm font-medium text-white transition-colors no-underline"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
