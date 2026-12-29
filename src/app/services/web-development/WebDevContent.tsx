"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import Swal from "sweetalert2";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { ServiceProductVideoBand } from "@/app/components/service/ServiceProductVideoBand";
import { ServiceFaqAccordion } from "../components/shared/ServiceFaqAccordion";
import { openEnquiryModal } from "@/app/components/EnquiryModal";
import { submitContactForm } from "@/app/actions/contactActions";
import { trackLeadConversion } from "@/app/utils/analytics";
import { portfolioProjects } from "@/app/data/portfolioProjects";

const HERO_SHOWCASE_BUILDS = [
  {
    id: "paitrik-homes",
    title: "Paitrik Homes",
    sector: "Architecture & Turnkey Construction",
    url: "paitrik.homes",
    image: "/case-studies/image_13.webp",
  },
  {
    id: "ca-shobhit-jain",
    title: "CA Shobhit Jain",
    sector: "NRI Financial Advisory & Taxation",
    url: "cashobhitjain.com",
    image: "/case-studies/image_02.webp",
  },
  {
    id: "alibda-interiors",
    title: "Alibda Interiors",
    sector: "Luxury Architecture & Interior Studio",
    url: "alibdainteriors.com",
    image: "/case-studies/image_07.webp",
  },
];

const WEB_CAPABILITIES = [
  {
    num: "01",
    title: "Corporate & B2B Authority Websites",
    description:
      "Clear, fast corporate websites structured around your buyers, service positioning, case studies and qualified enquiry flows.",
  },
  {
    num: "02",
    title: "Custom Web Applications & Portals",
    description:
      "Tailored React, Next.js and Node.js applications for client portals, booking engines, internal operations and role-based dashboards.",
  },
  {
    num: "03",
    title: "eCommerce & Headless Storefronts",
    description:
      "High-clarity Shopify, WooCommerce and custom headless online stores connected to Indian and global payment gateways and shipping APIs.",
  },
  {
    num: "04",
    title: "WordPress & Structured CMS Builds",
    description:
      "Clean, lightweight editorial and business CMS websites engineered without bloated page builders so your team can publish effortlessly.",
  },
  {
    num: "05",
    title: "SaaS Marketing & Product Platforms",
    description:
      "Interactive product marketing sites, documentation hubs and multi-tenant SaaS frontends designed for clarity and maintainability.",
  },
  {
    num: "06",
    title: "Website Redesign & Zero-Loss Migration",
    description:
      "Modernizing legacy sites to clean Next.js/React architectures while protecting existing URLs, redirects, canonicals and organic visibility.",
  },
];

const TECHNICAL_SEO_FOUNDATIONS = [
  "Clean semantic HTML5 & heading hierarchy",
  "Structured JSON-LD schema markup",
  "Core Web Vitals & image optimization",
  "Mobile-first responsive layouts",
  "Clean URL structure & self-canonicals",
  "XML sitemap & robots.txt hygiene",
  "GA4 & Search Console integration",
  "Direct CRM & WhatsApp enquiry routing",
];

const WEB_TECH_STACK = [
  { name: "Next.js", logo: "/tech-logos/nextjs.png" },
  { name: "React", logo: "/tech-logos/react.png" },
  { name: "TypeScript", logo: "/tech-logos/typescript.png" },
  { name: "Tailwind CSS", logo: "/tech-logos/tailwindcss.png" },
  { name: "Node.js", logo: "/tech-logos/nodejs.png" },
  { name: "NestJS", logo: "/tech-logos/nestjs.png" },
  { name: "Laravel", logo: "/tech-logos/laravel.png" },
  { name: "PostgreSQL", logo: "/tech-logos/postgresql.png" },
  { name: "MongoDB", logo: "/tech-logos/mongodb.png" },
  { name: "AWS", logo: "/tech-logos/aws.png" },
  { name: "Cloudflare", logo: "/tech-logos/cloudflare.png" },
  { name: "WordPress", logo: "/tech-logos/wordpress.png" },
];

