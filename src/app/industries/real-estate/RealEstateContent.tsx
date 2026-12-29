"use client";

import { useState } from "react";
import {
  Globe,
  Building2,
  Database,
  MessageCircle,
  TrendingUp,
  Target,
  ArrowRight,
  CheckCircle2,
  Phone,
  ChevronDown,
  Layers,
  Users,
  Search,
  MapPin,
  ArrowUpRight
} from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";
import Link from "next/link";
import { slugifyKeyword } from "@/app/data/realEstateKeywordsData";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { IndustryConsultationBanner } from "@/app/components/industry/IndustryConsultationBanner";
import { resolveTechLogos } from "@/app/utils/techLogos";

const realEstateSolutions = [
  {
    icon: Globe,
    title: "Real Estate Website Development",
    desc: "Build a professional website for your real estate company, project or property business.",
    href: "/services/web-development",
    cta: "Explore Website Development",
    items: [
      "Corporate real estate websites",
      "Builder & developer websites",
      "Project websites",
      "Property showcase websites",
      "Lead enquiry forms",
      "WhatsApp integration",
      "Mobile-responsive design",
      "SEO-friendly structure"
    ]
  },
  {
    icon: Building2,
    title: "Property Listing Portals",
    desc: "Create a property platform where customers can easily discover and enquire about properties.",
    href: "/services/software-development",
    cta: "Explore Property Portals",
    items: [
      "Property listings",
      "Property categories",
      "Search & filters",
      "Location-based listings",
      "Property detail pages",
      "Image & video galleries",
      "Enquiry forms",
      "Admin management"
    ]
  },
  {
    icon: Database,
    title: "Real Estate CRM & Lead Management",
    desc: "Connect your website and marketing channels with your sales process.",
    href: "/services/software-development",
    cta: "Explore CRM Solutions",
    items: [
      "Lead capture",
      "Lead management",
      "Lead assignment",
      "Follow-up tracking",
      "Lead status management",
      "CRM integration",
      "Sales team notifications",
      "Lead source tracking"
    ]
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Lead Automation",
    desc: "Connect your real estate enquiries with WhatsApp to improve communication with potential buyers.",
    href: "/contact",
    cta: "Explore WhatsApp Solutions",
    items: [
      "WhatsApp enquiry integration",
      "Automated responses",
      "Brochure sharing",
      "Property information",
      "Lead notifications",
      "Follow-up messages",
      "Site visit communication"
    ]
  },
  {
    icon: Search,
    title: "Real Estate SEO",
    desc: "Improve your visibility when potential customers search for properties, projects and real estate services online.",
    href: "/services/digital-marketing",
    cta: "Explore SEO Services",
    items: [
      "Local SEO",
      "Property SEO",
      "Project SEO",
      "Location-based landing pages",
      "Google Business optimization",
      "Technical SEO",
      "Content strategy",
      "Search performance tracking"
    ]
  },
  {
    icon: Target,
    title: "Google & Meta Advertising",
    desc: "Generate targeted enquiries for your properties and projects through paid digital campaigns.",
    href: "/services/digital-marketing",
    cta: "Explore Digital Marketing",
    items: [
      "Google Search Ads",
      "Google Display & Remarketing",
      "Meta Ads",
      "Project campaigns",
      "Lead generation campaigns",
      "Landing pages",
      "Conversion tracking",
      "Campaign reporting"
    ]
  }
];

const targetSegments = [
  {
    title: "Real Estate Developers",
    desc: "Project websites, property presentation, lead generation and digital marketing."
  },
  {
    title: "Builders",
    desc: "Project websites, property listings, enquiries and customer communication."
  },
  {
    title: "Property Brokers",
    desc: "Property listing websites, lead management, CRM and marketing."
  },
  {
    title: "Real Estate Consultants",
    desc: "Professional websites, lead generation, WhatsApp and SEO."
  },
  {
    title: "Property Projects",
    desc: "Dedicated project websites, landing pages, enquiry systems and campaign support."
  }
];

const integratedTools = [
  { name: "LeadSquared", desc: "CRM & Lead Management" },
  { name: "Salesforce", desc: "CRM" },
  { name: "Zoho CRM", desc: "Lead Management" },
  { name: "HubSpot", desc: "Marketing & CRM" },
  { name: "WhatsApp Business / Meta Cloud API", desc: "Customer Communication" },
  { name: "Google Maps", desc: "Property Locations" },
  { name: "Exotel / Twilio", desc: "Call & Callback Solutions" },
  { name: "Razorpay / Stripe", desc: "Online Payments" }
];

