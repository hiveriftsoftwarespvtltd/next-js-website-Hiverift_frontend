"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { IndustryConsultationBanner } from "@/app/components/industry/IndustryConsultationBanner";

interface EditorialIndustry {
  num: string;
  title: string;
  problem: string;
  desc: string;
  solutions: string[];
  href: string;
  cta: string;
  image: string;
  alt: string;
}

const FEATURED_INDUSTRIES: EditorialIndustry[] = [
  {
    num: "01",
    title: "Real Estate & Property",
    problem: "Buyers struggle to compare projects online and sales teams lose enquiries across scattered spreadsheets.",
    desc: "We build property websites, searchable listing portals, CRM lead pipelines and WhatsApp follow-up workflows tailored for builders, developers and real estate agencies.",
    solutions: ["Builder & project websites", "Searchable property listing portals", "CRM lead routing & WhatsApp follow-up", "Local & project SEO"],
    href: "/industries/real-estate",
    cta: "Explore Real Estate Solutions",
    image: "/pages/real-estate/hero-architecture.webp",
    alt: "Modern luxury residential real estate development",
  },
  {
    num: "02",
    title: "Healthcare & Clinics",
    problem: "Patients face friction finding the right specialist, booking slots and accessing follow-up information.",
    desc: "Calm, trustworthy hospital websites, doctor appointment booking flows, patient portals and telemedicine integrations engineered with privacy and access control in mind.",
    solutions: ["Hospital & clinic websites", "Doctor appointment scheduling", "Patient portals & telemedicine", "Healthcare local SEO"],
    href: "/industries/healthcare",
    cta: "Explore Healthcare Solutions",
    image: "/pages/healthcare/hero-doctor-patient.webp",
    alt: "Healthcare provider consulting with patient in modern clinic",
  },
  {
    num: "03",
    title: "Finance & Financial Services",
    problem: "Financial customers demand clarity, accurate tools and secure portals before trusting an advisory brand.",
    desc: "Refined corporate finance websites, tested EMI/loan/SIP calculators, client portals and automated document workflows built around reliability and data protection.",
    solutions: ["Advisory & fintech websites", "EMI, loan & SIP calculators", "Secure client portals", "Lead & application workflows"],
    href: "/industries/finance",
    cta: "Explore Finance Solutions",
    image: "/pages/finance/hero-fintech-advisor.webp",
    alt: "Financial professional reviewing analytics in natural office lighting",
  },
];

const MORE_INDUSTRIES: EditorialIndustry[] = [
  {
    num: "04",
    title: "Travel & Hospitality",
    problem: "High OTA commissions and clunky booking forms push direct travellers away.",
    desc: "Direct hotel, resort and tour booking websites with itinerary builders, payment integration and automated booking alerts.",
    solutions: ["Direct booking engines", "Tour & hotel portals", "Payment & WhatsApp confirmation"],
    href: "/industries/hospitality",
    cta: "Explore Travel & Hospitality",
    image: "/pages/industries/hospitality.webp",
    alt: "Modern luxury resort and hospitality property",
  },
  {
    num: "05",
    title: "Retail & eCommerce",
    problem: "Slow mobile catalogues and leaky checkouts reduce return on ad spend.",
    desc: "Shopify, Shopify Plus and custom storefronts with fast product discovery, Razorpay/Stripe payments and Shiprocket fulfilment.",
    solutions: ["Shopify & D2C storefronts", "Catalogue & checkout CRO", "Courier & WhatsApp sync"],
    href: "/industries/retail",
    cta: "Explore Retail & eCommerce",
    image: "/pages/ecommerce/product-catalog.webp",
    alt: "Curated fashion retail storefront and catalog",
  },
  {
    num: "06",
    title: "Manufacturing & Industrial",
    problem: "B2B buyers need clear technical catalogues while plant teams struggle with manual tracking.",
    desc: "Structured B2B product websites, RFQ enquiry workflows, dealer portals and predictive equipment monitoring dashboards.",
    solutions: ["B2B catalogue & RFQ portals", "Dealer & inventory ERP", "Industrial telemetry dashboards"],
    href: "/industries/manufacturing",
    cta: "Explore Manufacturing",
    image: "/pages/industries/manufacturing.webp",
    alt: "Modern industrial engineering and manufacturing operations",
  },
  {
    num: "07",
    title: "Education & eLearning",
    problem: "Institutes lose admissions enquiries and struggle with scattered course materials.",
    desc: "Admission-focused websites, student portals, course management platforms and automated counselling enquiry pipelines.",
    solutions: ["Institute & coaching websites", "Student LMS & portals", "Admissions CRM automation"],
    href: "/industries/education",
    cta: "Explore Education",
    image: "/pages/industries/education.webp",
    alt: "Educators and students in modern learning environment",
  },
  {
    num: "08",
    title: "Professional Services",
    problem: "CA firms, law practices and consultancies need authoritative digital presence without generic templates.",
    desc: "Editorial practice websites, structured consultation booking, document intake portals and local search visibility.",
    solutions: ["Authority service websites", "Consultation booking flows", "Client document portals"],
    href: "/industries/professional-services",
    cta: "Explore Professional Services",
    image: "/pages/finance/client-advisory.webp",
    alt: "Professional services advisory team meeting",
  },
  {
    num: "09",
    title: "Restaurants & Food Businesses",
    problem: "Dependence on aggregator apps erodes margins and hides customer data.",
    desc: "Direct digital menus, table reservation flows, direct online ordering and local SEO for restaurants and cloud kitchens.",
    solutions: ["Direct ordering & menus", "Table booking workflows", "Local Google Maps visibility"],
    href: "/industries/food-restaurant",
    cta: "Explore Food & Restaurants",
    image: "/pages/industries/food-restaurant.webp",
    alt: "Contemporary restaurant dining space",
  },
  {
    num: "10",
    title: "Startups & Emerging Businesses",
    problem: "Founders need to validate MVPs quickly without accumulating throwaway code.",
    desc: "Focused web apps, mobile MVPs, clean landing pages and scalable cloud foundations built for rapid iteration.",
    solutions: ["Web & mobile MVPs", "Product UI/UX in Figma", "Scalable APIs & cloud setup"],
    href: "/industries/startups",
    cta: "Explore Startup Builds",
    image: "/pages/industries/startups.webp",
    alt: "Startup founders collaborating on product launch",
  },
];

