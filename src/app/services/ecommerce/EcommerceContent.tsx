"use client";

import { ServiceStudioTemplate } from "@/app/components/service/ServiceStudioTemplate";

export default function EcommerceContent() {
  return (
    <ServiceStudioTemplate
      serviceKey="ecommerce"
      accentVariant="teal"
      badge="Shopify · Shopify Plus · Migrations · Custom Storefronts"
      breadcrumbLabel="Shopify & eCommerce Development"
      titleLeading="Shopify & eCommerce Stores Built to Turn Visitors into"
      titleHighlight="Customers"
      description="Launch and grow your online store with a thoughtfully designed shopping experience, reliable payment integrations, organised product catalogues and efficient order management across India and international markets."
      primaryCtaLabel="Build or Upgrade Your Store"
      secondaryCtaLabel="Submit eCommerce Brief"
      metrics={[
        { val: "Shopify", label: "& Shopify Plus Builds" },
        { val: "SEO-Safe", label: "Platform Migrations" },
        { val: "Payments", label: "Razorpay, Stripe, UPI" },
        { val: "Fulfilment", label: "Shiprocket & Delhivery" },
      ]}
      heroSlides={[
        {
          id: "/services/ecommerce",
          title: "Shopify & D2C Storefront Design",
          sector: "Conversion-Focused Desktop & Mobile Shopping",
          url: "hiverift.com/services/ecommerce",
          image: "/pages/ecommerce/hero-shopify-retail.webp",
        },
        {
          id: "/services/ecommerce",
          title: "Product Catalogues & Merchandising",
          sector: "Collection Architecture, Variants & Rich PDPs",
          url: "hiverift.com/services/ecommerce",
          image: "/pages/ecommerce/product-catalog.webp",
        },
        {
          id: "/services/ecommerce",
          title: "Shipping, Orders & Fulfilment Sync",
          sector: "Shiprocket, Delhivery & WhatsApp Order Alerts",
          url: "hiverift.com/services/ecommerce",
          image: "/pages/ecommerce/order-fulfillment.webp",
        },
      ]}
      capabilitiesKicker="Shopify & Online Retail Engineering"
      capabilitiesHeading="Everything Your Online Store Needs to Sell Dependably"
      capabilitiesIntro="From custom Shopify Liquid themes and SEO-safe WooCommerce migrations to payment gateways, courier sync and conversion-focused product pages, we engineer storefronts built for real retail operations."
      capabilities={[
        {
          num: "01",
          title: "Shopify & Shopify Plus Store Development",
          description:
            "Custom Shopify themes, Liquid development, structured homepages, collection filters, fast product detail pages (PDPs) and complex multi-market Shopify Plus setups where applicable.",
        },
        {
          num: "02",
          title: "Shopify Migrations (Zero SEO Loss)",
          description:
            "Structured migrations from WooCommerce or legacy platforms to Shopify covering products, customers, order history, URL redirect mapping and SEO preservation.",
        },
        {
          num: "03",
          title: "Custom eCommerce & Headless Storefronts",
          description:
            "WooCommerce optimisation and custom Next.js storefronts when your catalogue, configurator or B2B pricing rules require tailored engineering.",
        },
        {
          num: "04",
          title: "Payment Gateway Integrations",
          description:
            "Clean setup of Razorpay, Stripe, Cashfree and UPI checkouts — configured according to your merchant country, account eligibility and gateway provider policies.",
        },
        {
          num: "05",
          title: "Shipping, Orders & WhatsApp Automation",
          description:
            "Automated Shiprocket and Delhivery label/tracking sync, fulfilment workflows, order status emails and opt-in WhatsApp order notifications.",
        },
        {
          num: "06",
          title: "International eCommerce, SEO & CRO",
          description:
            "Multi-currency display, regional shipping rules, Product structured data, collection SEO, image optimisation and checkout friction analysis.",
        },
      ]}
      selectedProjectIds={[
        "tohay",
        "saisaa",
        "buxaa-travel",
        "santhari-singh",
      ]}
      workHeading="Verified Online Retail & D2C Storefronts Built by HiveRift Softwares"
      bentoWhiteKicker="Commercial eCommerce Standards"
      bentoWhiteHeading="Clean Merchandising, Fast Load Times & Clear Checkout"
      bentoWhiteIntro="Every store is structured so your team can update banners, collections and stock easily without calling a developer for daily tasks."
      bentoWhitePoints={[
        "Fast mobile-first product pages with clean variant switching",
        "Product & Collection JSON-LD schema for search visibility",
        "301 redirect mapping during platform migrations",
        "Transparent checkout setup aligned with gateway eligibility",
        "Automated courier tracking & order status notifications",
        "100% ownership of your Shopify store, theme code & customer data",
      ]}
      bentoCobaltKicker="eCommerce Ecosystem"
      bentoCobaltHeading="Shopify, Payments & Logistics Stack"
      bentoCobaltIntro="We work cleanly inside Shopify's native ecosystem and avoid bloated third-party apps that slow down mobile checkouts."
      techStack={[
        { name: "Shopify", logo: "/tech-logos/shopify.png" },
        { name: "Next.js", logo: "/tech-logos/nextjs.png" },
        { name: "Razorpay" },
        { name: "Stripe", logo: "/tech-logos/stripe.png" },
        { name: "Shiprocket" },
        { name: "Delhivery" },
        { name: "WhatsApp API", logo: "/tech-logos/whatsapp.png" },
        { name: "GA4 eCommerce" },
      ]}
      bentoAmberKicker="International Readiness"
      bentoAmberHeading="Sell Across India and Global Markets Clearly"
      bentoAmberIntro="We configure multi-currency display, localised shipping zones and regional storefront rules cleanly — confirming exact local-currency checkout support against your Shopify plan and payment provider."
      processHeading="How We Launch and Migrate Online Stores"
      processSteps={[
        {
          step: "01",
          title: "Catalogue & Funnel Audit",
          desc: "Map collections, SKU variants, shipping zones, payment gateways and existing SEO URLs.",
        },
        {
          step: "02",
          title: "Storefront UX & Theme Build",
          desc: "Design and build responsive homepage, collection, PDP and cart experiences optimized for mobile buyers.",
        },
        {
          step: "03",
          title: "Payments, Shipping & Migration",
          desc: "Connect gateways and couriers, migrate products/orders and verify every 301 redirect on staging.",
        },
        {
          step: "04",
          title: "Test Orders, Launch & CRO",
          desc: "Run end-to-end test checkouts, verify GA4/Meta purchase tracking and support post-launch growth.",
        },
      ]}
      faqBadge="Shopify & eCommerce FAQs"
      faqHeading="Common Questions About"
      faqHighlight="Shopify & eCommerce Stores"
      faqSubheading="Straightforward answers on Shopify builds, WooCommerce migrations, payments and international selling."
      faqs={[
        {
          question: "Can you migrate our WooCommerce store to Shopify without losing Google rankings?",
          answer:
            "Yes. We audit all existing product and category URLs, map clean 301 redirects, preserve metadata and structured data, and test every key URL before cutover.",
        },
        {
          question: "Which payment gateways and Indian shipping partners can you integrate?",
          answer:
            "We integrate Razorpay, Cashfree, Stripe, UPI and COD workflows alongside Shiprocket and Delhivery — subject to merchant account eligibility and provider approval.",
        },
        {
          question: "Can our store display international currencies for overseas buyers?",
          answer:
            "Yes. We configure multi-currency display and regional shipping zones; local-currency checkout availability is verified against your specific Shopify plan and payment gateway configuration.",
        },
        {
          question: "Will our team be able to manage products and banners ourselves?",
          answer:
            "Yes. We build modular Shopify sections and provide clear training so your team can manage products, collections, discounts and orders independently.",
        },
      ]}
      formHeading="Ready to Build or Upgrade Your Shopify Store?"
      formIntro="Tell us about your products, current platform (if migrating) and target markets so we can suggest the cleanest storefront plan."
      formTypeLabel="eCommerce Requirement"
      formTypeOptions={[
        "New Shopify Store Development",
        "Shopify Plus / Multi-Market Storefront",
        "WooCommerce / Legacy Migration to Shopify",
        "Store Redesign & Speed / CRO Upgrade",
        "Custom Headless eCommerce Storefront",
      ]}
    />
  );
}
