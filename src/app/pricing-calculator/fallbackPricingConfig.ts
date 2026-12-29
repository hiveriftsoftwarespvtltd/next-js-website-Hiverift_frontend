import type { PricingPublicConfig } from "@/app/actions/pricingCalculatorActions";

/**
 * Resilient client-side fallback catalog so the calculator NEVER hangs
 * indefinitely on "Loading Live Market Benchmarks" if the API is temporarily
 * slow or unreachable. Always superseded by live API data when available.
 */
export const FALLBACK_PRICING_CONFIG: PricingPublicConfig = {
  benchmarkLastUpdated: "2026-12-24",
  industries: [
    "SaaS & Technology",
    "eCommerce & D2C Retail",
    "Real Estate & Construction",
    "Healthcare & Clinics",
    "Finance, Insurance & Legal",
    "Education & EdTech",
    "Manufacturing & B2B Industrial",
    "Hospitality, Travel & Food",
    "Professional Services & Consulting",
    "Other",
  ],
  markets: [
    {
      code: "IN",
      name: "India",
      currencyCode: "INR",
      currencySymbol: "₹",
      locale: "en-IN",
      dialCode: "+91",
      taxLabel: "GST (18% Domestic)",
      taxRatePercent: 18,
    },
    {
      code: "US",
      name: "United States",
      currencyCode: "USD",
      currencySymbol: "$",
      locale: "en-US",
      dialCode: "+1",
      taxLabel: "Export Tax (Zero-Rated LUT)",
      taxRatePercent: 0,
    },
    {
      code: "GB",
      name: "United Kingdom",
      currencyCode: "GBP",
      currencySymbol: "£",
      locale: "en-GB",
      dialCode: "+44",
      taxLabel: "Export Tax (0% LUT; UK Reverse Charge)",
      taxRatePercent: 0,
    },
    {
      code: "AE",
      name: "United Arab Emirates",
      currencyCode: "AED",
      currencySymbol: "AED ",
      locale: "en-AE",
      dialCode: "+971",
      taxLabel: "Export Tax (0% LUT; UAE Reverse Charge)",
      taxRatePercent: 0,
    },
    {
      code: "CA",
      name: "Canada",
      currencyCode: "CAD",
      currencySymbol: "CA$",
      locale: "en-CA",
      dialCode: "+1",
      taxLabel: "Export Tax (Zero-Rated LUT)",
      taxRatePercent: 0,
    },
    {
      code: "AU",
      name: "Australia",
      currencyCode: "AUD",
      currencySymbol: "A$",
      locale: "en-AU",
      dialCode: "+61",
      taxLabel: "Export Tax (Zero-Rated LUT)",
      taxRatePercent: 0,
    },
    {
      code: "OTHER",
      name: "Other International Market",
      currencyCode: "USD",
      currencySymbol: "$",
      locale: "en-US",
      dialCode: "+",
      taxLabel: "Export Tax (Zero-Rated LUT)",
      taxRatePercent: 0,
    },
  ],
  services: [
    {
      slug: "web-development",
      name: "Business & Next.js Website Development",
      category: "Engineering",
      description:
        "High-converting WordPress, PHP, or custom React/Next.js business websites engineered for speed and technical SEO.",
      icon: "Globe",
      billingModel: "one_time",
      questions: [
        {
          key: "techStack",
          label: "Preferred website architecture",
          type: "single_select",
          required: true,
          options: [
            { value: "wordpress_php", label: "WordPress / Business CMS (Starter)" },
            { value: "nextjs_react", label: "Custom React / Next.js (Growth — Sub-Second)" },
          ],
        },
        {
          key: "pageCount",
          label: "Estimated number of unique page templates",
          type: "single_select",
          required: true,
          options: [
            { value: "up_to_7", label: "1–7 Pages (Starter Company Site)" },
            { value: "8_to_20", label: "8–20 Pages (Growth Corporate Site)" },
            { value: "21_plus", label: "21+ Pages / Multi-Region Enterprise Portal" },
          ],
        },
      ],
    },
    {
      slug: "ecommerce-development",
      name: "eCommerce Storefront (Shopify / Woo / Custom)",
      category: "Commerce",
      description:
        "Conversion-focused Shopify, WooCommerce, or headless custom D2C stores with Razorpay/Stripe, Shiprocket & GST invoicing.",
      icon: "ShoppingCart",
      billingModel: "one_time",
      questions: [
        {
          key: "platform",
          label: "Preferred eCommerce platform",
          type: "single_select",
          required: true,
          options: [
            { value: "shopify", label: "Shopify / Shopify Online Store 2.0" },
            { value: "woocommerce", label: "WooCommerce (WordPress)" },
            { value: "custom_headless", label: "Custom Headless (Next.js + Custom API / ERP)" },
          ],
        },
      ],
    },
    {
      slug: "custom-software-saas",
      name: "Custom Software, CRM & ERP Development",
      category: "Engineering",
      description:
        "Custom multi-role CRMs, internal ERPs, GST billing portals, and multi-tenant SaaS products with 100% IP ownership.",
      icon: "Code2",
      billingModel: "one_time",
      questions: [],
    },
    {
      slug: "mobile-app-development",
      name: "Mobile App Development (iOS & Android)",
      category: "Engineering",
      description:
        "Flutter / React Native cross-platform or native mobile apps with admin backend, UPI/Stripe payments & store launch.",
      icon: "Smartphone",
      billingModel: "one_time",
      questions: [],
    },
    {
      slug: "ui-ux-design",
      name: "UI/UX Product Design & Design System",
      category: "Design",
      description:
        "Conversion-first Figma UI/UX design, responsive prototypes, UX audits, and developer-ready component libraries.",
      icon: "Palette",
      billingModel: "one_time",
      questions: [],
    },
    {
      slug: "seo-organic-growth",
      name: "SEO, Local SEO, Technical SEO & AEO/GEO",
      category: "Growth",
      description:
        "Local GBP ranking, technical SEO, high-intent content, and AI Search Optimization (AEO/GEO) for Google & ChatGPT.",
      icon: "Search",
      billingModel: "recurring",
      questions: [],
    },
    {
      slug: "social-media-management",
      name: "Social Media Management & Instagram Growth",
      category: "Growth",
      description:
        "Monthly content calendars, branded graphics, Instagram Reels editing, community management, and engagement reporting.",
      icon: "Share2",
      billingModel: "recurring",
      questions: [],
    },
    {
      slug: "performance-marketing",
      name: "Google Ads & Meta Ads Management",
      category: "Growth",
      description:
        "ROI-focused Google Search, Shopping, and Facebook/Instagram paid ads management (client ad spend billed directly to Google/Meta).",
      icon: "TrendingUp",
      billingModel: "recurring",
      questions: [],
    },
    {
      slug: "whatsapp-email-automation",
      name: "WhatsApp & Email Marketing Automation",
      category: "Automation",
      description:
        "Official WhatsApp Business API flows, abandoned-cart recovery, CRM drip sequences, and Klaviyo/Brevo email funnels.",
      icon: "MessageSquare",
      billingModel: "hybrid",
      questions: [],
    },
    {
      slug: "ai-automation",
      name: "AI Chatbots, RAG Agents & Workflow Automation",
      category: "AI & Data",
      description:
        "24/7 Website & WhatsApp AI lead/support assistants, private RAG knowledge bases, and self-hosted n8n CRM/ERP automation.",
      icon: "Bot",
      billingModel: "hybrid",
      questions: [],
    },
    {
      slug: "website-maintenance-amc",
      name: "Website Maintenance, Hosting & DevOps AMC",
      category: "Infrastructure",
      description:
        "Proactive security patches, daily backups, Core Web Vitals uptime monitoring, staging deployments, and monthly support hours.",
      icon: "ShieldCheck",
      billingModel: "recurring",
      questions: [],
    },
  ],
};
