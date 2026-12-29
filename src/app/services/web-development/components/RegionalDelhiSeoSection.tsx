"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  CheckCircle2,
  DollarSign,
  Code2,
  ArrowRight,
  Layers,
  Cpu,
  Search,
  Building2,
  Globe2,
  ShieldCheck,
  Zap,
  HelpCircle,
  PhoneCall,
  Laptop
} from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";
import { LOCATIONS_DATA } from "@/app/data/locationsData";

// --- Keyword Categories for Delhi NCR & Regional SEO ---
const SEO_KEYWORD_PILLS = [
  // Delhi
  "Web Development Company in Delhi",
  "Website Design Company in Delhi",
  "Website Developer in Delhi",
  "Web Design Agency in Delhi",
  "Custom Website Development in Delhi",
  "Affordable Website Development in Delhi",
  "WordPress Website Development Company in Delhi",
  "Business Website Development in Delhi",
  "Website Development Company in South Delhi",
  "Website Development Company in Dwarka",

  // Noida
  "Website Development Company in Noida",
  "Website Design Company in Noida",
  "Web Development Company in Noida",
  "Website Developer in Noida",
  "Web Design Agency in Noida",
  "Custom Website Development in Noida",
  "Affordable Website Development in Noida",
  "WordPress Website Development Company in Noida",
  "Website Development Company in Sector 62 Noida",
  "Website Development Company in Sector 18 Noida",

  // Gurgaon / Gurugram
  "Website Development Company in Gurgaon",
  "Website Design Company in Gurgaon",
  "Web Development Company in Gurgaon",
  "Website Developer in Gurgaon",
  "Web Design Agency in Gurgaon",
  "Custom Website Development in Gurgaon",
  "Affordable Website Development in Gurgaon",
  "WordPress Website Development Company in Gurgaon",
  "Website Development Company in Cyber City Gurgaon",
  "Website Development Company in Udyog Vihar Gurgaon",

  // Regional Variations
  "website development company in delhi",
  "web development company in delhi",
  "website development company delhi",
  "web development company delhi",
  "web development agency delhi",
  "website development agency delhi",
  "best web development company in delhi",
  "best web development agency in delhi",
  "website designing company in delhi",
  "website design company in delhi",
  "ecommerce website development company in delhi",
  "ecommerce web development company delhi",
  "web application development company in delhi",
  "web app development company delhi",
  "custom web development company delhi",
  "website development company delhi ncr",
  "web development company delhi ncr",
  "website designing company delhi ncr",
  "ecommerce website development delhi",
  "ecommerce website development company noida",
  "ecommerce web development delhi",
  "custom website development company delhi",
  "custom website development delhi",
  "custom web app development company",
  "custom web application development company",
  "web application development company",
  "web application development services delhi",
  "website development services delhi",
  "website designing company in delhi with price",
  "website development cost delhi",
  "website development price delhi",
  "website design cost delhi",
  "website development agency in delhi",
  "professional website development delhi",
  "professional web development company delhi",
  "wordpress website development company delhi",
  "wordpress website development delhi",
  "php website development company delhi",
  "react web development company delhi",
  "laravel web development company delhi",
  "next js development company delhi",
  "business website development company delhi",
  "corporate website development company delhi",
  "responsive website development company delhi",
  "online store development company delhi",
  "custom ecommerce website development delhi",
  "web development services in delhi",
  "website development company near me"
];

