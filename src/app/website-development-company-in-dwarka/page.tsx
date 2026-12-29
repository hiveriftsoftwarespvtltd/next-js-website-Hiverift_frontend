import type { Metadata } from "next";
import DwarkaLandingContent from "./DwarkaLandingContent";
import { DWARKA_FAQS } from "./dwarkaData";
import { createBreadcrumbSchema, siteConfig } from "@/app/config/schema";
import { IS_STAGING, STAGING_ROBOTS_META } from "@/app/utils/seo";

const PAGE_URL = "https://hiverift.com/website-development-company-in-dwarka";

export const metadata: Metadata = {
  title: "Website Development Company in Dwarka, Delhi | HiveRift",
  description:
    "Looking for a reliable website development company in Dwarka? HiveRift builds fast, SEO-ready business websites, React apps & e-commerce stores in Delhi.",
  keywords: [
    "website development company in Dwarka",
    "website developer Dwarka",
    "web design company Sector 8 Dwarka",
    "software company in Dwarka",
    "website design company in Dwarka New Delhi",
    "React Next.js developer Dwarka Delhi",
  ],
  robots: IS_STAGING
    ? STAGING_ROBOTS_META
    : {
        index: true,
        follow: true,
      },
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Website Development Company in Dwarka, Delhi | HiveRift",
    description:
      "Looking for a reliable website development company in Dwarka? HiveRift builds fast, SEO-ready business websites, React apps & e-commerce stores in Delhi.",
    url: PAGE_URL,
    siteName: "HiveRift",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://hiverift.com/delhi-ncr-network-map.png",
        width: 1024,
        height: 341,
        alt: "HiveRift - Website Development Company in Sector 8, Dwarka, New Delhi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development Company in Dwarka, Delhi | HiveRift",
    description:
      "Looking for a reliable website development company in Dwarka? HiveRift builds fast, SEO-ready business websites, React apps & e-commerce stores in Delhi.",
    images: ["https://hiverift.com/delhi-ncr-network-map.png"],
  },
};

export default function DwarkaWebsiteDevelopmentPage() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${PAGE_URL}#localbusiness`,
    name: "HIVERIFT SOFTWARES PRIVATE LIMITED",
    url: PAGE_URL,
    logo: siteConfig.logo,
    image: "https://hiverift.com/delhi-ncr-network-map.png",
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "₹25,000 - ₹5,00,000+",
    address: {
      "@type": "PostalAddress",
      streetAddress: "A49, 4th Floor, Block A, CRPF Road, Sector 8, Dwarka",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110077",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    areaServed: [
      { "@type": "Place", name: "Dwarka, New Delhi" },
      { "@type": "Place", name: "Sector 8, Dwarka" },
      { "@type": "Place", name: "West Delhi" },
      { "@type": "Place", name: "Delhi NCR" },
    ],
  };

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "/" },
    {
      name: "Website Development Company in Dwarka, New Delhi",
      url: "/website-development-company-in-dwarka",
    },
  ]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: DWARKA_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([localBusinessSchema, breadcrumbSchema]),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <DwarkaLandingContent faqs={DWARKA_FAQS} />
    </>
  );
}
