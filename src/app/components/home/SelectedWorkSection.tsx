"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type FilterKey =
  | "all"
  | "websites"
  | "ecommerce"
  | "software"
  | "portfolio"
  | "demos";

interface WorkItem {
  id: string;
  title: string;
  categoryLabel: string;
  href: string;
  external?: boolean;
  img: string;
  alt: string;
  cats: FilterKey[];
}

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "websites", label: "Websites" },
  { key: "ecommerce", label: "eCommerce" },
  { key: "software", label: "Software & AI" },
  { key: "portfolio", label: "Portfolio" },
  { key: "demos", label: "Interactive" },
];

const WORK_ITEMS: WorkItem[] = [
  {
    id: "hr-cs-0",
    title: "Paitrik Homes",
    categoryLabel: "Websites & Portals",
    href: "/case-studies/paitrik-homes",
    img: "/ref-home/hiverift/case-studies/image_13.webp",
    alt: "Paitrik Homes — Architecture & Turnkey Construction",
    cats: ["websites", "portfolio"],
  },
  {
    id: "hr-cs-1",
    title: "CA Shobhit Jain",
    categoryLabel: "Websites & Portals",
    href: "/case-studies/ca-shobhit-jain",
    img: "/ref-home/hiverift/case-studies/image_02.webp",
    alt: "CA Shobhit Jain — NRI Financial Advisory & Taxation",
    cats: ["websites"],
  },
  {
    id: "hr-cs-2",
    title: "Jiyo Life Travel",
    categoryLabel: "Websites & Portals",
    href: "/case-studies/jiyo-life-travel",
    img: "/ref-home/hiverift/case-studies/image_08.webp",
    alt: "Jiyo Life Travel — Tours, Flights & Luxury Holidays",
    cats: ["websites"],
  },
  {
    id: "hr-cs-3",
    title: "BUXAA Travel Gear",
    categoryLabel: "eCommerce",
    href: "/case-studies/buxaa-travel",
    img: "/ref-home/hiverift/case-studies/image_03.webp",
    alt: "BUXAA Travel Gear — D2C Luggage & Smart Travel Bags",
    cats: ["ecommerce"],
  },
  {
    id: "hr-cs-4",
    title: "Adv. Tushar Garg",
    categoryLabel: "Websites & Portals",
    href: "/case-studies/adv-tushar-garg",
    img: "/ref-home/hiverift/case-studies/image_09.webp",
    alt: "Adv. Tushar Garg — Supreme Court & Corporate Legal Practice",
    cats: ["websites"],
  },
  {
    id: "hr-cs-5",
    title: "Alibda Interiors",
    categoryLabel: "Websites & Portals",
    href: "/case-studies/alibda-interiors",
    img: "/ref-home/hiverift/case-studies/image_07.webp",
    alt: "Alibda Interiors — Luxury Architecture & Interior Studio",
    cats: ["websites", "portfolio"],
  },
  {
    id: "hr-cs-6",
    title: "HiveRift Desk",
    categoryLabel: "Custom Software & SaaS",
    href: "/case-studies/hiverift-desk",
    img: "/ref-home/hiverift/case-studies/image_05.webp",
    alt: "HiveRift Desk — Enterprise Workforce OS & CRM Platform",
    cats: ["software"],
  },
  {
    id: "hr-cs-7",
    title: "Santhari Singh",
    categoryLabel: "eCommerce",
    href: "/case-studies/santhari-singh",
    img: "/ref-home/hiverift/case-studies/image_01.webp",
    alt: "Santhari Singh — Ayurvedic Healthcare & Herbal Storefront",
    cats: ["ecommerce"],
  },
  {
    id: "hr-cs-8",
    title: "The Games Carnival",
    categoryLabel: "Websites & Portals",
    href: "/case-studies/the-games-carnival",
    img: "/ref-home/hiverift/case-studies/image_04.webp",
    alt: "The Games Carnival — Theme Party Games & Entertainment Setup",
    cats: ["websites", "portfolio"],
  },
  {
    id: "hr-cs-9",
    title: "CA Shambhu Kumar & Co.",
    categoryLabel: "Websites & Portals",
    href: "/case-studies/ca-shambhu-kumar",
    img: "/ref-home/hiverift/case-studies/image_06.webp",
    alt: "CA Shambhu Kumar & Co. — Audit, GST Calculation & Compliance Portal",
    cats: ["websites", "software"],
  },
  {
    id: "hr-cs-10",
    title: "QuickFix Bookkeeping",
    categoryLabel: "Custom Software & SaaS",
    href: "/case-studies/quickfix-bookkeeping",
    img: "/ref-home/hiverift/case-studies/image_10.webp",
    alt: "QuickFix Bookkeeping — QuickBooks Integration & Accounting OS",
    cats: ["software", "websites"],
  },
  {
    id: "hr-cs-11",
    title: "Infinity Luxe Spaces",
    categoryLabel: "Websites & Portals",
    href: "/case-studies/infinity-luxe-spaces",
    img: "/ref-home/hiverift/case-studies/image_11.webp",
    alt: "Infinity Luxe Spaces — Ultra-Luxury Living & Residential Interiors",
    cats: ["websites", "portfolio"],
  },
  {
    id: "hr-cs-12",
    title: "Luxury Casino Setup",
    categoryLabel: "Websites & Portals",
    href: "/case-studies/luxury-casino-rental",
    img: "/ref-home/hiverift/case-studies/image_12.webp",
    alt: "Luxury Casino Setup — Casino Night Entertainment & Party Rentals",
    cats: ["websites"],
  },
  {
    id: "hr-cs-13",
    title: "Paras Yoga Mat",
    categoryLabel: "eCommerce",
    href: "/case-studies/paras-yoga-mat",
    img: "/ref-home/hiverift/case-studies/image_14.webp",
    alt: "Paras Yoga Mat — Commercial Fitness & Sports Flooring",
    cats: ["ecommerce"],
  },
  {
    id: "hr-cs-14",
    title: "MailPipes Automation",
    categoryLabel: "Custom Software & SaaS",
    href: "/case-studies/mailpipes-automation",
    img: "/ref-home/hiverift/case-studies/image_15.webp",
    alt: "MailPipes Automation — Cold Outbound Email & Warmup SaaS",
    cats: ["software"],
  },
  {
    id: "hr-cs-15",
    title: "Infinity Luxe - Kitchens",
    categoryLabel: "Websites & Portals",
    href: "/case-studies/infinity-luxe-kitchens",
    img: "/ref-home/hiverift/case-studies/image_16.webp",
    alt: "Infinity Luxe - Kitchens — Modular Kitchens & Architectural Joinery",
    cats: ["websites", "portfolio"],
  },
  {
    id: "hr-demo-0",
    title: "Creative Agency Showcase",
    categoryLabel: "Interactive Demo",
    href: "/services/ui-ux",
    img: "/ref-home/main/2021/05/brooke-cagle-LCcFI_26diA-unsplash-1024x683.jpg",
    alt: "Creative Agency Showcase",
    cats: ["demos", "portfolio"],
  },
  {
    id: "hr-demo-1",
    title: "Enterprise Business Portal",
    categoryLabel: "Interactive Demo",
    href: "/services/software-development",
    img: "/ref-home/main/2021/05/brooke-cagle-ZCSc8hoZrtw-unsplash-1024x684.jpg",
    alt: "Enterprise Business Portal",
    cats: ["demos"],
  },
  {
    id: "hr-demo-2",
    title: "Corporate Architecture",
    categoryLabel: "Interactive Demo",
    href: "/services/web-development",
    img: "/ref-home/main/2021/05/adomas-aleno-4vrZpOo7fTc-unsplash-1024x683.jpg",
    alt: "Corporate Architecture",
    cats: ["demos"],
  },
  {
    id: "hr-demo-3",
    title: "Tech Startup Platform",
    categoryLabel: "Interactive Demo",
    href: "/solutions",
    img: "/ref-home/hiverift/hero-studio-hr.png",
    alt: "Tech Startup Platform",
    cats: ["demos", "software"],
  },
  {
    id: "hr-demo-4",
    title: "Layered Portfolio System",
    categoryLabel: "Interactive Demo",
    href: "/case-studies",
    img: "/ref-home/main/2024/09/stacked-layouts.webp",
    alt: "Layered Portfolio System",
    cats: ["demos", "portfolio"],
  },
  {
    id: "hr-demo-5",
    title: "Quantum Studio Grid",
    categoryLabel: "Interactive Demo",
    href: "/case-studies",
    img: "/ref-home/main/2024/09/related-projects.webp",
    alt: "Quantum Studio Grid",
    cats: ["demos", "portfolio"],
  },
  {
    id: "hr-demo-6",
    title: "Editorial Magazine",
    categoryLabel: "Interactive Demo",
    href: "/blog",
    img: "/ref-home/mag/2023/06/ben-o-sullivan-GNp7ng0lR-8-unsplash2-1536x1024.webp",
    alt: "Editorial Magazine",
    cats: ["demos", "websites"],
  },
  {
    id: "hr-demo-7",
    title: "Resort & Hospitality",
    categoryLabel: "Interactive Demo",
    href: "/industries/hospitality",
    img: "/ref-home/main/2025/02/mountains.webp",
    alt: "Resort & Hospitality",
    cats: ["demos", "websites"],
  },
];

