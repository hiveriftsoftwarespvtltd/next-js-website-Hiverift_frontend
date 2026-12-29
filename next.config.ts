import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  allowedDevOrigins: [
    "*.trycloudflare.com",
    "*.loca.lt",
  ],
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/locations/website-development-company-in-dwarka",
        destination: "/website-development-company-in-dwarka",
        permanent: true,
      },
      {
        source: "/locations-we-serve",
        destination: "/locations",
        permanent: true,
      },
      {
        source: "/locations-we-serve/website-development-company-in-dwarka-delhi",
        destination: "/website-development-company-in-dwarka",
        permanent: true,
      },
      {
        source: "/locations-we-serve/website-development-company-in-noida",
        destination: "/locations/web-development-company-in-noida",
        permanent: true,
      },
      {
        source: "/locations-we-serve/:slug*",
        destination: "/locations",
        permanent: true,
      },
      {
        source: "/case-studies/saisaa-ethnic-wear-ecommerce",
        destination: "/case-studies/saisaa",
        permanent: true,
      },
      {
        source: "/case-studies/hive-desk",
        destination: "/case-studies/hiverift-desk",
        permanent: true,
      },
      {
        source: "/industries/insurance",
        destination: "/industries/finance",
        permanent: true,
      },
      {
        source: "/industries/insurance/:slug*",
        destination: "/industries/finance",
        permanent: true,
      },
      {
        source: "/enterprise-showcase",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/web-development",
        destination: "/services/web-development",
        permanent: true,
      },
      {
        source: "/ecommerce-development",
        destination: "/services/ecommerce",
        permanent: true,
      },
      {
        source: "/content-strategy-marketing",
        destination: "/services/digital-marketing",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
