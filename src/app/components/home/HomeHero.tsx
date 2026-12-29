"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SimplexGradientCanvas } from "./SimplexGradientCanvas";
import { WaveButton } from "./WaveButton";

const HERO_AVATARS = [
  {
    src: "/ref-home/main/2022/07/blue-1-140x140.jpg",
    alt: "HiveRift Enterprise Client",
  },
  {
    src: "/ref-home/main/2022/07/dmitriy-zub-w4NPe3L9_E8-unsplash-140x140.jpg",
    alt: "HiveRift Founder Partner",
  },
  {
    src: "/ref-home/main/2022/08/face-3-140x140.jpg",
    alt: "HiveRift Growth Client",
  },
  {
    src: "/ref-home/main/2022/08/face-4-140x140.jpg",
    alt: "HiveRift CTO Partner",
  },
];

export function HomeHero() {
  const stageRef = useRef<HTMLElement>(null);
  const parallaxLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1000px)", () => {
        // Exact reference downward parallax (+0.4 * scrollY, Salient intensity="-4"):
        // As the user scrolls down, hero inner content glides downward into the
        // rounded bottom clip-path edge while ELEVATE YOUR BUSINESS rises over it.
        gsap.fromTo(
          parallaxLayerRef.current,
          { y: 0 },
          {
            y: () => (stageRef.current?.offsetHeight || 1047) * 0.4,
            ease: "none",
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={stageRef} className="hr-hero-stage" aria-label="Hero">
      <div className="hr-hero-clipped">
        {/* Animated SimplexNoise shader matching reference (#000775 organic over #000000, 1.3s fade-in) */}
        <SimplexGradientCanvas
          color1="#000775"
          speed={850}
          blendingMode="organic"
          className="hr-hero-canvas-fade"
        />

        {/* Entire inner content layer glides downward (+0.4x) on scroll into the clipped bottom */}
        <div ref={parallaxLayerRef} className="hr-hero-parallax-layer">
          <div className="hr-hero-inner-grid">
            <div className="hr-hero-col-left">
              <h1 className="hr-hero-title">
                Websites{" "}
                <em className="hr-scribble-word">
                  <strong>built</strong>
                  <svg
                    className="hr-scribble-svg"
                    role="presentation"
                    viewBox="-400 -55 730 60"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="m -383.25 -6 c 55.25 -22 130.75 -33.5 293.25 -38 c 54.5 -0.5 195 -2.5 401 15"
                      stroke="#ffffff"
                      pathLength={1}
                      strokeWidth={8}
                      fill="none"
                    />
                  </svg>
                </em>{" "}
                to convert customers
              </h1>

              <div className="hr-hero-cta-wrap">
                <WaveButton label="Explore Services" href="#features" variant="hero" />
              </div>
            </div>

            <div className="hr-hero-right hr-hero-col-right">
              <p className="hr-hero-desc">
                HiveRift engineers sub-second corporate websites, custom ERP/CRM
                portals, eCommerce stores &amp; AI systems in Sector 8 Dwarka,
                New Delhi.
              </p>

              <div className="hr-avatar-row">
                {HERO_AVATARS.map((avatar, index) => (
                  <div
                    key={avatar.src}
                    className="hr-avatar-item"
                    style={{ zIndex: 100 - index }}
                  >
                    <img
                      src={avatar.src}
                      alt={avatar.alt}
                      width={40}
                      height={40}
                      decoding="async"
                    />
                  </div>
                ))}
              </div>

              <Link
                href="/case-studies"
                className="hr-rating-badge"
                aria-label="Rated 4.9 out of 5 across 1,000+ HiveRift builds"
              >
                <span className="hr-rating-star" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M12.0006 18.26L4.94715 22.2082L6.52248 14.2799L0.587891 8.7918L8.61493 7.84006L12.0006 0.5L15.3862 7.84006L23.4132 8.7918L17.4787 14.2799L19.054 22.2082L12.0006 18.26Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <strong>4.9</strong>
                <span className="hr-rating-sep">&middot;</span>
                <span className="hr-rating-count">
                  1,000+ Projects Delivered &middot; 150+ Clients
                </span>
              </Link>
            </div>
          </div>

          {/* Glass studio platform showcase */}
          <div className="hr-hero-studio-wrap">
            <div className="hr-hero-glass-frame">
              <img
                src="/ref-home/hiverift/landing-toolbar-hr.png"
                alt="HiveRift Platform Workspace Header"
                width={2400}
                height={92}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <img
                src="/ref-home/hiverift/hero-studio-hr.png"
                alt="HiveRift Platform Blueprint Studio"
                width={1900}
                height={714}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
