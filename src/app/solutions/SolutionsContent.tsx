"use client";

import React from "react";
import Link from "next/link";
import {
  Globe,
  ShoppingBag,
  Code2,
  Users,
  Smartphone,
  Cpu,
  TrendingUp,
  Layout,
  ArrowRight,
  CheckCircle2,
  Building2,
  Stethoscope,
  Landmark,
  Factory,
  Plane,
  GraduationCap,
} from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { ServiceProjectBriefForm } from "../services/components/shared/ServiceProjectBriefForm";

const SOLUTION_CATEGORIES = [
  {
    num: "01",
    icon: Globe,
    title: "Business Websites",
    what: "A fast, clear company website built to explain what you do and make it easy for customers to reach you.",
    why: "Most buyers check your website before calling. A slow or outdated site quietly costs you enquiries.",
    deliver: "Responsive pages, clear service structure, mobile-friendly enquiry forms and clean SEO foundations.",
    href: "/services/web-development",
    cta: "Explore Business Websites",
    image: "/pages/locations/hero-delhi-team.webp",
  },
  {
    num: "02",
    icon: ShoppingBag,
    title: "eCommerce Solutions",
    what: "Online stores on Shopify, WooCommerce or custom storefronts designed for smooth browsing and checkout.",
    why: "Selling online requires organized catalogues, dependable payment gateways and automated courier tracking.",
    deliver: "Store setup, product pages, Razorpay/Stripe/UPI payments, Shiprocket/Delhivery sync and order management.",
    href: "/services/ecommerce",
    cta: "Explore eCommerce Stores",
    image: "/pages/ecommerce/hero-shopify-retail.webp",
  },
  {
    num: "03",
    icon: Code2,
    title: "Custom Software & Portals",
    what: "Tailored internal web applications, ERP tools and customer portals built around your actual workflow.",
    why: "When spreadsheets and generic SaaS tools slow down operations, custom software brings everything under one roof.",
    deliver: "Role-based portals, approvals, billing, inventory dashboards and clean APIs with 100% code ownership.",
    href: "/services/software-development",
    cta: "Explore Custom Software",
    image: "/pages/software-development/hero-engineer.webp",
  },
  {
    num: "04",
    icon: Users,
    title: "CRM & Lead Management",
    what: "Connected systems that capture website, ad and WhatsApp enquiries into one organized sales pipeline.",
    why: "Unanswered enquiries and forgotten follow-ups are the single biggest leak in growing businesses.",
    deliver: "Automated lead capture, sales rep assignment, follow-up reminders, WhatsApp notifications and pipeline reports.",
    href: "/services/software-development",
    cta: "Plan Your CRM Setup",
    image: "/case-studies/hiverift-sales-agent.webp",
  },
  {
    num: "05",
    icon: Smartphone,
    title: "Mobile Applications",
    what: "iOS and Android apps for customers, bookings, loyalty or distributed field teams.",
    why: "Customers and field staff work from their phones — a dedicated app keeps frequent tasks quick and reliable.",
    deliver: "Flutter or React Native apps, cloud backend APIs, push notifications and web admin dashboards.",
    href: "/services/mobile-development",
    cta: "Explore Mobile Apps",
    image: "/services/mobile/mobile-app-2.webp",
  },
  {
    num: "06",
    icon: Cpu,
    title: "AI & Practical Automation",
    what: "Private knowledge assistants (RAG), document extraction and automated CRM/WhatsApp workflows.",
    why: "Automating repetitive lookup, triage and data entry frees your team to focus on real customer conversations.",
    deliver: "Source-cited private RAG assistants, n8n workflow bridges and human-reviewed automation pipelines.",
    href: "/services/ai-ml",
    cta: "Explore AI & Automation",
    image: "/pages/ai-ml/hero-ai-engineer.webp",
  },
  {
    num: "07",
    icon: TrendingUp,
    title: "Digital Marketing (SEO, AEO & GEO)",
    what: "Search visibility, answer-focused content, Google Ads and Meta campaigns built around real enquiries.",
    why: "A great website only generates business when the right buyers can find it across Google and AI search.",
    deliver: "Technical SEO, AEO/GEO content structure, paid search/social campaigns and clean GA4 lead tracking.",
    href: "/services/digital-marketing",
    cta: "Explore Digital Marketing",
    image: "/pages/digital-marketing/hero-growth-team.webp",
  },
  {
    num: "08",
    icon: Layout,
    title: "UI/UX & Product Design",
    what: "Research-led wireframes, interactive Figma prototypes and clean interface redesigns.",
    why: "Clear layouts reduce visitor confusion, lower support overhead and improve form completion rates.",
    deliver: "User journeys, clickable desktop/mobile prototypes, reusable Figma components and developer handoff.",
    href: "/services/ui-ux",
    cta: "Explore UI/UX Design",
    image: "/pages/ui-ux/hero-product-design.webp",
  },
];

