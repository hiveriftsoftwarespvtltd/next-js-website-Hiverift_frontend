"use client";

import { useEffect, useRef, useState } from "react";
import { getBlogFallbackImage } from "@/app/data/blogData";

interface BlogImageProps {
  src?: string;
  alt: string;
  title?: string;
  category?: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
  fetchPriority?: "high" | "low" | "auto";
}

function getNextFallbackSrc(
  currentSrc: string,
  category: string,
  triedProd: boolean,
  triedFallback: boolean
): { nextSrc: string | null; retriedProd: boolean; appliedFallback: boolean } {
  if (!triedProd && currentSrc.includes("http://localhost:7001")) {
    return {
      nextSrc: currentSrc.replace("http://localhost:7001", "https://api.hiverift.com"),
      retriedProd: true,
      appliedFallback: false,
    };
  }

  if (!triedFallback) {
    return {
      nextSrc: getBlogFallbackImage(category),
      retriedProd: triedProd,
      appliedFallback: true,
    };
  }

  return { nextSrc: null, retriedProd: triedProd, appliedFallback: true };
}

/**
 * Hydration-safe blog image component:
 * - Recovers from images that returned 404 before React hydrated (`complete && naturalWidth === 0`)
 * - Retries localhost:7001 -> api.hiverift.com once, then falls back to category placeholder once (no loops)
 */
export function BlogImage({
  src,
  alt,
  title,
  category = "Business Growth",
  width,
  height,
  className,
  loading,
  decoding = "async",
  fetchPriority,
}: BlogImageProps) {
  const initialSrc = src && src.trim() ? src.trim() : getBlogFallbackImage(category);
  const [imgSrc, setImgSrc] = useState(initialSrc);
  const imgRef = useRef<HTMLImageElement>(null);
  const triedProdRef = useRef(false);
  const triedFallbackRef = useRef(!src || !src.trim());

  useEffect(() => {
    const nextInitial = src && src.trim() ? src.trim() : getBlogFallbackImage(category);
    triedProdRef.current = false;
    triedFallbackRef.current = !src || !src.trim();
    setImgSrc(nextInitial);
  }, [src, category]);

  const advanceFallback = (failedSrc: string) => {
    const result = getNextFallbackSrc(
      failedSrc,
      category,
      triedProdRef.current,
      triedFallbackRef.current
    );
    triedProdRef.current = result.retriedProd;
    triedFallbackRef.current = result.appliedFallback;
    if (result.nextSrc && result.nextSrc !== failedSrc) {
      setImgSrc(result.nextSrc);
    }
  };

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) {
      advanceFallback(el.currentSrc || el.src || imgSrc);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imgSrc]);

  return (
    <img
      ref={imgRef}
      src={imgSrc}
      alt={alt}
      title={title}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      className={className}
      onError={(e) => {
        const target = e.currentTarget;
        advanceFallback(target.currentSrc || target.src || imgSrc);
      }}
    />
  );
}