const PRICING_TIERS = [
  {
    title: "Corporate & Business Website Development",
    targetKeyword: "business website development company delhi",
    packageTier: "Business Scope",
    deliveryTime: "10 - 18 Days",
    summary: "Designed for SMEs, B2B enterprises, and corporate firms in Delhi NCR seeking high credibility and lead conversion.",
    features: [
      "Custom responsive design (Figma to Next.js/React)",
      "High-speed sub-second load time & 95+ Core Web Vitals",
      "Lead generation funnels with CRM & WhatsApp integration",
      "On-page technical SEO & structured schema metadata",
      "SSL, security hardening & 1 year technical warranty"
    ],
    popular: false
  },
  {
    title: "Custom eCommerce & Online Stores",
    targetKeyword: "ecommerce website development company in delhi",
    packageTier: "eCommerce Scope",
    deliveryTime: "18 - 30 Days",
    summary: "High-converting online store development in Delhi & Noida with Shopify Plus, WooCommerce, or headless Next.js Commerce.",
    features: [
      "1-Click checkout & Razorpay / Stripe / UPI integration",
      "Automated inventory sync & multi-currency billing",
      "Product filtering, dynamic cart drawer & speed optimization",
      "Server-side Meta Pixel & Google Analytics 4 tracking",
      "Admin dashboard with automated invoice & shipping generation"
    ],
    popular: true
  },
  {
    title: "Custom Web Applications & SaaS Platforms",
    targetKeyword: "custom web application development company in delhi",
    packageTier: "Enterprise Scope",
    deliveryTime: "4 - 8 Weeks",
    summary: "Tailored web applications, internal enterprise dashboards, client portals, and multi-tenant SaaS platforms.",
    features: [
      "Next.js 15, React 19, Laravel or Node.js/NestJS architecture",
      "Role-based access control (RBAC) & PostgreSQL / MongoDB",
      "RESTful API & GraphQL integrations with legacy ERP systems",
      "Scalable Docker/Kubernetes cloud deployment on AWS / GCP",
      "Dedicated solutions architect & 24/7 SLA maintenance"
    ],
    popular: false
  }
];

const TECH_SPECIALIZATIONS = [
  {
    tech: "Next.js Development Company Delhi",
    keyword: "next js development company delhi",
    badge: "Enterprise Speed",
    desc: "Lightning-fast static & server-rendered websites using Next.js 15, App Router, and Edge caching for unparalleled search rankings in Delhi NCR.",
    specs: ["Sub-second TTFB", "Automated SEO Schema", "Vercel & AWS Edge"]
  },
  {
    tech: "React Web Development Company Delhi",
    keyword: "react web development company delhi",
    badge: "Interactive SPAs",
    desc: "Single-page applications, dynamic SaaS user interfaces, and modular component architectures built with React 19 and TypeScript.",
    specs: ["Modular UI Components", "State Management", "Micro-frontends"]
  },
  {
    tech: "Laravel Web Development Company Delhi",
    keyword: "laravel web development company delhi",
    badge: "Enterprise Backends",
    desc: "Robust PHP MVC architectures, custom ERP systems, secure database pipelines, and high-concurrency business automation platforms.",
    specs: ["Clean MVC Architecture", "RESTful APIs", "High Concurrency"]
  },
  {
    tech: "WordPress Website Development Company Delhi",
    keyword: "wordpress website development company delhi",
    badge: "Easy CMS Control",
    desc: "Tailored WordPress development with custom Block Themes, ACF Pro, zero bloat, and enterprise-grade security for corporate marketing teams.",
    specs: ["Custom Gutenberg Themes", "Zero Page-Builder Bloat", "Malware Shield"]
  },
  {
    tech: "PHP Website Development Company Delhi",
    keyword: "php website development company delhi",
    badge: "Proven Reliability",
    desc: "Custom PHP 8+ web applications, database-driven business tools, portal architectures, and legacy system modernizations in Delhi & Noida.",
    specs: ["PHP 8.3 & Modern OOP", "MySQL / MariaDB Pooling", "Legacy Migration"]
  },
  {
    tech: "Custom Web Application Development Company",
    keyword: "custom web app development company",
    badge: "Full-Stack Custom",
    desc: "End-to-end bespoke web apps engineered from scratch to automate your proprietary company workflows, data flows, and client interactions.",
    specs: ["Zero SaaS Lock-in", "100% IP Code Ownership", "Cloud-Native Scalability"]
  }
];