const BUSINESS_STAGES = [
  {
    stage: "01",
    title: "Starting a Business",
    summary: "Establish credibility quickly with a clean website, clear messaging and working enquiry channels.",
    focus: ["Business website & mobile layout", "WhatsApp & email enquiry setup", "Local Delhi NCR / Google Business basics"],
    cta: "Start Your Digital Presence",
  },
  {
    stage: "02",
    title: "Growing a Business",
    summary: "Bring in steady enquiries and online orders through search visibility, targeted ads and eCommerce.",
    focus: ["SEO, AEO & GEO content", "Shopify / online store launch", "Google Ads & Meta lead funnels"],
    cta: "Plan Growth & Marketing",
  },
  {
    stage: "03",
    title: "Managing a Business",
    summary: "Replace messy spreadsheets with connected CRM pipelines, approvals, billing and operational portals.",
    focus: ["Custom CRM & lead routing", "ERP / inventory & staff portals", "Automated WhatsApp & email follow-ups"],
    cta: "Streamline Operations",
  },
  {
    stage: "04",
    title: "Scaling a Business",
    summary: "Connect departments, automate repetitive knowledge work and build durable cloud infrastructure.",
    focus: ["Private RAG & AI assistants", "Cross-system API integrations", "Hardened AWS/cloud & CI/CD pipelines"],
    cta: "Plan Scale Architecture",
  },
];

const HOW_WE_WORK = [
  { step: "01", title: "Understand Your Business", desc: "Listen to how your team works today, who your customers are and what is currently slowing you down." },
  { step: "02", title: "Identify the Actual Problem", desc: "Separate symptoms from root causes so you do not overpay for features you do not need." },
  { step: "03", title: "Recommend the Right Solution", desc: "Propose the simplest practical approach — whether a focused website, Shopify store, CRM or custom app." },
  { step: "04", title: "Design & Build", desc: "Validate screens early in Figma, then build in clean weekly milestones you can test live." },
  { step: "05", title: "Test & Launch", desc: "Verify mobile usability, forms, speed, SEO metadata and analytics before going live." },
  { step: "06", title: "Support & Improve", desc: "Stay available for maintenance, updates and next-phase improvements as your business grows." },
];

const INDUSTRY_LINKS = [
  { icon: Building2, name: "Real Estate & Property", href: "/industries/real-estate" },
  { icon: Stethoscope, name: "Healthcare & Clinics", href: "/industries/healthcare" },
  { icon: Landmark, name: "Finance & Advisory", href: "/industries/finance" },
  { icon: ShoppingBag, name: "Retail & eCommerce", href: "/industries/retail" },
  { icon: Plane, name: "Travel & Hospitality", href: "/industries/hospitality" },
  { icon: Factory, name: "Manufacturing", href: "/industries/manufacturing" },
  { icon: GraduationCap, name: "Education & Training", href: "/industries/education" },
];