const developmentProcess = [
  {
    step: "01",
    title: "Understand",
    desc: "We understand your business, properties, target customers and requirements."
  },
  {
    step: "02",
    title: "Plan",
    desc: "We define the website, portal, CRM and marketing structure."
  },
  {
    step: "03",
    title: "Design",
    desc: "We create the user experience and visual design."
  },
  {
    step: "04",
    title: "Develop",
    desc: "Our team develops and integrates the required solutions."
  },
  {
    step: "05",
    title: "Test & Launch",
    desc: "We test the website, forms, integrations and lead flow before launch."
  },
  {
    step: "06",
    title: "Grow",
    desc: "We support SEO, digital marketing, maintenance and ongoing improvements."
  }
];

const whyHiveRift = [
  {
    title: "Industry-Focused Solutions",
    desc: "Technology designed around real estate businesses and their customer journeys."
  },
  {
    title: "Custom Development",
    desc: "We build according to your business requirements instead of forcing you into a generic template."
  },
  {
    title: "Lead-Focused",
    desc: "Websites and campaigns designed to generate and manage genuine business enquiries."
  },
  {
    title: "Connected Systems",
    desc: "Website, CRM, WhatsApp, advertising and analytics can work together."
  },
  {
    title: "Ongoing Support",
    desc: "Development, maintenance, SEO and digital marketing support from one technology partner."
  }
];

const realEstateFaq = [
  {
    question: "Can HiveRift build a website for a real estate project?",
    answer: "Yes. We develop project websites for builders, developers, brokers and real estate companies."
  },
  {
    question: "Can you build a property listing website?",
    answer: "Yes. We can develop property listing websites with categories, search, filters, property details, enquiry forms and admin management."
  },
  {
    question: "Can you integrate our CRM?",
    answer: "Yes. Depending on the available API or webhook capabilities, we can integrate systems such as LeadSquared, Salesforce, Zoho CRM and HubSpot."
  },
  {
    question: "Can you connect our website with WhatsApp?",
    answer: "Yes. We can integrate WhatsApp Business/Meta Cloud API solutions for enquiries, notifications, property information and follow-up workflows."
  },
  {
    question: "Do you provide SEO and Google Ads?",
    answer: "Yes. HiveRift provides SEO, Google Ads, Meta Ads, landing pages and conversion tracking for real estate businesses."
  }
];

const REAL_ESTATE_HUBS = [
  {
    city: "Gurgaon / Gurugram",
    badge: "DLF Cyber City & Golf Course Rd",
    areas: "DLF Cyber City, Golf Course Road, Sohna Road, Dwarka Expressway, New Gurgaon, Sector 29",
    focus: "Luxury condominium launch portals, high-ticket NRI investor lead funnels, broker multi-listing networks & automated site visit scheduling.",
    href: "/locations/website-development-company-in-gurgaon",
    keyword: "Real Estate Web Development Gurgaon"
  },
  {
    city: "Noida & Greater Noida",
    badge: "Expressway & Sector 62",
    areas: "Sector 62, Sector 18, Sector 132, Noida-Greater Noida Expressway, Yamuna Expressway, Knowledge Park",
    focus: "High-volume residential project portals, builder launch landing pages, RERA compliance displays, automated WhatsApp notifications & LeadSquared CRM sync.",
    href: "/locations/website-development-company-in-noida",
    keyword: "Property Portal Development Noida"
  },
  {
    city: "Delhi & South Delhi",
    badge: "Connaught Place & South Ext.",
    areas: "Connaught Place, South Extension, Dwarka, Saket, Nehru Place, Okhla, Aerocity, Vasant Kunj",
    focus: "Boutique residential brokerages, commercial leasing platforms, institutional advisory websites & hyper-targeted local Google 3-Pack SEO.",
    href: "/locations/web-development-company-in-delhi",
    keyword: "Real Estate Website Development Delhi"
  },
  {
    city: "Pan-NCR & Global PropTech",
    badge: "Faridabad, Ghaziabad & NRI Channels",
    areas: "Faridabad, Ghaziabad, Pan-India & Global NRI investor markets (Dubai, Singapore, USA, UK)",
    focus: "Multi-currency property discovery portals, international NRI buyer WhatsApp routing, virtual 3D tour integrations & cloud real estate ERP systems.",
    href: "/locations",
    keyword: "Real Estate Technology Solutions"
  }
];