const BATCH_SIZE = 8;

interface OutlineMetrics {
  fontSize: number;
  lineHeight: number;
  textWidth: number;
  baselineY: number;
  strokeWidth: number;
}

const DEFAULT_OUTLINE: OutlineMetrics = {
  fontSize: 158.4,
  lineHeight: 158.4,
  textWidth: 1206,
  baselineY: 124,
  strokeWidth: 3.168,
};

export function SelectedWorkSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [visibleCount, setVisibleCount] = useState<number>(BATCH_SIZE);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [outline, setOutline] = useState<OutlineMetrics>(DEFAULT_OUTLINE);

  const maskBaseId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const darkPanelRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const indicatorLabelRef = useRef<HTMLSpanElement>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return WORK_ITEMS;
    return WORK_ITEMS.filter((item) => item.cats.includes(activeFilter));
  }, [activeFilter]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const remainingCount = filteredItems.length - visibleItems.length;

  // Measure exact Inter font metrics for SVG-masked exterior outline matching nectar-text-outline.js
  useEffect(() => {
    const computeOutline = () => {
      const vw = window.innerWidth;
      const isMobile = vw < 1000;
      const fontSize = isMobile ? vw * 0.2 : vw * 0.11;
      const lineHeight = isMobile ? fontSize * 1.1 : fontSize;
      const strokeWidth = 2 * Math.max(1, fontSize * 0.01);
      const letterSpacing = `${-0.03 * fontSize}px`;

      const svgNs = "http://www.w3.org/2000/svg";
      const probeSvg = document.createElementNS(svgNs, "svg");
      probeSvg.style.position = "absolute";
      probeSvg.style.visibility = "hidden";
      probeSvg.style.pointerEvents = "none";
      const probeText = document.createElementNS(svgNs, "text");
      probeText.style.fontFamily = "Inter, sans-serif";
      probeText.style.fontWeight = "500";
      probeText.style.fontStyle = "normal";
      probeText.style.fontSize = `${fontSize}px`;
      probeText.style.letterSpacing = letterSpacing;
      probeText.textContent = "SELECTED WORK";
      probeSvg.appendChild(probeText);
      document.body.appendChild(probeSvg);
      const textWidth = Math.ceil(probeText.getComputedTextLength());
      document.body.removeChild(probeSvg);

      const canvas = document.createElement("canvas").getContext("2d");
      let baselineY = lineHeight * 0.79;
      if (canvas) {
        canvas.font = `500 ${fontSize}px Inter, sans-serif`;
        const m = canvas.measureText("X");
        const ascent = m.fontBoundingBoxAscent || m.actualBoundingBoxAscent || fontSize * 0.72;
        const descent = m.fontBoundingBoxDescent || m.actualBoundingBoxDescent || fontSize * 0.18;
        baselineY = (lineHeight - (ascent + descent)) / 2 + ascent;
      }

      setOutline({ fontSize, lineHeight, textWidth, baselineY, strokeWidth });
    };

    computeOutline();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(computeOutline);
    }
    window.addEventListener("resize", computeOutline);
    return () => window.removeEventListener("resize", computeOutline);
  }, []);

  // Bottom clip-path exit animation synchronized with Lenis + ScrollTrigger
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 691px)", () => {
        gsap.fromTo(
          darkPanelRef.current,
          { clipPath: "inset(0px 0px 0px 0px round 0px)" },
          {
            clipPath: "inset(0px 30px 30px 30px round 40px)",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "bottom bottom",
              end: "bottom 67%",
              scrub: 0.45,
            },
          }
        );
      });

      mm.add("(max-width: 690px)", () => {
        gsap.fromTo(
          darkPanelRef.current,
          { clipPath: "inset(0px 0px 0px 0px round 0px)" },
          {
            clipPath: "inset(0px 15px 15px 15px round 40px)",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "bottom bottom",
              end: "bottom 67%",
              scrub: 0.45,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Refresh ScrollTrigger measurements cleanly after filter or pagination layout change
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("hr-scroll-refresh"));
    });
    return () => cancelAnimationFrame(id);
  }, [activeFilter, visibleCount]);

  // Smooth cursor-following circular "View" indicator on pointer hover (zero idle RAF loop)
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const indicator = indicatorRef.current;
    const label = indicatorLabelRef.current;
    const sec = sectionRef.current;
    if (!indicator || !label || !sec) return;

    let rafId = 0;
    let active = false;
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;

    const tick = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      indicator.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      if (active || Math.abs(targetX - curX) > 0.4 || Math.abs(targetY - curY) > 0.4) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const handleMove = (e: MouseEvent) => {
      const card = (e.target as HTMLElement | null)?.closest(".hr-work-card");
      if (!card || !sec.contains(card)) {
        if (active) {
          active = false;
          indicator.classList.remove("is-visible");
        }
        return;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        curX = targetX;
        curY = targetY;
        active = true;
        indicator.classList.add("is-visible");
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const handleLeave = () => {
      active = false;
      indicator.classList.remove("is-visible");
    };

    sec.addEventListener("mousemove", handleMove);
    sec.addEventListener("mouseleave", handleLeave);

    return () => {
      sec.removeEventListener("mousemove", handleMove);
      sec.removeEventListener("mouseleave", handleLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleFilterClick = (key: FilterKey) => {
    setActiveFilter(key);
    setVisibleCount(BATCH_SIZE);
    setMobileFilterOpen(false);
  };

  return (
    <section ref={sectionRef} id="demos" className="hr-demos-outer">
      <div ref={darkPanelRef} className="hr-demos-dark-panel">
        <div className="hr-marquee-wrap">
          <h2 className="sr-only">SELECTED WORK</h2>
          <div className="hr-marquee-track" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((idx) => {
              const maskId = `${maskBaseId}-mask-${idx}`;
              const padPx = outline.fontSize * 0.45;
              return (
                <div
                  key={idx}
                  className="hr-marquee-chunk"
                  style={{ paddingLeft: `${padPx}px` }}
                >
                  <svg
                    width={outline.textWidth}
                    height={outline.lineHeight}
                    style={{ overflow: "visible", display: "block" }}
                  >
                    <defs>
                      <mask
                        id={maskId}
                        maskUnits="userSpaceOnUse"
                        x={-outline.fontSize}
                        y={-outline.fontSize}
                        width={outline.textWidth + 2 * outline.fontSize}
                        height={outline.lineHeight + 2 * outline.fontSize}
                      >
                        <rect
                          x={-outline.fontSize}
                          y={-outline.fontSize}
                          width={outline.textWidth + 2 * outline.fontSize}
                          height={outline.lineHeight + 2 * outline.fontSize}
                          fill="white"
                        />
                        <text
                          x="0"
                          y={outline.baselineY}
                          fill="black"
                          stroke="none"
                          style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: `${outline.fontSize}px`,
                            fontWeight: 500,
                            fontStyle: "normal",
                            letterSpacing: `${-0.03 * outline.fontSize}px`,
                          }}
                        >
                          SELECTED WORK
                        </text>
                      </mask>
                    </defs>
                    <text
                      x="0"
                      y={outline.baselineY}
                      fill="none"
                      stroke="rgb(255, 255, 255)"
                      strokeWidth={outline.strokeWidth}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      mask={`url(#${maskId})`}
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: `${outline.fontSize}px`,
                        fontWeight: 500,
                        fontStyle: "normal",
                        letterSpacing: `${-0.03 * outline.fontSize}px`,
                      }}
                    >
                      SELECTED WORK
                    </text>
                  </svg>
                </div>
              );
            })}
          </div>
        </div>

        <span id="work-showcase" className="hr-work-anchor" />

        <div
          className={`hr-work-container ${remainingCount <= 0 ? "all-loaded" : ""}`}
        >
          {/* Left Sticky Filter Sidebar (collapses to "+ Filter" pill below 1000px) */}
          <aside className="hr-work-sidebar" aria-label="Portfolio Filter">
            <div className="hr-work-sidebar-sticky">
              <button
                type="button"
                className={`hr-filter-heading ${mobileFilterOpen ? "is-open" : ""}`}
                onClick={() => setMobileFilterOpen((v) => !v)}
                aria-expanded={mobileFilterOpen}
              >
                Filter
              </button>
              <div
                className={`hr-filter-list-wrap ${mobileFilterOpen ? "is-open" : ""}`}
              >
                <div className="hr-filter-list">
                  {FILTERS.map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => handleFilterClick(f.key)}
                      aria-pressed={activeFilter === f.key}
                      className={`hr-filter-btn ${activeFilter === f.key ? "is-active" : ""}`}
                    >
                      <span className="hr-filter-label">{f.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Right 2-Column Portfolio Grid */}
          <div key={activeFilter} className="hr-work-grid">
            {visibleItems.map((item) => {
              const cardBody = (
                <>
                  <div className="hr-work-card-img-wrap">
                    <img
                      src={item.img}
                      alt={item.alt}
                      width={1200}
                      height={750}
                      loading="lazy"
                    />
                  </div>
                  <div className="hr-work-card-meta">
                    <h3 className="hr-work-card-title">
                      <span>{item.title}</span>
                    </h3>
                    <div className="hr-work-card-cat">{item.categoryLabel}</div>
                  </div>
                </>
              );

              if (item.external) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hr-work-card"
                  >
                    {cardBody}
                  </a>
                );
              }

              return (
                <Link key={item.id} href={item.href} className="hr-work-card">
                  {cardBody}
                </Link>
              );
            })}
          </div>

          {remainingCount > 0 && (
            <div className="hr-load-more-wrap">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + BATCH_SIZE)}
                className="hr-load-more-btn"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Reference-matched cursor-following frosted circular indicator */}
      <div ref={indicatorRef} className="hr-view-indicator" aria-hidden="true">
        <div className="hr-view-indicator-circle" />
        <span ref={indicatorLabelRef} className="hr-view-indicator-label">
          View
        </span>
      </div>
    </section>
  );
}
