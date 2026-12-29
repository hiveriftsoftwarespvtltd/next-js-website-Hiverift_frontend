export interface FaqAnswerSegment {
  text: string;
  href?: string;
}

export interface WebsiteFaqItem {
  question: string;
  answer: string;
  answerSegments?: FaqAnswerSegment[];
  relatedLink?: {
    label: string;
    href: string;
  };
}

/**
 * Six approved website FAQs (T062 & T033) shared across the Homepage FAQ section
 * and /website-development-company-in-dwarka, matching FAQPage JSON-LD 1-to-1.
 */
export const WEBSITE_CORE_FAQS: WebsiteFaqItem[] = [
  {
    question: "What software and web development services does HiveRift provide?",
    answer:
      "HiveRift Softwares Pvt. Ltd. builds custom business websites, e-commerce stores, custom CRM and ERP software, Android and iOS mobile apps, UI/UX design, and technical SEO and digital marketing solutions.",
    answerSegments: [
      { text: "HiveRift Softwares Pvt. Ltd. builds " },
      { text: "custom business websites", href: "/services/web-development" },
      { text: ", " },
      { text: "e-commerce stores", href: "/services/ecommerce" },
      { text: ", " },
      { text: "custom CRM/ERP software", href: "/services/software-development" },
      { text: ", " },
      { text: "Android & iOS mobile apps", href: "/services/mobile-development" },
      { text: ", " },
      { text: "UI/UX design", href: "/services/ui-ux" },
      { text: ", and " },
      { text: "technical SEO & digital marketing", href: "/services/digital-marketing" },
      { text: "." },
    ],
  },
  {
    question: "How long does it take to build a business website or e-commerce store?",
    answer:
      "A standard responsive business website typically takes 2 to 4 weeks depending on page count and content readiness, while custom e-commerce stores and web applications generally take 4 to 8+ weeks based on integrations and workflow scope.",
    answerSegments: [
      {
        text: "A standard responsive business website typically takes 2 to 4 weeks depending on page count, design complexity, and content readiness. Custom e-commerce stores and web applications generally take 4 to 8+ weeks based on catalog size, payment/shipping integrations, and custom workflows.",
      },
    ],
  },
  {
    question: "Do you build custom-coded websites as well as WordPress or Shopify stores?",
    answer:
      "Yes. We build custom web platforms using modern frameworks such as React, Next.js, PHP, and Laravel, as well as WordPress and Shopify or WooCommerce stores depending on your operational needs.",
    answerSegments: [
      {
        text: "Yes. We recommend the technology stack based on your goals, building fast custom frontends (React / Next.js / PHP / Laravel) for scalable web platforms as well as WordPress and Shopify/WooCommerce stores when easy in-house content or catalog management is preferred.",
      },
    ],
  },
  {
    question: "Are your websites mobile-friendly and built with technical SEO foundations?",
    answer:
      "Yes. Every website includes mobile-first responsive design, Core Web Vitals performance optimization, clean URL architecture, meta tag controls, XML sitemap setup, and structured data readiness.",
    answerSegments: [
      {
        text: "Yes. Every website we deliver includes mobile-first responsive layouts, Core Web Vitals speed optimization, clean URL structures, meta title/description controls, XML sitemap setup, and schema markup readiness.",
      },
    ],
  },
  {
    question: "Do you provide post-launch website maintenance, hosting support, and upgrades?",
    answer:
      "Yes. We provide ongoing website maintenance and technical support covering security patches, backups, performance optimization, bug fixes, and feature enhancements after launch.",
    answerSegments: [
      {
        text: "Yes. We offer ongoing maintenance and support covering security updates, uptime monitoring, backups, bug fixes, performance tuning, and feature enhancements after launch. ",
      },
      { text: "Contact our team", href: "/contact" },
      { text: " for tailored support plans." },
    ],
  },
  {
    question: "Can we visit your Sector 8, Dwarka office for a project consultation?",
    answer:
      "Yes. Clients can schedule an in-person or virtual consultation at our office at A-49, 4th Floor, Block A, CRPF Road, Sector 8, Dwarka, New Delhi 110077 (Monday to Saturday, 10:00 AM to 7:00 PM) or call +91 88149 30229.",
    answerSegments: [
      {
        text: "Yes. You can book an in-person or online consultation with our engineering team at A-49, 4th Floor, Block A, CRPF Road, Sector 8, Dwarka, New Delhi 110077 (Mon–Sat, 10:00 AM – 7:00 PM) or call ",
      },
      { text: "+91 88149 30229", href: "tel:+918814930229" },
      { text: "." },
    ],
  },
];
