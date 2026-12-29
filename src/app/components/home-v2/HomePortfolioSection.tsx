"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioProjects } from "@/app/data/portfolioProjects";
import { trackHomeEvent } from "./homeAnalytics";

type CategoryFilter = "all" | "web" | "ecommerce" | "software";

const FILTER_TABS: { key: CategoryFilter; label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "web", label: "Websites & Portals" },
  { key: "ecommerce", label: "eCommerce" },
  { key: "software", label: "Software & SaaS" },
];

const INITIAL_COUNT = 6;

export function HomePortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [showAll, setShowAll] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return portfolioProjects;
    return portfolioProjects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_COUNT);

  const hasMore = filteredProjects.length > visibleProjects.length;

  return (
    <section id="portfolio" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
              Portfolio &amp; Case Studies
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Our Work Speaks Through What We Build
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore selected projects across websites, eCommerce platforms,
              business software and digital products. We approach every project
              with a clear understanding of the client&apos;s requirements,
              intended users and business objectives.
            </p>
          </div>

          <Link
            href="/case-studies"
            onClick={() =>
              trackHomeEvent("portfolio_click", {
                project_name: "View All Case Studies",
                placement: "portfolio_header",
              })
            }
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            <span>View All Case Studies</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category Filters */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter portfolio projects by category"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(tab.key);
                  setShowAll(false);
                }}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-700 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs transition-all hover:border-blue-300 hover:shadow-md"
            >
              <Link
                href={`/case-studies/${project.id}`}
                onClick={() =>
                  trackHomeEvent("portfolio_click", {
                    project_name: project.title,
                    placement: "portfolio_grid",
                  })
                }
                className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100"
              >
                <img
                  src={project.image}
                  alt={`${project.title} - ${project.categoryLabel}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                    {project.categoryLabel}
                  </span>
                  <h3 className="mt-1.5 text-lg font-semibold text-slate-900">
                    <Link
                      href={`/case-studies/${project.id}`}
                      onClick={() =>
                        trackHomeEvent("portfolio_click", {
                          project_name: project.title,
                          placement: "portfolio_grid",
                        })
                      }
                      className="hover:text-blue-700 transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    href={`/case-studies/${project.id}`}
                    onClick={() =>
                      trackHomeEvent("portfolio_click", {
                        project_name: project.title,
                        placement: "portfolio_grid",
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-blue-700 transition-colors"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More / Collapse */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {hasMore && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:border-blue-600 hover:text-blue-700 transition-colors"
            >
              Load More Projects ({filteredProjects.length - visibleProjects.length} more)
            </button>
          )}
          {showAll && filteredProjects.length > INITIAL_COUNT && (
            <button
              type="button"
              onClick={() => setShowAll(false)}
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors"
            >
              Show Fewer Projects
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
