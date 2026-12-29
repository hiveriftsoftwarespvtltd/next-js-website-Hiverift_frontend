"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Building2,
  Landmark,
  ArrowRight,
  Phone,
  Calendar,
  ShieldCheck,
  Zap,
  Clock,
  Search,
  CheckCircle2,
  ChevronDown,
  Layers,
  Users,
} from "lucide-react";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { SimplexGradientCanvas } from "@/app/components/home/SimplexGradientCanvas";
import { openEnquiryModal } from "@/app/components/EnquiryModal";

// --- 30 Verified Regional Keywords & Micro-Markets ---
interface LocationItem {
  id: string;
  region: "Delhi" | "Noida" | "Gurgaon";
  keyword: string;
  district: string;
  turnaround: string;
  focus: string;
  deliverables: string[];
}

const getSlug = (keyword: string) =>
  keyword.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const ALL_LOCATIONS: LocationItem[] = [
  // --- Delhi (10) ---
  {
    id: "delhi-1",
    region: "Delhi",
    keyword: "Web Development Company in Delhi",
    district: "Central & Greater Delhi",
    turnaround: "3–4 Weeks",
    focus: "Enterprise Next.js & Full-Stack Portals",
    deliverables: ["Next.js 15 App Router", "Custom Headless CMS", "Enterprise Cloud Architecture"]
  },
  {
    id: "delhi-2",
    region: "Delhi",
    keyword: "Website Design Company in Delhi",
    district: "Connaught Place & South Ext.",
    turnaround: "2–3 Weeks",
    focus: "Bespoke UI/UX & High-Converting Aesthetics",
    deliverables: ["Figma Design Systems", "Interactive Micro-Animations", "Brand Architecture"]
  },
  {
    id: "delhi-3",
    region: "Delhi",
    keyword: "Website Developer in Delhi",
    district: "Pan-Delhi Metro Area",
    turnaround: "Immediate Start",
    focus: "Dedicated Senior React / Node.js Engineers",
    deliverables: ["Staff Augmentation", "Codebase Health Audits", "Microservices Migration"]
  },
  {
    id: "delhi-4",
    region: "Delhi",
    keyword: "Web Design Agency in Delhi",
    district: "Nehru Place & Okhla",
    turnaround: "2–4 Weeks",
    focus: "Modern Corporate Digital Transformation",
    deliverables: ["High-Impact Typography", "Responsive Layouts", "Lead Generation Funnels"]
  },
  {
    id: "delhi-5",
    region: "Delhi",
    keyword: "Custom Website Development in Delhi",
    district: "Delhi NCR Commercial Hubs",
    turnaround: "4–6 Weeks",
    focus: "Complex Web Apps & SaaS Engineering",
    deliverables: ["Custom Backend APIs", "Complex Business Logic", "Zero Technical Debt"]
  },
  {
    id: "delhi-6",
    region: "Delhi",
    keyword: "Affordable Website Development in Delhi",
    district: "East & North Delhi",
    turnaround: "2–3 Weeks",
    focus: "High-ROI Startup & SME Web Packages",
    deliverables: ["Fixed-Price Milestones", "Transparent Estimates", "Free 6-Month Support"]
  },
  {
    id: "delhi-7",
    region: "Delhi",
    keyword: "WordPress Website Development Company in Delhi",
    district: "South & West Delhi",
    turnaround: "2–3 Weeks",
    focus: "Headless & Hardened Enterprise WordPress",
    deliverables: ["Custom Gutenberg Blocks", "ACF Pro Architectures", "Performance-Optimized Builds"]
  },
  {
    id: "delhi-8",
    region: "Delhi",
    keyword: "Business Website Development in Delhi",
    district: "Bhikaji Cama Place & Rajendra Place",
    turnaround: "3–4 Weeks",
    focus: "B2B Lead Generation & Corporate Portals",
    deliverables: ["CRM Integration", "Interactive ROI Calculators", "Enterprise Form Pipelines"]
  },
  {
    id: "delhi-9",
    region: "Delhi",
    keyword: "Website Development Company in South Delhi",
    district: "Hauz Khas, Saket & Greater Kailash",
    turnaround: "3–5 Weeks",
    focus: "Luxury, D2C & High-End Retail Web",
    deliverables: ["Omnichannel Checkout", "Shopify Plus / Next.js Commerce", "Visual Storytelling"]
  },
  {
    id: "delhi-10",
    region: "Delhi",
    keyword: "Website Development Company in Dwarka",
    district: "Dwarka Sectors 1–24 & Sub-City",
    turnaround: "2–4 Weeks",
    focus: "Fast-Growth Businesses & Institution Tech",
    deliverables: ["Local SEO Schema", "High-Throughput Booking Systems", "PWAs"]
  },

  // --- Noida (10) ---
  {
    id: "noida-1",
    region: "Noida",
    keyword: "Website Development Company in Noida",
    district: "Noida City & Expressway Corridor",
    turnaround: "3–4 Weeks",
    focus: "Scalable Web Platforms & Cloud Portals",
    deliverables: ["TypeScript / Node.js Backends", "AWS / Vercel Deployments", "SOC-2 Ready Code"]
  },
  {
    id: "noida-2",
    region: "Noida",
    keyword: "Website Design Company in Noida",
    district: "Film City & Sector 16A",
    turnaround: "2–3 Weeks",
    focus: "Media, Publishing & Creative Digital Experiences",
    deliverables: ["Editorial Layouts", "Video-First Interactive Media", "Dynamic Dashboards"]
  },
  {
    id: "noida-3",
    region: "Noida",
    keyword: "Web Development Company in Noida",
    district: "Noida-Greater Noida Corridor",
    turnaround: "4–6 Weeks",
    focus: "SaaS Application Development & Scaling",
    deliverables: ["Multi-Tenant Architecture", "Stripe / Razorpay Billing", "GraphQL & REST Endpoints"]
  },
  {
    id: "noida-4",
    region: "Noida",
    keyword: "Website Developer in Noida",
    district: "Sector 1–135 Noida",
    turnaround: "Immediate Start",
    focus: "Full-Stack Web Specialists on Demand",
    deliverables: ["React 19 & Next.js 15", "Database Optimization", "Automated CI/CD Workflows"]
  },
  {
    id: "noida-5",
    region: "Noida",
    keyword: "Web Design Agency in Noida",
    district: "Sector 18 Commercial District",
    turnaround: "2–3 Weeks",
    focus: "E-Commerce & High-Converting Retail UI",
    deliverables: ["Mobile-First UX", "Dynamic Filter Engines", "1-Click Checkout Flows"]
  },
  {
    id: "noida-6",
    region: "Noida",
    keyword: "Custom Website Development in Noida",
    district: "Special Economic Zones (SEZ)",
    turnaround: "4–6 Weeks",
    focus: "Enterprise Portal & Intranet Systems",
    deliverables: ["Role-Based Access Control", "SSO / SAML Integrations", "Internal Workflow Engines"]
  },
  {
    id: "noida-7",
    region: "Noida",
    keyword: "Affordable Website Development in Noida",
    district: "Greater Noida & Knowledge Park",
    turnaround: "2–3 Weeks",
    focus: "Budget-Friendly Modern Tech Stacks",
    deliverables: ["Zero Hidden Hosting Costs", "Transparent Pricing", "SEO-First Codebase"]
  },
  {
    id: "noida-8",
    region: "Noida",
    keyword: "WordPress Website Development Company in Noida",
    district: "Sector 125 & IT Hub",
    turnaround: "2–3 Weeks",
    focus: "High-Security Hardened WordPress Sites",
    deliverables: ["Zero Vulnerability Builds", "Custom Theme Frameworks", "Automated Daily Backups"]
  },
  {
    id: "noida-9",
    region: "Noida",
    keyword: "Website Development Company in Sector 62 Noida",
    district: "Sector 62 IT Parks & Institutional Area",
    turnaround: "3–4 Weeks",
    focus: "IT Services, EdTech & Software Company Web",
    deliverables: ["Developer Documentation Portals", "LMS Systems", "Speed Benchmark: 99+ Web Vitals"]
  },
  {
    id: "noida-10",
    region: "Noida",
    keyword: "Website Development Company in Sector 18 Noida",
    district: "Atta Market & Sector 18 Retail Nexus",
    turnaround: "2–3 Weeks",
    focus: "Consumer Brands, Hospitality & Retail Services",
    deliverables: ["Hyper-Local Geotargeting", "Live Reservation & Invoicing", "Instant WhatsApp APIs"]
  },

  // --- Gurgaon / Gurugram (10) ---
  {
    id: "gurgaon-1",
    region: "Gurgaon",
    keyword: "Website Development Company in Gurgaon",
    district: "Cyber City & Golf Course Extension",
    turnaround: "3–5 Weeks",
    focus: "Fintech, Global Enterprises & VC Startups",
    deliverables: ["Bank-Grade Encryption", "Ultra-Low Latency Stacks", "Global CDN Distribution"]
  },
  {
    id: "gurgaon-2",
    region: "Gurgaon",
    keyword: "Website Design Company in Gurgaon",
    district: "Horizon Center & Golf Course Road",
    turnaround: "2–4 Weeks",
    focus: "Luxury Corporate & Elite Tech Interfaces",
    deliverables: ["3D WebGL Accents", "Sleek Dark / Light Modes", "Executive Portfolios"]
  },
  {
    id: "gurgaon-3",
    region: "Gurgaon",
    keyword: "Web Development Company in Gurgaon",
    district: "Sector 29 & Sector 44 Institutional Area",
    turnaround: "4–6 Weeks",
    focus: "High-Traffic Web Architectures & Micro-Frontends",
    deliverables: ["Distributed Edge Functions", "Real-Time WebSocket Sync", "Automated Elastic Scaling"]
  },
  {
    id: "gurgaon-4",
    region: "Gurgaon",
    keyword: "Website Developer in Gurgaon",
    district: "Millennium City Center Metro District",
    turnaround: "Immediate Start",
    focus: "Contract & Full-Time Senior Technical Talent",
    deliverables: ["Direct Slack / Teams Sync", "Agile 2-Week Sprints", "Production Ready Pull Requests"]
  },
  {
    id: "gurgaon-5",
    region: "Gurgaon",
    keyword: "Web Design Agency in Gurgaon",
    district: "MG Road & Galleria Corridor",
    turnaround: "2–4 Weeks",
    focus: "Award-Winning Digital Product Experiences",
    deliverables: ["User Journey Wireframing", "A/B Testing Infrastructure", "Interactive Prototype Demos"]
  },
  {
    id: "gurgaon-6",
    region: "Gurgaon",
    keyword: "Custom Website Development in Gurgaon",
    district: "Sohna Road & Subhash Chowk Hub",
    turnaround: "4–6 Weeks",
    focus: "Supply Chain, Logistics & Healthcare Portals",
    deliverables: ["ERP / CRM Sync", "Real-Time Tracking Dashboards", "Automated PDF Report Generation"]
  },
  {
    id: "gurgaon-7",
    region: "Gurgaon",
    keyword: "Affordable Website Development in Gurgaon",
    district: "Old Gurgaon & Sector 14/15",
    turnaround: "2–3 Weeks",
    focus: "Cost-Effective Scalable Tech for Local SMBs",
    deliverables: ["Modern Tailwind Architecture", "Fast Deployment", "Lifetime Code Ownership"]
  },
  {
    id: "gurgaon-8",
    region: "Gurgaon",
    keyword: "WordPress Website Development Company in Gurgaon",
    district: "DLF Phase 1–5 & Sushant Lok",
    turnaround: "2–3 Weeks",
    focus: "Custom WooCommerce & Membership Sites",
    deliverables: ["Custom Payment Gateways", "Member Tier Management", "Redis Caching Layers"]
  },
  {
    id: "gurgaon-9",
    region: "Gurgaon",
    keyword: "Website Development Company in Cyber City Gurgaon",
    district: "DLF Cyber City Building 5–14 & CyberHub",
    turnaround: "3–5 Weeks",
    focus: "Fortune 500 & Global Enterprise Web Stacks",
    deliverables: ["Multi-Region Disaster Recovery", "Zero-Downtime Deployments", "Enterprise SLA Support"]
  },
  {
    id: "gurgaon-10",
    region: "Gurgaon",
    keyword: "Website Development Company in Udyog Vihar Gurgaon",
    district: "Udyog Vihar Phase 1–5 & Sector 18 Gurgaon",
    turnaround: "3–4 Weeks",
    focus: "Manufacturing, Export & B2B Web Systems",
    deliverables: ["Multi-Currency Quotation Engines", "B2B Wholesale Catalogues", "Automated RFQ Workflows"]
  }
];

