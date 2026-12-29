"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  HeartPulse,
  Home,
  Layers,
  Landmark,
  Factory,
  Plane,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  TrendingUp,
  UtensilsCrossed,
  Calendar,
  Briefcase,
  Smartphone,
} from "lucide-react";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { openEnquiryModal } from "@/app/components/EnquiryModal";

interface AboutContentProps {
  yearsOfExperience: number;
}

const SUPPORTING_PRINCIPLES = [
  "Practical Innovation",
  "Engineering Excellence",
  "Long-Term Partnerships",
  "Measurable Business Value",
] as const;

const SERVICE_CATEGORIES = [
  {
    number: "01",
    title: "Software & Enterprise Solutions",
    description:
      "Custom Software Development, CRM, ERP, business applications, workflow management and enterprise integrations.",
    image: "/pages/about/about-service-software.webp",
    alt: "Abstract 3D interconnected enterprise software architecture modules in deep navy and electric blue",
    href: "/services/software-development",
    linkLabel: "Explore Software Development",
  },
  {
    number: "02",
    title: "Web & Mobile Development",
    description:
      "Modern websites, web applications, mobile applications, responsive interfaces and scalable digital platforms.",
    image: "/pages/about/about-service-web-mobile.webp",
    alt: "Abstract 3D responsive desktop, tablet and mobile interface planes in deep navy and violet lighting",
    href: "/services/web-development",
    linkLabel: "Explore Web Development",
    secondaryHref: "/services/mobile-development",
    secondaryLabel: "Mobile Apps",
  },
  {
    number: "03",
    title: "AI & Business Automation",
    description:
      "AI-powered applications, machine learning integrations, intelligent workflows, process automation and business productivity solutions.",
    image: "/pages/about/about-service-ai-automation.webp",
    alt: "Abstract 3D crystalline neural core connected to automated digital workflow nodes",
    href: "/services/ai-ml",
    linkLabel: "Explore AI & ML Solutions",
    secondaryHref: "/services/data-annotation",
    secondaryLabel: "Data Annotation",
  },
  {
    number: "04",
    title: "eCommerce & Digital Commerce",
    description:
      "eCommerce website development, Shopify, WooCommerce, custom storefronts, integrations and commerce optimization.",
    image: "/pages/about/about-service-ecommerce.webp",
    alt: "Abstract 3D digital commerce storefront ecosystem with illuminated transaction pathways",
    href: "/services/ecommerce",
    linkLabel: "Explore eCommerce Development",
  },
  {
    number: "05",
    title: "UI/UX & Digital Experience",
    description:
      "User research, interface design, UX strategy, product design, prototypes and conversion-focused digital experiences.",
    image: "/pages/about/about-service-ui-ux.webp",
    alt: "Abstract 3D layered design system wireframes and geometric interface components",
    href: "/services/ui-ux",
    linkLabel: "Explore UI/UX Design",
  },
  {
    number: "06",
    title: "SEO & Digital Growth",
    description:
      "Search engine optimization, technical SEO, content strategy, digital marketing, paid advertising and performance campaigns.",
    image: "/pages/about/about-service-seo-growth.webp",
    alt: "Abstract 3D ascending search analytics bars and digital discovery trajectory",
    href: "/services/digital-marketing",
    linkLabel: "Explore Digital Marketing",
  },
] as const;

const WHY_HIVERIFT = [
  {
    index: "01",
    title: "Business-First Thinking",
    description:
      "We begin by understanding your goals, challenges and operational requirements before defining the right solution.",
  },
  {
    index: "02",
    title: "Engineering Quality",
    description:
      "We prioritize maintainable architecture, structured development practices, testing and dependable implementation.",
  },
  {
    index: "03",
    title: "Transparent Collaboration",
    description:
      "We value clear communication, defined deliverables, realistic timelines and visibility throughout the project lifecycle.",
  },
  {
    index: "04",
    title: "Scalable Solutions",
    description:
      "We build with future requirements in mind, allowing digital products and systems to evolve as your organization grows.",
  },
  {
    index: "05",
    title: "Integrated Expertise",
    description:
      "Our combined capabilities across software, design, automation and digital marketing help businesses work with a connected technology partner.",
  },
  {
    index: "06",
    title: "Long-Term Partnership",
    description:
      "We aim to support our clients beyond initial delivery through ongoing improvements, maintenance and digital growth initiatives.",
  },
] as const;

