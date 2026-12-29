"use client";

import { ShieldCheck } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

export interface IndustryProofMetric {
  value: string;
  label: string;
}

interface IndustryHeroVisualProps {
  image: string;
  title: string;
  badge: string;
  metrics: IndustryProofMetric[];
}

export function IndustryHeroVisual({
  image,
  title,
  badge,
  metrics,
}: IndustryHeroVisualProps) {
  return (
    <div className="relative rounded-2xl bg-[#070b14] border border-white/12 overflow-hidden">
      {/* Sector Photography Showcase with GSAP Clipping Mask & Scale Reveal */}
      <div data-srv-img-clip="" className="relative h-60 sm:h-72 lg:h-80 overflow-hidden bg-black">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-black/35 to-transparent" />

        <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white">
            <ShieldCheck size={13} className="text-[#93c5fd]" />
            <span>{badge}</span>
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#3452ff]/90 text-[10px] font-mono uppercase tracking-wider text-white">
            Production Architecture
          </span>
        </div>
      </div>

      {/* Proof Metrics Bar Preserving Original Sector Numbers */}
      <div className="p-4 sm:p-5 bg-[#070b14] grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-white/10">
        {metrics.map((metric, idx) => (
          <div
            key={idx}
            className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-left"
          >
            <div className="text-lg sm:text-xl font-semibold text-white font-mono tracking-tight">
              {metric.value}
            </div>
            <div className="text-[11px] font-medium text-slate-300/80 mt-0.5 leading-snug">
              {metric.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
