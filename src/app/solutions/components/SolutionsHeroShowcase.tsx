"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const SOLUTION_PILLARS = [
  { label: "Real Estate", href: "/industries/real-estate" },
  { label: "Healthcare", href: "/industries/healthcare" },
  { label: "Retail & D2C", href: "/industries/retail" },
  { label: "Finance", href: "/industries/finance" },
];

export function SolutionsHeroShowcase() {
  return (
    <div className="w-full space-y-3.5">
      <div className="relative rounded-[20px] overflow-hidden border border-white/12 bg-[#070b14] aspect-[16/10] shadow-2xl">
        <video
          src="/ref-home/hiverift/hr-sticky-erp.mp4"
          poster="/case-studies/image_05.webp"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-label="HiveRift enterprise software and ERP systems showcase"
          className="w-full h-full object-cover"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70 m-0">
            Domain-Native Enterprise Architecture
          </p>
          <p className="text-sm sm:text-[15px] font-medium text-white mt-1 m-0">
            Custom ERP, CRM, portals, and integrations built around real operational workflows.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {SOLUTION_PILLARS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs font-medium text-white/85 hover:text-white transition-colors no-underline"
          >
            <span className="truncate">{item.label}</span>
            <ArrowUpRight size={13} className="shrink-0 text-[#93c5fd]" />
          </Link>
        ))}
      </div>
    </div>
  );
}