export default function LocationsContent() {
  const [selectedRegion, setSelectedRegion] = useState<"All" | "Delhi" | "Noida" | "Gurgaon">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Filter locations by region and search query
  const filteredLocations = ALL_LOCATIONS.filter((loc) => {
    const matchesRegion = selectedRegion === "All" || loc.region === selectedRegion;
    const matchesSearch =
      searchQuery === "" ||
      loc.keyword.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.focus.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <ServiceDetailShell>
      {/* ========================================================================= */}
      {/* 1. SIGNATURE HIVERIFT HERO SECTION (OBSIDIAN + COBALT REFERENCE THEME)    */}
      {/* ========================================================================= */}
      <div className="hr-loc-hero">
        <ServiceReferenceHero
          backHref="/"
          backLabel="Home"
          breadcrumbLabel="Locations We Serve"
          badge="Delhi NCR Office · Sector 8, Dwarka, New Delhi"
          titleLeading="Your Digital Technology Partner in"
          titleHighlight="Delhi NCR and Beyond"
          description="Work with a technology team that understands your business. HiveRift Softwares supports companies across Delhi, Dwarka, South Delhi, Noida, Gurgaon and international markets with websites, software development, eCommerce and digital growth services."
          primaryCtaLabel="Book an Office Meeting"
          onPrimaryCtaClick={() => openEnquiryModal("Office Visit in Delhi NCR", "meeting")}
          secondaryCtaLabel="Explore Service Areas"
          secondaryCtaHref="#all-locations"
          metrics={[
            { val: "Dwarka, Delhi", label: "Sector 8 Office (By Appt.)" },
            { val: "Delhi NCR", label: "Delhi · Noida · Gurgaon" },
            { val: "100% IP", label: "Full Code Ownership" },
            { val: "+91 88149 30229", label: "Direct Phone & WhatsApp" },
          ]}
          showcase={
            <div className="bg-[#07090f] rounded-[16px] overflow-hidden text-white border border-white/12 shadow-2xl">
              <img
                src="/pages/locations/hero-delhi-team.webp"
                alt="HiveRift Softwares collaborative technology office serving Delhi NCR and global clients"
                width={1600}
                height={900}
                className="w-full aspect-[16/10] object-cover block"
              />
              <div className="p-5 sm:p-6 space-y-3 bg-[#0b101d] border-t border-white/10">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93c5fd]">
                    Verified Delhi NCR Office
                  </span>
                  <span className="text-[11px] font-medium text-white/80">
                    Visit by Appointment
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-white/80 m-0 leading-relaxed">
                  4th Floor, A-49, CRPF Road, Sector 8, Dwarka, New Delhi, Delhi 110077
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => openEnquiryModal("Office Visit in Delhi NCR", "meeting")}
                    className="hr-srv-btn-cobalt !py-2 !px-4 text-xs"
                  >
                    <Calendar size={14} />
                    <span>Schedule Meeting</span>
                  </button>
                  <a
                    href="tel:+918814930229"
                    className="hr-srv-btn-outline-light !py-2 !px-4 text-xs"
                  >
                    <Phone size={14} />
                    <span>+91 88149 30229</span>
                  </a>
                </div>
              </div>
            </div>
          }
        />
      </div>

      {/* ========================================================================= */}
      {/* 2. DEDICATED REGIONAL MAP SHOWCASE (WHITE EDITORIAL SECTION)              */}
      {/* ========================================================================= */}
      <section className="hr-srv-section-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12" data-srv-reveal="">
            <div className="hr-srv-kicker-light">
              <MapPin size={13} />
              <span>Regional Transit & Delivery Matrix</span>
            </div>
            <h2 className="hr-srv-h2 text-slate-950">
              Delhi NCR Connected{" "}
              <span className="hr-srv-h2-cobalt">Engineering Infrastructure</span>
            </h2>
            <p className="hr-srv-lead text-slate-600 mt-4 leading-relaxed">
              Teams in Gurgaon, Noida, and Central Delhi can schedule in-person architectural consultations at our New Delhi office.
            </p>
          </div>

          {/* High-Resolution Map Showcase Container */}
          <div className="hr-srv-card p-5 sm:p-8 shadow-sm">
            {/* Header Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3452ff] animate-ping shrink-0" />
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-950">
                  Live Regional Matrix: Active (Gurgaon • Delhi • Noida)
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 bg-[#f0f2f6] px-3.5 py-1.5 rounded-full border border-slate-200/80 font-medium">
                <span className="text-[#3452ff] font-semibold">GPS:</span>
                <span>28.6139° N, 77.2090° E • NCR GRID</span>
              </div>
            </div>

            {/* Network Map - Full High Clarity Presentation */}
            <div
              data-srv-img-clip=""
              className="relative overflow-hidden rounded-2xl bg-white p-3 sm:p-6 flex items-center justify-center border border-slate-100"
            >
              <img
                src="/delhi-ncr-network-map.png"
                alt="HiveRift Delhi NCR Network Coverage Map - Gurgaon, Delhi, Noida"
                width={1024}
                height={341}
                loading="lazy"
                decoding="async"
                className="w-full h-auto max-h-[500px] object-contain"
              />
            </div>

            {/* 3 Regional Hub Highlights below map */}
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-slate-100"
              data-srv-stagger=""
            >
              {/* Gurgaon Card */}
              <div data-srv-card="" className="hr-srv-card-cool p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="hr-srv-icon-box !w-10 !h-10 !rounded-xl">
                      <Landmark size={18} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-slate-950">Gurgaon Hub</h3>
                      <p className="text-[11px] text-[#3452ff] font-semibold">West NCR Corridor</p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-white text-[#2440eb] px-2.5 py-0.5 rounded-full font-semibold border border-[#3452ff]/20 shrink-0">
                    10 Services
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  In-person scoping at HiveRift&apos;s Delhi NCR office is available by appointment for teams across DLF Cyber City, Udyog Vihar, Golf Course Road, Sohna Road, and MG Road.
                </p>
                <div className="text-[11px] text-slate-500 space-y-1 pt-2 border-t border-slate-200/70">
                  <div>• Delhi NCR office consultations by appointment</div>
                  <div>• Senior architect project discussions</div>
                </div>
              </div>

              {/* Delhi Central Card */}
              <div data-srv-card="" className="hr-srv-card-cool p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="hr-srv-icon-box !w-10 !h-10 !rounded-xl">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-slate-950">Delhi Hub</h3>
                      <p className="text-[11px] text-[#3452ff] font-semibold">
                        Capital & Commercial Center
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-white text-[#2440eb] px-2.5 py-0.5 rounded-full font-semibold border border-[#3452ff]/20 shrink-0">
                    10 Services
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Serving Connaught Place, South Delhi (Saket, GK, Hauz Khas), Dwarka Sub-City, Nehru Place, and Okhla Industrial Area. Tailored for enterprise brands & D2C.
                </p>
                <div className="text-[11px] text-slate-500 space-y-1 pt-2 border-t border-slate-200/70">
                  <div>• South Delhi Luxury & Retail Focus</div>
                  <div>• Dwarka Tech & Enterprise Support</div>
                </div>
              </div>

              {/* Noida Card */}
              <div data-srv-card="" className="hr-srv-card-cool p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="hr-srv-icon-box !w-10 !h-10 !rounded-xl">
                      <Building2 size={18} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-slate-950">Noida Hub</h3>
                      <p className="text-[11px] text-[#3452ff] font-semibold">
                        East NCR Tech Corridor
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-white text-[#2440eb] px-2.5 py-0.5 rounded-full font-semibold border border-[#3452ff]/20 shrink-0">
                    10 Services
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Fast mobilization across Sector 62 IT Parks, Sector 18 Commercial District, Sector 125, Film City, and the Greater Noida Expressway corridor.
                </p>
                <div className="text-[11px] text-slate-500 space-y-1 pt-2 border-t border-slate-200/70">
                  <div>• Sector 62 Software Parks Scoping</div>
                  <div>• Media & EdTech Specialized Stacks</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. ALL 30 LOCATIONS DIRECTORY (HIGH-INTENT COMMERCIAL CARDS & SEARCH)     */}
      {/* ========================================================================= */}
      <section
        id="all-locations"
        className="hr-srv-section-cool border-b border-slate-200/80 scroll-mt-24"
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
            data-srv-reveal=""
          >
            <div>
              <div className="hr-srv-kicker-light">
                <Layers size={13} />
                <span>30 Regional Service Offerings</span>
              </div>
              <h2 className="hr-srv-h2 text-slate-950">
                Commercial Web Development Directory
              </h2>
              <p className="hr-srv-lead text-slate-600 mt-3 max-w-2xl">
                Filter by regional hub or search for your local district to explore verified capabilities, tech stack deliverables, and turnaround times.
              </p>
            </div>

            {/* Region Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200/90 shadow-sm shrink-0">
              {(["All", "Delhi", "Noida", "Gurgaon"] as const).map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    selectedRegion === region
                      ? "bg-[#3452ff] text-white shadow-sm shadow-[#3452ff]/30"
                      : "text-slate-600 hover:text-slate-950 hover:bg-[#f0f2f6]"
                  }`}
                >
                  {region === "All" ? "All Locations (30)" : `${region} (10)`}
                </button>
              ))}
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative mb-8 max-w-md">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by location (e.g. South Delhi, Sector 62, Cyber City, WordPress)..."
              className="hr-srv-input pl-11 pr-14 py-3.5 !bg-white shadow-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-900 font-semibold cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Location Cards Grid (no GSAP [data-srv-card] on filtered items to keep dynamic filters reliable) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredLocations.map((item) => (
              <div
                key={item.id}
                className="hr-srv-card p-6 sm:p-7 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Pill / Region Tag & Turnaround */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${
                        item.region === "Delhi"
                          ? "bg-blue-50 text-[#2440eb] border-blue-200/70"
                          : item.region === "Noida"
                          ? "bg-indigo-50 text-indigo-700 border-indigo-200/70"
                          : "bg-slate-100 text-slate-800 border-slate-200"
                      }`}
                    >
                      {item.region} Hub
                    </span>

                    <span className="text-[11px] text-slate-600 bg-[#f0f2f6] px-2.5 py-1 rounded-full font-medium">
                      {item.turnaround}
                    </span>
                  </div>

                  {/* Main Keyword Title */}
                  <h3 className="text-base sm:text-lg font-medium text-slate-950 group-hover:text-[#3452ff] transition-colors leading-snug mb-2">
                    <Link href={`/locations/${getSlug(item.keyword)}`} className="hover:underline">
                      {item.keyword}
                    </Link>
                  </h3>

                  {/* Sub-District Tag */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
                    <MapPin size={13} className="text-[#3452ff] shrink-0" />
                    <span className="font-medium">{item.district}</span>
                  </div>

                  <p className="text-xs text-slate-600 mb-4 leading-relaxed bg-[#f0f2f6] p-3.5 rounded-xl border border-slate-200/70">
                    <strong className="text-slate-900 font-semibold">Focus:</strong> {item.focus}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="space-y-2 mb-6">
                    {item.deliverables.map((del, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-600">
                        <CheckCircle2 size={14} className="text-[#3452ff] shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    href={`/locations/${getSlug(item.keyword)}`}
                    className="text-xs font-semibold text-slate-600 hover:text-[#3452ff] flex items-center gap-1 transition-colors"
                  >
                    <span>Dedicated Hub Page</span>
                    <ArrowRight size={12} className="text-[#3452ff]" />
                  </Link>

                  <Link
                    href={`/locations/${getSlug(item.keyword)}`}
                    className="px-3.5 py-1.5 rounded-full bg-[#f0f2f6] hover:bg-[#3452ff] text-slate-900 hover:text-white font-semibold text-xs border border-slate-200/80 hover:border-[#3452ff] transition-colors cursor-pointer"
                  >
                    View Specs & Scope
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Empty Search State */}
          {filteredLocations.length === 0 && (
            <div className="hr-srv-card text-center py-16 p-8 mt-4">
              <MapPin size={36} className="text-slate-300 mx-auto mb-3" />
              <h4 className="text-base font-semibold text-slate-900">
                No matching locations found
              </h4>
              <p className="text-xs text-slate-500 mt-1.5 mb-6 max-w-md mx-auto">
                We couldn&apos;t find any service matching &quot;{searchQuery}&quot;. Clear your search or contact our team directly for custom micro-district coverage.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="hr-srv-btn-dark !py-2.5 !px-5 !text-xs"
              >
                Clear Search Filter
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. OFFICE SCOPING & ENTERPRISE DELIVERY                                  */}
      {/* ========================================================================= */}
      <section className="hr-srv-section-white border-b border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6" data-srv-reveal="">
              <div className="hr-srv-kicker-light !mb-0">
                <ShieldCheck size={14} />
                <span>Enterprise Delivery Standard</span>
              </div>

              <h2 className="hr-srv-h2 text-slate-950 text-[clamp(1.85rem,3.2vw,2.65rem)]">
                In-Person Architectural Scoping at Our Office
              </h2>

              <p className="hr-srv-lead text-slate-600 text-sm sm:text-base leading-relaxed">
                Discuss your business logic, compliance boundaries, and system architecture directly with a lead solutions architect at HiveRift&apos;s Delhi NCR office.
              </p>

              <div className="space-y-3.5 pt-1">
                {[
                  {
                    title: "In-Person Whiteboarding",
                    desc: "Schedule an office consultation to discuss data structures, API flows, and technical requirements with our lead solutions architect.",
                  },
                  {
                    title: "Binding NDA & 100% Intellectual Property Ownership",
                    desc: "Strict bilateral non-disclosure signed prior to any technical disclosure. All source code, Figma design files, and database schemas are transferred to you with zero vendor lock-in.",
                  },
                  {
                    title: "Fixed-Price Scope & Milestone Roadmap",
                    desc: "No surprise scope-creep billing. You receive a mathematically scoped timeline with deliverable milestones tied to your business objectives.",
                  },
                  {
                    title: "Local Indian Invoicing & GST Compliance",
                    desc: "Full GST-compliant tax invoices, compliant with Indian enterprise finance standards and international remittance protocols.",
                  },
                ].map((point, idx) => (
                  <div
                    key={idx}
                    className="hr-srv-card-cool flex items-start gap-3.5 p-5 !rounded-2xl"
                  >
                    <div className="hr-srv-icon-box !w-9 !h-9 !rounded-xl shrink-0 mt-0.5">
                      <CheckCircle2 size={16} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-950">{point.title}</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{point.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Card: Scoping Consultation Trigger Card */}
            <div className="lg:col-span-6" data-srv-dark-clip="">
              <div className="hr-srv-dark-panel relative p-7 sm:p-10 shadow-2xl">
                <SimplexGradientCanvas color1="#000775" speed={750} blendingMode="organic" />

                <div className="relative z-10 space-y-5">
                  <div className="hr-srv-kicker-dark !mb-0">
                    <Zap size={13} />
                    <span>Rapid Scoping Booking</span>
                  </div>

                  <h3 className="text-xl sm:text-3xl font-medium tracking-tight text-white leading-tight">
                    Schedule a Visit to Our Delhi NCR Office
                  </h3>

                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Meet with a senior Next.js solutions architect at our New Delhi office to discuss your existing code, technical requirements, and project scope.
                  </p>

                  <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2.5 text-xs text-white/80">
                    <div className="flex items-center gap-2.5">
                      <Clock size={14} className="text-[#93c5fd] shrink-0" />
                      <span>Choose your preferred visit date and time</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Users size={14} className="text-[#93c5fd] shrink-0" />
                      <span>Conducted by Senior Solutions Architect (Not Sales Reps)</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck size={14} className="text-[#93c5fd] shrink-0" />
                      <span>Includes Code Review, Tech Stack Recs & Fixed Quote</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openEnquiryModal("Office Visit in Delhi NCR", "meeting")}
                    className="hr-srv-btn-cobalt w-full"
                  >
                    <Calendar size={15} />
                    <span>Visit Our Office in Delhi NCR</span>
                  </button>

                  <div className="text-center">
                    <span className="text-xs text-white/60">
                      Prefer immediate phone consultation?{" "}
                      <a
                        href="tel:+918814930229"
                        className="text-[#93c5fd] hover:underline font-semibold"
                      >
                        88149 30229
                      </a>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. REGIONAL FAQS SECTION                                                  */}
      {/* ========================================================================= */}
      <section className="hr-srv-section-cool border-b border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="text-center mb-12" data-srv-reveal="">
            <h2 className="hr-srv-h2 text-slate-950 text-[clamp(1.75rem,3vw,2.5rem)]">
              Frequently Asked Questions (Delhi NCR Scoping)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-3">
              Common questions about in-person consultations at our Delhi NCR office.
            </p>
          </div>

          <div className="space-y-3.5" data-srv-reveal="">
            {[
              {
                q: "How can we schedule an in-person consultation at HiveRift's office?",
                a: "Use the office visit form to choose a preferred date and time. Our team will confirm availability with you.",
              },
              {
                q: "Do you build custom websites or use pre-made WordPress templates?",
                a: "We are an engineering-first agency. Most of our projects are built from the ground up using Next.js, React, Node.js, and Tailwind CSS. For clients requiring WordPress, we build clean custom themes and Gutenberg components without bloated plugins for fast, reliable performance.",
              },
              {
                q: "Do we get 100% intellectual property (IP) and source code ownership?",
                a: "Yes. Upon project milestone completion, 100% of all intellectual property, git repositories, deployment keys, Figma tokens, and database schemas are transferred directly to your organization under legally binding agreements.",
              },
              {
                q: "What is your pricing structure for businesses in Delhi NCR?",
                a: "We work primarily on milestone-based fixed-price contracts. After our initial scoping session, you receive a detailed breakdown of sprints, timeline, and cost. There are no hourly overages or unexpected billing surprises.",
              },
              {
                q: "Can we visit your office for in-person scoping?",
                a: "Yes. In-person scoping is available by appointment at HiveRift's Delhi NCR office.",
              },
            ].map((faq, fIdx) => (
              <div key={fIdx} className="hr-srv-card overflow-hidden !rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === fIdx ? null : fIdx)}
                  aria-expanded={openFaq === fIdx}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-medium text-sm sm:text-base text-slate-950 hover:text-[#3452ff] transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={17}
                    className={`text-slate-400 shrink-0 transition-transform duration-200 ${
                      openFaq === fIdx ? "rotate-180 text-[#3452ff]" : ""
                    }`}
                  />
                </button>
                {openFaq === fIdx && (
                  <div className="px-6 pb-5 pt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-[#f8fafc]">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. HIGH INTENT BOTTOM CONSULTATION BANNER                                 */}
      {/* ========================================================================= */}
      <section className="hr-srv-section-white !py-16 sm:!py-20">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div
            data-srv-dark-clip=""
            className="hr-srv-dark-panel relative p-8 sm:p-12 lg:p-14 shadow-2xl"
          >
            <SimplexGradientCanvas color1="#000775" speed={750} blendingMode="organic" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl space-y-4">
                <div className="hr-srv-kicker-dark !mb-0">
                  <ShieldCheck size={13} />
                  <span>Ready for Scalable Web Engineering?</span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-medium tracking-tight text-white leading-tight">
                  Let&apos;s Architect Your Digital Presence in{" "}
                  <span className="hr-srv-h2-glow">Delhi NCR</span>
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  Book a direct consultation with a senior technical architect. Get an architectural scope analysis, tech stack roadmap, and fixed quote within 24 hours.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full lg:w-auto shrink-0">
                <button
                  type="button"
                  onClick={() => openEnquiryModal("Locations Page Footer CTA")}
                  className="hr-srv-btn-cobalt w-full sm:w-auto"
                >
                  <span>Schedule Location Scoping Call</span>
                  <ArrowRight size={15} />
                </button>
                <a
                  href="tel:+918814930229"
                  className="hr-srv-btn-outline-light w-full sm:w-auto"
                >
                  <Phone size={14} />
                  <span>Call 88149 30229</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ServiceDetailShell>
  );
}
