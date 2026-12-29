import { Metadata } from "next";
import BlogContent from "./BlogContent";
import { createBreadcrumbSchema } from "@/app/config/schema";
import { getBlogsFromApi } from "@/app/actions/adminActions";
import { IS_STAGING, STAGING_ROBOTS_META } from "@/app/utils/seo";

export const dynamic = "force-dynamic";

const POSTS_PER_PAGE = 12;

interface BlogHubProps {
  searchParams: Promise<{ page?: string; category?: string; q?: string }>;
}

export async function generateMetadata({ searchParams }: BlogHubProps): Promise<Metadata> {
  const params = await searchParams;
  const parsedPage = parseInt(params.page || "1", 10);
  const currentPage = Number.isFinite(parsedPage) && parsedPage > 1 ? parsedPage : 1;
  const category = params.category && params.category !== "All" ? params.category : "";
  const query = params.q?.trim() || "";

  const urlParams = new URLSearchParams();
  if (category) urlParams.set("category", category);
  if (currentPage > 1) urlParams.set("page", String(currentPage));
  const qs = urlParams.toString();
  const canonicalUrl = qs ? `https://hiverift.com/blog?${qs}` : "https://hiverift.com/blog";

  return {
    title: currentPage > 1
      ? `Engineering Insights & Growth Playbooks - Page ${currentPage} | HiveRift`
      : "Engineering Insights, Architecture & Growth Playbooks | HiveRift",
    description:
      "Technical SEO, Next.js, eCommerce, AI, and app architecture insights from HiveRift's engineering team.",
    keywords: [
      "software engineering blog",
      "Next.js 15 tutorials",
      "headless eCommerce architecture",
      "React Native development",
      "Flutter app guide",
      "technical SEO best practices",
      "enterprise AI automation",
      "custom software development insights",
      "HiveRift tech blog",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: IS_STAGING
      ? STAGING_ROBOTS_META
      : query
        ? { index: false, follow: true }
        : { index: true, follow: true },
  };
}

export default async function BlogPage({ searchParams }: BlogHubProps) {
  const params = await searchParams;
  const initialCategory = params.category || "All";
  const initialQuery = params.q?.trim() || "";
  const parsedPage = parseInt(params.page || "1", 10);
  const requestedPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const allPosts = await getBlogsFromApi();

  const filteredPosts = allPosts.filter((post) => {
    const matchesCategory =
      initialCategory === "All" ||
      post.category.toLowerCase() === initialCategory.toLowerCase();
    const matchesSearch =
      !initialQuery ||
      post.title.toLowerCase().includes(initialQuery.toLowerCase()) ||
      post.desc.toLowerCase().includes(initialQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const currentPage = Math.min(requestedPage, totalPages);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogContent
        initialPosts={paginatedPosts}
        allPosts={allPosts}
        recentPosts={allPosts.slice(0, 4)}
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={filteredPosts.length}
        initialCategory={initialCategory}
        initialQuery={initialQuery}
      />
    </>
  );
}
