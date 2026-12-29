"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cloud,
  Database,
  MessageSquare,
  Search,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Workflow,
} from "lucide-react";
import { trackHomeEvent } from "./homeAnalytics";

const AI_AUTOMATION_ITEMS = [
  {
    title: "WhatsApp Business Integrations",
    description:
      "Send order confirmations, route website enquiries to the right sales representative and trigger follow-up alerts directly via official WhatsApp APIs.",
    icon: MessageSquare,
  },
  {
    title: "AI Assistants & Private Knowledge Systems",
    description:
      "Build internal search and question-answering tools connected to your product catalogs, company SOPs and documentation using structured retrieval workflows.",
    icon: Bot,
  },
  {
    title: "CRM & ERP Integrations",
    description:
      "Synchronize leads, invoices, inventory updates and support tickets automatically between your website, Zoho, HubSpot, accounting tools and internal ERPs.",
    icon: Workflow,
  },
  {
    title: "Role-Based Business Portals",
    description:
      "Provide structured access for management, sales, operations, finance and clients so every team sees the workflows relevant to their responsibilities.",
    icon: ShieldCheck,
  },
  {
    title: "Data Processing & Annotation",
    description:
      "Prepare clean, structured text, image and tabular datasets to support machine learning models, analytics pipelines and document classification.",
    icon: Database,
  },
];

const MOBILE_CAPABILITIES = [
  "Android and iOS development",
  "Flutter development",
  "React Native development",
  "Customer and employee applications",
  "Booking and service applications",
  "API and payment gateway integrations",
  "Admin dashboards",
  "Application maintenance",
];

const ECOMMERCE_CAPABILITIES = [
  "Shopify and Shopify Plus",
  "WooCommerce",
  "Custom eCommerce",
  "Headless commerce",
  "Product and inventory management",
  "Payment integrations",
  "Shipping and fulfilment integrations",
  "Multi-currency storefronts",
  "WhatsApp integrations",
  "Store migration and maintenance",
];

const SEO_GROWTH_CAPABILITIES = [
  {
    title: "Technical SEO",
    desc: "Clean URL architecture, crawlability, structured metadata, schema markup and page performance improvements.",
  },
  {
    title: "Local SEO",
    desc: "Structured location pages, local business schema and clear regional relevance for Delhi NCR and target service markets.",
  },
  {
    title: "Content Strategy",
    desc: "Informative service pages and practical guides built around real buyer questions rather than keyword repetition.",
  },
  {
    title: "Google Ads",
    desc: "Search and intent-driven campaign structures aligned with dedicated landing pages and transparent lead tracking.",
  },
  {
    title: "Meta Advertising",
    desc: "Audience-segmented social campaigns for brand discovery, product catalogs and structured retargeting.",
  },
  {
    title: "Conversion Rate Optimization",
    desc: "Iterative improvements to page clarity, enquiry forms, navigation hierarchy and mobile checkout usability.",
  },
  {
    title: "Conversion Tracking",
    desc: "Accurate GA4, Tag Manager and server-side event configuration so marketing spend ties back to real enquiries.",
  },
];

const CLOUD_DEVOPS_CAPABILITIES = [
  "Cloud server configuration",
  "AWS infrastructure",
  "Docker and container management",
  "Kubernetes",
  "CI/CD pipelines",
  "Monitoring",
  "Backup and recovery",
  "Security updates",
  "Website migrations",
  "Application maintenance",
];

const TECH_STACK_CATEGORIES: {
  category: string;
  items: { name: string; logo?: string }[];
}[] = [
  {
    category: "Frontend",
    items: [
      { name: "React", logo: "/tech-logos/react.png" },
      { name: "Next.js", logo: "/tech-logos/nextjs.png" },
      { name: "TypeScript", logo: "/tech-logos/typescript.png" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Tailwind CSS", logo: "/tech-logos/tailwindcss.png" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", logo: "/tech-logos/nodejs.png" },
      { name: "NestJS", logo: "/tech-logos/nestjs.png" },
      { name: "PHP", logo: "/tech-logos/php.png" },
      { name: "Laravel", logo: "/tech-logos/laravel.png" },
      { name: "Python", logo: "/tech-logos/python.png" },
      { name: "Go", logo: "/tech-logos/go.png" },
    ],
  },
  {
    category: "Mobile",
    items: [
      { name: "Flutter", logo: "/tech-logos/flutter.png" },
      { name: "React Native", logo: "/tech-logos/react.png" },
      { name: "iOS", logo: "/tech-logos/swift.png" },
      { name: "Android", logo: "/tech-logos/kotlin.png" },
    ],
  },
  {
    category: "Database & Infrastructure",
    items: [
      { name: "PostgreSQL", logo: "/tech-logos/postgresql.png" },
      { name: "MySQL", logo: "/tech-logos/mysql.png" },
      { name: "MongoDB", logo: "/tech-logos/mongodb.png" },
      { name: "Redis", logo: "/tech-logos/redis.png" },
      { name: "AWS", logo: "/tech-logos/aws.png" },
      { name: "Docker", logo: "/tech-logos/docker.png" },
      { name: "Kubernetes", logo: "/tech-logos/kubernetes.png" },
      { name: "Cloudflare", logo: "/tech-logos/cloudflare.png" },
    ],
  },
  {
    category: "Commerce & Integrations",
    items: [
      { name: "Shopify", logo: "/tech-logos/shopify.png" },
      { name: "WooCommerce", logo: "/tech-logos/woocommerce.png" },
      { name: "Razorpay", logo: "/tech-logos/razorpay.png" },
      { name: "Stripe", logo: "/tech-logos/stripe.png" },
      { name: "Cashfree", logo: "/tech-logos/cashfree.png" },
      { name: "WhatsApp API", logo: "/tech-logos/whatsapp.png" },
      { name: "HubSpot API", logo: "/tech-logos/hubspot.png" },
    ],
  },
  {
    category: "AI & Automation",
    items: [
      { name: "LLMs" },
      { name: "RAG" },
      { name: "Python AI", logo: "/tech-logos/python.png" },
      { name: "Ollama" },
      { name: "n8n" },
      { name: "OpenAI API", logo: "/tech-logos/openai.png" },
      { name: "Webhooks" },
    ],
  },
];

