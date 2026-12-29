import { Metadata } from "next";
import TermsContent from "./TermsContent";
import { IS_STAGING, STAGING_ROBOTS_META } from "@/app/utils/seo";

export const metadata: Metadata = {
  title: "Terms & Conditions | Legal Guidelines | HiveRift",
  description: "Read the terms and conditions for using HiveRift's services. Understand our payment terms, refund policy, and intellectual property guidelines.",
  alternates: {
    canonical: "https://hiverift.com/terms",
  },
  openGraph: {
    title: "Terms & Conditions | Legal Guidelines | HiveRift",
    description: "Read the terms and conditions for using HiveRift's services. Understand our payment terms, refund policy, and intellectual property guidelines.",
    url: "https://hiverift.com/terms",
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

export default function TermsPage() {
  return <TermsContent />;
}