const DEVELOPMENT_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "Understand your business, objectives, target audience, existing systems and project requirements.",
  },
  {
    step: "02",
    title: "Strategize",
    description:
      "Define scope, technical architecture, project priorities, delivery milestones and success criteria.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "Create user journeys, interfaces, prototypes and digital experiences around user needs.",
  },
  {
    step: "04",
    title: "Develop",
    description:
      "Build, integrate and configure the solution using suitable technologies and development practices.",
  },
  {
    step: "05",
    title: "Test & Validate",
    description:
      "Perform functional testing, responsive checks, security reviews and performance validation.",
  },
  {
    step: "06",
    title: "Launch & Improve",
    description:
      "Deploy the solution, monitor its performance and support ongoing improvements.",
  },
] as const;

const JOURNEY_TIMELINE = [
  {
    year: "2020",
    title: "The Beginning",
    description:
      "HiveRift was established with a focus on delivering web development and digital technology solutions for businesses.",
  },
  {
    year: "2021",
    title: "Expanding Digital Capabilities",
    description:
      "Continued developing expertise in website development, eCommerce and custom digital solutions.",
  },
  {
    year: "2022",
    title: "Software & Business Systems",
    description:
      "Expanded the focus towards custom applications, integrations and business-focused software solutions.",
  },
  {
    year: "2023",
    title: "Digital Experience & Growth",
    description:
      "Strengthened capabilities across user experience, online visibility, SEO and digital marketing.",
  },
  {
    year: "2024",
    title: "Modern Application Technologies",
    description:
      "Built capabilities around modern web frameworks, application architecture and technology integrations.",
  },
  {
    year: "2025",
    title: "Automation & Connected Systems",
    description:
      "Expanded focus on workflow automation, CRM/ERP integrations, cloud technologies and connected business operations.",
  },
  {
    year: "2026",
    title: "Integrated Digital Engineering",
    description:
      "Bringing software development, AI-enabled automation, eCommerce, infrastructure and digital growth capabilities together.",
  },
] as const;

const TECH_ECOSYSTEM = [
  {
    category: "Frontend",
    icon: Globe,
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    category: "Backend",
    icon: Code2,
    items: ["Node.js", "NestJS", "PHP", "Laravel"],
  },
  {
    category: "Database & Data",
    icon: Database,
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    category: "Mobile",
    icon: Smartphone,
    items: ["Flutter", "React Native"],
  },
  {
    category: "Cloud & Infrastructure",
    icon: Cloud,
    items: ["AWS", "Linux", "Cloudflare", "Docker", "CI/CD"],
    href: "/services/cloud-devops",
  },
  {
    category: "Commerce & CMS",
    icon: ShoppingBag,
    items: ["WordPress", "Shopify", "WooCommerce"],
    href: "/services/ecommerce",
  },
  {
    category: "AI & Automation",
    icon: Cpu,
    items: [
      "OpenAI integrations",
      "LLM-powered applications",
      "Workflow automation",
      "n8n",
    ],
    href: "/services/ai-ml",
  },
] as const;

const INDUSTRIES_SERVED = [
  { name: "eCommerce & Retail", icon: Store, href: "/services/ecommerce" },
  { name: "Healthcare & Wellness", icon: HeartPulse, href: "/industries/healthcare" },
  { name: "Education & Training", icon: GraduationCap, href: "/industries" },
  { name: "Travel & Hospitality", icon: Plane, href: "/industries" },
  { name: "Real Estate", icon: Building2, href: "/industries/real-estate" },
  { name: "Finance & Professional Services", icon: Landmark, href: "/industries/finance" },
  { name: "Manufacturing & Distribution", icon: Factory, href: "/industries" },
  { name: "IT & Technology", icon: Layers, href: "/industries" },
  { name: "Food & Lifestyle", icon: UtensilsCrossed, href: "/industries" },
  { name: "Events & Entertainment", icon: Calendar, href: "/industries" },
] as const;

