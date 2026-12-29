export interface CaseStudyData {
  id: string;
  projectId?: string;
  title: string;
  category: string;
  categoryLabel: string;
  description: string;
  client: string;
  industry: string;
  timeline: string;
  services: string[];
  techStack: string[];
  challenge: string;
  solution: string;
  keyFeatures: string[];
  howWeStarted?: string;
  humanTouchPoints?: { title: string; description: string }[];
  image: string;
  mobileImage?: string;
  secondaryImage?: string;
  projectUrl?: string;
  featuredStory?: boolean;
  projectOwnership?: "client" | "hiverift-product";
  storyTheme?: string;
  clientStory?: string;
  hiveRiftApproach?: string;
  businessImpact?: string[];
  seoTitle?: string;
  seoDescription?: string;
}

export function extractDomain(url?: string): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export function getRelatedServiceMeta(category: string): {
  href: string;
  label: string;
} {
  if (category === "ecommerce") {
    return {
      href: "/services/ecommerce",
      label: "Explore eCommerce Development Services",
    };
  }
  if (category === "app" || category === "mobile") {
    return {
      href: "/services/mobile-development",
      label: "Explore Mobile App Development",
    };
  }
  if (category === "software") {
    return {
      href: "/services/software-development",
      label: "Explore Custom Software & ERP",
    };
  }
  return {
    href: "/services/web-development",
    label: "Explore Web Development Services",
  };
}