const QUICK_ROUTES = [
  { q: "Need more qualified property enquiries?", label: "Real Estate", href: "/industries/real-estate" },
  { q: "Need smoother patient appointment booking?", label: "Healthcare", href: "/industries/healthcare" },
  { q: "Need a secure financial portal or calculators?", label: "Finance", href: "/industries/finance" },
  { q: "Need a faster Shopify or online retail store?", label: "Retail & eCommerce", href: "/services/ecommerce" },
];

export default function IndustriesContent() {
  return (
    <ServiceDetailShell>
      <ServiceReferenceHero
        accentVariant="slate"
        badge="10 Industry Verticals · Human-Centred Engineering"
        backHref="/"
        backLabel="Home"
        breadcrumbLabel="Industries"
        titleLeading="Technology Built Around Your"
        titleHighlight="Industry"
        description="Every business operates differently. HiveRift Softwares builds websites, software, digital platforms and marketing systems around the customers you serve and the way your business actually works."
        primaryCtaLabel="Tell Us About Your Industry"
        onPrimaryCtaClick={() => openEnquiryModal("Industries Hero Consultation")}
        secondaryCtaLabel="Explore Featured Verticals"
        secondaryCtaHref="#featured-industries"
        metrics={[
          { val: "10+", label: "Business Verticals" },
          { val: "500+", label: "Projects Delivered" },
          { val: "150+", label: "Clients Served" },
          { val: "Tailored", label: "Not Generic Templates" },
        ]}
        showcase={
          <div className="rounded-[20px] overflow-hidden border border-white/15 bg-[#0b101d] shadow-2xl">
            <img
              src="/pages/industries/hero-consultancy.webp"
              alt="HiveRift Softwares digital consultancy team collaborating across business verticals"
              width={1600}
              height={900}
              className="w-full aspect-[16/10] object-cover block"
            />
          </div>
        }
      />

      {/* QUICK INDUSTRY SELECTION JOURNEY */}
      <section className="bg-white py-12 border-b border-slate-200">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QUICK_ROUTES.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group rounded-xl border border-slate-200 bg-[#f8f9fc] p-5 hover:border-[#3452ff] hover:bg-white transition-colors no-underline"
              >
                <p className="text-xs text-slate-500 m-0">{r.q}</p>
                <div className="mt-2 flex items-center justify-between text-sm font-semibold text-slate-950 group-hover:text-[#3452ff]">
                  <span>{r.label}</span>
                  <ArrowRight size={15} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED 3 CORE INDUSTRIES — ASYMMETRICAL EDITORIAL PANELS */}
      <section id="featured-industries" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-20">
          {FEATURED_INDUSTRIES.map((ind, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={ind.num}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                    <img
                      src={ind.image}
                      alt={ind.alt}
                      width={1600}
                      height={900}
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover block"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
                  <span className="text-xs font-mono font-semibold text-[#3452ff]">
                    INDUSTRY {ind.num}
                  </span>
                  <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
                    {ind.title}
                  </h2>
                  <p className="mt-4 text-sm font-medium text-slate-800 bg-[#f4f6fa] border-l-2 border-[#3452ff] pl-4 py-2">
                    {ind.problem}
                  </p>
                  <p className="mt-4 text-base text-slate-600 leading-relaxed">
                    {ind.desc}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {ind.solutions.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle2 size={15} className="text-[#3452ff] shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <Link
                      href={ind.href}
                      className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white hover:bg-[#3452ff] transition-colors no-underline"
                    >
                      <span>{ind.cta}</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* REMAINING 7 INDUSTRIES — NUMBERED EDITORIAL ROWS */}
      <section className="bg-[#f4f6fa] py-20 sm:py-24 border-t border-slate-200">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3452ff] mb-3">
              More Sectors We Serve
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950">
              Dedicated Digital Systems Across Seven Additional Verticals
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {MORE_INDUSTRIES.map((ind) => (
              <div
                key={ind.num}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-4">
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <img
                      src={ind.image}
                      alt={ind.alt}
                      width={1600}
                      height={900}
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover block"
                    />
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <span className="text-xs font-mono font-semibold text-[#3452ff]">
                    {ind.num}
                  </span>
                  <h3 className="mt-1 text-2xl font-semibold text-slate-950">
                    {ind.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {ind.desc}
                  </p>
                </div>
                <div className="lg:col-span-3 flex flex-col justify-between gap-4">
                  <ul className="space-y-1.5">
                    {ind.solutions.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                        <CheckCircle2 size={13} className="text-[#3452ff] shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={ind.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3452ff] hover:text-[#233ce0] no-underline"
                  >
                    <span>{ind.cta}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <IndustryConsultationBanner
        eyebrow="Industry Consultation"
        heading="Tell Us About Your Industry. Let's Find the Right Digital Solution."
        description="Share your business workflow and customer goals — we will recommend the cleanest digital setup."
        primaryButtonLabel="Discuss Your Industry"
        enquiryContext="Industries Bottom Consultation"
      />
    </ServiceDetailShell>
  );
}
