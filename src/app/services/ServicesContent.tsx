"use client";

import { useState } from "react";
import {
  ArrowRight,
  Globe,
  Smartphone,
  Code,
  Brain,
  TrendingUp,
  ShoppingCart,
  Palette,
  Cloud,
  CheckCircle2,
  Layers,
  Crosshair
} from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";
import Link from "next/link";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { ServiceProductVideoBand } from "@/app/components/service/ServiceProductVideoBand";
import { TechLogoPill } from "@/app/components/ui/TechLogoPill";
import { ServiceProcessTimeline } from "./components/shared/ServiceProcessTimeline";
import { ServiceProjectBriefForm } from "./components/shared/ServiceProjectBriefForm";
import { ServiceFaqAccordion } from "./components/shared/ServiceFaqAccordion";
import { ServicesHeroShowcase } from "./components/ServicesHeroShowcase";

const servicesData = [
  {
    id: "web-development",
    title: "Custom Web Development",
    shortDescription: "High-performance web applications and corporate websites built with Next.js 15, React, and TypeScript. Engineered for sub-second speeds and search engine dominance.",
    category: "Web & Software",
    icon: Globe,
    techStack: ["Next.js 15", "React", "TypeScript", "Tailwind CSS"],
    deliverables: [
      "Sub-second page speeds & 99+ Core Web Vitals",
      "Dynamic structured schema SEO architecture",
      "Custom headless CMS & multi-device responsiveness"
    ],
    href: "/services/web-development"
  },
  {
    id: "ecommerce",
    title: "eCommerce Solutions & Shopify Plus",
    shortDescription: "Enterprise-grade online storefronts built to scale revenue. From custom Shopify Plus and WooCommerce setups to bespoke headless Next.js commerce architectures with frictionless checkouts.",
    category: "eCommerce & Apps",
    icon: ShoppingCart,
    techStack: ["Shopify Plus", "Next.js Commerce", "WooCommerce", "Stripe / Redis"],
    deliverables: [
      "Sub-50ms cart retrieval & 1-click checkouts",
      "Automated ERP & 3PL inventory synchronization",
      "Custom product configurators & multi-currency tax"
    ],
    href: "/services/ecommerce"
  },
  {
    id: "mobile-development",
    title: "Mobile App Development",
    shortDescription: "High-performance iOS and Android mobile applications built using Flutter and React Native. Smooth 60fps animations, offline capabilities, and native device feature support.",
    category: "eCommerce & Apps",
    icon: Smartphone,
    techStack: ["Flutter 3.24", "React Native", "Swift / SwiftUI", "Kotlin"],
    deliverables: [
      "Single codebase for native iOS & Android release",
      "App Store & Google Play release readiness and QA",
      "Offline-first encrypted SQLite database synchronization"
    ],
    href: "/services/mobile-development"
  },
  {
    id: "software-development",
    title: "Custom Software Engineering",
    shortDescription: "Tailored enterprise software, custom ERP/CRM platforms, and internal business tools designed to automate complex workflows, eliminate manual drag, and scale operations.",
    category: "Web & Software",
    icon: Code,
    techStack: ["Go", "Node.js / NestJS", "PostgreSQL", "Kafka / Redis"],
    deliverables: [
      "Domain-Driven Design (DDD) & microservices",
      "Sub-15ms p99 query speeds with connection pooling",
      "Granular Role-Based Access Control (RBAC) & audits"
    ],
    href: "/services/software-development"
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    shortDescription: "Custom fine-tuned open-source LLMs, enterprise agentic RAG systems, and computer vision models deployed inside your private VPC with sub-20ms token latency.",
    category: "Data & AI",
    icon: Brain,
    techStack: ["Llama 3 / Mistral", "PyTorch", "vLLM", "Qdrant / Milvus"],
    deliverables: [
      "Zero hallucination grounded hybrid RAG search",
      "Private VPC hosting with zero third-party data leaks",
      "4-bit AWQ model quantization reducing GPU costs by 64%"
    ],
    href: "/services/ai-ml"
  },
  {
    id: "cloud-devops",
    title: "Cloud Architecture & DevOps",
    shortDescription: "Resilient Kubernetes cluster orchestration, GitOps Terraform Infrastructure-as-Code, and automated blue-green deployment strategies.",
    category: "Cloud & Ops",
    icon: Cloud,
    techStack: ["Kubernetes (EKS)", "Terraform", "ArgoCD", "AWS / Azure"],
    deliverables: [
      "Multi-region high availability and auto-scaling strategies",
      "Zero-downtime blue-green & progressive canary rollouts",
      "Up to 45% FinOps cloud infrastructure bill reduction"
    ],
    href: "/services/cloud-devops"
  },
  {
    id: "ui-ux",
    title: "UI/UX Design & Product Strategy",
    shortDescription: "Tokenized multi-brand Figma design systems, human-centered usability audits, and WCAG 2.2 AAA accessible product interfaces engineered for high conversion rates.",
    category: "Design & UX",
    icon: Palette,
    techStack: ["Figma Variables", "Style Dictionary", "Tailwind CSS", "Framer Motion"],
    deliverables: [
      "Comprehensive multi-brand design tokens & variables",
      "WCAG 2.2 AAA accessibility compliance certification",
      "Zero-friction developer handoff with ready React code"
    ],
    href: "/services/ui-ux"
  },
  {
    id: "data-annotation",
    title: "Data Annotation & AI Training Data",
    shortDescription: "High-precision computer vision bounding boxes, 3D LiDAR point clouds, medical radiology, and RLHF training datasets with 99.8% multi-annotator consensus.",
    category: "Data & AI",
    icon: Crosshair,
    techStack: ["COCO JSON", "YOLOv10", "CVAT / Labelbox", "DICOM"],
    deliverables: [
      "Double-blind multi-annotator consensus validation",
      "Sub-pixel polygon segmentation and IoU > 0.94 precision",
      "HIPAA & SOC2 Level 2 air-gapped secure data sandboxes"
    ],
    href: "/services/data-annotation"
  },
  {
    id: "digital-marketing",
    title: "SEO & Digital Growth Marketing",
    shortDescription: "Data-backed organic SEO, technical search audits, Google Ads, and conversion rate optimization (CRO) designed to drive qualified commercial traffic and revenue.",
    category: "Growth Marketing",
    icon: TrendingUp,
    techStack: ["Google Ads (PMax)", "Server-Side Meta CAPI", "Looker Studio", "GA4"],
    deliverables: [
      "Campaign reporting and return on ad spend (ROAS) measurement",
      "Server-side Meta CAPI bypassing browser ad blockers",
      "Technical & programmatic SEO for commercial search terms"
    ],
    href: "/services/digital-marketing"
  }
];

