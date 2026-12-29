"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LottieBox } from "./LottieBox";

/**
 * Elevate section matching the reference website's editorial typography stack,
 * staggered alignments, blue origami bird Lottie, and smooth 1.7s opacity reveal.
 */
export function ElevateMarqueeWords() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = stackRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || window.innerWidth < 1000) {
      gsap.set(el, { opacity: 1, clearProps: "opacity" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.7,
          ease: "power3.out",
          clearProps: "opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hr-elevate-section"
      aria-label="Elevate your business"
    >
      <div className="hr-elevate-container">
        <div ref={stackRef} className="hr-elevate-stack">
          <div className="hr-elevate-line-1">
            <h2 className="hr-elevate-word">ELEVATE</h2>
            <div className="hr-elevate-lottie">
              <LottieBox
                src="/ref-home/lottie/lottie_elevate.json"
                loop={true}
                speed={0.7}
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="hr-elevate-line-2">
            <h2 className="hr-elevate-word">YOUR</h2>
          </div>

          <div className="hr-elevate-line-3">
            <h2 className="hr-elevate-word">BUSINESS</h2>
          </div>
        </div>
      </div>
    </section>
  );
}
