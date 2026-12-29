import type { Metadata } from "next";
import { createFAQSchema } from "@/app/config/schema";
import { HomeRefHeader } from "@/app/components/home/HomeRefHeader";
import "./components/home/home-reference.css";
import { HomeHero } from "@/app/components/home/HomeHero";
import { ElevateMarqueeWords } from "@/app/components/home/ElevateMarqueeWords";
import { StickyFeaturesSection } from "@/app/components/home/StickyFeaturesSection";
import { SelectedWorkSection } from "@/app/components/home/SelectedWorkSection";
import { TrustedBentoSection } from "@/app/components/home/TrustedBentoSection";
import { HomeFaqSection } from "@/app/components/home/HomeFaqSection";
import { HomeObsidianFooter } from "@/app/components/home/HomeObsidianFooter";
import { SmoothScrollProvider } from "@/app/components/home/SmoothScrollProvider";
import { HOME_FAQS } from "@/app/components/home-v2/homeFaqsData";

export const metadata: Metadata = {
  title: "HiveRift | Websites and Marketing Powered by AI",
  description:
    "Websites and Marketing Powered by AI. Full-stack software, web development, eCommerce, mobile apps, SEO, paid ads & AI automation company in Delhi NCR.",
  alternates: {
    canonical: "https://hiverift.com/",
  },
  openGraph: {
    title: "HiveRift | Websites and Marketing Powered by AI",
    description:
      "Websites and Marketing Powered by AI. Full-stack software, web development, eCommerce, mobile apps, SEO, paid ads & AI automation company in Delhi NCR.",
    url: "https://hiverift.com/",
    siteName: "HiveRift",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://hiverift.com/logo.png",
        width: 800,
        height: 600,
        alt: "HiveRift – Websites and Marketing Powered by AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HiveRift | Websites and Marketing Powered by AI",
    description:
      "Websites and Marketing Powered by AI. Full-stack software, web development, eCommerce, mobile apps, SEO, paid ads & AI automation company in Delhi NCR.",
    images: ["https://hiverift.com/logo.png"],
  },
};

const homeFaqJsonLd = createFAQSchema(
  HOME_FAQS.map((item) => ({
    question: item.question,
    answer: item.answer,
  }))
);

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-white text-black selection:bg-[#3452ff] selection:text-white">
        <script
          id="hiverift-home-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
        />

        {/* Exact Reference Header (Other pages continue using Header.tsx) */}
        <HomeRefHeader />

        {/* Exact Reference UI & Animations */}
        <main className="hr-ref-home">
          <HomeHero />
          <ElevateMarqueeWords />
          <StickyFeaturesSection />
          <SelectedWorkSection />
          <TrustedBentoSection />
          <HomeFaqSection />
        </main>

        {/* Exact Reference Obsidian Parallax Footer (Other pages continue using Footer.tsx) */}
        <HomeObsidianFooter />
      </div>
    </SmoothScrollProvider>
  );
}
