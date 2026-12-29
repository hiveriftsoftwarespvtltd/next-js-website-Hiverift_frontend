"use client";

import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Building2,
  Cloud,
  Code2,
  Cpu,
  Factory,
  Globe,
  HeartPulse,
  Landmark,
  Layers,
  Palette,
  Rocket,
  Scale,
  ShoppingBag,
  Smartphone,
  TrendingUp,
  Truck,
  Workflow,
} from "lucide-react";
import { trackHomeEvent } from "./homeAnalytics";

const CORE_SERVICES = [
  {
    title: "Custom Web Development",
    description:
      "Fast, responsive corporate websites, customer portals and web applications engineered with React, Next.js and clean semantic markup.",
    href: "/services/web-development",
    icon: Globe,
  },
  {
    title: "Custom Software, ERP & CRM",
    description:
      "Bespoke business software, multi-department ERP systems and CRM workflows designed around your approval rules, billing and reporting.",
    href: "/services/software-development",
    icon: Layers,
  },
  {
    title: "eCommerce & D2C Development",
    description:
      "Online stores built on Shopify, WooCommerce or custom headless architectures with smooth catalog management, checkout and shipping sync.",
    href: "/services/ecommerce",
    icon: ShoppingBag,
  },
  {
    title: "Mobile App Development",
    description:
      "Reliable Android and iOS applications using Flutter and React Native for customer engagement, bookings, field teams and operations.",
    href: "/services/mobile-development",
    icon: Smartphone,
  },
  {
    title: "AI & Machine Learning",
    description:
      "Practical AI assistants, private knowledge retrieval (RAG), document processing and intelligent workflow automation tailored to business data.",
    href: "/services/ai-ml",
    icon: BrainCircuit,
  },
  {
    title: "Cloud & DevOps",
    description:
      "Structured AWS infrastructure, containerization with Docker and Kubernetes, automated CI/CD pipelines, monitoring and security maintenance.",
    href: "/services/cloud-devops",
    icon: Cloud,
  },
  {
    title: "UI/UX & Product Design",
    description:
      "User research, wireframes, interactive Figma prototypes and consistent design systems that make complex software clear and intuitive.",
    href: "/services/ui-ux",
    icon: Palette,
  },
  {
    title: "SEO & Digital Marketing",
    description:
      "Technical SEO, local visibility, conversion tracking and structured Google & Meta campaigns focused on qualified business enquiries.",
    href: "/services/digital-marketing",
    icon: TrendingUp,
  },
];

const BUSINESS_SOLUTIONS = [
  {
    title: "Custom Web Platforms",
    problem: "Outgrown template sites that fail to reflect your credibility or support interactive customer journeys.",
    solution:
      "We build structured web platforms with clear navigation, custom enquiry flows, CMS controls and clean technical architecture.",
  },
  {
    title: "ERP & CRM Software",
    problem: "Disconnected spreadsheets, manual status follow-ups and limited visibility across sales, finance and delivery teams.",
    solution:
      "Centralized portals with role-based permissions, client pipelines, invoicing modules and real-time operational reporting.",
  },
  {
    title: "Business Process Automation",
    problem: "Repetitive data entry across websites, WhatsApp, email, accounting tools and internal trackers.",
    solution:
      "Reliable API bridges and automated event workflows that route leads, trigger notifications and keep records synchronized.",
  },
  {
    title: "AI-Powered Business Systems",
    problem: "Teams spending hours searching internal SOPs, catalogs, tickets or repetitive customer questions.",
    solution:
      "Private AI assistants and structured data workflows connected securely to your internal documentation and operational systems.",
  },
  {
    title: "eCommerce & Headless Commerce",
    problem: "Slow storefronts, rigid checkout flows and inventory mismatches between online sales and warehouse fulfilment.",
    solution:
      "Scalable commerce platforms integrated with Indian and global payment gateways, courier APIs and automated order updates.",
  },
  {
    title: "Cloud Infrastructure & Modernization",
    problem: "Unstable hosting, manual deployments and legacy systems that slow down feature releases and carry security risks.",
    solution:
      "Modern cloud environments with automated deployments, scheduled backups, uptime alerts and structured migration paths.",
  },
];

const ENTERPRISE_CAPABILITIES = [
  {
    title: "Custom Web Platforms",
    detail:
      "Multi-page corporate ecosystems, B2B inquiry portals and high-clarity marketing sites built for maintainability and clean indexing.",
    icon: Code2,
  },
  {
    title: "ERP & CRM Development",
    detail:
      "Tailored multi-tenant platforms combining lead tracking, project execution, staff attendance, billing and management dashboards.",
    icon: Layers,
  },
  {
    title: "Shopify & Headless Commerce",
    detail:
      "Custom themes, storefront APIs, multi-currency setups and ERP-connected inventory pipelines for growing D2C and B2B brands.",
    icon: ShoppingBag,
  },
  {
    title: "AI & Automation Systems",
    detail:
      "LLM integrations, webhook orchestration, WhatsApp Business API routing and structured data annotation for applied enterprise AI.",
    icon: Workflow,
  },
  {
    title: "Cloud & Infrastructure Engineering",
    detail:
      "Production cloud setup, containerized deployments, staging environments, security patching and ongoing operational governance.",
    icon: Cpu,
  },
];