const REAL_ESTATE_KEYWORDS = [
  "Real Estate Website Development in Delhi",
  "Real Estate Web Design Company in Gurgaon",
  "Property Portal Development Company in Noida",
  "Real Estate CRM Integration Delhi NCR",
  "Builder Website Development Company Gurgaon",
  "Real Estate Website Developer in Noida",
  "Property Listing Website Development Delhi",
  "Luxury Real Estate Website Design Gurgaon",
  "Real Estate Lead Automation Agency Delhi NCR",
  "RERA Compliant Real Estate Website Development",
  "Real Estate SEO Company Delhi NCR",
  "Real Estate Digital Marketing Agency Gurgaon",
  "WhatsApp Lead Automation for Real Estate Noida",
  "Real Estate Website Development in Cyber City Gurgaon",
  "Real Estate Website Developer in Sector 62 Noida",
  "Real Estate Website Development in South Delhi",
  "Real Estate Web Design Agency Golf Course Road",
  "Real Estate Portal Development Dwarka Delhi",
  "Commercial Real Estate Website Development Noida",
  "Real Estate CRM Software Company Delhi NCR",
  "Custom Property Search Portal Development",
  "Real Estate Lead Generation Website Delhi",
  "Real Estate Landing Page Design Gurgaon",
  "Broker CRM Integration Noida",
  "PropTech Software Development Delhi",
  "Property Management Portal Development Noida",
  "Real Estate Marketing Automation Delhi NCR",
  "Real Estate Web Development Agency Gurgaon",
  "Apartment Booking Portal Development",
  "Real Estate Listing Platform Delhi",
  "Real Estate Mobile App Development Delhi NCR",
  "Villa & Township Project Website Design",
  "Real Estate Broker Website Noida",
  "Builder Project Launch Landing Page",
  "Real Estate Lead Funnel Agency Delhi",
  "Commercial Leasing Portal Development",
  "Real Estate Speed Optimization Delhi NCR",
  "Next.js Real Estate Portal Development",
  "Real Estate Google Ads & SEO Agency",
  "Property Valuation Tool Development",
  "Site Visit Booking Automation Real Estate",
  "Property Agent Portal Development Gurgaon",
  "Real Estate Web Development Company in Delhi",
  "Real Estate Web Development Company in Gurgaon",
  "Real Estate Web Development Company in Noida",
  "Real Estate Web Development Company Delhi NCR",
  "Best Real Estate Web Developers Near Me"
];

const getKeywordHref = (keyword: string) => {
  return `/industries/real-estate/${slugifyKeyword(keyword)}`;
};

