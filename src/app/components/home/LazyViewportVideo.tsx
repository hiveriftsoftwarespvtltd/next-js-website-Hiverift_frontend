"use client";

import { useEffect, useRef, useState } from "react";

interface LazyViewportVideoProps {
  src: string;
  poster: string;
  className?: string;
  ariaHidden?: boolean;
  "aria-label"?: string;
}

/**
 * Viewport-aware video player for below-the-fold homepage showcases.
 * Keeps initial transfer near zero (`preload="none"` + WebP poster) and
 * begins playback only when scrolled within 250px of the viewport.
 */
export function LazyViewportVideo({
  src,
  poster,
  className,
  ariaHidden = true,
  "aria-label": ariaLabel,
}: LazyViewportVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const inViewRef = useRef(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (!prefersReducedMotion && el.readyState >= 2) {
            el.play().catch(() => {});
          }
        } else if (!el.paused) {
          el.pause();
        }
      },
      { rootMargin: "250px 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [src]);

  const handleCanPlay = () => {
    const el = videoRef.current;
    if (!el || !inViewRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.play().catch(() => {});
  };

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      preload={shouldLoad ? "metadata" : "none"}
      onCanPlay={handleCanPlay}
      aria-hidden={ariaHidden}
      aria-label={ariaLabel}
      className={className}
    />
  );
}