const categories = ["All Services", "Web & Software", "eCommerce & Apps", "Data & AI", "Cloud & Ops", "Design & UX", "Growth Marketing"];

const comparisons = [
  {
    title: "Vendor Management & Coordination",
    legacy: {
      score: "5+ Disconnected Agencies",
      status: "Costly Finger-Pointing",
      desc: "One agency designs UI, another writes backend code, and a third runs SEO, with each blaming the other for bugs and delays."
    },
    hiverift: {
      score: "Unified Engineering Partner",
      status: "Smooth Cross-Discipline Team",
      desc: "Designers, software architects, DevOps engineers, and growth marketers collaborate within a single agile team with unified accountability."
    }
  },
  {
    title: "Performance & Technical Standards",
    legacy: {
      score: "Slow & Fragmented",
      status: "Unindexed Technical Debt",
      desc: "Bloated templates, disparate un-typed codebases, and missing security guardrails create massive long-term technical debt."
    },
    hiverift: {
      score: "Sub-Second Global Standard",
      status: "99+ Core Web Vitals & SLAs",
      desc: "Strict type safety, automated CI/CD pipelines, and resilient cloud architecture across engineering disciplines."
    }
  },
  {
    title: "Data Attribution & Commercial ROI",
    legacy: {
      score: "Vanity Metrics & Guesswork",
      status: "No Bottom-Line Link",
      desc: "Agencies provide meaningless PDF reports on clicks and impressions with zero clear connection to pipeline revenue or gross margin."
    },
    hiverift: {
      score: "100% Financial Attribution",
      status: "Attributed Revenue Dashboards",
      desc: "Every system build, landing page, and ad campaign is linked directly to first-party revenue, lead qualification, and customer LTV."
    }
  },
  {
    title: "Source Code & Asset Ownership",
    legacy: {
      score: "Vendor Lock-in & Hostage",
      status: "Hidden Licensing Fees",
      desc: "Agencies withhold source code, deploy into their own proprietary clouds, and charge perpetual monthly maintenance retainers."
    },
    hiverift: {
      score: "100% IP & Repo Ownership",
      status: "Deployed to Your Accounts",
      desc: "All GitHub repositories, Terraform scripts, Figma design files, and databases belong entirely to you from day one."
    }
  }
];