const LOCAL_COVERAGE_HUBS = [
  {
    region: "Delhi, South Delhi & Dwarka",
    areas: "Connaught Place, South Extension, South Delhi, Dwarka, Nehru Place, Okhla Industrial Area, Aerocity, Saket, Hauz Khas",
    keyword: "Web Development Company in Delhi",
    href: "/locations/web-development-company-in-delhi"
  },
  {
    region: "Noida & Greater Noida (Sector 62 & 18)",
    areas: "Sector 62 Noida, Sector 18 Noida, Sector 63, Sector 132, Noida Expressway, Knowledge Park",
    keyword: "Website Development Company in Noida",
    href: "/locations/website-development-company-in-noida"
  },
  {
    region: "Gurgaon / Gurugram (Cyber City & Udyog Vihar)",
    areas: "DLF Cyber City Gurgaon, Udyog Vihar Gurgaon, Golf Course Road, Sohna Road, Manesar",
    keyword: "Website Development Company in Gurgaon",
    href: "/locations/website-development-company-in-gurgaon"
  },
  {
    region: "Delhi NCR, Pan-India & Global Delivery",
    areas: "Dwarka HQ, Faridabad, Ghaziabad, Pan-India & Global Remote Delivery",
    keyword: "Website Developer Near Me",
    href: "/locations"
  }
];

const getKeywordHref = (keyword: string) => {
  const slug = keyword.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  if (slug === "website-development-company-in-dwarka") return "/website-development-company-in-dwarka";
  const locMatch = LOCATIONS_DATA.find((l) => l.slug === slug);
  if (locMatch) return `/locations/${locMatch.slug}`;
  if (slug.includes("ecommerce") || slug.includes("online-store")) return "/services/ecommerce";
  if (slug.includes("app") || slug.includes("custom-web-app")) return "/services/software-development";
  if (slug.includes("design") || slug.includes("designing")) return "/locations/website-design-company-in-delhi";
  if (slug.includes("delhi")) return "/locations/web-development-company-in-delhi";
  if (slug.includes("noida")) return "/locations/website-development-company-in-noida";
  if (slug.includes("gurgaon")) return "/locations/website-development-company-in-gurgaon";
  return "/services/web-development";
};

