"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Cpu, Smartphone } from "lucide-react";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { openEnquiryModal } from "@/app/components/EnquiryModal";
import { portfolioProjects } from "@/app/data/portfolioProjects";
import { getPublicCaseStudiesApi } from "@/app/config/auth";
import { getImageUrl } from "@/app/actions/adminActions";
import { trackProjectCtaClick } from "@/app/utils/analytics";

const filterTabs = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Websites & Portals" },
  { id: "ecommerce", label: "eCommerce Storefronts" },
  { id: "software", label: "Custom Software & SaaS" },
];

export default function CaseStudiesPortfolio() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [projectsList, setProjectsList] = useState<any[]>(portfolioProjects);

  // Dynamically load case studies from backend API while keeping static client stories merged
  useEffect(() => {
    async function fetchCaseStudies() {
      try {
        const res = await getPublicCaseStudiesApi();
        if (res.success && Array.isArray(res.data) && res.data.length > 0) {
          const mapped = res.data.map((item) => ({
            id: item.projectId || item._id,
            projectId: item.projectId,
            title: item.title,
            category: item.category,
            categoryLabel: item.categoryLabel || "Web Development",
            description: item.description,
            client: item.client || "Client Partner",
            industry: item.industry || "Technology",
            timeline: item.timeline || "4-6 Weeks",
            services: item.services || [],
            techStack: item.techStack || [],
            challenge: item.challenge || "",
            solution: item.solution || "",
            keyFeatures: item.keyFeatures || [],
            howWeStarted: item.howWeStarted || "",
            humanTouchPoints: item.humanTouchPoints || [],
            image: getImageUrl(item.image) || "/case-studies/image_01.webp",
            projectUrl: item.projectUrl || "https://hiverift.com/",
            isPublished: item.isPublished ?? true,
          }));
          const apiIds = new Set(mapped.map((m) => m.id || m.projectId));
          const missingStatic = portfolioProjects.filter(
            (p) => !apiIds.has(p.id)
          );
          setProjectsList([...missingStatic, ...mapped]);
        }
      } catch {
        // Fall back gracefully to static portfolioProjects
      }
    }

    fetchCaseStudies();
  }, []);

  const featuredStories = useMemo(
    () => portfolioProjects.filter((p) => p.featuredStory),
    []
  );

  // Put GetEthnic as the lead editorial showcase and the remaining 6 in the asymmetric grid
  const leadStory =
    featuredStories.find((s) => s.id === "getethnic") || featuredStories[0];
  const secondaryStories = featuredStories.filter(
    (s) => s.id !== leadStory?.id
  );

  const isHiveRiftOwned = (p: any) =>
    p.projectOwnership === "hiverift-product" ||
    p.id === "hiverift-sales-agent" ||
    p.id === "hiverift-desk";

  const clientProjectsList = useMemo(
    () => projectsList.filter((p) => !isHiveRiftOwned(p)),
    [projectsList]
  );

  const hiveRiftProductsList = useMemo(
    () => projectsList.filter((p) => isHiveRiftOwned(p)),
    [projectsList]
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return clientProjectsList;
    return clientProjectsList.filter((p) => p.category === activeFilter);
  }, [activeFilter, clientProjectsList]);

  const scrollToStories = () => {
    const el = document.getElementById("client-success-stories");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <ServiceDetailShell>
      {/* Editorial Hero Section */}
      <ServiceReferenceHero
        backHref="/"
        backLabel="Home"
        breadcrumbLabel="Case Studies"
        badge="Client Success Stories"
        titleLeading="Different Businesses. Different Challenges."
        titleHighlight="One Technology Partner."
        description="Every business has a different story, audience and ambition. At HiveRift, we bring strategy, design, development and intelligent digital solutions together to create experiences that move businesses forward."
        primaryCtaLabel="Explore Client Stories"
        onPrimaryCtaClick={scrollToStories}
        secondaryCtaLabel="Discuss Your Project"
        onSecondaryCtaClick={() => openEnquiryModal("Project Proposal")}
        metrics={[
          { val: `${projectsList.length}+`, label: "Shipped Projects" },
          { val: "150+", label: "Clients Served" },
          { val: "10+", label: "Industries" },
          { val: "100%", label: "Code Ownership" },
        ]}
        showcase={
          <div className="p-4 sm:p-6 space-y-4 text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3452ff]" />
                <span>Featured Client Stories</span>
              </div>
              <span className="text-[11px] font-mono text-white/60">
                {featuredStories.length} Flagship Stories
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {featuredStories.slice(0, 2).map((project) => (
                <Link
                  key={project.id}
                  href={`/case-studies/${project.id}`}
                  className="group rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#3452ff]/55 overflow-hidden transition-all flex flex-col no-underline"
                >
                  <div className="relative aspect-[16/10] w-full bg-black overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.title} live website case study`}
                      fill
                      sizes="(max-width: 640px) 100vw, 320px"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      unoptimized
                    />
                  </div>
                  <div className="p-3.5 space-y-1">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#93c5fd]">
                      {project.categoryLabel}
                    </div>
                    <div className="text-sm font-semibold text-white group-hover:text-[#93c5fd] transition-colors line-clamp-1">
                      {project.title}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        }
      />

      {/* Editorial 7 Client Success Stories Section */}
      <section
        id="client-success-stories"
        className="hr-srv-section-white border-b border-black/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          <div className="max-w-3xl" data-srv-reveal="">
            <div className="hr-srv-kicker-light">
              <span>Editorial Case Studies</span>
            </div>
            <h2 className="hr-srv-h2 text-slate-950">
              Seven Businesses. Seven Distinct{" "}
              <span className="hr-srv-h2-cobalt">Digital Solutions.</span>
            </h2>
            <p className="hr-srv-lead mt-4 text-slate-600">
              From global custom bridal fashion and children&apos;s festive wear
              to European remote engineering talent, independent accreditation,
              and handcrafted sculptures, explore how HiveRift tailors every
              build to the client&apos;s real business model.
            </p>
          </div>

          {/* Lead Spotlight Story (Full-Width Editorial Split with Desktop + Mobile Preview) */}
          {leadStory && (
            <article
              data-srv-reveal=""
              className="rounded-[26px] bg-[#07090f] text-white overflow-hidden border border-slate-900/15 shadow-[0_28px_72px_-24px_rgba(7,9,15,0.35)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-6 sm:p-10 lg:p-12 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#3452ff] text-white text-[11px] font-semibold uppercase tracking-[0.1em]">
                      Featured Story
                    </span>
                    <span className="text-xs font-medium text-[#93c5fd]">
                      {leadStory.industry}
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-white m-0">
                    {leadStory.title}
                  </h3>
                  {leadStory.storyTheme && (
                    <p className="text-base sm:text-lg font-medium text-white/90 leading-snug m-0">
                      {leadStory.storyTheme}
                    </p>
                  )}
                  <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed m-0">
                    {leadStory.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {leadStory.services.map((srv) => (
                      <span
                        key={srv}
                        className="px-3 py-1 rounded-full bg-white/[0.07] border border-white/12 text-xs text-white/85"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/case-studies/${leadStory.id}`}
                      className="hr-srv-btn-cobalt no-underline"
                    >
                      <span>View Case Study</span>
                      <ArrowRight size={15} />
                    </Link>
                    <a
                      href={leadStory.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white underline decoration-white/35 underline-offset-4 transition-colors"
                    >
                      <span>Visit Live Website</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>

                {/* Desktop + Mobile Live Website Preview */}
                <div className="lg:col-span-7 relative">
                  <Link
                    href={`/case-studies/${leadStory.id}`}
                    className="block group relative rounded-[18px] overflow-hidden border border-white/15 bg-black aspect-[16/10] shadow-2xl"
                  >
                    <img
                      src={leadStory.image}
                      alt={`${leadStory.title} desktop live website preview`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>
                  {leadStory.mobileImage && (
                    <div className="hidden sm:block absolute -bottom-5 right-5 w-[132px] rounded-[18px] overflow-hidden border-[3px] border-[#07090f] shadow-2xl bg-black aspect-[9/17]">
                      <img
                        src={leadStory.mobileImage}
                        alt={`${leadStory.title} mobile responsive view`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  )}
                </div>
              </div>
            </article>
          )}

          {/* Asymmetric Editorial Grid for the Remaining 6 Client Stories */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
            {secondaryStories.map((story, idx) => {
              // Editorial rhythm: Row 1 (7 + 5), Row 2 (5 + 7), Row 3 (6 + 6)
              const colSpan =
                idx === 0 || idx === 3
                  ? "md:col-span-7"
                  : idx === 1 || idx === 2
                    ? "md:col-span-5"
                    : "md:col-span-6";

              return (
                <article
                  key={story.id}
                  className={`${colSpan} group flex flex-col justify-between rounded-[22px] border border-slate-200/90 bg-[#f8f9fc] hover:bg-white hover:border-[#3452ff]/45 overflow-hidden shadow-[0_14px_38px_-24px_rgba(15,23,42,0.18)] hover:shadow-[0_24px_54px_-24px_rgba(15,23,42,0.24)] transition-all duration-300`}
                >
                  <div>
                    <Link
                      href={`/case-studies/${story.id}`}
                      className="block relative aspect-[16/10] w-full bg-[#07090f] overflow-hidden"
                    >
                      <img
                        src={story.image}
                        alt={`${story.title} live website showcase`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                      />
                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#07090f]/85 backdrop-blur-md text-white text-[11px] font-medium border border-white/15">
                          {story.categoryLabel}
                        </span>
                      </div>
                      {story.mobileImage && (
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 text-[#07090f] text-[10.5px] font-semibold shadow-sm">
                          <Smartphone size={11} />
                          <span>Desktop &amp; Mobile</span>
                        </span>
                      )}
                    </Link>

                    <div className="p-6 sm:p-7 space-y-3">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3452ff]">
                        {story.industry}
                      </div>

                      <h3 className="text-2xl font-medium tracking-[-0.025em] text-[#07090f] group-hover:text-[#3452ff] transition-colors m-0">
                        <Link
                          href={`/case-studies/${story.id}`}
                          className="text-inherit no-underline"
                        >
                          {story.title}
                        </Link>
                      </h3>

                      {story.storyTheme && (
                        <p className="text-sm font-medium text-slate-800 leading-snug m-0">
                          {story.storyTheme}
                        </p>
                      )}

                      <p className="text-sm text-slate-600 leading-relaxed m-0">
                        {story.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {story.services.slice(0, 3).map((srv) => (
                          <span
                            key={srv}
                            className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11.5px] font-medium text-slate-700"
                          >
                            {srv}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-slate-200/70 flex items-center justify-between gap-3">
                    <Link
                      href={`/case-studies/${story.id}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#07090f] group-hover:text-[#3452ff] transition-colors no-underline"
                    >
                      <span>View Case Study</span>
                      <ArrowRight
                        size={15}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </Link>

                    <a
                      href={story.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#3452ff] transition-colors no-underline"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete Filterable External Client Portfolio Archive */}
      <section
        id="projects-grid"
        className="hr-srv-section-cool border-b border-black/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-10" data-srv-reveal="">
            <div className="hr-srv-kicker-light">
              <span>External Client Portfolio Archive</span>
            </div>
            <h2 className="hr-srv-h2 text-slate-950">
              Explore All Delivered{" "}
              <span className="hr-srv-h2-cobalt">Client Web, Commerce &amp; Software Builds</span>
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div
            data-srv-reveal=""
            className="flex flex-wrap justify-center gap-2.5 mb-12"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border cursor-pointer ${
                  activeFilter === tab.id
                    ? "bg-[#3452ff] text-white border-[#3452ff] shadow-[0_10px_24px_rgba(52,82,255,0.28)]"
                    : "bg-white text-[#07090f] border-black/8 hover:border-[#3452ff]/40 hover:text-[#3452ff]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id || project.projectId}
                className="group flex flex-col justify-between overflow-hidden rounded-[22px] border border-black/10 hover:border-[#3452ff]/45 bg-white shadow-[0_12px_32px_-20px_rgba(7,9,15,0.18)] hover:shadow-[0_24px_48px_-20px_rgba(7,9,15,0.22)] transition-all duration-300"
              >
                <div>
                  {/* Browser Mockup Frame Header */}
                  <div className="bg-[#07090f] px-4 py-2.5 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-white/25 inline-block" />
                      <span className="w-2 h-2 rounded-full bg-white/25 inline-block" />
                      <span className="w-2 h-2 rounded-full bg-[#3452ff] inline-block" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-300 truncate max-w-[210px]">
                      {project.projectUrl
                        ? project.projectUrl
                            .replace(/^https?:\/\//, "")
                            .replace(/\/$/, "")
                        : `${project.id}.com`}
                    </span>
                    <span className="w-2" />
                  </div>

                  {/* Real Website Image Preview */}
                  <div className="relative aspect-[16/10] w-full bg-[#07090f] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.title} live website case study`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      unoptimized
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (
                          !target.dataset.retriedProd &&
                          target.src.includes("localhost:7001")
                        ) {
                          target.dataset.retriedProd = "1";
                          target.src = target.src.replace(
                            "http://localhost:7001",
                            "https://api.hiverift.com"
                          );
                          return;
                        }
                        if (!target.dataset.fallbackApplied) {
                          target.dataset.fallbackApplied = "1";
                          target.src = "/case-studies/image_01.webp";
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 group-hover:opacity-25 transition-opacity" />

                    {/* Category Label Pill */}
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-mono font-bold text-white bg-[#07090f]/85 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                        {project.categoryLabel}
                      </span>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2">
                      <span className="text-[#3452ff] truncate pr-2">
                        {project.industry}
                      </span>
                      <span className="text-[#475569] font-mono font-semibold shrink-0">
                        {project.timeline}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#07090f] group-hover:text-[#3452ff] transition-colors tracking-tight leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#475569] font-normal line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer Button */}
                <div className="p-6 pt-0 mt-auto">
                  <Link
                    href={`/case-studies/${project.id || project.projectId}`}
                    className="hr-srv-btn-dark w-full text-xs font-mono tracking-wider no-underline"
                  >
                    <span>View Case Study</span>
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Section: HiveRift-Owned Products & Internal Automation Platforms */}
      {hiveRiftProductsList.length > 0 && (
        <section
          id="hiverift-products"
          className="hr-srv-section-white border-b border-black/10"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-3xl mb-10" data-srv-reveal="">
              <div className="hr-srv-kicker-light">
                <span>HiveRift Products &amp; Internal Engineering</span>
              </div>
              <h2 className="hr-srv-h2 text-slate-950">
                Proprietary Platforms &amp;{" "}
                <span className="hr-srv-h2-cobalt">Internal Automation Systems</span>
              </h2>
              <p className="hr-srv-lead mt-3 text-slate-600">
                In addition to external client engagements, HiveRift engineers and
                operates internal SaaS and AI automation platforms. These owned
                products are listed separately from client work for full
                transparency.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-2">
              {hiveRiftProductsList.map((product) => (
                <article
                  key={product.id || product.projectId}
                  className="group flex flex-col justify-between overflow-hidden rounded-[22px] border border-slate-900/15 bg-[#07090f] text-white shadow-[0_20px_48px_-24px_rgba(7,9,15,0.45)]"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full bg-black overflow-hidden border-b border-white/10">
                      <Image
                        src={product.image}
                        alt={`${product.title} HiveRift owned platform`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        unoptimized
                      />
                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white bg-[#3452ff] px-3 py-1 rounded-full shadow-sm">
                          <Cpu size={11} />
                          <span>HiveRift Owned Product</span>
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 space-y-2.5">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">
                        {product.categoryLabel}
                      </div>
                      <h3 className="text-2xl font-medium tracking-[-0.02em] text-white m-0">
                        {product.title}
                      </h3>
                      <p className="text-sm text-white/75 leading-relaxed m-0">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-white/10 flex items-center justify-between">
                    <Link
                      href={`/case-studies/${product.id || product.projectId}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#93c5fd] transition-colors no-underline"
                    >
                      <span>Explore Product Architecture</span>
                      <ArrowRight size={15} />
                    </Link>
                    <span className="text-[11px] font-mono text-white/50">
                      Internal / Owned
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final Vision CTA */}
      <section className="hr-srv-section-dark border-t border-white/10">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full opacity-35 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #3452ff 0%, transparent 72%)",
          }}
        />
        <div className="mx-auto max-w-5xl px-4 sm:px-6 relative z-10 text-center">
          <div
            data-srv-dark-clip=""
            className="rounded-[26px] bg-white/[0.03] border border-white/12 p-8 sm:p-14 space-y-5"
          >
            <div className="hr-srv-kicker-dark mb-0">
              <span>Start Your Story</span>
            </div>

            <h2 className="hr-srv-h2 text-white max-w-3xl mx-auto">
              Your business has a vision. We have the{" "}
              <span className="hr-srv-h1-accent">
                technology, strategy and execution
              </span>{" "}
              to bring it to life.
            </h2>

            <p className="hr-srv-lead text-slate-300/85 leading-relaxed max-w-2xl mx-auto">
              Have a similar business challenge? Share your goals and our senior
              engineers will respond with a clear technical approach and
              proposal.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  trackProjectCtaClick("case_studies_footer_cta", "Project Discussion");
                  openEnquiryModal("Project Discussion");
                }}
                className="hr-srv-btn-cobalt cursor-pointer"
              >
                <span>Discuss Your Project</span>
                <ArrowRight size={16} />
              </button>
              <Link href="/contact" className="hr-srv-btn-outline-light no-underline">
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </ServiceDetailShell>
  );
}
