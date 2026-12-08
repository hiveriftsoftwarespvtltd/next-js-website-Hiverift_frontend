import { NextRequest, NextResponse } from "next/server";
import { blogPosts } from "@/app/data/blogData";

const OBJECT_ID_REGEX = /^[a-f0-9]{24}$/i;
const NUMERIC_ID_REGEX = /^\d+$/;
const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_CACHE_ENTRIES = 1000;

const LEGACY_BLOG_SLUG_REDIRECTS: Record<string, string> = {
  "sample-website-design-and-development-process-step-by-step-guide":
    "website-design-and-development-process-beginner-guide",
};

// Verified GSC ID -> canonical slug fallback used only if the live API lookup fails.
const GSC_BLOG_ID_FALLBACK: Record<string, string> = {
  "6b0566d96f107d02fe077071": "website-design-and-development-process-beginner-guide",
  "6ab39e85797dc8ad04808a9d": "how-to-build-a-successful-digital-product-in-2026",
  "6acf85c2a1febf8405eb0174": "mobile-app-accessibility-design-guide",
  "6a6d9a2554dbdacadce080b0": "practical-ai-integration-how-businesses-can-automate-workflows-today",
  "6ad6f773a5cdbe20d50cc59b": "keyword-cannibalization-why-your-website-pages-compete-in-google",
  "6acf85c2a1febf8405eb0183": "business-process-documentation-employees-use",
  "6acf85c2a1febf8405eb9855": "technical-seo-javascript-websites-content-discovery",
  "6acf85c2a1febf8405eb9845": "customer-feedback-loops-turning-support-conversations-into-better-services",
  "6aca3dc6c288b9b950901a80": "how-to-build-a-strong-customer-retention-strategy-with-email-marketing-in-2026",
  "6ae2cf507c74043aa3352260": "why-website-traffic-drops-suddenly-digital-marketing-issues-businesses-should-check",
  "6ae32a4e7c74043aa335228f": "legacy-software-modernization-updating-older-systems-without-disrupting-business-operations",
  "6acf85c2a1febf8405eb9841": "mobile-app-analytics-events-measuring-actions-that-reveal-real-user-behaviour",
  "6ae1ebfb7c74043aa3352232": "mobile-app-onboarding-why-first-time-users-leave-before-getting-started",
  "6acf85c2a1febf8405eb0179": "ai-model-monitoring-quality-after-deployment",
  "6acf85c2a1febf8405eb9856": "mobile-app-release-readiness-checklist",
  "6ae1e9cc7c74043aa335222c": "why-website-visitors-dont-convert-into-leads-problems-businesses-often-miss",
  "6ae1eab97c74043aa335222f": "why-google-search-impressions-increase-but-website-clicks-stay-low",
  "6b056ee26f107d02fe0770cf": "how-to-build-a-website-for-a-small-business-simple-guide",
  "6b0573ec6f107d02fe077107": "online-store-website-cost-in-mumbai-beginner-budget-guide",
  "6ae2d8a17c74043aa3352275": "email-marketing-deliverability-why-business-emails-land-in-spam-instead-of-the-inbox",
  "6ace238aa1febf8405eb97f7": "how-to-optimize-ecommerce-product-pages-for-search-intent-and-organic-visibility-in-2026",
};

const idToSlugCache = new Map<string, { slug: string; expiresAt: number }>();

function buildRedirectUrl(targetPath: string, request: NextRequest): URL {
  const rawHost =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  const forwardedHost = rawHost?.split(",")[0].trim();
  const rawProto =
    request.headers.get("x-forwarded-proto") ||
    request.nextUrl.protocol.replace(":", "") ||
    "https";
  const forwardedProto = rawProto.split(",")[0].trim() || "https";

  return forwardedHost
    ? new URL(targetPath, `${forwardedProto}://${forwardedHost}`)
    : new URL(targetPath, request.url);
}

async function resolveBlogSlugFromId(idOrSlug: string): Promise<string | null> {
  const staticSlug = LEGACY_BLOG_SLUG_REDIRECTS[idOrSlug];
  if (staticSlug) return staticSlug;

  const isNumericId = NUMERIC_ID_REGEX.test(idOrSlug);
  const isObjectId = OBJECT_ID_REGEX.test(idOrSlug);
  if (!isNumericId && !isObjectId) return null;

  if (isNumericId) {
    const numId = Number(idOrSlug);
    const localPost = blogPosts.find((p) => p.id === numId);
    if (localPost?.slug) return localPost.slug;
  }

  const cached = idToSlugCache.get(idOrSlug);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.slug;
  }

  const apiBase = (
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "https://api.hiverift.com/api/v1"
  ).replace(/\/+$/, "");

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(`${apiBase}/blogs/${encodeURIComponent(idOrSlug)}`, {
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (res.ok) {
      const json = await res.json();
      const slug = json?.data?.slug;
      if (
        typeof slug === "string" &&
        slug.trim() &&
        slug.trim() !== idOrSlug &&
        !OBJECT_ID_REGEX.test(slug.trim())
      ) {
        const cleanSlug = slug.trim();
        if (idToSlugCache.size >= MAX_CACHE_ENTRIES) {
          const oldestKey = idToSlugCache.keys().next().value;
          if (oldestKey) idToSlugCache.delete(oldestKey);
        }
        idToSlugCache.set(idOrSlug, {
          slug: cleanSlug,
          expiresAt: Date.now() + CACHE_TTL_MS,
        });
        return cleanSlug;
      }
    }
  } catch {
    // Fall through to verified GSC ID fallback map on transient API timeout/error
  }

  return GSC_BLOG_ID_FALLBACK[idOrSlug] || null;
}

/**
 * Handles permanent 301 redirects (retired URLs and raw blog ID URLs) and 410 Gone responses.
 */
export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/";

  if (pathname === "/pricing" || pathname === "/landing-contact") {
    return NextResponse.redirect(buildRedirectUrl("/contact", request), 301);
  }

  if (pathname === "/q" || pathname.startsWith("/q/")) {
    return new NextResponse("410 Gone: This resource has been permanently removed.", {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex",
      },
    });
  }

  const blogMatch = pathname.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) {
    let segment = blogMatch[1];
    try {
      segment = decodeURIComponent(segment);
    } catch {
      // Keep original segment if malformed percent-encoding
    }
    segment = segment.trim();

    const targetSlug = await resolveBlogSlugFromId(segment);
    if (targetSlug && targetSlug !== segment) {
      return NextResponse.redirect(
        buildRedirectUrl(`/blog/${targetSlug}`, request),
        301
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/pricing",
    "/pricing/:path*",
    "/landing-contact",
    "/landing-contact/:path*",
    "/q",
    "/q/:path*",
    "/blog/:path*",
  ],
};
