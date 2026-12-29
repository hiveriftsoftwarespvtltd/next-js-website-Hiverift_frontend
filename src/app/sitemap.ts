import type { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

import { blogPosts } from "@/app/data/blogData";
import { FULL_INDUSTRIES_DATA } from "@/app/data/industryDetailsFull";
import { getAllIndustryKeywordParams } from "@/app/data/industryKeywordsData";
import { LOCATIONS_DATA } from "@/app/data/locationsData";
import { portfolioProjects } from "@/app/data/portfolioProjects";
import { getAllRealEstateKeywordSlugs } from "@/app/data/realEstateKeywordsData";
import { API_BASE_URL } from "@/app/config/api.config";
import { IS_STAGING } from "@/app/utils/seo";

const OBJECT_ID_OR_NUMERIC_REGEX = /^([a-f0-9]{24}|\d+)$/i;

async function fetchLiveBlogSitemapEntries(baseUrl: string): Promise<MetadataRoute.Sitemap> {
  try {
    const apiBase = API_BASE_URL.replace(/\/$/, "");
    const res = await fetch(`${apiBase}/blogs`, {
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const json = await res.json();
      const items = Array.isArray(json?.data) ? json.data : [];
      const seen = new Set<string>();
      const entries: MetadataRoute.Sitemap = [];

      for (const item of items) {
        if (item?.isPublished === false) continue;
        const slug = typeof item?.slug === "string" ? item.slug.trim() : "";
        // Strictly include slug URLs and exclude pure ID URLs
        if (!slug || OBJECT_ID_OR_NUMERIC_REGEX.test(slug) || seen.has(slug)) continue;
        seen.add(slug);

        entries.push({
          url: `${baseUrl}/blog/${slug}`,
          lastModified: item.updatedAt ? new Date(item.updatedAt) : item.createdAt ? new Date(item.createdAt) : new Date(),
          changeFrequency: "monthly",
          priority: 0.7,
        });
      }

      if (entries.length > 0) {
        return entries;
      }
    }
  } catch (err) {
    console.warn("Sitemap blog API fetch unavailable, falling back to static blog slugs:", err);
  }

  return blogPosts
    .filter((post) => post.slug && !OBJECT_ID_OR_NUMERIC_REGEX.test(post.slug))
    .map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.date ? new Date(post.date) : new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (IS_STAGING) {
    return [];
  }

  const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const baseUrl = (
    envUrl && !envUrl.includes("localhost") && !envUrl.includes("127.0.0.1")
      ? envUrl
      : "https://hiverift.com"
  ).replace(/\/+$/, "");

  const staticRoutes = [
    "",
    "/about",
    "/website-development-company-in-dwarka",
    "/services",
    "/services/web-development",
    "/services/mobile-development",
    "/services/ecommerce",
    "/services/software-development",
    "/services/ui-ux",
    "/services/ai-ml",
    "/services/cloud-devops",
    "/services/data-annotation",
    "/services/digital-marketing",
    "/solutions",
    "/industries",
    "/industries/real-estate",
    "/case-studies",
    "/careers",
    "/contact",
    "/pricing-calculator",
    "/locations",
    "/blog",
    "/privacy",
    "/terms",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "daily" : ["/privacy", "/terms"].includes(route) ? "yearly" : "weekly",
    priority: route === "" ? 1.0 : [
      "/website-development-company-in-dwarka",
      "/services",
      "/industries",
      "/industries/real-estate",
      "/locations",
      "/blog",
      "/case-studies",
      "/contact",
      "/solutions",
    ].includes(route)
      ? 0.9
      : ["/privacy", "/terms"].includes(route)
        ? 0.3
        : 0.8,
  }));

  const industryLandingEntries: MetadataRoute.Sitemap = Object.keys(FULL_INDUSTRIES_DATA)
    .filter((industryId) => industryId !== "real-estate")
    .map((industryId) => ({
      url: `${baseUrl}/industries/${industryId}`,
      changeFrequency: "weekly",
      priority: 0.85,
    }));

  const locationEntries: MetadataRoute.Sitemap = LOCATIONS_DATA
    .filter((loc) => loc.slug !== "website-development-company-in-dwarka")
    .map((loc) => ({
      url: `${baseUrl}/locations/${loc.slug}`,
      changeFrequency: "weekly",
      priority: 0.85,
    }));

  const realEstateEntries: MetadataRoute.Sitemap = getAllRealEstateKeywordSlugs().map((slug) => ({
    url: `${baseUrl}/industries/real-estate/${slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const industryKeywordEntries: MetadataRoute.Sitemap = getAllIndustryKeywordParams().map(({ industryId, slug }) => ({
    url: `${baseUrl}/industries/${industryId}/${slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const blogEntries = await fetchLiveBlogSitemapEntries(baseUrl);

  const caseStudyEntries: MetadataRoute.Sitemap = portfolioProjects.map((project) => ({
    url: `${baseUrl}/case-studies/${project.id}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...staticEntries,
    ...industryLandingEntries,
    ...locationEntries,
    ...realEstateEntries,
    ...industryKeywordEntries,
    ...caseStudyEntries,
    ...blogEntries,
  ];
}