const DELIVERY_PROCESS = [
  {
    step: "01",
    title: "Discover & Scope",
    desc: "We review your business objectives, target audience, existing analytics and required integrations to produce a clear written scope.",
  },
  {
    step: "02",
    title: "Architecture & UI/UX",
    desc: "Information architecture, responsive Figma wireframes and visual prototypes aligned with your brand before development begins.",
  },
  {
    step: "03",
    title: "Engineering & Staging",
    desc: "Clean, modular frontend and backend development delivered in weekly staging previews so your team can review real progress.",
  },
  {
    step: "04",
    title: "Launch & Ongoing Support",
    desc: "Cross-device QA, SEO verification, zero-downtime deployment, 100% repository handover and optional ongoing maintenance.",
  },
];

const SELECTED_WEB_IDS = [
  "paitrik-homes",
  "ca-shobhit-jain",
  "jiyo-life-travel",
  "alibda-interiors",
  "adv-tushar-garg",
  "infinity-luxe-spaces",
];

const webFaqs = [
  {
    question: "How is website development scoped and quoted in Delhi NCR and Noida?",
    answer:
      "Website development investment is tailored to your business model, feature specifications, architecture complexity, and integrations. HiveRift provides customized milestone scoping with itemized deliverables, 100% source code ownership, and transparent written proposals.",
  },
  {
    question: "What makes HiveRift a reliable web development partner in Delhi NCR?",
    answer:
      "HiveRift combines in-house full-stack engineering (Next.js, React, TypeScript, Node.js, Laravel, PostgreSQL) with clean technical SEO, direct engineer communication, and structured post-launch support from our Sector 8 Dwarka office.",
  },
  {
    question: "Do you develop custom web applications using React, Next.js, and Laravel in Delhi?",
    answer:
      "Yes. Our engineering team builds custom web applications, client portals, booking engines, and internal ERP/CRM tools using React, Next.js, TypeScript, Laravel, Node.js, and PostgreSQL.",
  },
  {
    question: "Do you develop eCommerce websites for brands in Noida and Delhi?",
    answer:
      "Yes. We build conversion-focused storefronts on Shopify, Shopify Plus, WooCommerce, and headless Next.js Commerce with Razorpay, Stripe, Cashfree, and automated shipping integrations.",
  },
  {
    question: "Can you redesign our existing corporate website without losing SEO?",
    answer:
      "Yes. We preserve existing URLs, redirects, canonicals, and metadata while upgrading design, mobile usability, technical SEO structure, and Core Web Vitals.",
  },
  {
    question: "How long does it take to develop a professional business website?",
    answer:
      "Standard corporate business websites are typically delivered in 2 to 3 weeks. Custom eCommerce stores take 3 to 5 weeks, while complex web applications take 4 to 8 weeks depending on backend integrations.",
  },
  {
    question: "Do you provide website maintenance and support in Delhi?",
    answer:
      "Yes. We offer ongoing maintenance including uptime monitoring, security updates, SSL management, automated backups, and dedicated engineering hours under a structured support SLA.",
  },
];