const processSteps = [
  {
    step: "01",
    title: "Holistic Digital Audit & Blueprint",
    timeline: "Days 1–5",
    desc: "Comprehensive evaluation of your software architecture, user flows, cloud infrastructure, and marketing attribution to map out the master roadmap.",
    tools: ["System Architecture", "Security Audit", "Tech Stack Analysis"],
    deliverables: ["Full Technical Architecture PRD", "Execution Roadmap", "Resource & Budget Blueprint"]
  },
  {
    step: "02",
    title: "Design System & Prototyping",
    timeline: "Weeks 2–3",
    desc: "Crafting tokenized Figma design systems, mobile-first responsive prototypes, and developer-ready component libraries with WCAG AAA accessibility.",
    tools: ["Figma Tokens", "Tailwind CSS", "User Flow Diagrams"],
    deliverables: ["Master Component Library", "Clickable High-Fi Prototype", "Design Tokens JSON"]
  },
  {
    step: "03",
    title: "Agile Development & Sprint Cadence",
    timeline: "Weeks 4–8",
    desc: "Building frontend, backend microservices, and mobile applications with weekly preview environments, strict TypeScript typing, and automated test coverage.",
    tools: ["Next.js 15", "Flutter", "Go / NestJS", "PostgreSQL"],
    deliverables: ["Weekly Staging Previews", "Core Feature Implementation", "Bi-Weekly Stakeholder Demos"]
  },
  {
    step: "04",
    title: "Cloud Infrastructure & GitOps CI/CD",
    timeline: "Weeks 9–10",
    desc: "Provisioning multi-AZ Kubernetes clusters, automated Terraform IaC pipelines, and blue-green zero-downtime deployment workflows.",
    tools: ["Kubernetes", "Terraform", "ArgoCD", "Docker"],
    deliverables: ["Production K8s Cluster", "Zero-Downtime Deployment Pipeline", "Multi-Region Redundancy"]
  },
  {
    step: "05",
    title: "Stress Testing, Security & SEO Audit",
    timeline: "Week 11",
    desc: "Simulating heavy traffic spikes up to 50k transactions, running OWASP vulnerability scans, and verifying structured JSON-LD SEO schemas.",
    tools: ["k6 Load Testing", "Axe Accessibility", "Lighthouse 100"],
    deliverables: ["Stress Test Benchmark", "OWASP Security Sign-off", "Core Web Vitals 99+ Report"]
  },
  {
    step: "06",
    title: "Production Cutover & Growth Retainer",
    timeline: "Week 12+",
    desc: "Smooth live deployment with zero downtime, complete source code repository transfer, and optional ongoing growth & 24/7 SRE support.",
    tools: ["Production DNS", "GitHub IP Transfer", "24/7 SRE"],
    deliverables: ["100% IP & Repo Transfer", "Live Production Deployment", "Dedicated Engineering SLA"]
  }
];

