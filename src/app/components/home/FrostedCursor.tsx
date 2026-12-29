"use client";

import { useEffect, useRef, useState } from "react";

interface FrostedCursorProps {
  /** Ref to the container whose `.hr-work-card` elements activate the cursor */
  containerRef: React.RefObject<HTMLElement | null>;
  label?: string;
}

/**
 * Custom pointer-following frosted-glass circular "View" indicator matching
 * hiveriftnew.vercel.app's Salient portfolio hover cursor (desktop fine pointer only).
 */
export function FrostedCursor({
  containerRef,
  label = "View",
}: FrostedCursorProps) {
  const pillRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;
    let isActive = false;
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;

    const animate = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%) scale(${isActive ? 1 : 0.72})`;
      }
      if (isActive || Math.abs(targetX - curX) > 0.5 || Math.abs(targetY - curY) > 0.5) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest(".hr-work-card-img-wrap");
      targetX = e.clientX;
      targetY = e.clientY;
      if (card) {
        if (!isActive) {
          curX = targetX;
          curY = targetY;
          isActive = true;
          setVisible(true);
        }
        startLoop();
      } else if (isActive) {
        isActive = false;
        setVisible(false);
        startLoop();
      }
    };

    const onPointerLeave = () => {
      if (isActive) {
        isActive = false;
        setVisible(false);
        startLoop();
      }
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [containerRef]);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`hr-frosted-cursor ${visible ? "is-visible" : ""}`}
    >
      <span>{label}</span>
    </div>
  );
}
