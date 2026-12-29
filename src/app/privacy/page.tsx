import { Metadata } from "next";
import PrivacyContent from "./PrivacyContent";
import { IS_STAGING, STAGING_ROBOTS_META } from "@/app/utils/seo";

export const metadata: Metadata = {
  title: "Privacy Policy | Data Protection | HiveRift",
  description: "Learn how HiveRift collects, uses, and protects your personal data. We are committed to transparency and compliance with data protection laws.",
  alternates: {
    canonical: "https://hiverift.com/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Data Protection | HiveRift",
    description: "Learn how HiveRift collects, uses, and protects your personal data. We are committed to transparency and compliance with data protection laws.",
    url: "https://hiverift.com/privacy",
    siteName: "HiveRift",
    locale: "en_IN",
    type: "website",
  },
  robots: IS_STAGING
    ? STAGING_ROBOTS_META
    : {
        index: true,
        follow: true,
      },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