export default function RealEstateContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [brochureRequested, setBrochureRequested] = useState(false);
  const [keywordFilter, setKeywordFilter] = useState("");

  const filteredKeywords = REAL_ESTATE_KEYWORDS.filter((kw) =>
    kw.toLowerCase().includes(keywordFilter.toLowerCase())
  );

  return (
    <ServiceDetailShell>
      {/* Hero Section */}
      <ServiceReferenceHero
        badge="Technology Built for Property Businesses"
        breadcrumbLabel="Real Estate & PropTech"
        backHref="/industries"
        backLabel="All Industries"
        titleLeading="Digital Solutions for Modern Real Estate"
        titleHighlight="Businesses"
        description="Help buyers discover properties, give your sales team better lead visibility and build a stronger digital presence with property websites, listing platforms, CRM integration and digital marketing — built by HiveRift Softwares."
        primaryCtaLabel="Discuss Your Real Estate Project"
        onPrimaryCtaClick={() => openEnquiryModal("Real Estate Proposal Request")}
        secondaryCtaLabel="View Selected Work"
        secondaryCtaHref="/case-studies"
        metrics={[
          { val: "Websites", label: "Builder & Project Portals" },
          { val: "Listings", label: "Search & Filter Discovery" },
          { val: "CRM", label: "Lead Capture & Assignment" },
          { val: "Growth", label: "Local SEO, Google & Meta Ads" },
        ]}
        trustBadges={[
          "Call: +91 88149 30229",
          "WhatsApp: Chat with HiveRift Softwares",
          "Website + CRM + Marketing",
        ]}
        showcase={
          <div className="rounded-2xl bg-[#070b14] border border-white/12 overflow-hidden shadow-2xl">
            <img
              src="/pages/real-estate/hero-architecture.webp"
              alt="Modern luxury residential real estate development in natural daylight"
              width={1600}
              height={900}
              className="w-full aspect-[16/10] object-cover block"
            />
            <div className="grid grid-cols-2 gap-3 p-4 bg-[#0b101d] border-t border-white/10">
              <div className="overflow-hidden rounded-xl border border-white/10">
                <img
                  src="/pages/real-estate/commercial-property.webp"
                  alt="Contemporary commercial real estate architecture"
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="w-full aspect-[16/9] object-cover block"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-white/10">
                <img
                  src="/pages/real-estate/sales-consultation.webp"
                  alt="Real estate sales consultation and property floorplans"
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="w-full aspect-[16/9] object-cover block"
                />
              </div>
            </div>
          </div>
        }
      />

      {/* Real Estate Solutions by HiveRift */}
      <section className="hr-srv-section-white border-b border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16" data-srv-reveal="">
            <div className="hr-srv-kicker-light">Full Spectrum Services</div>
            <h2 className="hr-srv-h2 text-slate-950">
              Real Estate Solutions by{" "}
              <span className="hr-srv-h2-cobalt">HiveRift</span>
            </h2>
            <p className="hr-srv-lead mt-3 text-slate-600">
              Everything You Need to Build and Grow Your Real Estate Business Online
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7" data-srv-stagger="">
            {realEstateSolutions.map((solution, idx) => {
              const Icon = solution.icon;
              return (
                <div
                  key={idx}
                  data-srv-card=""
                  className="hr-srv-card-cool p-7 sm:p-8 flex flex-col justify-between group"
                >
                  <div>
                    <div className="hr-srv-icon-box mb-6">
                      <Icon size={22} className="stroke-[2.2]" />
                    </div>

                    <h3 className="text-xl font-medium text-slate-950 mb-2 group-hover:text-[#3452ff] transition-colors">
                      {solution.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                      {solution.desc}
                    </p>

                    <div className="pt-4 border-t border-slate-200/70 mb-6">
                      <ul className="space-y-2">
                        {solution.items.map((item, iIdx) => (
                          <li key={iIdx} className="flex items-start gap-2.5 text-xs text-slate-700 leading-snug">
                            <CheckCircle2 size={15} className="text-[#3452ff] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link
                    href={solution.href}
                    className="w-full py-3 px-4 rounded-full bg-white border border-slate-200 group-hover:border-[#3452ff] text-xs font-semibold text-slate-900 group-hover:text-[#3452ff] transition-colors flex items-center justify-between"
                  >
                    <span>{solution.cta} &rarr;</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-[#3452ff]" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Built Around Your Real Estate Business */}
      <section className="hr-srv-section-cool border-y border-slate-200/70">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16" data-srv-reveal="">
            <div className="hr-srv-kicker-light">Target Segments</div>
            <h2 className="hr-srv-h2 text-slate-950">
              Built Around Your{" "}
              <span className="hr-srv-h2-cobalt">Real Estate Business</span>
            </h2>
            <p className="hr-srv-lead mt-3 text-slate-600">
              Choose the Solution You Need
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5" data-srv-stagger="">
            {targetSegments.map((segment, idx) => (
              <div
                key={idx}
                data-srv-card=""
                className="hr-srv-card p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f0f2f6] text-[#3452ff] flex items-center justify-center font-semibold text-sm mb-4 group-hover:bg-[#3452ff] group-hover:text-white transition-colors">
                    0{idx + 1}
                  </div>
                  <h3 className="text-base font-semibold text-slate-950 mb-2 leading-snug group-hover:text-[#3452ff] transition-colors">
                    {segment.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {segment.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connect Your Existing Tools */}
      <section className="hr-srv-section-white border-b border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14" data-srv-reveal="">
            <div className="hr-srv-kicker-light">Connected Ecosystem</div>
            <h2 className="hr-srv-h2 text-slate-950">
              Connect Your{" "}
              <span className="hr-srv-h2-cobalt">Existing Tools</span>
            </h2>
            <p className="mt-3 text-base font-semibold text-slate-800">
              HiveRift Integrates Your Digital Sales Ecosystem
            </p>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              We can connect your website and lead-generation systems with the tools your business already uses.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-5xl mx-auto" data-srv-stagger="">
            {integratedTools.map((tool, idx) => {
              const logos = resolveTechLogos(tool.name);
              return (
                <div
                  key={idx}
                  data-srv-card=""
                  className="hr-srv-card-cool p-5 flex flex-col items-center justify-center text-center gap-2.5"
                >
                  {logos.length > 0 && (
                    <div className="inline-flex items-center justify-center -space-x-1.5">
                      {logos.map((logo) => (
                        <div
                          key={logo.src}
                          className="w-9 h-9 rounded-xl bg-white border border-black/[0.06] p-1.5 flex items-center justify-center shadow-2xs"
                        >
                          <img
                            src={logo.src}
                            alt={`${logo.alt} logo`}
                            width={24}
                            height={24}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                  <div>
                    <div className="text-sm font-semibold text-slate-950 leading-snug">{tool.name}</div>
                    <div className="text-xs text-[#3452ff] font-medium mt-1">{tool.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Real Estate Development Process */}
      <section className="hr-srv-section-cool border-y border-slate-200/70">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16" data-srv-reveal="">
            <div className="hr-srv-kicker-light">Delivery Methodology</div>
            <h2 className="hr-srv-h2 text-slate-950">
              Our Real Estate{" "}
              <span className="hr-srv-h2-cobalt">Development Process</span>
            </h2>
            <p className="hr-srv-lead mt-2 text-slate-600">
              From Requirement to Launch
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" data-srv-stagger="">
            {developmentProcess.map((proc, idx) => (
              <div
                key={idx}
                data-srv-card=""
                className="hr-srv-card p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono font-semibold text-[#3452ff] uppercase tracking-widest mb-3">
                    {proc.step} &mdash; {proc.title}
                  </div>
                  <h3 className="text-lg font-medium text-slate-950 mb-2">
                    {proc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {proc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why HiveRift for Real Estate? */}
      <section className="hr-srv-section-white border-b border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16" data-srv-reveal="">
            <div className="hr-srv-kicker-light">The HiveRift Advantage</div>
            <h2 className="hr-srv-h2 text-slate-950">
              Why HiveRift for{" "}
              <span className="hr-srv-h2-cobalt">Real Estate?</span>
            </h2>
            <p className="hr-srv-lead mt-3 text-slate-600">
              Bespoke digital architecture built to convert property searches into qualified inquiries.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6" data-srv-stagger="">
            {whyHiveRift.map((why, idx) => (
              <div
                key={idx}
                data-srv-card=""
                className="hr-srv-card-cool p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono font-semibold text-[#3452ff] mb-3">
                    0{idx + 1}
                  </div>
                  <h3 className="text-base font-semibold text-slate-950 mb-2 leading-snug">
                    {why.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {why.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="hr-srv-section-cool border-t border-slate-200/70">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="text-center max-w-3xl mx-auto mb-14" data-srv-reveal="">
            <div className="hr-srv-kicker-light">Frequently Asked Questions</div>
            <h2 className="hr-srv-h2 text-slate-950">
              Real Estate{" "}
              <span className="hr-srv-h2-cobalt">Questions Answered</span>
            </h2>
            <p className="hr-srv-lead mt-3 text-slate-600">
              Clear answers to common questions about our real estate technology services.
            </p>
          </div>

          <div className="space-y-3" data-srv-stagger="">
            {realEstateFaq.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  data-srv-card=""
                  className={`rounded-2xl border overflow-hidden transition-colors ${
                    isOpen ? "bg-white border-[#3452ff]/35" : "bg-white border-slate-200/80"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-medium text-slate-950 text-sm sm:text-base hover:text-[#3452ff] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className={`text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#3452ff]" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Regional Real Estate SEO & Local Delivery Hubs (Obsidian Section) */}
      <section id="regional-real-estate-hubs" className="hr-srv-section-dark border-t border-white/10">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full opacity-35 blur-[130px]"
          style={{ background: "radial-gradient(circle, #3452ff 0%, transparent 72%)" }}
        />

        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
          <div className="max-w-3xl mb-12" data-srv-reveal="">
            <div className="hr-srv-kicker-dark">
              <MapPin size={13} />
              <span>Delhi NCR Real Estate Technology Hubs &amp; Local Delivery</span>
            </div>
            <h2 className="hr-srv-h2 text-white">
              Real Estate Digital Solutions Tailored for{" "}
              <span className="hr-srv-h2-glow">Delhi NCR, Gurgaon &amp; Noida</span>
            </h2>
            <p className="hr-srv-lead mt-3 text-slate-300/85">
              Real estate dynamics vary significantly across micro-markets. HiveRift delivers dedicated engineering, RERA-aligned website design, CRM integrations, and hyper-targeted lead generation across key NCR commercial and residential hubs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14" data-srv-stagger="">
            {REAL_ESTATE_HUBS.map((hub, idx) => (
              <div
                key={idx}
                data-srv-card=""
                className="hr-srv-card-dark p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono font-semibold text-[#c7d5ff] bg-[#3452ff]/20 border border-[#3452ff]/40 px-2.5 py-0.5 rounded-full">
                      {hub.badge}
                    </span>
                    <MapPin size={15} className="text-[#93c5fd]" />
                  </div>
                  <h3 className="text-lg font-medium text-white group-hover:text-[#93c5fd] transition-colors">
                    {hub.city}
                  </h3>
                  <p className="text-xs font-medium text-slate-400 mt-1 mb-3">
                    {hub.areas}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {hub.focus}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <Link
                    href={hub.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93c5fd] hover:text-white transition-colors group/link"
                  >
                    <span>Explore {hub.city.split(" ")[0]} Coverage</span>
                    <ArrowRight size={13} className="transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Real Estate SEO Keywords Directory */}
          <div
            data-srv-dark-clip=""
            className="rounded-[26px] p-6 sm:p-8 lg:p-10 bg-white/[0.03] border border-white/12"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <h3 className="text-xl font-medium text-white flex items-center gap-2.5">
                  <Search size={18} className="text-[#93c5fd]" />
                  <span>Real Estate Search Terms &amp; Specialized Solutions</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Click any verified query to explore our tailored technology capabilities and localized services.
                </p>
              </div>

              <div className="relative min-w-[260px] sm:min-w-[320px]">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter keywords (e.g. Gurgaon, CRM, Noida)..."
                  value={keywordFilter}
                  onChange={(e) => setKeywordFilter(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-full border border-white/15 bg-black text-white focus:border-[#3452ff] focus:outline-none transition-colors placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-6">
              {filteredKeywords.map((kw, i) => (
                <Link
                  key={i}
                  href={getKeywordHref(kw)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-200 bg-white/[0.04] hover:bg-[#3452ff] border border-white/12 hover:border-[#3452ff] hover:text-white transition-colors group"
                >
                  <span>{kw}</span>
                  <ArrowUpRight size={11} className="text-slate-400 group-hover:text-white transition-colors" />
                </Link>
              ))}
            </div>

            {filteredKeywords.length === 0 && (
              <div className="text-center py-8 text-xs text-slate-400">
                No keywords matching &ldquo;{keywordFilter}&rdquo;. Try searching &ldquo;Delhi&rdquo;, &ldquo;Gurgaon&rdquo;, &ldquo;CRM&rdquo;, or &ldquo;Portal&rdquo;.
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400 font-mono">
              <span>Showing {filteredKeywords.length} of {REAL_ESTATE_KEYWORDS.length} verified real estate search terms</span>
            </div>
          </div>
        </div>
      </section>

      {/* Final Consultation */}
      <IndustryConsultationBanner
        eyebrow="Have a Real Estate Project?"
        heading="Let's Build Your Digital Real Estate Platform"
        description="Whether you need a real estate website, property portal, CRM integration, WhatsApp automation, SEO or digital marketing, HiveRift can help you build and grow your digital presence."
        primaryButtonLabel="Request Free Consultation"
        enquiryContext="Real Estate Project Consultation"
        secondaryHref="/case-studies"
        secondaryLabel="View Our Work"
        whatsappHref="https://wa.me/918814930229?text=Hi%20HiveRift%2C%20I%20want%20to%20discuss%20a%20real%20estate%20digital%20solution"
      />
    </ServiceDetailShell>
  );
}
