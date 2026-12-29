"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";

interface WaveButtonProps {
  label: string;
  href: string;
  variant?: "outline" | "cobalt" | "black" | "hero" | "commerce";
  className?: string;
}

/**
 * Pill CTA replicating Salient's character-staggered wave hover transition.
 * `variant="hero"` matches the exact reference hero CTA border, sizing, and
 * `nectar_cta_letter_animation` character-wave effect.
 */
export function WaveButton({
  label,
  href,
  variant = "outline",
  className = "",
}: WaveButtonProps) {
  const [waveTick, setWaveTick] = useState(0);

  if (variant === "hero" || variant === "commerce") {
    const isCommerce = variant === "commerce";
    return (
      <Link
        href={href}
        aria-label={label}
        className={`${isCommerce ? "hr-studio-cta" : "hr-hero-cta-pill"} ${waveTick > 0 ? "is-waving" : ""} ${className}`}
        onMouseEnter={() => {
          if (typeof window !== "undefined" && window.innerWidth > 999) {
            setWaveTick((n) => n + 1);
          }
        }}
      >
        <span
          className={isCommerce ? "hr-studio-cta-text" : "hr-hero-cta-text"}
          key={waveTick}
        >
          {Array.from(label).map((ch, idx) =>
            ch === " " ? (
              isCommerce ? "\u00A0" : " "
            ) : (
              <span
                key={`${idx}-${ch}`}
                className={isCommerce ? "hr-studio-cta-char" : "hr-hero-cta-char"}
                style={{ animationDelay: `${0.015 * idx}s` } as CSSProperties}
              >
                {ch}
              </span>
            )
          )}
        </span>
      </Link>
    );
  }

  const variantClass =
    variant === "cobalt"
      ? "hr-wave-btn--cobalt"
      : variant === "black"
        ? "hr-wave-btn--black"
        : "";

  return (
    <Link href={href} className={`hr-wave-btn ${variantClass} ${className}`}>
      <span className="hr-wave-btn-inner">
        {Array.from(label).map((ch, idx) => (
          <span
            key={`${idx}-${ch}`}
            className="hr-wave-char"
            style={{ "--char-idx": idx } as CSSProperties}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
    </Link>
  );
}
