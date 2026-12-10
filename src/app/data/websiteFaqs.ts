export interface WebsiteFaqItem {
  question: string;
  answer: string;
  relatedLink?: {
    label: string;
    href: string;
  };
}

/**
 * Six authoritative website FAQs (T033 & T058) covering Dwarka consultations,
 * custom vs WordPress/Next.js builds, timelines, pricing scope, SEO readiness,
 * and post-launch maintenance, each internally linked to the relevant service page.
 */
export const WEBSITE_CORE_FAQS: WebsiteFaqItem[] = [
  {
    question: "Where is HiveRift Softwares located in Dwarka and how do consultations work?",
    answer:
      "Our office is located at A49, 4th Floor, Block A, CRPF Road, Sector 8, Dwarka, New Delhi 110077, close to Sector 8 and Sector 21 Metro stations. We are open Monday to Saturday from 10:00 AM to 7:00 PM for scheduled in-person project consultations as well as video scoping calls across Delhi NCR.",
    relatedLink: {
      label: "Book a Dwarka Office Consultation",
      href: "/contact",
    },
  },
  {
    question: "Should I choose a custom React/Next.js build or WordPress for my website?",
    answer:
      "Choose WordPress when your team primarily needs quick editorial publishing on a standard budget. Choose custom React and Next.js engineering when you want sub-second load speeds, 99+ Core Web Vitals, complex interactive workflows, custom CRM/API integrations, and zero plugin bloat or recurring theme limitations.",
    relatedLink: {
      label: "Explore Custom Web Development Services",
      href: "/services/web-development",
    },
  },
  {
    question: "What are the typical project timelines from kickoff to launch?",
    answer:
      "A standard corporate business website is typically designed, built, and deployed in 2 to 3 weeks. Conversion-focused eCommerce storefronts take 3 to 5 weeks, while custom web applications, SaaS platforms, and ERP/CRM portals generally require 4 to 8 weeks depending on third-party integrations.",
    relatedLink: {
      label: "Explore E-Commerce Storefront Timelines",
      href: "/services/ecommerce",
    },
  },
  {
    question: "How is website development pricing scoped at HiveRift?",
    answer:
      "Every project is scoped transparently around your exact feature set, design complexity, and backend integrations rather than rigid templates. You receive an itemized milestone proposal with 100% source code ownership, Git repository handover, and zero hidden recurring agency fees.",
    relatedLink: {
      label: "View Custom Software & Portal Engineering",
      href: "/services/software-development",
    },
  },
  {
    question: "Are HiveRift websites engineered for technical SEO and Core Web Vitals?",
    answer:
      "Yes. Every build ships with semantic HTML hierarchy, clean canonical tags, automated XML sitemaps, structured JSON-LD schema (Organization, Service, Breadcrumb, and FAQPage), mobile-first responsive layouts, and GA4 conversion tracking for phone, WhatsApp, and lead forms.",
    relatedLink: {
      label: "Explore Technical SEO & Digital Marketing",
      href: "/services/digital-marketing",
    },
  },
  {
    question: "Do you provide post-launch website maintenance, security updates, and support?",
    answer:
      "Yes. After launch, our team provides ongoing SLA maintenance covering uptime monitoring, security patching, SSL and backup checks, dependency updates, Core Web Vitals tuning, and rapid feature iterations whenever your business scales.",
    relatedLink: {
      label: "Explore Cloud, DevOps & Maintenance Support",
      href: "/services/cloud-devops",
    },
  },
];

