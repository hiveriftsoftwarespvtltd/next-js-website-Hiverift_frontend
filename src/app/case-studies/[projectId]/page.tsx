import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeRefHeader } from "@/app/components/home/HomeRefHeader";
import { portfolioProjects } from "@/app/data/portfolioProjects";
import { getCaseStudyByIdOrSlugApi } from "@/app/config/auth";
import { getImageUrl } from "@/app/actions/adminActions";
import { SmoothScrollProvider } from "@/app/components/home/SmoothScrollProvider";
import { HomeObsidianFooter } from "@/app/components/home/HomeObsidianFooter";
import "@/app/components/home/home-reference.css";
import "@/app/components/case-study/case-study-reference.css";
import { CaseStudyHero } from "@/app/components/case-study/CaseStudyHero";
import { CaseStudyGallery } from "@/app/components/case-study/CaseStudyGallery";
import { CaseStudyOverview } from "@/app/components/case-study/CaseStudyOverview";
import { CaseStudyChallengeSolution } from "@/app/components/case-study/CaseStudyChallengeSolution";
import { CaseStudyFeaturesAndStack } from "@/app/components/case-study/CaseStudyFeaturesAndStack";
import { CaseStudyExperienceAndImpact } from "@/app/components/case-study/CaseStudyExperienceAndImpact";
import { RelatedProjectsSection } from "@/app/components/case-study/RelatedProjectsSection";
import type { CaseStudyData } from "@/app/components/case-study/types";

type Props = {
  params: Promise<{ projectId: string }>;
};

export async function generateStaticParams() {
  return portfolioProjects.map((project) => ({ projectId: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { projectId } = await params;
  let project: any = portfolioProjects.find((item) => item.id === projectId);

  if (!project) {
    const apiRes = await getCaseStudyByIdOrSlugApi(projectId);
    if (apiRes.success && apiRes.data) {
      project = {
        ...apiRes.data,
        id: apiRes.data.projectId,
        image: getImageUrl(apiRes.data.image),
      };
    }
  }

  if (!project) {
    return {
      title: "Case Study Not Found | HiveRift",
      description: "This case study could not be found.",
    };
  }

  const defaultDesc = `Case study: How HiveRift engineered a high-performance ${project.category === "ecommerce" ? "eCommerce" : "web"} platform for ${project.title} to support real business goals.`;
  const metaDesc = project.seoDescription || defaultDesc;
  const pageTitle =
    project.seoTitle ||
    `${project.title} Case Study | Web & Software Agency Delhi NCR | HiveRift`;

  return {
    title: pageTitle,
    description: metaDesc.trim(),
    keywords: [
      `${project.title} case study`,
      project.categoryLabel,
      project.industry,
      "HiveRift case study",
      "client success story",
    ],
    alternates: {
      canonical: `https://hiverift.com/case-studies/${project.id || project.projectId}`,
    },
    openGraph: {
      title: pageTitle,
      description: metaDesc.trim(),
      url: `https://hiverift.com/case-studies/${project.id || project.projectId}`,
      siteName: "HiveRift",
      locale: "en_IN",
      type: "article",
      images: project.image
        ? [
            {
              url: project.image.startsWith("http")
                ? project.image
                : `https://hiverift.com${project.image}`,
              alt: `${project.title} Case Study Preview`,
            },
          ]
        : undefined,
    },
  };
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { projectId } = await params;
  const currentIndex = portfolioProjects.findIndex(
    (item) => item.id === projectId
  );
  let project: CaseStudyData | null = null;

  if (currentIndex !== -1) {
    project = portfolioProjects[currentIndex];
  } else {
    // Dynamic lookup from backend API for newly uploaded case studies
    const apiRes = await getCaseStudyByIdOrSlugApi(projectId);
    if (apiRes.success && apiRes.data) {
      project = {
        ...apiRes.data,
        id: apiRes.data.projectId,
        image: getImageUrl(apiRes.data.image),
      };
    }
  }

  if (!project) {
    notFound();
  }

  const prevProject: CaseStudyData =
    currentIndex > 0
      ? portfolioProjects[currentIndex - 1]
      : portfolioProjects[portfolioProjects.length - 1];

  const nextProject: CaseStudyData =
    currentIndex !== -1 && currentIndex < portfolioProjects.length - 1
      ? portfolioProjects[currentIndex + 1]
      : portfolioProjects[0];

  // Select 2 distinct related case studies prioritizing same category
  const activeProjectId = project.id;
  const activeCategory = project.category;
  const relatedProjects: CaseStudyData[] = portfolioProjects
    .filter(
      (item) =>
        item.id !== activeProjectId &&
        item.id !== prevProject.id &&
        item.id !== nextProject.id
    )
    .sort((a, b) =>
      a.category === activeCategory && b.category !== activeCategory ? -1 : 0
    )
    .slice(0, 2);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://hiverift.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Case Studies",
        item: "https://hiverift.com/case-studies",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `https://hiverift.com/case-studies/${project.id}`,
      },
    ],
  };

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-white text-black selection:bg-[#3452ff] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <HomeRefHeader />

        <main className="hr-cs-page">
          <CaseStudyHero project={project} />
          <CaseStudyGallery project={project} />
          <CaseStudyOverview project={project} />
          <CaseStudyChallengeSolution project={project} />
          <CaseStudyFeaturesAndStack project={project} />
          <CaseStudyExperienceAndImpact project={project} />
          <RelatedProjectsSection
            project={project}
            prevProject={prevProject}
            nextProject={nextProject}
            relatedProjects={relatedProjects}
          />
        </main>

        <HomeObsidianFooter />
      </div>
    </SmoothScrollProvider>
  );
}
