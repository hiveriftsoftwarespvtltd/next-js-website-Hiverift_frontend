"use client";

import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";

interface LottieBoxProps {
  src: string;
  loop?: boolean;
  speed?: number;
  className?: string;
  rotate90?: boolean;
  whiteStroke?: boolean;
}

/**
 * Loads a static reference Lottie JSON asset from /public/ref-home/lottie/*
 * and plays smoothly once visible in the viewport.
 */
export function LottieBox({
  src,
  loop = true,
  speed = 1,
  className = "",
  rotate90 = false,
  whiteStroke = false,
}: LottieBoxProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let anim: AnimationItem | null = null;
    let cancelled = false;
    let observer: IntersectionObserver | null = null;

    (async () => {
      try {
        const [lottieModule, res] = await Promise.all([
          import("lottie-web"),
          fetch(src),
        ]);
        if (cancelled || !res.ok) return;
        const animationData = await res.json();
        if (cancelled) return;

        const lottie = lottieModule.default;
        el.innerHTML = "";
        anim = lottie.loadAnimation({
          container: el,
          renderer: "svg",
          loop,
          autoplay: false,
          animationData,
        });
        if (speed !== 1) {
          anim.setSpeed(speed);
        }

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          anim.goToAndStop(
            !loop && anim.totalFrames > 0 ? anim.totalFrames - 1 : 0,
            true
          );
          return;
        }

        observer = new IntersectionObserver(
          (entries) => {
            if (entries[0]?.isIntersecting) {
              anim?.play();
              if (!loop) {
                observer?.disconnect();
              }
            } else if (loop) {
              anim?.pause();
            }
          },
          { threshold: 0.01, rootMargin: "120px 0px" }
        );
        observer.observe(el);
      } catch {
        // Non-fatal fallback if client aborts navigation before JSON completes
      }
    })();

    return () => {
      cancelled = true;
      observer?.disconnect();
      anim?.destroy();
    };
  }, [src, loop, speed]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`${className} ${whiteStroke ? "[&_path]:!stroke-white" : ""}`}
      style={rotate90 ? { transform: "rotate(90deg)" } : undefined}
    />
  );
}
