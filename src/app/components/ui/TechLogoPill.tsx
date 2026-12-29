"use client";

import { Cpu } from "lucide-react";
import { resolveTechLogos } from "@/app/utils/techLogos";

interface TechLogoPillProps {
  label: string;
  variant?: "light" | "cool" | "cobalt" | "dark" | "row";
  className?: string;
}

export function TechLogoPill({
  label,
  variant = "light",
  className = "",
}: TechLogoPillProps) {
  const logos = resolveTechLogos(label);

  const renderIconBadges = (darkSurface: boolean) => {
    if (logos.length === 0) {
      return (
        <span
          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
            darkSurface
              ? "bg-white/15 text-[#93c5fd]"
              : "bg-[#3452ff]/10 text-[#3452ff]"
          }`}
          aria-hidden="true"
        >
          <Cpu size={12} />
        </span>
      );
    }

    return (
      <span className="inline-flex items-center -space-x-1 shrink-0">
        {logos.map((logo) => (
          <span
            key={logo.src}
            className={`w-5 h-5 rounded-md flex items-center justify-center p-0.5 shrink-0 ${
              darkSurface
                ? "bg-white shadow-xs"
                : "bg-white border border-black/[0.06] shadow-2xs"
            }`}
          >
            <img
              src={logo.src}
              alt={`${logo.alt} logo`}
              width={16}
              height={16}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain"
            />
          </span>
        ))}
      </span>
    );
  };

  if (variant === "row") {
    return (
      <div
        className={`hr-srv-card p-3 flex items-center gap-3 text-xs font-semibold text-[#07090f] ${className}`.trim()}
      >
        {renderIconBadges(false)}
        <span className="leading-snug">{label}</span>
      </div>
    );
  }

  if (variant === "cobalt" || variant === "dark") {
    return (
      <span
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/15 border border-white/20 text-white text-xs sm:text-[13px] font-medium ${className}`.trim()}
      >
        {renderIconBadges(true)}
        <span>{label}</span>
      </span>
    );
  }

  const surfaceStyles =
    variant === "cool"
      ? "bg-[#f0f2f6] hover:bg-white border-black/[0.08] hover:border-[#3452ff]/35"
      : "bg-[#f8f9fc] hover:bg-white border-black/[0.08] hover:border-[#3452ff]/35";

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-[#07090f] font-medium text-xs shadow-[0_2px_6px_-2px_rgba(7,9,15,0.06)] hover:shadow-[0_6px_16px_-6px_rgba(52,82,255,0.18)] transition-all duration-200 ${surfaceStyles} ${className}`.trim()}
    >
      {renderIconBadges(false)}
      <span>{label}</span>
    </span>
  );
}
