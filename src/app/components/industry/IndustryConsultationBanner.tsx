"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";

interface IndustryConsultationBannerProps {
  eyebrow: string;
  heading: string;
  description: string;
  primaryButtonLabel: string;
  enquiryContext: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  whatsappHref?: string;
}

export function IndustryConsultationBanner({
  eyebrow,
  heading,
  description,
  primaryButtonLabel,
  enquiryContext,
  secondaryHref = "/contact",
  secondaryLabel = "Contact HiveRift Team",
  whatsappHref = "https://wa.me/918814930229?text=Hi%20HiveRift%2C%20I%20would%20like%20to%20discuss%20a%20project",
}: IndustryConsultationBannerProps) {
  return (
    <section className="hr-srv-section-dark border-t border-white/10">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full opacity-35 blur-[130px]"
        style={{ background: "radial-gradient(circle, #3452ff 0%, transparent 72%)" }}
      />

      <div className="container mx-auto px-4 sm:px-6 max-w-5xl relative z-10 text-center">
        <div
          data-srv-dark-clip=""
          className="rounded-[26px] bg-white/[0.03] border border-white/12 p-7 sm:p-12 space-y-5"
        >
          <div className="hr-srv-kicker-dark mb-0">{eyebrow}</div>

          <h2 className="hr-srv-h2 text-white max-w-3xl mx-auto">{heading}</h2>

          <p className="hr-srv-lead text-slate-300/85 max-w-2xl mx-auto">
            {description}
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openEnquiryModal(enquiryContext)}
              className="hr-srv-btn-cobalt"
            >
              <span>{primaryButtonLabel}</span>
              <ArrowRight size={15} />
            </button>

            <Link href={secondaryHref} className="hr-srv-btn-outline-light">
              <span>{secondaryLabel}</span>
            </Link>
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-400">
            <span>
              Direct Phone:{" "}
              <a
                href="tel:+918814930229"
                className="text-white font-semibold hover:text-[#93c5fd] inline-flex items-center gap-1 transition-colors"
              >
                <Phone size={12} className="text-[#93c5fd]" />
                <span>+91 88149 30229</span>
              </a>
            </span>
            <span className="text-white/25">&bull;</span>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#93c5fd] font-semibold hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <MessageCircle size={13} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
