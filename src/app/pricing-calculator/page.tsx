import type { Metadata } from "next";
import { HomeRefHeader } from "@/app/components/home/HomeRefHeader";
import { HomeObsidianFooter } from "@/app/components/home/HomeObsidianFooter";
import { IS_STAGING, STAGING_ROBOTS_META } from "@/app/utils/seo";
import PricingCalculatorClient from "./PricingCalculatorClient";

export const metadata: Metadata = {
  title: "Digital Services Market Pricing Calculator | HiveRift",
  description:
    "Calculate estimated market prices for websites, eCommerce, mobile apps, SaaS, SEO, and AI automation across India, USA, UK, UAE, Canada & Australia and compare against HiveRift pricing.",
  keywords: [
    "website development cost calculator",
    "digital agency pricing calculator",
    "app development cost estimator",
    "ecommerce development pricing India USA UK UAE",
    "SaaS development cost comparison",
    "HiveRift pricing calculator",
  ],
  openGraph: {
    title: "Market Pricing Calculator — Compare Agency Rates vs. HiveRift",
    description:
      "Get a transparent, benchmark-backed breakdown of one-time and recurring digital service costs in your local currency.",
    url: "https://hiverift.com/pricing-calculator",
    siteName: "HiveRift",
    type: "website",
    images: [
      {
        url: "https://hiverift.com/logo.png",
        width: 800,
        height: 600,
        alt: "HiveRift Market Pricing Calculator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Services Market Pricing Calculator | HiveRift",
    description:
      "Compare researched regional agency market benchmarks against HiveRift delivery pricing.",
  },
  alternates: {
    canonical: "https://hiverift.com/pricing-calculator",
  },
  robots: IS_STAGING
    ? STAGING_ROBOTS_META
    : {
        index: true,
        follow: true,
      },
};

const calculatorJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "HiveRift Digital Services Market Pricing Calculator",
  url: "https://hiverift.com/pricing-calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  provider: {
    "@type": "Organization",
    name: "HiveRift",
    url: "https://hiverift.com",
  },
  description:
    "Interactive multi-currency digital service cost calculator comparing researched market agency benchmarks against HiveRift pricing.",
};

export default function PricingCalculatorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(calculatorJsonLd) }}
      />
      <HomeRefHeader />
      <main className="flex-1">
        <PricingCalculatorClient />
      </main>
      <HomeObsidianFooter />
    </div>
  );
}
