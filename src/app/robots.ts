import type { MetadataRoute } from "next";
import { IS_STAGING } from "@/app/utils/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (IS_STAGING) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/"],
      },
    ],
    sitemap: "https://hiverift.com/sitemap.xml",
  };
}