const terminalLogs = [
  { text: "hiverift-nexus audit --scope full-spectrum", type: "cmd" as const, tag: "audit" },
  { text: "Auditing 9 core engineering disciplines across 48 active enterprise projects...", type: "info" as const },
  { text: "Web & Software: Next.js 15 App Router | TTFB = 0.28s | Lighthouse = 100/100", type: "success" as const },
  { text: "Mobile Engine: Flutter 3.24 & React Native | 60 FPS Locked | Crash Rate = 0.00%", type: "success" as const },
  { text: "AI & Data: vLLM PagedAttention | 18ms TTFT | 99.8% Data Consensus Precision", type: "cyan" as const },
  { text: "Cloud & DevOps: AWS EKS Multi-AZ | Blue-Green Deployment | Monitoring", type: "success" as const },
  { text: "Attribution & Growth: Meta CAPI v21.0 | Server-side campaign reporting", type: "info" as const },
  { text: "Full-Spectrum Architecture Audit PASSED with ZERO critical regressions", type: "success" as const }
];

const terminalSpecs = [
  { label: "Engineering Scope", val: "9 Integrated Disciplines", status: "Full Lifecycle" },
  { label: "Global Delivery", val: "Milestone-Based SLA", status: "Sprint Tracked" },
  { label: "Performance", val: "< 0.4s Global Edge", status: "Sub-Second" },
  { label: "IP Ownership", val: "100% Source Code", status: "Zero Lock-In" }
];

const estimatorTiers = [
  {
    id: "full-web-app",
    label: "Web Application & Software Engineering",
    desc: "Custom Next.js 15 web platform with scalable backend microservices and database clustering.",
    multiplier: 1.0
  },
  {
    id: "mobile-ecosystem",
    label: "Cross-Platform Mobile & Web Ecosystem",
    desc: "Unified web app and native iOS & Android apps with shared APIs and offline-first database sync.",
    multiplier: 1.45
  },
  {
    id: "ai-enterprise",
    label: "Enterprise AI & Cloud Infrastructure",
    desc: "Private fine-tuned LLM, vector RAG search, Kubernetes cluster, and Terraform GitOps.",
    multiplier: 1.6
  },
  {
    id: "growth-revamp",
    label: "Full Product Redesign & Growth Engine",
    desc: "UI/UX design system, CRO funnels, and performance marketing with server-side CAPI tracking.",
    multiplier: 1.2
  }
];

const estimatorScales = [
  { id: "sprint", label: "Focused Sprint (1–2 Disciplines)", weeksAdd: 0 },
  { id: "multi", label: "Multi-Discipline Build (3–5 Disciplines)", weeksAdd: 3 },
  { id: "flagship", label: "Enterprise Transformation (Full Suite)", weeksAdd: 6 }
];

const estimatorAddons = [
  { id: "devops-k8s", label: "Production Kubernetes & GitOps IaC", weeksAdd: 1 },
  { id: "design-system", label: "Master Tokenized Figma Design System", weeksAdd: 1 },
  { id: "capi-growth", label: "Server-Side CAPI & GA4 Attribution", weeksAdd: 0.5 },
  { id: "sre-support", label: "24/7 SRE Incident Response Coverage", weeksAdd: 0.5 }
];

const faqs = [
  {
    question: "Why should we work with a full-spectrum digital partner instead of multiple agencies?",
    answer: "Managing separate agencies for design, frontend development, backend APIs, DevOps, and marketing creates finger-pointing, slow iteration velocity, and broken technical handoffs. HiveRift operates as a unified engineering partner where software architects, designers, cloud engineers, and growth marketers work together from day one for stronger cohesion and faster delivery."
  },
  {
    question: "How do you ensure projects are delivered on time and within budget?",
    answer: "We structure engagements around 2-week agile sprints with concrete, demonstrated deliverables at the end of each sprint. You test real code in staging environments every week, backed by fixed-price milestone agreements that eliminate budget overruns."
  },
  {
    question: "Who owns the code, design files, and cloud infrastructure?",
    answer: "You own 100% of all intellectual property, GitHub repositories, Figma files, Terraform code, and databases from day one. Everything is deployed directly into your own cloud accounts."
  },
  {
    question: "Can you take over and modernize an existing, messy codebase?",
    answer: "Yes. Over 50% of our enterprise engagements involve rescuing fragile legacy systems. We begin with a deep architectural audit, write regression tests, decouple monoliths, and modernize components incrementally with zero operational downtime."
  },
  {
    question: "Do you provide ongoing maintenance and feature development post-launch?",
    answer: "Yes. We offer flexible post-launch SLAs covering 24/7 infrastructure uptime monitoring, proactive security patching, performance optimization, and dedicated monthly sprint hours for continuous feature development."
  }
];