export function RegionalDelhiSeoSection() {
  const [activeTab, setActiveTab] = useState<"pricing" | "tech" | "locations" | "keywords">("pricing");
  const [filterText, setFilterText] = useState("");

  const filteredPills = SEO_KEYWORD_PILLS.filter((k) =>
    k.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <section className="hr-srv-section-dark border-y border-white/10">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full opacity-35 blur-[130px]"
        style={{ background: "radial-gradient(circle, #3452ff 0%, transparent 72%)" }}
      />

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-14" data-srv-reveal="">
          <div className="hr-srv-kicker-dark">
            <MapPin size={13} />
            <span>Regional Engineering Hub &bull; Delhi NCR &amp; Noida</span>
          </div>

          <h2 className="hr-srv-h2 text-white">
            Best Web Development Company in{" "}
            <span className="hr-srv-h2-glow">Delhi NCR &amp; Noida</span>
          </h2>

          <p className="hr-srv-lead mt-4 text-slate-300/85 max-w-3xl mx-auto">
            HiveRift is a <strong className="text-white">website development agency in Delhi</strong> and <strong className="text-white">web development company in Noida</strong>. We build custom web applications, responsive corporate websites, conversion-focused eCommerce stores, and enterprise platforms with clear milestone scoping and measurable engineering quality.
          </p>

          <div className="mt-5">
            <Link
              href="/website-development-company-in-dwarka"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#93c5fd] hover:text-white underline underline-offset-4 transition-colors"
            >
              <MapPin size={14} />
              <span>Sector 8, Dwarka, New Delhi Studio &amp; Local Services</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Interactive Navigation Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {[
              { id: "pricing", label: "Website Packages & Scope Guide", icon: Layers },
              { id: "tech", label: "Tech Stacks (React, Next.js, Laravel)", icon: Code2 },
              { id: "locations", label: "Delhi NCR & Noida Coverage", icon: MapPin },
              { id: "keywords", label: "Search Index & Capabilities", icon: Search },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#3452ff] text-white"
                      : "bg-white/[0.04] hover:bg-white/[0.09] text-slate-300 border border-white/12"
                  }`}
                >
                  <Icon size={14} className={isActive ? "text-white" : "text-[#93c5fd]"} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1 */}
        {activeTab === "pricing" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-white/[0.03] border border-white/12 rounded-[26px] p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <h3 className="text-xl sm:text-2xl font-medium text-white flex items-center gap-2.5">
                    <Layers className="text-[#93c5fd]" size={22} />
                    <span>Website Designing Company in Delhi with Package Scope Transparency</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    No hidden charges. Clear deliverables, milestones, and production SLAs for businesses in Delhi, Noida, and Pan-India.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openEnquiryModal()}
                  className="hr-srv-btn-cobalt self-start md:self-auto"
                >
                  <span>Request Custom Scope</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-6 pt-6">
                {PRICING_TIERS.map((tier, idx) => (
                  <div
                    key={idx}
                    className={`rounded-2xl p-6 relative flex flex-col justify-between transition-colors ${
                      tier.popular
                        ? "bg-gradient-to-b from-[#0e1942] to-[#080d1f] border border-[#3452ff]/60 shadow-2xl"
                        : "bg-white/[0.025] border border-white/10 hover:border-white/25"
                    }`}
                  >
                    {tier.popular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-[#ffc444] text-black text-[10px] font-semibold uppercase tracking-wider">
                        Most Popular in Delhi NCR
                      </span>
                    )}

                    <div>
                      <div className="text-[11px] font-mono font-semibold text-[#93c5fd] uppercase tracking-wider mb-2">
                        {tier.targetKeyword}
                      </div>
                      <h4 className="text-lg font-medium text-white leading-snug mb-3">
                        {tier.title}
                      </h4>
                      <p className="text-xs text-slate-300 mb-5 leading-relaxed">
                        {tier.summary}
                      </p>

                      <div className="bg-black/50 rounded-xl p-4 border border-white/10 mb-5">
                        <div className="text-lg font-semibold text-[#ffc444] uppercase tracking-wide">
                          {tier.packageTier}
                        </div>
                        <div className="text-xs text-slate-300 font-mono mt-1">
                          Tailored Milestone Scope &bull; Delivery in {tier.deliveryTime}
                        </div>
                      </div>

                      <div className="space-y-2.5 text-xs text-slate-200">
                        {tier.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2">
                            <CheckCircle2 size={14} className="text-[#93c5fd] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => openEnquiryModal()}
                        className={`w-full py-3 rounded-full font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                          tier.popular
                            ? "bg-[#3452ff] hover:bg-[#2440eb] text-white"
                            : "bg-white/10 hover:bg-white text-white hover:text-black border border-white/15"
                        }`}
                      >
                        <span>Request Package Scope</span>
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 rounded-xl bg-black/50 border border-white/10 text-xs text-slate-300 flex items-start gap-3">
                <HelpCircle size={18} className="text-[#93c5fd] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Factors impacting website development scope in Delhi NCR:</strong> Total number of dynamic templates, database complexity, ERP/CRM integrations, custom payment gateways, and custom AI/LLM integrations. Contact our engineering team for an exact itemized scope of work.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2 */}
        {activeTab === "tech" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TECH_SPECIALIZATIONS.map((spec, idx) => (
                <div
                  key={idx}
                  className="hr-srv-card-dark p-6 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#3452ff]/20 text-[#93c5fd] text-[10px] font-mono font-semibold uppercase border border-[#3452ff]/35">
                        {spec.badge}
                      </span>
                      <Code2 size={18} className="text-[#93c5fd]" />
                    </div>

                    <h4 className="text-base font-medium text-white mb-2">
                      {spec.tech}
                    </h4>

                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                      {spec.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {spec.specs.map((s, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-0.5 rounded-full bg-white/[0.05] text-[10px] text-slate-200 font-mono border border-white/10"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400">
                      #{spec.keyword.replace(/\s+/g, "_")}
                    </span>
                    <button
                      type="button"
                      onClick={() => openEnquiryModal()}
                      className="text-xs font-semibold text-[#93c5fd] hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      <span>Consult</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3 */}
        {activeTab === "locations" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white/[0.03] border border-white/12 rounded-[26px] p-6 sm:p-8">
              <div className="max-w-2xl mb-6">
                <h3 className="text-xl sm:text-2xl font-medium text-white flex items-center gap-2">
                  <MapPin className="text-[#93c5fd]" size={22} />
                  <span>Looking for a Website Development Company Near Me?</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  In-person project consultations are available by appointment at our New Delhi office for teams across the National Capital Region.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {LOCAL_COVERAGE_HUBS.map((hub, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#3452ff]/50 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Link href={hub.href} className="font-semibold text-sm text-white hover:text-[#93c5fd] flex items-center gap-2 transition-colors">
                          <Building2 size={16} className="text-[#93c5fd]" />
                          <span>{hub.region}</span>
                        </Link>
                        <span className="text-[10px] font-mono text-[#c7d5ff] px-2.5 py-0.5 rounded-full bg-[#3452ff]/20 border border-[#3452ff]/40">
                          Active Hub
                        </span>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed mb-3">
                        <strong className="text-white">Key Business Districts:</strong> {hub.areas}
                      </p>
                    </div>

                    <div className="text-[11px] font-mono text-slate-400 flex items-center justify-between pt-2 border-t border-white/10">
                      <div className="flex items-center gap-1">
                        <span>Mapped keyword:</span>
                        <Link href={hub.href} className="text-[#93c5fd] font-semibold hover:underline">
                          {hub.keyword}
                        </Link>
                      </div>
                      <Link href={hub.href} className="text-[#93c5fd] hover:text-white flex items-center gap-0.5 text-xs font-semibold">
                        <span>Explore</span>
                        <ArrowRight size={11} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 rounded-2xl bg-black/60 border border-[#3452ff]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#3452ff] text-white flex items-center justify-center shrink-0">
                    <Laptop size={22} />
                  </div>
                  <div>
                    <h5 className="font-semibold text-white text-sm">
                      Visit Our New Delhi Headquarters or Schedule a Video Walkthrough
                    </h5>
                    <p className="text-xs text-slate-300 mt-0.5">
                    4th Floor, A-49, CRPF Rd, Block A, Sector 8 Dwarka, Dwarka, New Delhi, Delhi, 110077. Speak directly with a Senior Solutions Architect.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href="tel:+918814930229"
                    className="hr-srv-btn-outline-light py-2.5 px-4 text-xs"
                  >
                    <PhoneCall size={13} className="text-[#ffc444]" />
                    <span>88149 30229</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => openEnquiryModal()}
                    className="hr-srv-btn-cobalt py-2.5 px-5 text-xs"
                  >
                    <span>Book In-Person Meeting</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4 */}
        {activeTab === "keywords" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white/[0.03] border border-white/12 rounded-[26px] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
                <div>
                  <h3 className="text-xl sm:text-2xl font-medium text-white flex items-center gap-2">
                    <Search className="text-[#93c5fd]" size={22} />
                    <span>Delhi NCR &amp; Pan-India Web Engineering Search Index</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    Explore all 50 verified service capabilities and localized specializations supported by HiveRift.
                  </p>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                  <input
                    type="text"
                    value={filterText}
                    onChange={(e) => setFilterText(e.target.value)}
                    placeholder="Search keywords..."
                    className="w-full pl-9 pr-3 py-2 bg-black border border-white/20 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#3452ff]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2 max-h-[380px] overflow-y-auto pr-2">
                {filteredPills.map((phrase, idx) => (
                  <Link
                    key={idx}
                    href={getKeywordHref(phrase)}
                    className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-[#3452ff] text-xs text-slate-200 hover:text-white border border-white/12 hover:border-[#3452ff] transition-colors cursor-pointer"
                  >
                    <span className="text-[10px] text-[#93c5fd] group-hover:text-white font-mono">#{idx + 1}</span>
                    <span className="font-medium capitalize">{phrase}</span>
                    <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>Showing {filteredPills.length} of {SEO_KEYWORD_PILLS.length} optimized search indexes</span>
                <span className="text-[#93c5fd] font-medium">100% Crawlable Semantic HTML5</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
