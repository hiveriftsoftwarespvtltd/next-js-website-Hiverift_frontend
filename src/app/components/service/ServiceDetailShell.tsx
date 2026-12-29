"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HomeRefHeader } from "@/app/components/home/HomeRefHeader";
import { SmoothScrollProvider } from "@/app/components/home/SmoothScrollProvider";
import { HomeObsidianFooter } from "@/app/components/home/HomeObsidianFooter";
import "@/app/components/home/home-reference.css";
import "@/app/components/service/service-reference.css";

interface ServiceDetailShellProps {
  children: ReactNode;
}

export function ServiceDetailShell({ children }: ServiceDetailShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const rootEl = rootRef.current;
    if (!rootEl) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Word-by-word masked reveal for hero headline
      const words = rootEl.querySelectorAll(".hr-srv-word");
      if (words.length > 0) {
        gsap.from(words, {
          yPercent: 112,
          opacity: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: "power4.out",
          clearProps: "transform,opacity",
        });
      }

      // 2. Hero staggered lead, breadcrumb, CTAs, metrics
      const heroFades = rootEl.querySelectorAll("[data-srv-hero-fade]");
      if (heroFades.length > 0) {
        gsap.from(heroFades, {
          y: 22,
          opacity: 0,
          duration: 0.72,
          stagger: 0.07,
          delay: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      // 3. Interactive Hero Showcase entrance + gentle scrub depth on desktop
      const showcases = rootEl.querySelectorAll("[data-srv-showcase]");
      showcases.forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          scale: 0.97,
          duration: 0.85,
          delay: 0.22,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1000px)", () => {
        const heroInner = rootEl.querySelector("[data-srv-hero-parallax]");
        const heroStage = rootEl.querySelector(".hr-srv-hero-stage");
        if (heroInner && heroStage) {
          gsap.to(heroInner, {
            y: 54,
            opacity: 0.86,
            ease: "none",
            scrollTrigger: {
              trigger: heroStage,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });

      // 4. Scroll-triggered section headers & content blocks
      const reveals = rootEl.querySelectorAll<HTMLElement>("[data-srv-reveal]");
      reveals.forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.78,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        });
      });

      // 5. Dark rounded panel clipping mask reveal (reference-matched obsidian wipe)
      const darkPanels = rootEl.querySelectorAll<HTMLElement>("[data-srv-dark-clip]");
      darkPanels.forEach((panel) => {
        gsap.from(panel, {
          clipPath: "inset(6% 2% 6% 2% round 26px)",
          y: 28,
          opacity: 0.85,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "clipPath,transform,opacity",
          scrollTrigger: {
            trigger: panel,
            start: "top 86%",
            once: true,
          },
        });
      });

      // 6. Image clipping reveal transitions ([data-srv-img-clip])
      const imgClips = rootEl.querySelectorAll<HTMLElement>("[data-srv-img-clip]");
      imgClips.forEach((wrap) => {
        const innerImg = wrap.querySelector<HTMLElement>("img");
        gsap.from(wrap, {
          clipPath: "inset(10% 4% 10% 4% round 16px)",
          opacity: 0.7,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "clipPath,opacity",
          scrollTrigger: {
            trigger: wrap,
            start: "top 90%",
            once: true,
          },
        });
        if (innerImg) {
          gsap.from(innerImg, {
            scale: 1.09,
            duration: 1.0,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: wrap,
              start: "top 90%",
              once: true,
            },
          });
        }
      });

      // 7. Staggered card grids ([data-srv-stagger] parent -> [data-srv-card] children)
      const staggerGroups = rootEl.querySelectorAll<HTMLElement>("[data-srv-stagger]");
      staggerGroups.forEach((group) => {
        const cards = group.querySelectorAll<HTMLElement>("[data-srv-card]");
        if (cards.length === 0) return;

        const adaptiveStagger = Math.min(0.055, 0.42 / Math.max(cards.length, 1));
        gsap.from(cards, {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: adaptiveStagger,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: group,
            start: "top 94%",
            once: true,
          },
        });
      });
    }, rootRef);

    const refreshRaf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelAnimationFrame(refreshRaf);
      ctx.revert();
    };
  }, []);

  return (
    <SmoothScrollProvider>
      <div ref={rootRef} className="hr-srv-page min-h-screen flex flex-col">
        <HomeRefHeader />
        <main className="flex-1">{children}</main>
        <HomeObsidianFooter />
      </div>
    </SmoothScrollProvider>
  );
}
