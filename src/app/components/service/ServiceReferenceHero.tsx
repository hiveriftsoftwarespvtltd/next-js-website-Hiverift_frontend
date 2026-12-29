"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SimplexGradientCanvas } from "@/app/components/home/SimplexGradientCanvas";

export interface ServiceHeroMetric {
  val: string;
  label: string;
}

export type HeroAccentVariant = "cobalt" | "indigo" | "slate" | "teal" | "midnight";

const VARIANT_SHADER_COLORS: Record<HeroAccentVariant, string> = {
  cobalt: "#000775",
  indigo: "#12104a",
  slate: "#0b1930",
  teal: "#042536",
  midnight: "#061438",
};

export interface ServiceReferenceHeroProps {
  badge: string;
  accentVariant?: HeroAccentVariant;
  breadcrumbLabel?: string;
  backHref?: string;
  backLabel?: string;
  titleLeading: string;
  titleHighlight: string;
  titleTrailing?: string;
  description: string;
  subDescription?: string;
  primaryCtaLabel: string;
  onPrimaryCtaClick: () => void;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  onSecondaryCtaClick?: () => void;
  trustBadges?: string[];
  metrics?: ServiceHeroMetric[];
  showcase: ReactNode;
}

function renderMaskedWords(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return words.map((word, idx) => (
    <span key={`${word}-${idx}`}>
      <span className="hr-srv-word-mask">
        <span className="hr-srv-word">{word}</span>
      </span>
      {idx < words.length - 1 ? " " : ""}
    </span>
  ));
}

function renderHighlightWords(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;
  const leading = words.slice(0, -1);
  const lastWord = words[words.length - 1];
  return (
    <>
      {leading.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span className="hr-srv-word-mask">
            <span className="hr-srv-word hr-srv-h1-accent">{word}</span>
          </span>{" "}
        </span>
      ))}
      <span className="hr-srv-scribble-highlight">
        <span className="hr-srv-word-mask">
          <span className="hr-srv-word hr-srv-h1-accent">{lastWord}</span>
        </span>
        <svg
          className="hr-scribble-svg"
          viewBox="0 0 220 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          style={{ bottom: "-10px", height: "14px" }}
        >
          <path d="M4 18.5C58 8.5 148 5.5 216 14.5" />
        </svg>
      </span>
    </>
  );
}

function renderWaveLabel(label: string) {
  return (
    <span className="hr-wave-btn-inner" aria-hidden="true">
      {Array.from(label).map((ch, idx) => (
        <span
          key={`${ch}-${idx}`}
          className="hr-wave-char"
          style={{ "--char-idx": idx } as React.CSSProperties}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

export function ServiceReferenceHero({
  badge,
  accentVariant = "cobalt",
  breadcrumbLabel,
  backHref = "/services",
  backLabel = "All Services",
  titleLeading,
  titleHighlight,
  titleTrailing,
  description,
  subDescription,
  primaryCtaLabel,
  onPrimaryCtaClick,
  secondaryCtaLabel,
  secondaryCtaHref = "#capabilities",
  onSecondaryCtaClick,
  trustBadges,
  metrics,
  showcase,
}: ServiceReferenceHeroProps) {
  const marqueeLabel = (breadcrumbLabel || badge).toUpperCase();

  return (
    <>
      <section className="hr-srv-hero-stage" aria-label={breadcrumbLabel || badge}>
        <div className="hr-srv-hero-panel">
          <SimplexGradientCanvas
            color1={VARIANT_SHADER_COLORS[accentVariant]}
            speed={850}
            blendingMode="organic"
          />

          <div data-srv-hero-parallax="" className="hr-srv-hero-inner">
            {/* Minimalist Editorial Top Bar */}
            <div className="hr-srv-breadcrumb" data-srv-hero-fade="">
              <div className="flex flex-wrap items-center gap-3">
                <Link href={backHref} className="hr-srv-back-pill">
                  <ArrowLeft size={14} />
                  <span>{backLabel}</span>
                </Link>
                {breadcrumbLabel && (
                  <span className="hr-srv-crumb-current">{breadcrumbLabel}</span>
                )}
              </div>

              <div className="hr-srv-eyebrow">
                <span className="hr-srv-eyebrow-dot" aria-hidden="true" />
                <span>{badge}</span>
              </div>
            </div>

            {/* 12-Col Original Editorial Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Editorial Typography & Wave CTAs */}
              <div className="lg:col-span-6">
                <h1 className="hr-srv-h1">
                  {renderMaskedWords(titleLeading)}{" "}
                  {renderHighlightWords(titleHighlight)}
                  {titleTrailing ? <> {renderMaskedWords(titleTrailing)}</> : null}
                </h1>

                <p className="hr-srv-hero-lead" data-srv-hero-fade="">
                  {description}
                </p>

                {subDescription && (
                  <p
                    className="mt-3 max-w-[580px] text-sm leading-relaxed text-white/60"
                    data-srv-hero-fade=""
                  >
                    {subDescription}
                  </p>
                )}

                <div className="hr-srv-btn-row" data-srv-hero-fade="">
                  <button
                    type="button"
                    onClick={onPrimaryCtaClick}
                    aria-label={primaryCtaLabel}
                    className="hr-wave-btn hr-wave-btn--cobalt"
                  >
                    {renderWaveLabel(primaryCtaLabel)}
                    <ArrowRight size={15} className="ml-2 shrink-0" aria-hidden="true" />
                  </button>

                  {secondaryCtaLabel &&
                    (onSecondaryCtaClick ? (
                      <button
                        type="button"
                        onClick={onSecondaryCtaClick}
                        aria-label={secondaryCtaLabel}
                        className="hr-wave-btn"
                      >
                        {renderWaveLabel(secondaryCtaLabel)}
                      </button>
                    ) : (
                      <a
                        href={secondaryCtaHref}
                        aria-label={secondaryCtaLabel}
                        className="hr-wave-btn"
                      >
                        {renderWaveLabel(secondaryCtaLabel)}
                      </a>
                    ))}
                </div>

                {metrics && metrics.length > 0 && (
                  <div className="hr-srv-metrics-row" data-srv-hero-fade="">
                    {metrics.map((metric) => (
                      <div key={metric.label} className="hr-srv-metric-cell">
                        <div className="hr-srv-metric-val">{metric.val}</div>
                        <div className="hr-srv-metric-label">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                {trustBadges && trustBadges.length > 0 && (
                  <div className="hr-srv-trust-strip" data-srv-hero-fade="">
                    {trustBadges.map((item) => (
                      <span key={item} className="hr-srv-trust-item">
                        <span className="hr-srv-trust-dot" aria-hidden="true" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Framed Editorial Showcase */}
              <div className="lg:col-span-6" data-srv-showcase="">
                <div className="hr-srv-showcase-frame">{showcase}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Kinetic Editorial Marquee Divider (Matching Original Studio Aesthetic) */}
      <div className="hr-srv-kinetic-ribbon" aria-hidden="true">
        <div className="hr-srv-kinetic-track">
          <span>{marqueeLabel} &nbsp;&bull;&nbsp; HIVERIFT STUDIO &nbsp;&bull;&nbsp; {marqueeLabel} &nbsp;&bull;&nbsp; ENGINEERING EXCELLENCE &nbsp;&bull;&nbsp; </span>
          <span>{marqueeLabel} &nbsp;&bull;&nbsp; HIVERIFT STUDIO &nbsp;&bull;&nbsp; {marqueeLabel} &nbsp;&bull;&nbsp; ENGINEERING EXCELLENCE &nbsp;&bull;&nbsp; </span>
        </div>
      </div>
    </>
  );
}