export default function WebDevContent() {
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    websiteType: "Corporate Website",
    budget: "",
    brief: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedWebProjects = SELECTED_WEB_IDS.map((id) =>
    portfolioProjects.find((p) => p.id === id)
  ).filter(Boolean) as typeof portfolioProjects;

  const activeBuild = HERO_SHOWCASE_BUILDS[activeHeroIdx];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Required Information Missing",
        text: "Please provide your name, business email, and phone number.",
        confirmButtonColor: "#3452ff",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const data = new FormData();
      data.append("name", formData.name.trim());
      data.append("email", formData.email.trim());
      data.append("phone", formData.phone.trim());
      data.append("service", `Website Dev: ${formData.websiteType}`);
      data.append(
        "message",
        `Website Type: ${formData.websiteType}\nEstimated Budget: ${formData.budget.trim() || "Not provided"}\nProject Brief: ${formData.brief || "Not provided"}`
      );

      const res = await submitContactForm(data);
      if (res.success) {
        trackLeadConversion("web_development_page", formData.websiteType);
        Swal.fire({
          icon: "success",
          title: "Project Brief Received",
          text: "Thank you. Our engineering team will review your requirements and get back to you shortly.",
          confirmButtonColor: "#3452ff",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          websiteType: "Corporate Website",
          budget: "",
          brief: "",
        });
      } else {
        throw new Error(res.message || "Submission failed");
      }
    } catch {
      Swal.fire({
        icon: "error",
        title: "Unable to Submit",
        text: "Please try again or call +91 88149 30229 directly.",
        confirmButtonColor: "#3452ff",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ServiceDetailShell>
      {/* 1. EDITORIAL HERO WITH REAL SHIPPED WEBSITE SHOWCASE */}
      <ServiceReferenceHero
        accentVariant="cobalt"
        badge="Custom Web Engineering · Next.js · React · TypeScript"
        breadcrumbLabel="Web Development"
        titleLeading="High-Performance Websites Engineered to Scale"
        titleHighlight="Revenue"
        description="We design and build fast, maintainable corporate websites, customer portals, and custom web applications built around real business objectives, clean technical SEO, and full code ownership."
        primaryCtaLabel="Request Project Consultation"
        onPrimaryCtaClick={() => openEnquiryModal("Website Development Hero Consultation")}
        secondaryCtaLabel="Submit Project Brief"
        secondaryCtaHref="#project-form"
        metrics={[
          { val: "500+", label: "Projects Delivered" },
          { val: "150+", label: "Clients Served" },
          { val: "100%", label: "Code Ownership" },
          { val: "Delhi NCR", label: "& Global Clients" },
        ]}
        showcase={
          <div className="bg-[#0b0e17] overflow-hidden rounded-[20px]">
            {/* Minimal Browser Top Bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              </div>
              <span className="text-[11px] font-medium text-white/60 tracking-wide">
                {activeBuild.url}
              </span>
              <Link
                href={`/case-studies/${activeBuild.id}`}
                className="text-[11px] font-medium text-white/80 hover:text-white inline-flex items-center gap-1 no-underline"
              >
                <span>Case Study</span>
                <ArrowUpRight size={12} />
              </Link>
            </div>

            {/* Real Shipped Project Screenshot */}
            <Link
              href={`/case-studies/${activeBuild.id}`}
              className="block relative overflow-hidden bg-[#0b0e17] group"
            >
              <img
                src={activeBuild.image}
                alt={`${activeBuild.title} - ${activeBuild.sector}`}
                width={1918}
                height={909}
                className="w-full h-auto max-h-[420px] block object-contain object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </Link>

            {/* Interactive Switcher Between 3 Real Shipped Websites */}
            <div className="grid grid-cols-3 border-t border-white/10">
              {HERO_SHOWCASE_BUILDS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveHeroIdx(idx)}
                  className={`px-3 py-3 text-left transition-colors border-r last:border-r-0 border-white/10 ${
                    activeHeroIdx === idx
                      ? "bg-white/10 text-white"
                      : "bg-transparent text-white/55 hover:text-white/85"
                  }`}
                >
                  <div className="text-xs font-medium truncate">{item.title}</div>
                  <div className="text-[10.5px] opacity-65 truncate mt-0.5">
                    {item.url}
                  </div>
                </button>
              ))}
            </div>
          </div>
        }
      />

      {/* 2. REAL PRODUCT DEMO VIDEO BAND */}
      <ServiceProductVideoBand
        eyebrow="Interactive Web Platform Preview"
        heading="Responsive Corporate Websites & Portals Built to Convert"
        description="See how HiveRift builds Next.js, React, and TypeScript web platforms combining clear information architecture, structured technical SEO, and smooth interactive performance."
        videoSrc="/ref-home/hiverift/hr-sticky-websites.mp4"
        ctaLabel="Discuss Your Website Scope"
        ctaHref="#project-form"
        highlights={[
          "Clean semantic HTML, structured schema and Core Web Vitals tuning",
          "Direct CRM, WhatsApp Business and enquiry pipeline integrations",
          "Full repository, design asset and cloud account ownership",
        ]}
      />

      {/* 3. ASYMMETRIC EDITORIAL CAPABILITIES SPLIT (Replaces Repetitive 4-Col Icon Boxes) */}
      <section id="capabilities" className="hr-srv-section-white border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start" data-srv-reveal="">
              <div className="hr-srv-kicker-light">Website Engineering</div>
              <h2 className="hr-srv-h2 text-black">
                Complete Website Development Solutions for Modern Businesses
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Your website is often the first interaction a prospective client
                has with your company. We combine strategy, interface design and
                full-stack engineering to build web platforms that communicate
                authority and support your sales process.
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => openEnquiryModal("Web Capabilities Discussion")}
                  className="hr-srv-btn-dark"
                >
                  <span>Discuss Your Requirements</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200" data-srv-stagger="">
              {WEB_CAPABILITIES.map((item) => (
                <div
                  key={item.num}
                  data-srv-card=""
                  className="py-7 first:pt-0 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8"
                >
                  <span className="text-xs font-semibold tracking-widest text-[#3452ff] pt-1 shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-xl font-medium tracking-tight text-black">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. REAL SHIPPED WEB PROJECTS GALLERY (Replaces Fake CLI Terminal) */}
      <section className="bg-[#f0f2f6] py-6 sm:py-10">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6">
          <div
            data-srv-dark-clip=""
            className="rounded-[28px] bg-black px-6 py-16 text-white sm:px-10 lg:px-14 lg:py-24"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-14">
              <div className="max-w-2xl">
                <div className="hr-srv-kicker-dark">Selected Web Builds</div>
                <h2 className="hr-srv-h2 text-white">
                  Real Websites Shipped for Growing Businesses
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="hr-wave-btn self-start sm:self-auto"
              >
                <span className="hr-wave-btn-inner">View All Case Studies</span>
                <ArrowRight size={15} className="ml-2" />
              </Link>
            </div>

            <div
              className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2"
              data-srv-stagger=""
            >
              {selectedWebProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/case-studies/${project.id}`}
                  data-srv-card=""
                  className="hr-work-card group block no-underline"
                >
                  <div className="hr-work-card-img-wrap">
                    <img
                      src={project.image}
                      alt={`${project.title} - ${project.categoryLabel}`}
                      width={1200}
                      height={750}
                      loading="lazy"
                    />
                    <span className="hr-work-view-pill">View</span>
                  </div>
                  <h3 className="hr-work-card-title">{project.title}</h3>
                  <div className="hr-work-card-cat">{project.categoryLabel}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. REFERENCE BENTO GRID: TECHNICAL SEO + STACK + DELHI NCR */}
      <section className="bg-[#f0f2f6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12" data-srv-stagger="">
            {/* White Card: Technical SEO & Performance */}
            <div
              data-srv-card=""
              className="lg:col-span-5 rounded-[22px] bg-white p-8 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="hr-srv-kicker-light">Technical SEO &amp; Performance</div>
                <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-black leading-tight">
                  Built for Search Engines. Optimized for Users.
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  Technical SEO and performance are engineered into the codebase
                  from day one, rather than bolted on after launch.
                </p>

                <ul className="mt-6 space-y-3">
                  {TECHNICAL_SEO_FOUNDATIONS.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-slate-800">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3452ff]/10 text-[#3452ff]">
                        <Check size={12} strokeWidth={2.8} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Stack: Cobalt Tech Stack + Amber Delhi NCR */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              {/* Cobalt Card: Modern Engineering Stack */}
              <div
                data-srv-card=""
                className="rounded-[22px] bg-[#3452ff] p-8 sm:p-10 text-white"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
                  Modern Engineering Stack
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-white">
                  Proven Frameworks. Zero Vendor Lock-In.
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-white/85 max-w-xl">
                  We choose clean, well-supported web technologies aligned with
                  your team, integrations and long-term maintainability.
                </p>

                <div className="mt-7 flex flex-wrap gap-2.5">
                  {WEB_TECH_STACK.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-xs px-3.5 py-2 text-xs font-medium text-white border border-white/15"
                    >
                      <img
                        src={tech.logo}
                        alt={`${tech.name} logo`}
                        width={16}
                        height={16}
                        loading="lazy"
                        className="h-4 w-4 object-contain"
                      />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Amber Card: Delhi NCR & Global Delivery */}
              <div
                data-srv-card=""
                className="rounded-[22px] bg-[#ffc444] p-8 sm:p-10 text-black flex-1"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70">
                  Delhi NCR &amp; Global Engineering
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-black">
                  Web Development Partner in Dwarka, New Delhi
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-black/80">
                  Operating from Sector 8, Dwarka, New Delhi, and working with
                  businesses across Delhi, South Delhi, Noida, Greater Noida,
                  Gurugram, Faridabad, Ghaziabad and international markets.
                </p>
                <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
                  <Link
                    href="/locations/web-development-company-in-delhi"
                    className="hr-inline-underline-link"
                  >
                    Delhi Engineering Hub &rarr;
                  </Link>
                  <Link href="/locations" className="hr-inline-underline-link">
                    All NCR Service Areas &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CLEAN 4-STAGE EDITORIAL PROCESS */}
      <section className="hr-srv-section-white border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14" data-srv-reveal="">
            <div className="hr-srv-kicker-light">How We Deliver</div>
            <h2 className="hr-srv-h2 text-black">
              From First Discussion to Live Platform
            </h2>
          </div>

          <div
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 border-t border-slate-200 pt-10"
            data-srv-stagger=""
          >
            {DELIVERY_PROCESS.map((stage) => (
              <div key={stage.step} data-srv-card="" className="space-y-3">
                <span className="text-xs font-semibold tracking-widest text-[#3452ff]">
                  {stage.step}
                </span>
                <h3 className="text-xl font-medium tracking-tight text-black">
                  {stage.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <ServiceFaqAccordion
        badgeText="Web Engineering FAQs"
        heading="Common Questions About"
        highlightHeading="Website Development"
        subheading="Clear answers on scoping, timelines, frameworks, SEO preservation and ongoing support."
        faqs={webFaqs}
      />

      {/* 8. CLEAN SPLIT PROJECT BRIEF FORM */}
      <section id="project-form" className="hr-srv-section-white border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-5" data-srv-reveal="">
              <div className="hr-srv-kicker-light">Start Your Project</div>
              <h2 className="hr-srv-h2 text-black">
                Let&apos;s Build a Website That Works for Your Business
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Share your requirements, timeline or existing site URL. Our
                senior web engineers will respond with a clear technical
                approach and milestone proposal.
              </p>

              <div className="pt-4 space-y-3 text-sm text-slate-700 border-t border-slate-200">
                <a
                  href="tel:+918814930229"
                  className="flex items-center gap-3 hover:text-[#3452ff] no-underline text-slate-900 font-medium"
                >
                  <Phone size={16} className="text-[#3452ff]" />
                  <span>+91 88149 30229</span>
                </a>
                <a
                  href="mailto:info@hiverift.com"
                  className="flex items-center gap-3 hover:text-[#3452ff] no-underline text-slate-900 font-medium"
                >
                  <Mail size={16} className="text-[#3452ff]" />
                  <span>info@hiverift.com</span>
                </a>
                <div className="flex items-start gap-3 text-slate-600">
                  <MapPin size={16} className="text-[#3452ff] mt-0.5 shrink-0" />
                  <span>
                    4th Floor, A-49, CRPF Road, Sector 8, Dwarka, New Delhi 110077
                  </span>
                </div>
              </div>
            </div>

            <div
              data-srv-reveal=""
              className="lg:col-span-7 rounded-[24px] bg-[#f0f2f6] p-6 sm:p-10"
            >
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="wd-name"
                      className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="wd-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      className="hr-srv-input bg-white px-4 py-3"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="wd-email"
                      className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
                    >
                      Business Email *
                    </label>
                    <input
                      id="wd-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="name@company.com"
                      className="hr-srv-input bg-white px-4 py-3"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="wd-phone"
                      className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="wd-phone"
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 98XXXXXXXX"
                      className="hr-srv-input bg-white px-4 py-3"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="wd-type"
                      className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
                    >
                      Website Type
                    </label>
                    <select
                      id="wd-type"
                      name="websiteType"
                      value={formData.websiteType}
                      onChange={handleInputChange}
                      className="hr-srv-input bg-white px-4 py-3"
                    >
                      <option value="Corporate Website">Corporate Website Development</option>
                      <option value="Custom Website">Custom Website Development</option>
                      <option value="eCommerce Store">eCommerce Website Development</option>
                      <option value="WordPress Website">WordPress Website Development</option>
                      <option value="Custom Web App">Custom Web Application</option>
                      <option value="Website Redesign">Website Redesign / Migration</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="wd-budget"
                    className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
                  >
                    Estimated Budget (Optional)
                  </label>
                  <input
                    id="wd-budget"
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    placeholder="e.g. ₹75,000 – ₹2,50,000"
                    className="hr-srv-input bg-white px-4 py-3"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wd-brief"
                    className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="wd-brief"
                    name="brief"
                    rows={4}
                    value={formData.brief}
                    onChange={handleInputChange}
                    placeholder="Tell us about your goals, target audience, features or existing website URL..."
                    className="hr-srv-input bg-white p-4 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="hr-srv-btn-cobalt w-full py-3.5 disabled:opacity-60"
                >
                  <span>
                    {isSubmitting ? "Submitting Requirements..." : "Submit Project Brief"}
                  </span>
                  <Send size={15} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </ServiceDetailShell>
  );
}
