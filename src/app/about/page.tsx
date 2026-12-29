import type { Metadata } from "next";
import AboutContent from "./AboutContent";
import { createBreadcrumbSchema, siteConfig } from "@/app/config/schema";
import { IS_STAGING, STAGING_ROBOTS_META } from "@/app/utils/seo";

const ABOUT_URL = "https://hiverift.com/about";
const OG_IMAGE_URL = "https://hiverift.com/pages/about/about-hero.webp";

export const metadata: Metadata = {
  title: "About HiveRift Softwares Pvt. Ltd. | Technology & Digital Growth",
  description:
    "Discover HiveRift Softwares Pvt. Ltd., a technology company delivering software development, web solutions, AI automation, eCommerce and digital growth services.",
  keywords: [
    "HiveRift Softwares Pvt. Ltd.",
    "Software Development Company",
    "Technology Solutions Company",
    "Digital Solutions Company",
    "Custom Software Development",
    "Web Development Services",
    "AI Automation Solutions",
    "eCommerce Development",
    "Digital Transformation Services",
  ],
  ...(IS_STAGING ? { robots: STAGING_ROBOTS_META } : {}),
  openGraph: {
    title: "About HiveRift Softwares Pvt. Ltd. | Technology & Digital Growth",
    description:
      "Discover HiveRift Softwares Pvt. Ltd., a technology company delivering software development, web solutions, AI automation, eCommerce and digital growth services.",
    url: ABOUT_URL,
    siteName: "HiveRift Softwares Pvt. Ltd.",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1600,
        height: 900,
        alt: "HiveRift Softwares Pvt. Ltd. — Technology, Software Engineering and Digital Growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About HiveRift Softwares Pvt. Ltd. | Technology & Digital Growth",
    description:
      "Discover HiveRift Softwares Pvt. Ltd., a technology company delivering software development, web solutions, AI automation, eCommerce and digital growth services.",
    images: [OG_IMAGE_URL],
  },
  alternates: {
    canonical: ABOUT_URL,
  },
};

const breadcrumbSchema = createBreadcrumbSchema([
  { name: "Home", url: "/" },
  { name: "About", url: "/about" },
]);

// Enriches the global #organization entity without creating a duplicate Organization node
const aboutPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${ABOUT_URL}#webpage`,
      url: ABOUT_URL,
      name: "About HiveRift Softwares Pvt. Ltd. | Technology & Digital Growth",
      description:
        "Discover HiveRift Softwares Pvt. Ltd., a technology company delivering software development, web solutions, AI automation, eCommerce and digital growth services.",
      isPartOf: { "@id": "https://hiverift.com/#website" },
      mainEntity: { "@id": "https://hiverift.com/#organization" },
      inLanguage: "en-IN",
    },
    {
      "@type": "Organization",
      "@id": "https://hiverift.com/#organization",
      name: "HiveRift Softwares Pvt. Ltd.",
      legalName: "HiveRift Softwares Pvt. Ltd.",
      url: "https://hiverift.com/",
      logo: siteConfig.logo,
      foundingDate: "2020",
      email: "info@hiverift.com",
      telephone: "+91 88149 30229",
      address: {
        "@type": "PostalAddress",
        streetAddress: "A49, 4th Floor, Block A, CRPF Road, Sector 8, Dwarka",
        addressLocality: "New Delhi",
        addressRegion: "Delhi",
        postalCode: "110077",
        addressCountry: "IN",
      },
    },
  ],
};

export default function AboutPage() {
  const yearsOfExperience = 7;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />
      <AboutContent yearsOfExperience={yearsOfExperience} />
    </>
  );
}
