"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ServiceProductVideoBandProps {
  eyebrow: string;
  heading: string;
  description: string;
  videoSrc: string;
  posterSrc?: string;
  ctaLabel?: string;
  ctaHref?: string;
  highlights?: string[];
}

export function ServiceProductVideoBand({
  eyebrow,
  heading,
  description,
  videoSrc,
  posterSrc,
  ctaLabel = "Request a Technical Walkthrough",
  ctaHref = "/contact",
  highlights = [],
}: ServiceProductVideoBandProps) {
  return (
    <section className="bg-white py-16 sm:py-20" data-srv-reveal="">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-srv-dark-clip=""
          className="overflow-hidden rounded-[26px] bg-[#07090f] p-7 text-white sm:p-10 lg:p-12 border border-white/10"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-[#3452ff]/20 border border-[#3452ff]/40 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b9c8ff]">
                {eyebrow}
              </span>
              <h2 className="mt-4 text-2xl font-medium tracking-tight text-white sm:text-3xl lg:text-4xl leading-[1.12]">
                {heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                {description}
              </p>

              {highlights.length > 0 && (
                <ul className="mt-6 space-y-2.5 text-sm text-white/85">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3452ff]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-8">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#3452ff] px-6 py-3 text-sm font-medium text-white hover:bg-[#2440e8] transition-colors"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
                <video
                  src={videoSrc}
                  poster={posterSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="block w-full h-auto aspect-[16/10] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
