"use client";

import { ServiceStudioTemplate } from "@/app/components/service/ServiceStudioTemplate";

export default function MarketingContent() {
  return (
    <ServiceStudioTemplate
      serviceKey="digital_marketing"
      accentVariant="midnight"
      badge="SEO · AEO (Answer Engine) · GEO (Generative Engine) · Paid Media"
      breadcrumbLabel="Digital Marketing, SEO, AEO & GEO"
      titleLeading="Digital Marketing That Helps Customers Find and Choose Your"
      titleHighlight="Business"
      description="Build sustainable visibility across search engines, answer engines and AI-powered discovery platforms. HiveRift Softwares combines SEO, AEO, GEO, content strategy and performance marketing to attract relevant customers and generate measurable enquiries."
      primaryCtaLabel="Build My Growth Strategy"
      secondaryCtaLabel="Request Marketing Audit"
      metrics={[
        { val: "SEO", label: "Technical, On-Page & Local" },
        { val: "AEO", label: "Answer-First Architecture" },
        { val: "GEO", label: "Entity & AI Discovery Clarity" },
        { val: "GA4 + GSC", label: "Measurable Lead Tracking" },
      ]}
      heroSlides={[
        {
          id: "/services/digital-marketing",
          title: "SEO, AEO & GEO Strategy",
          sector: "Search Engines → Answer Engines → AI Discovery → Lead",
          url: "hiverift.com/services/digital-marketing",
          image: "/pages/digital-marketing/hero-growth-team.webp",
        },
        {
          id: "/services/digital-marketing",
          title: "Analytics & Conversion Attribution",
          sector: "GA4, Search Console, Tag Manager & CPL Tracking",
          url: "hiverift.com/services/digital-marketing",
          image: "/pages/digital-marketing/analytics-seo.webp",
        },
        {
          id: "/services/digital-marketing",
          title: "Content, Google Ads & Meta Campaigns",
          sector: "Intent-Led Acquisition & Qualified Enquiries",
          url: "hiverift.com/services/digital-marketing",
          image: "/pages/digital-marketing/content-strategy.webp",
        },
      ]}
      capabilitiesKicker="Search, Answer & Performance Marketing"
      capabilitiesHeading="Structured Visibility Across Traditional Search and AI Discovery"
      capabilitiesIntro="Customers now research across Google Search, featured answers and AI assistants before ever filling out a form. We combine technical SEO fundamentals with clear AEO/GEO structure and disciplined paid acquisition."
      capabilities={[
        {
          num: "01",
          title: "Search Engine Optimization (SEO)",
          description:
            "Technical SEO, crawlability, indexing hygiene, clean canonicals, schema markup, Core Web Vitals tuning, on-page structure and local SEO for Delhi NCR and national intent.",
        },
        {
          num: "02",
          title: "Answer Engine Optimization (AEO)",
          description:
            "Search-intent research, question-led headings, direct answer-first content, helpful FAQ architecture, entity clarity and accurate internal linking so answer systems can interpret your expertise.",
        },
        {
          num: "03",
          title: "Generative Engine Optimization (GEO)",
          description:
            "Strengthening brand entity consistency, evidence-backed service pages, author/organization clarity and third-party citations to improve how generative AI systems understand your business — without fake claims or ranking guarantees.",
        },
        {
          num: "04",
          title: "Content Marketing & Buyer Guides",
          description:
            "Clear service pages, educational articles, practical comparisons, industry guides and verified case studies written for real decision-makers.",
        },
        {
          num: "05",
          title: "Google Ads & Meta Advertising",
          description:
            "High-intent Google Search and remarketing campaigns alongside structured Facebook and Instagram creative testing, dedicated landing pages and transparent CPL tracking.",
        },
        {
          num: "06",
          title: "Analytics, CRO & Attribution",
          description:
            "Clean GA4, Google Search Console and Tag Manager setup separating visibility metrics (impressions, clicks) from real business conversions (qualified enquiries and CPL).",
        },
      ]}
      selectedProjectIds={[
        "tohay",
        "saisaa",
        "iaf-accreditation",
        "impaqwerk",
      ]}
      workHeading="Websites & Growth Foundations Built by HiveRift Softwares"
      bentoWhiteKicker="Discovery Journey & Measurement"
      bentoWhiteHeading="Search → Answers → AI Discovery → Qualified Lead"
      bentoWhiteIntro="We separate top-of-funnel visibility metrics from actual business enquiries so you always know what is generating real leads."
      bentoWhitePoints={[
        "Organic clicks, search impressions & non-brand query trends",
        "Qualified organic enquiries & landing-page conversion rate",
        "Paid campaign cost-per-lead (CPL) & search-term hygiene",
        "AEO question coverage & structured data validation",
        "GEO entity consistency & brand citation observations",
        "Revenue attribution where CRM tracking is connected",
      ]}
      bentoCobaltKicker="Marketing & Analytics Stack"
      bentoCobaltHeading="Verified Measurement & Acquisition Tools"
      bentoCobaltIntro="Every campaign runs inside your own ad and analytics accounts with full transparency into spend and lead quality."
      techStack={[
        { name: "Google Analytics 4" },
        { name: "Search Console" },
        { name: "Tag Manager" },
        { name: "Google Ads" },
        { name: "Meta Ads" },
        { name: "Schema / JSON-LD" },
        { name: "Technical SEO" },
        { name: "AEO & GEO" },
      ]}
      bentoAmberKicker="Honest Expectations"
      bentoAmberHeading="No Guaranteed Rankings or AI Placement Shortcuts"
      bentoAmberIntro="No ethical agency can guarantee instant #1 rankings or forced inclusion in ChatGPT, Gemini or AI Overviews. We focus on durable technical quality, useful content and measurable enquiries."
      processHeading="How We Build Sustainable Acquisition"
      processSteps={[
        {
          step: "01",
          title: "Technical & Funnel Audit",
          desc: "Audit crawlability, indexing, existing Search Console data, analytics tracking and landing-page friction.",
        },
        {
          step: "02",
          title: "SEO, AEO & GEO Roadmap",
          desc: "Map high-intent service topics, buyer questions, entity consistency fixes and paid campaign priorities.",
        },
        {
          step: "03",
          title: "Content, Campaigns & CRO",
          desc: "Publish clear answer-first pages, launch disciplined search/social ads and refine conversion paths.",
        },
        {
          step: "04",
          title: "Transparent Monthly Reporting",
          desc: "Track clicks, enquiries, CPL and conversion quality separately — iterating based on verified data.",
        },
      ]}
      faqBadge="SEO, AEO & GEO FAQs"
      faqHeading="Common Questions About"
      faqHighlight="SEO, AEO & GEO Marketing"
      faqSubheading="Practical, honest answers on modern search visibility, timelines and campaign measurement."
      faqs={[
        {
          question: "What is the difference between SEO, AEO and GEO?",
          answer:
            "SEO focuses on technical health, relevance and rankings in search engines like Google. AEO (Answer Engine Optimization) structures clear, question-led answers so search features and answer systems can extract accurate responses. GEO (Generative Engine Optimization) strengthens your brand's entity clarity, authoritative content and citations so generative AI platforms can accurately understand your business.",
        },
        {
          question: "Does GEO replace traditional SEO?",
          answer:
            "No. Strong technical SEO, crawlable pages and helpful content remain the foundation. AEO and GEO build on top of clean SEO rather than replacing it.",
        },
        {
          question: "How long does SEO take to show measurable progress?",
          answer:
            "Technical fixes and indexing improvements often register within weeks, while competitive organic traffic and enquiry growth typically builds over 3 to 6 months depending on your market and starting site health.",
        },
        {
          question: "Can AI search bring real business enquiries?",
          answer:
            "Yes, buyers increasingly ask AI tools to compare vendors and shortlist options before visiting a website. Clear service explanations, verified case studies and consistent entity details help qualified visitors choose your business once they click through — though no agency can guarantee AI citations.",
        },
        {
          question: "What is included in monthly digital marketing retainers?",
          answer:
            "Depending on scope: technical SEO monitoring, on-page and AEO/GEO content updates, local SEO hygiene, Google and Meta ad management, landing-page CRO improvements and monthly GA4/Search Console reporting.",
        },
        {
          question: "How do you measure campaign performance?",
          answer:
            "We track visibility metrics (impressions, clicks, AEO/GEO coverage) separately from commercial outcomes (qualified enquiries, cost per lead, landing-page conversion rate and CRM attribution where connected).",
        },
      ]}
      formHeading="Let's Build a Marketing Strategy Around Your Business Goals"
      formIntro="Share your website URL, target markets and acquisition goals. We'll review your current visibility and suggest practical next steps."
      formTypeLabel="Growth Focus"
      formTypeOptions={[
        "SEO, AEO & GEO Retainer",
        "Technical SEO & Site Hygiene Audit",
        "Google Ads & High-Intent Search",
        "Meta Ads (Facebook & Instagram)",
        "Content Strategy & Conversion Optimization",
      ]}
    />
  );
}