export default function SolutionsContent() {
  return (
    <ServiceDetailShell>
      <ServiceReferenceHero
        accentVariant="cobalt"
        badge="Practical Business Technology · Plain-English Guidance"
        backHref="/"
        backLabel="Home"
        breadcrumbLabel="Solutions"
        titleLeading="Technology Solutions That Help Your Business Work"
        titleHighlight="Better"
        description="From your first business website to a complete business management system, HiveRift Softwares helps you choose, build and connect the technology your business needs to grow — explained in plain English."
        primaryCtaLabel="Discuss Your Business Needs"
        onPrimaryCtaClick={() => openEnquiryModal("Solutions Hero Consultation")}
        secondaryCtaLabel="Plan Your Solution"
        secondaryCtaHref="#solutions-brief"
        metrics={[
          { val: "8 Core Areas", label: "Web, eCom, CRM, Apps & AI" },
          { val: "Plain English", label: "Zero Unnecessary Jargon" },
          { val: "100%", label: "Code & Data Ownership" },
          { val: "Delhi NCR", label: "& Global Business Clients" },
        ]}
        showcase={
          <div className="rounded-[20px] overflow-hidden border border-white/15 bg-[#0b101d] shadow-2xl">
            <img
              src="/pages/solutions/hero-business-tech.webp"
              alt="Business owners and HiveRift Softwares technology advisors planning digital solutions"
              width={1600}
              height={900}
              className="w-full aspect-[16/10] object-cover block"
            />
          </div>
        }
      />

      {/* WHERE IS YOUR BUSINESS TODAY? */}
      <section className="bg-white py-20 sm:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3452ff] mb-3">
              Business Journey
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
              Where Is Your Business Today?
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              You do not need every piece of technology at once. Start with the stage that solves today&apos;s bottleneck and build cleanly from there.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUSINESS_STAGES.map((item) => (
              <div
                key={item.stage}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#f8f9fc] p-7 hover:border-[#3452ff]/40 transition-colors"
              >
                <div>
                  <span className="text-xs font-mono font-semibold text-[#3452ff]">
                    STAGE {item.stage}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {item.focus.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle2 size={15} className="text-[#3452ff] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => openEnquiryModal(`Solutions Stage: ${item.title}`)}
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-[#3452ff] hover:text-[#233ce0] cursor-pointer"
                >
                  <span>{item.cta}</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 CLEAR SOLUTION CATEGORIES */}
      <section className="bg-[#f4f6fa] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3452ff] mb-3">
              What We Build &amp; Connect
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
              Eight Practical Solutions — Explained Clearly
            </h2>
          </div>

          <div className="space-y-8">
            {SOLUTION_CATEGORIES.map((sol, idx) => {
              const Icon = sol.icon;
              const isReversed = idx % 2 === 1;
              return (
                <div
                  key={sol.num}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 lg:p-10"
                >
                  <div className={`lg:col-span-7 ${isReversed ? "lg:order-2" : ""}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#3452ff]/10 text-[#3452ff]">
                        <Icon size={20} />
                      </span>
                      <span className="text-xs font-mono font-semibold text-slate-400">
                        {sol.num}
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold text-slate-950">
                      {sol.title}
                    </h3>
                    <div className="mt-4 space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      <p className="m-0">
                        <strong className="text-slate-900">What it is:</strong> {sol.what}
                      </p>
                      <p className="m-0">
                        <strong className="text-slate-900">Why it matters:</strong> {sol.why}
                      </p>
                      <p className="m-0">
                        <strong className="text-slate-900">What HiveRift Softwares delivers:</strong>{" "}
                        {sol.deliver}
                      </p>
                    </div>
                    <div className="mt-6">
                      <Link
                        href={sol.href}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#3452ff] hover:text-[#233ce0] no-underline"
                      >
                        <span>{sol.cta}</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                  <div className={`lg:col-span-5 ${isReversed ? "lg:order-1" : ""}`}>
                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                      <img
                        src={sol.image}
                        alt={sol.title}
                        width={1600}
                        height={900}
                        loading="lazy"
                        className="w-full aspect-[16/10] object-cover block"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRY NAVIGATION */}
      <section className="bg-white py-16 sm:py-20 border-y border-slate-200">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3452ff] mb-2">
                Industry Context
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-950 m-0">
                Explore Solutions by Industry
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3452ff] no-underline"
            >
              <span>View All 10 Industries</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRY_LINKS.map((ind) => {
              const Icon = ind.icon;
              return (
                <Link
                  key={ind.href}
                  href={ind.href}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#f8f9fc] px-5 py-4 text-slate-900 hover:border-[#3452ff] hover:bg-white transition-colors no-underline"
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <Icon size={17} className="text-[#3452ff] shrink-0" />
                    {ind.name}
                  </span>
                  <ArrowRight size={15} className="text-slate-400 shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="bg-[#0b101d] text-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#93c5fd] mb-3">
              How We Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              A Clear 6-Step Engagement Built Around Real Outcomes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOW_WE_WORK.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
              >
                <span className="text-xs font-mono text-[#93c5fd]">{step.step}</span>
                <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm text-white/70 leading-relaxed m-0">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA FORM */}
      <section id="solutions-brief" className="bg-[#f4f6fa] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-950">
              Tell Us What Your Business Needs. We&apos;ll Help You Plan the Right Solution.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              No pushy sales scripts — share what you want to improve and get a clear, practical recommendation.
            </p>
          </div>
          <ServiceProjectBriefForm
            serviceTitle="Business Technology Solutions"
            projectTypes={[
              "Business Website",
              "Shopify / eCommerce Store",
              "Custom Software / ERP / CRM",
              "Mobile Application",
              "AI & Workflow Automation",
              "SEO, AEO, GEO & Digital Marketing",
            ]}
          />
        </div>
      </section>
    </ServiceDetailShell>
  );
}