export function HomeCapabilitiesDeepDive() {
  return (
    <>
      {/* SECTION 12: AI, APIS AND AUTOMATION */}
      <section className="border-t border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                AI, APIs &amp; Automation
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Connect Your Business Through Smarter Technology
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Practical system integrations and applied AI tools designed to
                reduce repetitive manual work and keep your teams working from
                accurate, connected data.
              </p>
            </div>
            <a
              href="#proposal-section"
              onClick={() =>
                trackHomeEvent("consultation_cta_click", {
                  cta_label: "Discuss an Automation Project",
                  placement: "ai_automation",
                })
              }
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              <span>Discuss an Automation Project</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {AI_AUTOMATION_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTIONS 13 & 14: MOBILE APPLICATION + ECOMMERCE DEVELOPMENT */}
      <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Section 13: Mobile Application Development */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-2xs">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                  <Smartphone className="h-5 w-5" />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-blue-700">
                  Mobile Application Development
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Applications That Make Everyday Work Easier
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  We build practical mobile applications for customers, service
                  bookings and internal field teams, paired with reliable backend
                  APIs and admin dashboards.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {MOBILE_CAPABILITIES.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <Link
                  href="/services/mobile-development"
                  onClick={() =>
                    trackHomeEvent("service_page_click", {
                      service_name: "Build Your Mobile Application",
                      placement: "mobile_section",
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
                >
                  <span>Build Your Mobile Application</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Section 14: eCommerce Development */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-2xs">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                  <ShoppingCart className="h-5 w-5" />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-blue-700">
                  eCommerce Development
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Build an Online Store That Works for Your Business
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  From D2C brands to multi-category retail catalogs, we develop
                  dependable online storefronts connected to your inventory,
                  payment gateways and fulfilment workflows.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ECOMMERCE_CAPABILITIES.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <Link
                  href="/services/ecommerce"
                  onClick={() =>
                    trackHomeEvent("service_page_click", {
                      service_name: "Start Your eCommerce Project",
                      placement: "ecommerce_section",
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
                >
                  <span>Start Your eCommerce Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15: SEO AND DIGITAL GROWTH */}
      <section className="border-t border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-700">
                <Search className="h-4 w-4" />
                <span>SEO &amp; Digital Growth</span>
              </div>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Help the Right Customers Find Your Business
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Sustainable digital visibility built on sound technical SEO,
                structured content, transparent paid acquisition and accurate
                conversion measurement.
              </p>
            </div>
            <Link
              href="/services/digital-marketing"
              onClick={() =>
                trackHomeEvent("service_page_click", {
                  service_name: "Discuss Your Growth Strategy",
                  placement: "seo_growth_section",
                })
              }
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:border-blue-600 hover:text-blue-700 transition-colors"
            >
              <span>Discuss Your Growth Strategy</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SEO_GROWTH_CAPABILITIES.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-5"
              >
                <h3 className="text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 16: CLOUD AND DEVOPS */}
      <section className="border-t border-slate-200 bg-slate-950 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
                <Cloud className="h-4 w-4" />
                <span>Cloud &amp; DevOps</span>
              </div>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Reliable Technology Beyond the Launch
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Launching a platform is only the beginning. We configure stable
                cloud environments, automated deployment pipelines, monitoring
                and security maintenance to keep your systems dependable.
              </p>
              <div className="mt-8">
                <Link
                  href="/services/cloud-devops"
                  onClick={() =>
                    trackHomeEvent("service_page_click", {
                      service_name: "Explore Cloud & DevOps Services",
                      placement: "cloud_devops_section",
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
                >
                  <span>Explore Cloud &amp; DevOps Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CLOUD_DEVOPS_CAPABILITIES.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3.5 text-sm font-medium text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 17: TECHNOLOGY STACK */}
      <section className="border-t border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
              Technology Stack
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Modern Technologies. Practical Engineering.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We select proven, well-supported frameworks and infrastructure
              tools matched to your project requirements, team capabilities and
              long-term maintainability.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TECH_STACK_CATEGORIES.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800"
                    >
                      {tech.logo && (
                        <img
                          src={tech.logo}
                          alt={`${tech.name} logo`}
                          width={16}
                          height={16}
                          loading="lazy"
                          className="h-4 w-4 object-contain"
                        />
                      )}
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
