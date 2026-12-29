"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Single centralized Lenis + GSAP ScrollTrigger engine scoped to the homepage.
 * Drives Lenis via GSAP's ticker, syncs ScrollTrigger updates, handles smooth
 * in-page anchor scrolling below the fixed header, and respects prefers-reduced-motion.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Ensure browser refresh on homepage starts cleanly at top so initial Hero
    // entrance animations always replay (without affecting internal pages or hash links).
    const prevScrollRestoration =
      typeof window !== "undefined" && "scrollRestoration" in window.history
        ? window.history.scrollRestoration
        : null;
    if (!window.location.hash) {
      if (prevScrollRestoration !== null) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      return () => {
        if (prevScrollRestoration !== null) {
          window.history.scrollRestoration = prevScrollRestoration;
        }
      };
    }

    const isTouchDevice =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );

    // Match reference nectar-smooth-scroll.js damping (lerp ~ 0.085) on pointer/wheel devices;
    // keep native momentum touch scrolling smooth on mobile phones.
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: isTouchDevice ? 1 : 1.2,
      prevent: (node) =>
        Boolean(node.closest("[data-lenis-prevent], .ReactModal__Content")),
    });

    if (!window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
    }

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Expose safe helper for hash anchor clicks inside homepage sections
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash) as HTMLElement | null;
      if (!target) return;

      e.preventDefault();
      lenis.scrollTo(target, {
        offset: -84,
        duration: 1.15,
      });
    };
    document.addEventListener("click", handleAnchorClick);

    const handleRefreshEvent = () => {
      requestAnimationFrame(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      });
    };
    window.addEventListener("hr-scroll-refresh", handleRefreshEvent);
    window.addEventListener("load", handleRefreshEvent);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(handleRefreshEvent).catch(() => {});
    }

    const settleTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 550);

    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener("hr-scroll-refresh", handleRefreshEvent);
      window.removeEventListener("load", handleRefreshEvent);
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
      if (prevScrollRestoration !== null) {
        window.history.scrollRestoration = prevScrollRestoration;
      }
    };
  }, []);

  return <>{children}</>;
}
