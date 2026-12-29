import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { blogPosts } from "@/app/data/blogData";
import BlogDetailContent from "./BlogDetailContent";
import { createArticleSchema, createBreadcrumbSchema } from "@/app/config/schema";
import { getBlogByIdFromApi } from "@/app/actions/adminActions";
import { truncateMetaDescription } from "@/app/utils/seo";

interface Props {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

async function resolveBlogPost(id: string) {
  const staticMatch = blogPosts.find(
    (p) => p.id === Number(id) || String(p.id) === String(id) || p.slug === id
  );
  const apiMatch = await getBlogByIdFromApi(id);
  return apiMatch || staticMatch || undefined;
}

function getCanonicalBlogUrl(post: { id: string | number; slug?: string; seo?: { canonicalUrl?: string } }) {
  const primarySlug = post.slug || String(post.id);
  const defaultCanonical = `https://hiverift.com/blog/${primarySlug}`;
  const custom = post.seo?.canonicalUrl?.trim();
  if (!custom) return defaultCanonical;
  // Never emit an ID-based canonical if a clean slug exists
  const endsWithRawId = /\/blog\/([a-f0-9]{24}|\d+)\/?$/i.test(custom);
  if (endsWithRawId && post.slug) return defaultCanonical;
  return custom;
}

function formatBlogMetaTitle(rawTitle: string): string {
  const clean = rawTitle.replace(/\s*\|\s*HiveRift(?:\s+Blog)?\s*$/i, "").replace(/\s+/g, " ").trim();
  const suffix = " | HiveRift";
  if (clean.length + suffix.length <= 65) {
    return `${clean}${suffix}`;
  }
  let cut = clean.slice(0, 65 - suffix.length);
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > 25) cut = cut.slice(0, lastSpace);
  cut = cut.replace(/[,;:\-–—&\s]+$/g, "");
  return `${cut}${suffix}`;
}

function isPlaceholderDescription(value?: string): boolean {
  const v = (value || "").trim();
  if (v.length < 40) return true;
  if (/^(updated\b|test\b|placeholder\b|sample\b)/i.test(v)) return true;
  return false;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await resolveBlogPost(id);

  if (!post) {
    return {
      title: "Article Details | HiveRift",
      description: "Read latest software engineering, SEO, and digital growth insights on HiveRift.",
      robots: { index: false, follow: true },
    };
  }

  const metaTitle = formatBlogMetaTitle(post.seo?.metaTitle || post.title);
  const rawDescCandidate = !isPlaceholderDescription(post.seo?.metaDescription)
    ? post.seo!.metaDescription!
    : !isPlaceholderDescription(post.desc)
      ? post.desc
      : !isPlaceholderDescription(post.content?.intro)
        ? post.content!.intro!
        : `${post.title} — practical engineering and digital growth insights from HiveRift Softwares Pvt. Ltd.`;
  const metaDescription = truncateMetaDescription(rawDescCandidate);
  const canonicalUrl = getCanonicalBlogUrl(post);
  const ogTitle = post.seo?.ogTitle || post.title;
  const ogDescription = truncateMetaDescription(
    !isPlaceholderDescription(post.seo?.ogDescription) ? post.seo!.ogDescription! : rawDescCandidate
  );
  const ogImage = post.seo?.ogImage || post.image || "https://hiverift.com/pages/about/about-hero.webp";

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: post.seo?.focusKeyword ? [post.seo.focusKeyword, post.category, "HiveRift"] : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      siteName: "HiveRift",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.imageAlt || post.title,
        },
      ],
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { id } = await params;
  const post = await resolveBlogPost(id);

  if (post?.slug && decodeURIComponent(id).trim() !== post.slug) {
    permanentRedirect(`/blog/${post.slug}`);
  }

  if (!post) {
    notFound();
  }

  const initialPost = post;

  const articleSchema = createArticleSchema({
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.desc,
    url: `https://hiverift.com/blog/${post.slug || post.id}`,
    image: post.image,
    datePublished: post.date,
    authorName: post.author,
  });

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
    { name: post.title, url: `/blog/${post.slug || id}` },
  ]);

  const allFaqs = post?.faqs?.length ? post.faqs : (post?.content?.faqs?.length ? post.content.faqs : []);
  const faqSchema = allFaqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: allFaqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      }
    : null;

  const jsonLdData = [
    ...(articleSchema ? [articleSchema] : []),
    breadcrumbSchema,
    ...(faqSchema ? [faqSchema] : [])
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />
      <BlogDetailContent post={initialPost as any} />
    </>
  );
}