const INDUSTRIES = [
  {
    name: "Real Estate & Infrastructure",
    description:
      "Property showcase portals, interactive floorplan galleries, site-visit scheduling and automated CRM lead routing for developers and brokers.",
    href: "/industries/real-estate",
    icon: Building2,
  },
  {
    name: "Healthcare & Clinics",
    description:
      "Patient appointment booking systems, doctor schedule portals, clinic websites and structured enquiry management for medical practices.",
    href: "/industries/healthcare",
    icon: HeartPulse,
  },
  {
    name: "Finance & FinTech",
    description:
      "Client advisory portals, consultation booking funnels, compliance documentation workflows and secure web applications for financial firms.",
    href: "/industries/finance",
    icon: Landmark,
  },
  {
    name: "Retail & D2C Commerce",
    description:
      "Product-focused storefronts, catalog filtering, payment and courier integrations and repeat-purchase customer journeys.",
    href: "/industries/retail",
    icon: ShoppingBag,
  },
  {
    name: "SaaS & Startups",
    description:
      "MVP architecture, web applications, subscription platforms and iterative product engineering built to support early traction and scale.",
    href: "/industries/startups",
    icon: Rocket,
  },
  {
    name: "Logistics & Supply Chain",
    description:
      "Shipment tracking dashboards, dispatch management tools, partner portals and automated operational status notifications.",
    href: "/industries/logistics",
    icon: Truck,
  },
  {
    name: "Legal & Advisory Firms",
    description:
      "Authoritative practice websites, structured consultation intake, knowledge libraries and client communication workflows.",
    href: "/industries/legal",
    icon: Scale,
  },
  {
    name: "Manufacturing & B2B",
    description:
      "Industrial product catalogs, dealer and distributor portals, RFQ enquiry workflows and internal order management systems.",
    href: "/industries/manufacturing",
    icon: Factory,
  },
];

export function HomeServicesAndSolutions() {
  return (
    <>
      {/* SECTION 7: CORE SERVICES */}
      <section id="services" className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
              Core Services
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Everything Your Business Needs to Build, Manage and Grow
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              A successful digital business needs more than a good-looking
              website. It needs reliable software, connected systems, a smooth
              customer experience and the right technology behind every process.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              HiveRift provides integrated technology and digital services to
              help businesses manage their operations and build stronger digital
              foundations.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-blue-300 hover:shadow-md"
                >
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      href={service.href}
                      onClick={() =>
                        trackHomeEvent("service_page_click", {
                          service_name: service.title,
                          placement: "core_services_grid",
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: BUSINESS SOLUTIONS */}
      <section id="solutions" className="border-t border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Business Solutions
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Practical Technology Solutions for Modern Businesses
              </h2>
            </div>
            <Link
              href="/solutions"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:border-blue-600 hover:text-blue-700 transition-colors"
            >
              <span>Explore All Business Solutions</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_SOLUTIONS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  <span className="font-semibold text-slate-800">Challenge: </span>
                  {item.problem}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  <span className="font-semibold text-blue-700">How we help: </span>
                  {item.solution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: ENTERPRISE ENGINEERING CAPABILITIES */}
      <section className="bg-slate-950 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                Enterprise Engineering
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Software Engineering for Businesses Ready to Scale
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                We architect dependable software foundations with clean code,
                documented APIs, modular databases and clear handover practices
                so your internal team can grow without technical bottlenecks.
              </p>

              <div className="mt-8">
                <a
                  href="#proposal-section"
                  onClick={() =>
                    trackHomeEvent("consultation_cta_click", {
                      cta_label: "Discuss Your Technology Requirements",
                      placement: "enterprise_engineering",
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
                >
                  <span>Discuss Your Technology Requirements</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {ENTERPRISE_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="flex gap-4 rounded-xl border border-slate-800 bg-slate-900/80 p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600/15 text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {cap.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {cap.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: INDUSTRIES */}
      <section id="industries" className="border-b border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Industries
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Technology Solutions Across Different Industries
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:border-blue-600 hover:text-blue-700 transition-colors"
            >
              <span>Explore Industry Solutions</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((industry) => {
              const Icon = industry.icon;
              return (
                <Link
                  key={industry.name}
                  href={industry.href}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-blue-300 hover:shadow-md"
                >
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {industry.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {industry.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                    Explore sector
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