export default function ServicesContent() {
  const [selectedCategory, setSelectedCategory] = useState("All Services");

  const filteredServices = selectedCategory === "All Services"
    ? servicesData
    : servicesData.filter((s) => s.category === selectedCategory);

  return (
    <ServiceDetailShell>
      {/* Hero Section */}
      <ServiceReferenceHero
        badge="Full-Spectrum Enterprise Digital Capabilities"
        breadcrumbLabel="All Services"
        backHref="/"
        backLabel="Home"
        titleLeading="Digital Engineering Services Built for"
        titleHighlight="Velocity, Resilience & Scale"
        description="From sub-second Next.js web applications and 60fps native mobile apps to private fine-tuned AI models and Kubernetes cloud infrastructure, we engineer mission-critical digital systems that scale businesses."
        primaryCtaLabel="Explore Custom Engagement"
        onPrimaryCtaClick={() => {
          const el = document.getElementById("project-brief-form");
          el?.scrollIntoView({ behavior: "smooth" });
        }}
        secondaryCtaLabel="Schedule Architecture Consultation"
        onSecondaryCtaClick={() => openEnquiryModal("Services Consultation")}
        trustBadges={[
          "9 Integrated Engineering Disciplines",
          "Sub-Second Performance Standard",
          "100% Intellectual Property Ownership",
        ]}
        metrics={[
          { val: "9", label: "Core Disciplines" },
          { val: "150+", label: "Clients Served" },
          { val: "500+", label: "Projects Delivered" },
          { val: "100%", label: "IP & Code Ownership" },
        ]}
        showcase={<ServicesHeroShowcase />}
      />

      {/* Services Catalog with Category Filters */}
      <section className="hr-srv-section-white border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-12" data-srv-reveal="">
            <div className="hr-srv-kicker-light">
              <Layers size={13} />
              <span>Engineering Disciplines</span>
            </div>

            <h2 className="hr-srv-h2 text-slate-950">
              Comprehensive Technology Capabilities for{" "}
              <span className="hr-srv-h2-cobalt">
                Modern Digital Enterprises
              </span>
            </h2>

            <p className="hr-srv-lead mt-4 text-slate-600 leading-relaxed">
              Filter by capability or explore our dedicated service centers to see detailed architectural specifications and case studies.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-14" data-srv-reveal="">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#07090f] text-white shadow-md shadow-black/10"
                    : "bg-[#f6f7fa] text-[#475569] border border-black/10 hover:border-[#3452ff]/40 hover:text-[#07090f]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7" data-srv-stagger="">
            {filteredServices.map((service, idx) => (
              <div
                key={service.id}
                data-srv-card=""
                className="hr-srv-card p-7 sm:p-8 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="hr-srv-icon-box !w-13 !h-13 group-hover:bg-[#3452ff] group-hover:text-white group-hover:border-[#3452ff] transition-colors duration-300">
                      <service.icon size={24} />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-[#475569] bg-[#f6f7fa] border border-black/10 px-2.5 py-1 rounded-md">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-950 mb-3 group-hover:text-[#3452ff] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                    {service.shortDescription}
                  </p>

                  {/* Tech Stack Chips */}
                  <div className="mb-6">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-2.5">
                      Core Stack
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {service.techStack.map((tech, tIdx) => (
                        <TechLogoPill key={tIdx} label={tech} variant="cool" />
                      ))}
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div className="space-y-2.5 mb-6 pt-4 border-t border-black/10">
                    {service.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                        <CheckCircle2 size={14} className="text-[#3452ff] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-black/10 flex items-center justify-between">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#3452ff] hover:text-[#2440eb] group-hover:translate-x-1 transition-transform"
                  >
                    <span>View Dedicated Architecture</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Product Motion Band */}
      <ServiceProductVideoBand
        eyebrow="Integrated Delivery"
        heading="Design, code, cloud, and growth built as one system"
        description="Instead of splitting design, backend engineering, DevOps, and SEO across disconnected vendors, one dedicated HiveRift team ships every layer with full source-code ownership."
        videoSrc="/ref-home/hiverift/hr-bento-responsive.mp4"
        posterSrc="/case-studies/image_13.webp"
        highlights={[
          "Unified Next.js, ERP, mobile & cloud engineering",
          "Weekly staging previews with milestone sign-off",
          "Deployed directly into your own cloud accounts",
          "100% GitHub repository & IP handover at launch",
        ]}
      />

      {/* Editorial Bento: Why One Engineering Partner */}
      <section className="hr-srv-section-cool">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="max-w-3xl mb-12" data-srv-reveal="">
            <div className="hr-srv-kicker-light">
              <span>Partnership Standard</span>
            </div>
            <h2 className="hr-srv-h2 text-slate-950">
              Why Businesses Choose{" "}
              <span className="hr-srv-h2-cobalt">HiveRift Unified Engineering</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-srv-stagger="">
            {comparisons.map((item, idx) => {
              const cardTheme =
                idx === 1
                  ? "bg-[#3452ff] text-white"
                  : idx === 2
                    ? "bg-[#ffc444] text-black"
                    : idx === 3
                      ? "bg-[#07090f] text-white"
                      : "bg-white text-slate-950 border border-black/8";
              const mutedText =
                idx === 1
                  ? "text-white/80"
                  : idx === 2
                    ? "text-black/75"
                    : idx === 3
                      ? "text-white/75"
                      : "text-slate-600";
              const pillTheme =
                idx === 1
                  ? "bg-white/15 text-white"
                  : idx === 2
                    ? "bg-black/10 text-black"
                    : idx === 3
                      ? "bg-white/10 text-white/90"
                      : "bg-[#f0f2f6] text-[#3452ff]";
              return (
                <div
                  key={item.title}
                  data-srv-card=""
                  className={`rounded-[22px] p-8 sm:p-10 flex flex-col justify-between gap-6 ${cardTheme}`}
                >
                  <div>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.1em] mb-4 ${pillTheme}`}
                    >
                      {item.hiverift.score}
                    </span>
                    <h3 className="text-2xl font-medium tracking-[-0.025em] leading-snug mb-3">
                      {item.title}
                    </h3>
                    <p className={`text-[15px] leading-relaxed m-0 ${mutedText}`}>
                      {item.hiverift.desc}
                    </p>
                  </div>
                  <p className={`text-xs font-medium pt-4 border-t border-current/15 m-0 ${mutedText}`}>
                    Replaces: {item.legacy.score} ({item.legacy.status})
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Execution Roadmap */}
      <ServiceProcessTimeline
        badgeText="Enterprise Delivery Lifecycle"
        heading="From Technical Discovery to"
        highlightHeading="Global Production Cutover"
        subheading="Our structured 6-phase engineering lifecycle ensures transparent sprint demos, continuous automated QA, and smooth production launches."
        steps={processSteps}
      />

      {/* Project Brief Form */}
      <ServiceProjectBriefForm
        serviceTitle="Enterprise Digital Engineering"
        projectTypes={[
          "Custom Web & Software Development",
          "eCommerce Solutions & Shopify Plus",
          "Mobile App Development (iOS & Android)",
          "AI, Machine Learning & Data Annotation",
          "Cloud Architecture & DevOps Automation",
          "Full-Spectrum Digital Transformation"
        ]}
        defaultProjectType="Custom Web & Software Development"
      />

      {/* FAQs */}
      <ServiceFaqAccordion
        badgeText="Enterprise FAQs"
        heading="Frequently Answered Questions"
        highlightHeading="on Full-Spectrum Digital Engineering"
        subheading="Authoritative clarity on agency coordination, IP ownership, legacy code refactoring, and post-launch SLAs."
        faqs={faqs}
      />
    </ServiceDetailShell>
  );
}