const TEAM_DISCIPLINES = [
  {
    title: "Software & Systems Engineering",
    description:
      "Full-stack engineers architecting maintainable web platforms, APIs, custom CRM/ERP software and cloud deployments.",
    icon: Code2,
  },
  {
    title: "Product Design & UX Strategy",
    description:
      "Interface designers focused on clarity, usability, responsive layouts and accessible customer journeys.",
    icon: Compass,
  },
  {
    title: "AI, Data & Workflow Automation",
    description:
      "Specialists connecting business tools, structured datasets and practical automation workflows.",
    icon: Sparkles,
  },
  {
    title: "Digital Growth & Search Strategy",
    description:
      "Search and performance specialists aligning technical visibility with measurable business enquiries.",
    icon: TrendingUp,
  },
] as const;

const COMMITMENTS = [
  {
    title: "Clear Project Communication",
    description:
      "Structured updates, defined milestones and open visibility from initial scoping through launch.",
  },
  {
    title: "Responsible Development Practices",
    description:
      "Clean, documented, maintainable codebases engineered around your operational needs.",
  },
  {
    title: "Structured Quality Assurance",
    description:
      "Functional testing, responsive validation, performance checks and security reviews before release.",
  },
  {
    title: "Long-Term Technical Support",
    description:
      "Ongoing maintenance, iterative improvements and dependable technical partnership post-launch.",
  },
] as const;

