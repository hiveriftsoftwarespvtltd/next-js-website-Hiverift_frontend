"use client";

import Link from "next/link";
import { ArrowLeft, FileText, Calendar, Mail, ShieldCheck } from "lucide-react";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { SimplexGradientCanvas } from "@/app/components/home/SimplexGradientCanvas";

const TERMS_SECTIONS = [
  {
    title: "2. Services",
    body: "HiveRift provides website development, mobile app development, custom software, digital marketing, SEO, UI/UX design, cloud & DevOps, AI/ML solutions, and related IT services. All service scope, deliverables, timelines, and pricing are defined in the individual project agreement / proposal accepted by the client.",
  },
  {
    title: "3. Payment Terms",
    body: "A non-refundable advance of 50% of the total project cost is required before work begins. The remaining balance is due upon project completion or as per milestones agreed in the project proposal. All prices are exclusive of GST. GST at 18% is applicable on all services as per Indian tax law.",
  },
  {
    title: "4. Refund Policy",
    body: "The initial 50% advance payment is non-refundable as it covers planning, resource allocation, and initial work. If HiveRift fails to deliver the agreed scope, a partial or full refund may be considered at our discretion after review.",
  },
  {
    title: "5. Intellectual Property",
    body: "Upon receipt of full payment, all client-specific work product (designs, code, content) created by HiveRift for the client becomes the client's property. HiveRift retains the right to display completed work in our portfolio unless a written NDA is in place.",
  },
  {
    title: "6. Confidentiality & NDA",
    body: "HiveRift treats all client information as confidential. We sign Non-Disclosure Agreements (NDAs) before any project discussion begins, upon client request. Client data shared with us is used solely for project delivery.",
  },
  {
    title: "7. Governing Law",
    body: "These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts of New Delhi, India.",
  },
];

export default function TermsContent() {
  return (
    <ServiceDetailShell>
      {/* Hero Section - Obsidian + Cobalt Reference Header */}
      <section className="hr-srv-hero-stage" aria-label="Terms and Conditions">
        <div className="hr-srv-hero-panel !min-h-[380px]">
          <SimplexGradientCanvas color1="#000775" speed={850} blendingMode="organic" />

          <div data-srv-hero-parallax="" className="hr-srv-hero-inner max-w-5xl mx-auto">
            <div className="hr-srv-breadcrumb" data-srv-hero-fade="">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link href="/" className="hr-srv-back-pill">
                  <ArrowLeft size={14} />
                  <span>Home</span>
                </Link>
                <span className="hr-srv-back-pill cursor-default">Terms &amp; Conditions</span>
              </div>

              <div className="hr-srv-eyebrow">
                <ShieldCheck size={13} />
                <span>Commercial Terms &amp; Client Agreements</span>
              </div>
            </div>

            <div className="max-w-3xl">
              <h1 className="hr-srv-h1">
                <span className="hr-srv-word-mask">
                  <span className="hr-srv-word">Terms</span>
                </span>{" "}
                <span className="hr-srv-word-mask">
                  <span className="hr-srv-word">&amp;</span>
                </span>{" "}
                <span className="hr-srv-word-mask">
                  <span className="hr-srv-word hr-srv-h1-accent">Conditions</span>
                </span>
              </h1>

              <p className="hr-srv-hero-lead" data-srv-hero-fade="">
                Transparent terms governing software development engagements, milestone deliverables, source code ownership, and Service Level Agreements at HiveRift.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-6" data-srv-hero-fade="">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/15 text-xs font-semibold uppercase tracking-[0.12em] text-white/85">
                  <Calendar size={14} className="text-[#93c5fd]" /> Updated: Jan 2026
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/15 text-xs font-semibold uppercase tracking-[0.12em] text-white/85">
                  <FileText size={14} className="text-[#93c5fd]" /> Effective: Jan 1, 2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Terms Content */}
      <section className="hr-srv-section-white border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="space-y-8 text-slate-600 text-base leading-relaxed">
            <div data-srv-reveal="" className="hr-srv-card-cool p-7 sm:p-8 border-[#3452ff]/25">
              <h2 className="text-xl font-medium tracking-tight text-slate-950 mb-3">
                1. Introduction &amp; Acceptance
              </h2>
              <p>
                Welcome to HiveRift Softwares Pvt. Ltd., registered in India. By accessing our website (hiverift.com) or engaging our services, you agree to these Terms &amp; Conditions in full. If you do not agree, please do not use our services.
              </p>
            </div>

            {TERMS_SECTIONS.map((sec) => (
              <div key={sec.title} data-srv-reveal="" className="hr-srv-card p-7 sm:p-8">
                <h2 className="text-xl font-medium tracking-tight text-slate-950 mb-3">
                  {sec.title}
                </h2>
                <p>{sec.body}</p>
              </div>
            ))}

            <div className="pt-4">
              <div
                data-srv-dark-clip=""
                className="p-8 sm:p-10 rounded-[26px] bg-[#07090f] text-white border border-white/10 shadow-[0_28px_64px_-24px_rgba(7,9,15,0.45)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-30 blur-[90px]"
                  style={{ background: "radial-gradient(circle, #3452ff 0%, transparent 70%)" }}
                />
                <div className="relative z-10">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93c5fd] mb-1.5">
                    Legal Inquiries
                  </span>
                  <h4 className="text-2xl font-medium tracking-tight text-white mb-1">
                    Have questions?
                  </h4>
                  <p className="text-sm text-white/65">
                    Reach out to our legal team for clarifications.
                  </p>
                </div>
                <a
                  href="mailto:info@hiverift.com"
                  className="hr-srv-btn-cobalt relative z-10 shrink-0"
                >
                  <Mail size={18} />
                  <span>info@hiverift.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ServiceDetailShell>
  );
}