export default function AboutContent({ yearsOfExperience }: AboutContentProps) {
  const highlights = [
    {
      value: "500+",
      label: "Projects Delivered",
      detail: "Websites, custom software, eCommerce and digital platforms",
    },
    {
      value: "150+",
      label: "Clients Served",
      detail: "Startups, growing businesses and established organizations",
    },
    {
      value: `${yearsOfExperience}+`,
      label: "Years of Experience",
      detail: "Established in 2020 — building practical digital solutions",
    },
    {
      value: "10+",
      label: "Industries Served",
      detail: "Tailored engineering across diverse business environments",
    },
  ];

  return (
    <ServiceDetailShell>
      {/* SECTION 01 — HERO */}
      <section className="relative overflow-hidden bg-[#07090f] text-white pt-20 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 border-b border-white/10">
        {/* Restrained ambient lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full opacity-25 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #3452ff 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-44 right-0 w-[460px] h-[460px] rounded-full opacity-20 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)",
          }}
        />

        <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            data-srv-hero-fade=""
            className="mb-5 sm:mb-7 flex items-center gap-2 text-xs font-medium !text-slate-300"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 !text-slate-300 hover:!text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3452ff] rounded"
            >
              <Home size={13} aria-hidden="true" />
              <span>Home</span>
            </Link>
            <ChevronRight size={13} aria-hidden="true" className="text-slate-500" />
            <span className="!text-white" aria-current="page">
              About
            </span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <div
                data-srv-hero-fade=""
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] !text-[#8fa6ff]"
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#3452ff]" />
                About HiveRift Softwares
              </div>

              <h1
                data-srv-hero-fade=""
                className="text-[28px] sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.025em] leading-[1.14] !text-white"
              >
                Building Digital Experiences, Intelligent Software &amp; Scalable
                Business Solutions
              </h1>

              <div
                data-srv-hero-fade=""
                className="space-y-3 sm:space-y-4 text-[15px] sm:text-[17px] leading-[1.65] max-w-2xl"
              >
                <p className="!text-slate-200">
                  HiveRift Softwares Pvt. Ltd. is a technology and digital growth
                  company helping businesses transform ideas into powerful
                  digital products and measurable business outcomes.
                </p>
                <p className="!text-slate-300">
                  From custom software and web applications to AI-powered
                  automation, eCommerce, cloud infrastructure and digital
                  marketing, we combine engineering expertise with
                  business-focused execution to help organizations build,
                  innovate and grow.
                </p>
              </div>

              <div
                data-srv-hero-fade=""
                className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1 sm:pt-2"
              >
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryModal("About Page — Discuss Your Project")
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#3452ff] px-6 py-3.5 text-sm font-semibold !text-white shadow-[0_14px_34px_-12px_rgba(52,82,255,0.65)] hover:bg-[#2743e8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                >
                  <span>Let&apos;s Discuss Your Project</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <Link
                  href="/case-studies"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold !text-white hover:bg-white/[0.12] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3452ff]"
                >
                  <span>Explore Our Work</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <div
                data-srv-hero-fade=""
                className="pt-3.5 border-t border-white/10 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-medium tracking-[0.04em] !text-slate-300"
              >
                <span>Technology</span>
                <span aria-hidden="true" className="text-slate-500">&bull;</span>
                <span>Engineering</span>
                <span aria-hidden="true" className="text-slate-500">&bull;</span>
                <span>Innovation</span>
                <span aria-hidden="true" className="text-slate-500">&bull;</span>
                <span>Digital Growth</span>
              </div>
            </div>

            <div className="lg:col-span-6" data-srv-showcase="">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b101d] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.75)]">
                <Image
                  src="/pages/about/about-hero.webp"
                  alt="Interconnected 3D architectural software systems, layered glass interfaces and cloud infrastructure representing HiveRift Softwares"
                  width={1600}
                  height={900}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="block w-full aspect-[16/9] object-cover"
                />
                <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#0b101d]/95 px-5 py-3.5 text-xs text-slate-300">
                  <span className="font-medium text-white">
                    HiveRift Softwares Pvt. Ltd.
                  </span>
                  <span className="font-mono text-slate-400">Est. 2020</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — COMPANY OVERVIEW */}
      <section className="bg-white py-16 sm:py-24 border-b border-slate-200/80">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-4" data-srv-reveal="">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3452ff]">
                Who We Are
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-[-0.02em] leading-[1.18] text-[#07090f]">
                Technology That Turns Business Ideas Into Real-World Solutions
              </h2>
              <div className="pt-2">
                <div className="h-1 w-14 rounded-full bg-[#3452ff]" />
              </div>
            </div>

            <div
              className="lg:col-span-7 space-y-5 text-base leading-[1.75] text-slate-600"
              data-srv-reveal=""
            >
              <p className="text-[#0f172a] font-medium text-[17px] leading-[1.7]">
                HiveRift Softwares Pvt. Ltd. is a technology company focused on
                designing, developing and delivering digital solutions that
                address real business challenges.
              </p>
              <p>
                Established in 2020, HiveRift brings together software
                engineering, digital strategy, creative problem-solving and
                performance-focused execution under one integrated approach.
              </p>
              <p>
                We work across the digital product lifecycle — from
                understanding business requirements and planning the right
                technology architecture to designing user experiences,
                developing applications, integrating systems and supporting
                ongoing digital growth.
              </p>
              <p>
                Our work spans startups, growing businesses and established
                organizations looking to improve operations, strengthen their
                digital presence, modernize existing systems and create new
                opportunities through technology.
              </p>
              <p className="border-l-2 border-[#3452ff] pl-5 text-[#0f172a] font-medium">
                At HiveRift, we believe successful digital transformation
                requires more than delivering software. It requires
                understanding the business behind the technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — COMPANY HIGHLIGHTS */}
      <section className="bg-[#f4f6fa] py-16 sm:py-20 border-b border-slate-200/80">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl mb-12" data-srv-reveal="">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3452ff] mb-2.5">
              Company Highlights
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#07090f]">
              Our Focus, Capabilities &amp; Experience
            </h2>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
            data-srv-stagger=""
          >
            {highlights.map((item) => (
              <div
                key={item.label}
                data-srv-card=""
                className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-[0_8px_24px_-16px_rgba(7,9,15,0.12)] flex flex-col justify-between"
              >
                <div>
                  <div className="text-4xl sm:text-[42px] font-bold tracking-[-0.03em] text-[#07090f]">
                    {item.value}
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold text-[#3452ff]">
                    {item.label}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — OUR STORY */}
      <section className="bg-white py-16 sm:py-24 border-b border-slate-200/80">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5" data-srv-reveal="">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3452ff]">
                Our Story
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.02em] leading-[1.2] text-[#07090f]">
                Built Around a Simple Belief: Technology Should Create Business
                Value
              </h2>

              <div className="space-y-4 text-base leading-[1.75] text-slate-600">
                <p>
                  HiveRift was established in 2020 with a clear objective: make
                  reliable technology and practical digital solutions more
                  accessible to businesses.
                </p>
                <p>
                  We recognized that organizations often face disconnected
                  technology systems, complicated development processes, limited
                  digital visibility and solutions that fail to support their
                  actual business objectives.
                </p>
                <p>We set out to approach these challenges differently.</p>
                <p>
                  Our focus is on understanding requirements before recommending
                  technology, building solutions around practical business needs
                  and creating digital experiences that can evolve as
                  organizations grow.
                </p>
                <p>
                  Over time, our service approach has expanded across software
                  development, web technologies, eCommerce, mobile applications,
                  automation, cloud infrastructure and digital marketing.
                </p>
                <p>
                  Today, HiveRift brings these capabilities together to help
                  businesses move from ideas and operational challenges to
                  practical, scalable digital solutions.
                </p>
              </div>

              <blockquote className="rounded-2xl border border-slate-200 bg-[#f4f6fa] p-6 text-base font-medium leading-relaxed text-[#07090f]">
                &ldquo;We don&apos;t believe in technology for technology&apos;s
                sake. We believe in building things that make a meaningful
                difference.&rdquo;
              </blockquote>
            </div>

            <div className="lg:col-span-6" data-srv-img-clip="">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#07090f] shadow-[0_24px_60px_-24px_rgba(7,9,15,0.28)]">
                <Image
                  src="/pages/about/about-story.webp"
                  alt="Modern software engineering studio environment representing HiveRift Softwares technical mindset"
                  width={1600}
                  height={900}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="block w-full aspect-[16/9] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — OUR MISSION AND VISION */}
      <section className="bg-[#07090f] text-white py-16 sm:py-24 border-b border-white/10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12">
            <div className="lg:col-span-5 space-y-4" data-srv-reveal="">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] !text-[#8fa6ff]">
                Our Purpose
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-[-0.02em] leading-[1.18] !text-white">
                Driven by Purpose. Built for Progress.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed !text-slate-200">
                Every engineering engagement, design decision and digital growth
                program is anchored in practical value and long-term
                reliability.
              </p>
            </div>

            <div className="lg:col-span-7" data-srv-img-clip="">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b101d]">
                <Image
                  src="/pages/about/about-mission-vision.webp"
                  alt="Luminous architectural bridge connecting fragmented digital systems into an integrated intelligent technology ecosystem"
                  width={1600}
                  height={900}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="block w-full aspect-[16/9] object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-10" data-srv-stagger="">
            <div
              data-srv-card=""
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 sm:p-9"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] !text-[#8fa6ff] mb-3">
                Mission
              </p>
              <h3 className="text-xl font-semibold !text-white mb-3">
                Practical, Dependable Technology for Businesses
              </h3>
              <p className="text-base leading-relaxed !text-slate-200">
                Make technology useful, accessible and impactful for businesses
                through dependable software engineering, thoughtful digital
                experiences and practical innovation.
              </p>
            </div>

            <div
              data-srv-card=""
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 sm:p-9"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] !text-[#c4b5fd] mb-3">
                Vision
              </p>
              <h3 className="text-xl font-semibold !text-white mb-3">
                A Trusted Partner in Digital Competitiveness
              </h3>
              <p className="text-base leading-relaxed !text-slate-200">
                Build a trusted technology and digital growth company recognized
                for helping organizations innovate, operate more efficiently and
                compete confidently in an increasingly digital world.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SUPPORTING_PRINCIPLES.map((principle) => (
              <div
                key={principle}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4"
              >
                <CheckCircle2
                  size={18}
                  aria-hidden="true"
                  className="text-[#3452ff] shrink-0"
                />
                <span className="text-sm font-medium text-slate-100">
                  {principle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — WHAT WE DO */}
      <section className="bg-white py-16 sm:py-24 border-b border-slate-200/80">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3" data-srv-reveal="">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3452ff]">
                Our Expertise
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-[-0.02em] leading-[1.18] text-[#07090f]">
                Connected Digital Capabilities. One Technology Partner.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                From your first digital product to complex business systems and
                ongoing digital growth, HiveRift offers a connected range of
                services designed to support your organization&apos;s evolving
                needs.
              </p>
            </div>

            <div data-srv-reveal="">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#07090f] hover:border-[#3452ff] hover:text-[#3452ff] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3452ff]"
              >
                <span>Explore All Our Services</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-srv-stagger=""
          >
            {SERVICE_CATEGORIES.map((service) => (
              <article
                key={service.number}
                data-srv-card=""
                className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_28px_-18px_rgba(7,9,15,0.16)] flex flex-col justify-between transition-colors hover:border-[#3452ff]/50"
              >
                <div>
                  <div className="relative overflow-hidden bg-[#07090f]">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      width={1600}
                      height={900}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="block w-full aspect-[16/9] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <span className="font-mono text-xs font-semibold text-[#3452ff]">
                      {service.number}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-[#07090f] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-0 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 mt-auto">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#3452ff] hover:text-[#1d35d8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3452ff] rounded"
                  >
                    <span>{service.linkLabel}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  {"secondaryHref" in service && service.secondaryHref && (
                    <Link
                      href={service.secondaryHref}
                      className="inline-flex items-center gap-1 pt-4 text-xs font-medium text-slate-500 hover:text-[#07090f] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3452ff] rounded"
                    >
                      <span>{service.secondaryLabel}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — WHY HIVERIFT */}
      <section className="bg-[#f4f6fa] py-16 sm:py-24 border-b border-slate-200/80">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl mb-14 space-y-3" data-srv-reveal="">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3452ff]">
              The HiveRift Approach
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-[-0.02em] leading-[1.18] text-[#07090f]">
              A Better Way to Build, Manage and Grow Digital Solutions
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              We combine technical expertise, structured execution and
              transparent collaboration to create solutions that serve both
              immediate requirements and long-term business objectives.
            </p>
          </div>

          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-srv-stagger=""
          >
            {WHY_HIVERIFT.map((item) => (
              <div
                key={item.index}
                data-srv-card=""
                className="rounded-2xl border border-slate-200/90 bg-white p-7 sm:p-8"
              >
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
                  <span className="font-mono text-xs font-semibold text-[#3452ff]">
                    {item.index}
                  </span>
                  <ShieldCheck
                    size={18}
                    aria-hidden="true"
                    className="text-slate-400"
                  />
                </div>
                <h3 className="text-lg font-semibold text-[#07090f] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 — OUR DEVELOPMENT APPROACH */}
      <section className="bg-[#07090f] text-white py-16 sm:py-24 border-b border-white/10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
            <div className="lg:col-span-5 space-y-4" data-srv-reveal="">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] !text-[#8fa6ff]">
                How We Work
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-[-0.02em] leading-[1.18] !text-white">
                From Business Challenge to Digital Solution
              </h2>
              <p className="text-sm sm:text-base leading-relaxed !text-slate-200">
                A structured, six-stage delivery lifecycle designed to reduce
                ambiguity, maintain engineering quality and keep every milestone
                aligned with business outcomes.
              </p>
            </div>

            <div className="lg:col-span-7" data-srv-img-clip="">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b101d]">
                <Image
                  src="/pages/about/about-approach.webp"
                  alt="Six sequential 3D geometric stages illustrating discovery, strategy, design, development, testing and launch"
                  width={1600}
                  height={900}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="block w-full aspect-[16/9] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Horizontal process timeline on desktop, vertical timeline on mobile */}
          <div className="relative" data-srv-stagger="">
            {/* Desktop horizontal connector line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-8 right-8 h-px bg-gradient-to-r from-[#3452ff]/60 via-[#7c3aed]/50 to-[#22d3ee]/60"
            />
            {/* Mobile vertical connector line */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute top-6 bottom-6 left-5 w-px bg-gradient-to-b from-[#3452ff]/70 via-[#7c3aed]/50 to-[#22d3ee]/60"
            />

            <ol className="grid grid-cols-1 lg:grid-cols-6 gap-6">
              {DEVELOPMENT_STEPS.map((item) => (
                <li
                  key={item.step}
                  data-srv-card=""
                  className="relative pl-14 lg:pl-0 lg:pt-14"
                >
                  <div className="absolute left-0 top-1 lg:top-0 lg:left-0 flex h-10 w-10 items-center justify-center rounded-full border border-[#3452ff]/60 bg-[#0b101d] font-mono text-xs font-semibold text-[#7c96ff] shadow-[0_0_0_4px_#07090f]">
                    {item.step}
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 h-full">
                    <h3 className="text-base font-semibold !text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed !text-slate-200">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 09 — OUR JOURNEY */}
      <section className="bg-white py-16 sm:py-24 border-b border-slate-200/80">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl mb-14 space-y-3" data-srv-reveal="">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3452ff]">
              Our Evolution
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-[-0.02em] leading-[1.18] text-[#07090f]">
              Growing Through Technology, Experience and Innovation
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Since our establishment in 2020, our journey has been shaped by
              evolving business needs, technology and our commitment to
              delivering practical digital solutions.
            </p>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
            data-srv-stagger=""
          >
            {JOURNEY_TIMELINE.map((milestone) => (
              <div
                key={milestone.year}
                data-srv-card=""
                className="rounded-2xl border border-slate-200/90 bg-[#f8f9fc] p-6 sm:p-7 flex flex-col"
              >
                <div className="font-mono text-2xl font-bold text-[#3452ff] tracking-tight mb-2">
                  {milestone.year}
                </div>
                <h3 className="text-base font-semibold text-[#07090f] mb-2">
                  {milestone.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — TECHNOLOGY & ENGINEERING */}
      <section className="bg-[#f4f6fa] py-16 sm:py-24 border-b border-slate-200/80">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6" data-srv-reveal="">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3452ff]">
                  Our Technology Foundation
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.02em] leading-[1.18] text-[#07090f]">
                  Choosing the Right Technology for Every Business Challenge
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  We work with modern development technologies and
                  infrastructure to create digital solutions suited to different
                  business requirements.
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#07090f]">
                <Image
                  src="/pages/about/about-tech-ecosystem.webp"
                  alt="Layered abstract illustration representing frontend, backend, database, cloud, mobile and AI technology systems"
                  width={1600}
                  height={900}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="block w-full aspect-[16/9] object-cover"
                />
              </div>
            </div>

            <div
              className="lg:col-span-7 grid sm:grid-cols-2 gap-4"
              data-srv-stagger=""
            >
              {TECH_ECOSYSTEM.map((group) => {
                const Icon = group.icon;
                return (
                  <div
                    key={group.category}
                    data-srv-card=""
                    className="rounded-2xl border border-slate-200/90 bg-white p-6"
                  >
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3452ff]/10 text-[#3452ff]">
                          <Icon size={18} aria-hidden="true" />
                        </div>
                        <h3 className="text-base font-semibold text-[#07090f]">
                          {group.category}
                        </h3>
                      </div>
                      {"href" in group && group.href && (
                        <Link
                          href={group.href}
                          aria-label={`Explore ${group.category} services`}
                          className="text-slate-400 hover:text-[#3452ff] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3452ff] rounded"
                        >
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-lg border border-slate-200 bg-[#f8f9fc] px-3 py-1.5 text-xs font-medium text-slate-700"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 — INDUSTRIES WE SERVE */}
      <section className="bg-white py-16 sm:py-24 border-b border-slate-200/80">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl space-y-3" data-srv-reveal="">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3452ff]">
                Industry Experience
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-[-0.02em] leading-[1.18] text-[#07090f]">
                Technology Solutions Across Diverse Business Environments
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Different industries have different operational challenges,
                customer expectations and technology requirements. We focus on
                understanding these differences and building solutions that
                align with the way each business operates.
              </p>
            </div>
            <div data-srv-reveal="">
              <Link
                href="/industries"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#3452ff] hover:text-[#1d35d8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3452ff] rounded"
              >
                <span>Explore Industry Solutions</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4"
            data-srv-stagger=""
          >
            {INDUSTRIES_SERVED.map((industry) => {
              const Icon = industry.icon;
              return (
                <Link
                  key={industry.name}
                  href={industry.href}
                  data-srv-card=""
                  className="group rounded-2xl border border-slate-200/90 bg-[#f8f9fc] p-5 hover:border-[#3452ff]/50 hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3452ff]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-[#3452ff] mb-4 group-hover:bg-[#3452ff] group-hover:text-white group-hover:border-[#3452ff] transition-colors">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#07090f] leading-snug">
                    {industry.name}
                  </h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 12 — LEADERSHIP & TEAM */}
      <section className="bg-[#f4f6fa] py-16 sm:py-24 border-b border-slate-200/80">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4" data-srv-reveal="">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3452ff]">
                People Behind HiveRift
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.02em] leading-[1.18] text-[#07090f]">
                People, Expertise and a Shared Commitment to Quality
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Technology is built by people who understand problems,
                collaborate effectively and take responsibility for their work.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                At HiveRift, we bring together technical development, design,
                business strategy and digital growth capabilities to deliver
                solutions that address real organizational requirements.
              </p>
            </div>

            <div
              className="lg:col-span-7 grid sm:grid-cols-2 gap-5"
              data-srv-stagger=""
            >
              {TEAM_DISCIPLINES.map((discipline) => {
                const Icon = discipline.icon;
                return (
                  <div
                    key={discipline.title}
                    data-srv-card=""
                    className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3452ff]/10 text-[#3452ff] mb-4">
                      <Icon size={19} aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-[#07090f] mb-2">
                      {discipline.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {discipline.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13 — OUR COMMITMENT */}
      <section className="bg-white py-16 sm:py-24 border-b border-slate-200/80">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4" data-srv-reveal="">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3452ff]">
                Our Commitment
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.02em] leading-[1.18] text-[#07090f]">
                Building Trust Through Quality, Transparency and Responsibility
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                We understand that every digital project represents an
                investment of time, resources and business expectations.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Our commitment is to approach each engagement with clear
                communication, responsible development practices, realistic
                project planning and attention to the quality of the final
                solution.
              </p>
              <p className="text-base font-medium leading-relaxed text-[#07090f]">
                We believe trust is built through consistent work, transparent
                collaboration and solutions that deliver practical value.
              </p>
            </div>

            <div
              className="lg:col-span-7 grid sm:grid-cols-2 gap-5"
              data-srv-stagger=""
            >
              {COMMITMENTS.map((item, idx) => (
                <div
                  key={item.title}
                  data-srv-card=""
                  className="rounded-2xl border border-slate-200/90 bg-[#f8f9fc] p-6 sm:p-7"
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="font-mono text-xs font-semibold text-[#3452ff]">
                      0{idx + 1}
                    </span>
                    <Briefcase
                      size={16}
                      aria-hidden="true"
                      className="text-slate-400"
                    />
                  </div>
                  <h3 className="text-base font-semibold text-[#07090f] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14 — FINAL CONVERSION SECTION */}
      <section className="bg-[#07090f] py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0b101d]">
            <Image
              src="/pages/about/about-final-cta.webp"
              alt="Illuminated geometric horizon representing forward digital momentum and scalable technology"
              fill
              sizes="100vw"
              className="object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#07090f]/95 via-[#07090f]/80 to-[#07090f]/60"
            />

            <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 max-w-3xl space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] !text-[#8fa6ff]">
                Let&apos;s Build What&apos;s Next
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-semibold tracking-[-0.02em] leading-[1.15] !text-white">
                Have a Business Challenge or an Idea Worth Building?
              </h2>
              <p className="text-base leading-relaxed !text-slate-200">
                Whether you are planning a new website, developing custom
                software, modernizing business operations, launching an
                eCommerce platform or improving your digital growth, HiveRift is
                ready to understand your requirements and help define the right
                next step.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryModal("About Page Final CTA — Discuss Your Project")
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#3452ff] px-6 py-3.5 text-sm font-semibold !text-white shadow-[0_14px_34px_-12px_rgba(52,82,255,0.65)] hover:bg-[#2743e8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold !text-white hover:bg-white/[0.12] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3452ff]"
                >
                  <span>Contact HiveRift</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <p className="pt-2 text-xs sm:text-sm !text-slate-300">
                Let&apos;s turn your next business challenge into a practical
                digital solution.
              </p>
            </div>
          </div>
        </div>
      </section>
    </ServiceDetailShell>
  );
}
