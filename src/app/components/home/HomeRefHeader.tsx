"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import "./home-reference.css";

const DynamicEnquiryModal = dynamic(
  () => import("@/app/components/EnquiryModal").then((m) => m.EnquiryModal),
  { ssr: false }
);

interface NavBadgeLink {
  label: string;
  href: string;
  badge?: "Core" | "New" | "Hot";
}

const SERVICES_COLS: { heading: string; href: string; items: NavBadgeLink[] }[] = [
  {
    heading: "Engineering & Web",
    href: "/services",
    items: [
      { label: "Custom Web Development", href: "/services/web-development", badge: "Core" },
      { label: "Custom Software & ERP", href: "/services/software-development" },
      { label: "eCommerce & D2C Stores", href: "/services/ecommerce" },
      { label: "Mobile Apps (iOS & Android)", href: "/services/mobile-development" },
    ],
  },
  {
    heading: "AI, Cloud & Growth",
    href: "/services/ai-ml",
    items: [
      { label: "AI & Machine Learning", href: "/services/ai-ml", badge: "New" },
      { label: "Cloud & DevOps", href: "/services/cloud-devops" },
      { label: "AI Data Annotation", href: "/services/data-annotation" },
      { label: "UI/UX Product Design", href: "/services/ui-ux" },
      { label: "SEO & Digital Marketing", href: "/services/digital-marketing" },
    ],
  },
  {
    heading: "Solutions & Sectors",
    href: "/solutions",
    items: [
      { label: "Enterprise Solutions", href: "/solutions" },
      { label: "All Industries", href: "/industries" },
      { label: "Real Estate & Property", href: "/industries/real-estate" },
      { label: "Healthcare & Clinics", href: "/industries/healthcare" },
      { label: "Finance & FinTech", href: "/industries/finance" },
      { label: "Delhi NCR Locations", href: "/locations" },
    ],
  },
];

const SOLUTIONS_COLS: { groups: { heading: string; items: NavBadgeLink[] }[] }[] = [
  {
    groups: [
      {
        heading: "Engineering",
        items: [
          { label: "Custom Web Platforms", href: "/services/web-development", badge: "New" },
          { label: "ERP & CRM Software", href: "/services/software-development", badge: "Hot" },
          { label: "Flutter & Mobile Apps", href: "/services/mobile-development" },
          { label: "UI/UX Product Design", href: "/services/ui-ux" },
          { label: "Next.js 15 Speed Audits", href: "/services/web-development" },
        ],
      },
      {
        heading: "Commerce & Cloud",
        items: [
          { label: "Shopify Plus & Headless", href: "/services/ecommerce", badge: "Hot" },
          { label: "Kubernetes & DevOps", href: "/services/cloud-devops", badge: "New" },
        ],
      },
    ],
  },
  {
    groups: [
      {
        heading: "AI & Automation",
        items: [
          { label: "Enterprise AI & Private LLMs", href: "/services/ai-ml", badge: "New" },
          { label: "Agentic RAG Workflows", href: "/services/ai-ml", badge: "Hot" },
          { label: "AI Data Annotation (99.8%)", href: "/services/data-annotation" },
          { label: "WhatsApp CRM Automation", href: "/case-studies/hiverift-desk" },
        ],
      },
      {
        heading: "Growth & Search",
        items: [
          { label: "Technical SEO & Schema", href: "/services/digital-marketing", badge: "Hot" },
          { label: "Server-Side Meta CAPI", href: "/services/digital-marketing" },
          { label: "Local Delhi NCR SEO", href: "/blog", badge: "New" },
          { label: "B2B Lead Funnels & CRO", href: "/blog" },
        ],
      },
    ],
  },
  {
    groups: [
      {
        heading: "Industries",
        items: [
          { label: "Real Estate & Infra", href: "/industries/real-estate" },
          { label: "Healthcare & Clinics", href: "/industries/healthcare", badge: "New" },
          { label: "Finance & FinTech", href: "/industries/finance" },
          { label: "Retail & D2C Commerce", href: "/industries/retail" },
          { label: "SaaS & Startups", href: "/industries/startups", badge: "Hot" },
          { label: "Logistics & Supply Chain", href: "/industries/logistics" },
          { label: "Legal & Advisory Firms", href: "/industries/legal" },
          { label: "Manufacturing & B2B", href: "/industries/manufacturing" },
        ],
      },
    ],
  },
  {
    groups: [
      {
        heading: "Platforms & Hubs",
        items: [
          { label: "All Enterprise Solutions", href: "/solutions" },
          { label: "All 12 Industry Verticals", href: "/industries" },
          { label: "Interactive Showcases", href: "/case-studies", badge: "New" },
          { label: "Delhi HQ (Dwarka)", href: "/locations/web-development-company-in-delhi" },
          { label: "Delhi NCR (30 Hubs)", href: "/locations" },
          { label: "Free Cost Estimate", href: "/contact" },
        ],
      },
    ],
  },
];

const PORTFOLIO_COLS: { heading: string; href: string; items: NavBadgeLink[] }[] = [
  {
    heading: "Flagship Builds",
    href: "/case-studies",
    items: [
      { label: "HiveRift Desk OS", href: "/case-studies/hiverift-desk", badge: "Hot" },
      { label: "Paitrik Homes Portal", href: "/case-studies/paitrik-homes" },
      { label: "BUXAA Travel D2C", href: "/case-studies/buxaa-travel", badge: "New" },
      { label: "MailPipes Automation", href: "/case-studies/mailpipes-automation" },
      { label: "Alibda Interior Studio", href: "/case-studies/alibda-interiors" },
      { label: "Infinity Luxe Kitchens", href: "/case-studies/infinity-luxe-kitchens" },
      { label: "All 16 Case Studies →", href: "/case-studies" },
    ],
  },
  {
    heading: "Enterprise & Advisory",
    href: "/case-studies",
    items: [
      { label: "CA Shobhit Jain Advisory", href: "/case-studies/ca-shobhit-jain" },
      { label: "CA Shambhu Kumar & Co.", href: "/case-studies/ca-shambhu-kumar" },
      { label: "QuickFix Bookkeeping Portal", href: "/case-studies/quickfix-bookkeeping" },
      { label: "Adv. Tushar Garg Chambers", href: "/case-studies/adv-tushar-garg" },
      { label: "Santhari Singh Portal", href: "/case-studies/santhari-singh" },
      { label: "Infinity Luxe Spaces", href: "/case-studies/infinity-luxe-spaces" },
    ],
  },
  {
    heading: "Commerce & Experiences",
    href: "/case-studies",
    items: [
      { label: "Jiyo Life Travel Platform", href: "/case-studies/jiyo-life-travel" },
      { label: "Paras Yoga Mat Store", href: "/case-studies/paras-yoga-mat" },
      { label: "The Games Carnival", href: "/case-studies/the-games-carnival", badge: "New" },
      { label: "Luxury Casino Events", href: "/case-studies/luxury-casino-rental" },
      { label: "Interactive Showcases", href: "/case-studies" },
    ],
  },
];

const BLOG_COLS: { heading: string; href: string; items: NavBadgeLink[] }[] = [
  {
    heading: "Featured Playbooks",
    href: "/blog",
    items: [
      { label: "Cheap Site Hidden Costs", href: "/blog", badge: "Hot" },
      { label: "10x SME Leads Playbook", href: "/blog" },
      { label: "Local City #1 SEO Guide", href: "/blog" },
      { label: "Website vs Mobile App", href: "/blog" },
      { label: "Why 8/10 Startups Stall", href: "/blog" },
      { label: "Practical AI in 2026", href: "/blog", badge: "New" },
    ],
  },
  {
    heading: "Engineering Guides",
    href: "/services",
    items: [
      { label: "All Engineering Articles", href: "/blog" },
      { label: "Next.js 15 & Core Vitals", href: "/services/web-development" },
      { label: "Shopify Plus & Checkouts", href: "/services/ecommerce" },
      { label: "Private LLMs & RAG", href: "/services/ai-ml" },
      { label: "Kubernetes Cloud CI/CD", href: "/services/cloud-devops" },
    ],
  },
  {
    heading: "Resources & Hubs",
    href: "/contact",
    items: [
      { label: "Delhi Web Engineering Hub", href: "/locations/web-development-company-in-delhi" },
      { label: "Delhi NCR (30 Locations)", href: "/locations" },
      { label: "Speak With Senior Engineers", href: "/contact" },
    ],
  },
];

const COMPANY_LINKS: NavBadgeLink[] = [
  { label: "About HiveRift", href: "/about" },
  { label: "Client Case Studies", href: "/case-studies" },
  { label: "Enterprise Solutions", href: "/solutions" },
  { label: "Industries We Serve", href: "/industries" },
  { label: "Delhi NCR Hubs", href: "/locations" },
  { label: "Engineering Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

type DropdownKey = "services" | "solutions" | "portfolio" | "blog" | "company" | null;
type MobileSubmenuKey = Exclude<DropdownKey, null>;

interface MobileMenuEntry {
  label: string;
  href: string;
  submenuKey?: MobileSubmenuKey;
}

const MOBILE_NAV_LINKS: MobileMenuEntry[] = [
  { label: "Services", href: "/services", submenuKey: "services" },
  { label: "Solutions", href: "/solutions", submenuKey: "solutions" },
  { label: "Portfolio", href: "/case-studies", submenuKey: "portfolio" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing-calculator" },
  { label: "Blog", href: "/blog", submenuKey: "blog" },
  { label: "Company", href: "/about", submenuKey: "company" },
];

const MOBILE_SUBMENU_DATA: Record<
  MobileSubmenuKey,
  {
    title: string;
    overviewLabel: string;
    overviewHref: string;
    groups: { heading: string; items: NavBadgeLink[] }[];
  }
> = {
  services: {
    title: "Services",
    overviewLabel: "Explore All Services",
    overviewHref: "/services",
    groups: SERVICES_COLS.map((c) => ({ heading: c.heading, items: c.items })),
  },
  solutions: {
    title: "Solutions",
    overviewLabel: "All Enterprise Solutions",
    overviewHref: "/solutions",
    groups: SOLUTIONS_COLS.flatMap((c) => c.groups),
  },
  portfolio: {
    title: "Portfolio",
    overviewLabel: "View All 16 Case Studies",
    overviewHref: "/case-studies",
    groups: PORTFOLIO_COLS.map((c) => ({ heading: c.heading, items: c.items })),
  },
  blog: {
    title: "Blog & Insights",
    overviewLabel: "All Engineering Articles",
    overviewHref: "/blog",
    groups: BLOG_COLS.map((c) => ({ heading: c.heading, items: c.items })),
  },
  company: {
    title: "Company",
    overviewLabel: "About HiveRift",
    overviewHref: "/about",
    groups: [{ heading: "Organization & Info", items: COMPANY_LINKS }],
  },
};

function renderBadge(badge?: "Core" | "New" | "Hot") {
  if (!badge) return null;
  const cls =
    badge === "Hot"
      ? "hr-nav-badge hr-nav-badge--hot"
      : badge === "New"
        ? "hr-nav-badge hr-nav-badge--new"
        : "hr-nav-badge hr-nav-badge--core";
  return <span className={cls}>{badge}</span>;
}

export function HomeRefHeader() {
  const pathname = usePathname() || "/";
  const isHomepage = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [isTransparentTop, setIsTransparentTop] = useState(true);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<MobileSubmenuKey | null>(null);
  const mobileSubPaneRef = useRef<HTMLDivElement>(null);
  const [enquiryBoot, setEnquiryBoot] = useState<{
    mounted: boolean;
    initialOpen: boolean;
    initialService?: string;
    initialMode: "proposal" | "meeting";
  }>({ mounted: false, initialOpen: false, initialMode: "proposal" });
  const closeTimerRef = useRef<number | null>(null);
  const scrolledTimerRef = useRef<number | null>(null);
  const lastCommittedYRef = useRef(0);
  const openMenuRef = useRef<DropdownKey>(null);
  const mobileOpenRef = useRef(false);

  useEffect(() => {
    openMenuRef.current = openMenu;
    if (openMenu) setHeaderHidden(false);
  }, [openMenu]);

  useEffect(() => {
    mobileOpenRef.current = mobileOpen;
    if (mobileOpen) {
      setHeaderHidden(false);
    } else {
      const t = window.setTimeout(() => setMobileSubmenu(null), 280);
      return () => window.clearTimeout(t);
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileSubPaneRef.current) {
      mobileSubPaneRef.current.scrollTop = 0;
    }
  }, [mobileSubmenu]);

  useEffect(() => {
    const clearScrolledTimer = () => {
      if (scrolledTimerRef.current !== null) {
        window.clearTimeout(scrolledTimerRef.current);
        scrolledTimerRef.current = null;
      }
    };

    const syncAtScroll = (initial = false) => {
      const y = window.scrollY;
      const threshold = 60;
      const topReset = 10;
      const docH = document.documentElement.scrollHeight;
      const winH = window.innerHeight;
      const maxScroll = docH - winH;
      setScrollProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0);

      if (!isHomepage) {
        clearScrolledTimer();
        setIsTransparentTop(false);
        setScrolled(true);
        if (y <= threshold || openMenuRef.current || mobileOpenRef.current) {
          setHeaderHidden(false);
        } else {
          const delta = y - lastCommittedYRef.current;
          if (Math.abs(delta) >= 2) {
            setHeaderHidden(delta > 0);
            lastCommittedYRef.current = y;
          }
        }
        return;
      }

      if (initial && y > threshold) {
        clearScrolledTimer();
        setIsTransparentTop(false);
        setScrolled(true);
        setHeaderHidden(false);
        lastCommittedYRef.current = y;
        return;
      }

      if (y <= topReset) {
        clearScrolledTimer();
        setHeaderHidden(false);
        setScrolled(false);
        setIsTransparentTop(true);
        lastCommittedYRef.current = y;
        return;
      }

      if (y > threshold) {
        // Match Reference init.js xi(): hide immediately while STILL transparent,
        // then switch off transparent -> solid scrolling after 400ms (once off-screen).
        if (scrolledTimerRef.current === null) {
          scrolledTimerRef.current = window.setTimeout(() => {
            scrolledTimerRef.current = null;
            if (window.scrollY > threshold && !openMenuRef.current && !mobileOpenRef.current) {
              setIsTransparentTop(false);
              setScrolled(true);
            }
          }, 400);
        }

        if (openMenuRef.current || mobileOpenRef.current) {
          setHeaderHidden(false);
          lastCommittedYRef.current = y;
          return;
        }

        const delta = y - lastCommittedYRef.current;
        if (Math.abs(delta) >= 2) {
          if (delta > 0) {
            setHeaderHidden(true);
          } else {
            clearScrolledTimer();
            setIsTransparentTop(false);
            setScrolled(true);
            setHeaderHidden(false);
          }
          lastCommittedYRef.current = y;
        }
      } else {
        // Between topReset (10px) and threshold (60px):
        // Scrolling down from top stays transparent; scrolling up from scrolled stays solid white until y <= 10.
        lastCommittedYRef.current = y;
        setHeaderHidden(false);
      }

      if (docH > winH && winH + y + 30 >= docH && y > threshold) {
        setHeaderHidden(false);
      }
    };

    syncAtScroll(true);
    const onScroll = () => syncAtScroll(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      clearScrolledTimer();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHomepage]);

  useEffect(() => {
    const onOpenEnquiry = (e: Event) => {
      const detail = (e as CustomEvent).detail || {};
      setEnquiryBoot({
        mounted: true,
        initialOpen: true,
        initialService: detail.service,
        initialMode: detail.mode === "meeting" ? "meeting" : "proposal",
      });
    };
    window.addEventListener("open-enquiry-modal", onOpenEnquiry);
    return () => window.removeEventListener("open-enquiry-modal", onOpenEnquiry);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleEnter = (key: DropdownKey) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(key);
  };

  const handleLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 130);
  };

  const ctaChars = Array.from("Get Proposal");

  return (
    <>
      <header
        className={`hr-ref-header ${isHomepage && isTransparentTop && !openMenu && !mobileOpen ? "is-transparent-top" : ""} ${scrolled || !isHomepage ? "is-scrolled" : ""} ${headerHidden ? "is-hidden" : ""}`}
        onMouseLeave={handleLeave}
      >
        {/* Subtle 2px Cobalt Scroll Progress Indicator */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            height: 2,
            width: `${scrollProgress}%`,
            opacity: isHomepage && isTransparentTop && !openMenu ? 0 : 1,
            background: "#3452ff",
            transition: "width 80ms linear, opacity 0.25s ease",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
        <div className="hr-ref-header-inner">
          {/* Left: Logo + Desktop Primary Nav */}
          <div className="hr-ref-header-left">
            <Link href="/" className="hr-ref-logo-link" aria-label="HiveRift Home">
              <img
                src="/ref-home/hiverift/logo.png"
                alt="HiveRift"
                className="hr-ref-logo-img"
              />
            </Link>

            <nav className="hr-ref-desktop-nav" aria-label="Primary Navigation">
              <ul className="hr-ref-nav-list">
                <li
                  className="hr-ref-nav-item"
                  onMouseEnter={() => handleEnter("services")}
                >
                  <Link
                    href="/services"
                    className={`hr-ref-nav-link ${openMenu === "services" || pathname.startsWith("/services") ? "is-active" : ""}`}
                  >
                    Services
                  </Link>
                </li>

                <li
                  className="hr-ref-nav-item"
                  onMouseEnter={() => handleEnter("solutions")}
                >
                  <Link
                    href="/solutions"
                    className={`hr-ref-nav-link ${openMenu === "solutions" || pathname.startsWith("/solutions") ? "is-active" : ""}`}
                  >
                    Solutions
                  </Link>
                </li>

                <li
                  className="hr-ref-nav-item"
                  onMouseEnter={() => handleEnter("portfolio")}
                >
                  <Link
                    href="/case-studies"
                    className={`hr-ref-nav-link ${openMenu === "portfolio" || pathname.startsWith("/case-studies") ? "is-active" : ""}`}
                  >
                    Portfolio
                  </Link>
                </li>

                <li
                  className="hr-ref-nav-item"
                  onMouseEnter={() => handleEnter(null)}
                >
                  <Link
                    href="/industries"
                    className={`hr-ref-nav-link ${pathname.startsWith("/industries") ? "is-active" : ""}`}
                  >
                    Industries
                  </Link>
                </li>

                <li
                  className="hr-ref-nav-item"
                  onMouseEnter={() => handleEnter(null)}
                >
                  <Link
                    href="/pricing-calculator"
                    className={`hr-ref-nav-link ${pathname.startsWith("/pricing-calculator") ? "is-active" : ""}`}
                  >
                    Pricing
                  </Link>
                </li>

                <li
                  className="hr-ref-nav-item"
                  onMouseEnter={() => handleEnter("blog")}
                >
                  <Link
                    href="/blog"
                    className={`hr-ref-nav-link ${openMenu === "blog" || pathname.startsWith("/blog") ? "is-active" : ""}`}
                  >
                    Blog
                  </Link>
                </li>

                <li
                  className="hr-ref-nav-item hr-ref-nav-item--relative"
                  onMouseEnter={() => handleEnter("company")}
                >
                  <Link
                    href="/about"
                    className={`hr-ref-nav-link ${openMenu === "company" || pathname.startsWith("/about") || pathname.startsWith("/careers") ? "is-active" : ""}`}
                  >
                    Company
                  </Link>

                  {openMenu === "company" && (
                    <div
                      className="hr-ref-dropdown-simple"
                      onMouseEnter={() => handleEnter("company")}
                    >
                      <ul>
                        {COMPANY_LINKS.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              </ul>
            </nav>
          </div>

          {/* Right: Phone + Get Proposal CTA (Desktop) */}
          <div className="hr-ref-header-right">
            <a href="tel:+918814930229" className="hr-ref-phone-link">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="hr-ref-phone-icon"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>88149 30229</span>
            </a>

            <Link href="/contact" aria-label="Get Proposal" className="hr-ref-cta-pill">
              <span className="hr-wave-btn-inner" aria-hidden="true">
                {ctaChars.map((ch, idx) => (
                  <span
                    key={`${ch}-${idx}`}
                    className="hr-wave-char"
                    style={{ "--char-idx": idx } as React.CSSProperties}
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                ))}
              </span>
            </Link>
          </div>

          {/* Mobile Menu Trigger (<= 999px) */}
          <button
            type="button"
            className="hr-ref-mobile-trigger"
            onClick={() => {
              setMobileSubmenu(null);
              setMobileOpen(true);
            }}
            aria-label="Navigation Menu"
            aria-expanded={mobileOpen}
          >
            <span className="hr-ref-mobile-trigger-label">Menu</span>
            <span className="hr-ref-hamburger" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        {/* Full-Width Desktop Megamenus */}
        {openMenu === "services" && (
          <div
            className="hr-ref-megamenu"
            onMouseEnter={() => handleEnter("services")}
          >
            <div className="hr-ref-megamenu-grid hr-ref-megamenu-grid--3">
              {SERVICES_COLS.map((col) => (
                <div key={col.heading} className="hr-ref-mega-col">
                  <Link
                    href={col.href}
                    className="hr-ref-mega-heading"
                    onClick={() => setOpenMenu(null)}
                  >
                    {col.heading}
                  </Link>
                  <ul className="hr-ref-mega-list">
                    {col.items.map((item) => (
                      <li key={item.label}>
                        <Link href={item.href} onClick={() => setOpenMenu(null)}>
                          <span>{item.label}</span>
                          {renderBadge(item.badge)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {openMenu === "solutions" && (
          <div
            className="hr-ref-megamenu"
            onMouseEnter={() => handleEnter("solutions")}
          >
            <div className="hr-ref-megamenu-grid hr-ref-megamenu-grid--4">
              {SOLUTIONS_COLS.map((col, idx) => (
                <div key={idx} className="hr-ref-mega-col">
                  {col.groups.map((group) => (
                    <div key={group.heading} className="hr-ref-mega-group">
                      <div className="hr-ref-mega-heading">{group.heading}</div>
                      <ul className="hr-ref-mega-list">
                        {group.items.map((item) => (
                          <li key={item.label}>
                            <Link href={item.href} onClick={() => setOpenMenu(null)}>
                              <span>{item.label}</span>
                              {renderBadge(item.badge)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {openMenu === "portfolio" && (
          <div
            className="hr-ref-megamenu"
            onMouseEnter={() => handleEnter("portfolio")}
          >
            <div className="hr-ref-megamenu-grid hr-ref-megamenu-grid--promo">
              <Link
                href="/case-studies"
                className="hr-ref-mega-promo hr-ref-mega-promo--portfolio"
                onClick={() => setOpenMenu(null)}
              >
                <div className="hr-ref-mega-promo-content">
                  <div className="hr-ref-mega-promo-title">Portfolio</div>
                  <p className="hr-ref-mega-promo-desc">
                    Production web platforms, D2C storefronts, ERP software &amp; AI systems delivered across India and global markets.
                  </p>
                </div>
              </Link>

              {PORTFOLIO_COLS.map((col) => (
                <div key={col.heading} className="hr-ref-mega-col">
                  <Link
                    href={col.href}
                    className="hr-ref-mega-heading"
                    onClick={() => setOpenMenu(null)}
                  >
                    {col.heading}
                  </Link>
                  <ul className="hr-ref-mega-list">
                    {col.items.map((item) => (
                      <li key={item.label}>
                        <Link href={item.href} onClick={() => setOpenMenu(null)}>
                          <span>{item.label}</span>
                          {renderBadge(item.badge)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {openMenu === "blog" && (
          <div
            className="hr-ref-megamenu"
            onMouseEnter={() => handleEnter("blog")}
          >
            <div className="hr-ref-megamenu-grid hr-ref-megamenu-grid--promo">
              <Link
                href="/blog"
                className="hr-ref-mega-promo hr-ref-mega-promo--blog"
                onClick={() => setOpenMenu(null)}
              >
                <div className="hr-ref-mega-promo-content">
                  <div className="hr-ref-mega-promo-title">Insights</div>
                  <p className="hr-ref-mega-promo-desc">
                    Playbooks on sub-second websites, custom ERP software, technical SEO &amp; practical enterprise AI.
                  </p>
                </div>
              </Link>

              {BLOG_COLS.map((col) => (
                <div key={col.heading} className="hr-ref-mega-col">
                  <Link
                    href={col.href}
                    className="hr-ref-mega-heading"
                    onClick={() => setOpenMenu(null)}
                  >
                    {col.heading}
                  </Link>
                  <ul className="hr-ref-mega-list">
                    {col.items.map((item) => (
                      <li key={item.label}>
                        <Link href={item.href} onClick={() => setOpenMenu(null)}>
                          <span>{item.label}</span>
                          {renderBadge(item.badge)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Off-Canvas Drawer (Matching Reference #slide-out-widget-area) */}
      <div
        className={`hr-ref-drawer-backdrop ${mobileOpen ? "is-open" : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
      />
      <aside
        id="slide-out-widget-area"
        className={`hr-ref-mobile-drawer ${mobileOpen ? "is-open" : ""}`}
        aria-label="Mobile Navigation"
        aria-hidden={!mobileOpen}
      >
        <div className="hr-ref-drawer-top">
          {mobileSubmenu ? (
            <button
              type="button"
              className="hr-ref-drawer-back"
              onClick={() => setMobileSubmenu(null)}
              aria-label="Back to main menu"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
              <span>{MOBILE_SUBMENU_DATA[mobileSubmenu].title}</span>
            </button>
          ) : (
            <span className="hr-ref-drawer-eyebrow">Menu</span>
          )}

          <button
            type="button"
            className="hr-ref-drawer-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close Navigation Menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="hr-ref-drawer-viewport" data-lenis-prevent>
          {/* Main Menu Pane */}
          <div
            className={`hr-ref-drawer-pane hr-ref-drawer-pane--main ${mobileSubmenu ? "is-shifted" : ""}`}
            aria-hidden={Boolean(mobileSubmenu)}
            data-lenis-prevent
          >
            <nav className="hr-ref-drawer-nav" aria-label="Mobile Links">
              <ul>
                {MOBILE_NAV_LINKS.map((item) => {
                  const hasSub = Boolean(item.submenuKey);
                  return (
                    <li key={item.label} className="hr-ref-drawer-row">
                      <Link
                        href={item.href}
                        className="hr-ref-drawer-main-link"
                        tabIndex={!mobileOpen || mobileSubmenu ? -1 : 0}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                      {hasSub && item.submenuKey && (
                        <button
                          type="button"
                          className="hr-ref-drawer-arrow-btn"
                          tabIndex={!mobileOpen || mobileSubmenu ? -1 : 0}
                          aria-label={`Open ${item.label} submenu`}
                          aria-expanded={mobileSubmenu === item.submenuKey}
                          onClick={() => setMobileSubmenu(item.submenuKey!)}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M9 18l6-6-6-6" />
                          </svg>
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Drill-down Scrollable Sub-Menu Pane */}
          <div
            ref={mobileSubPaneRef}
            className={`hr-ref-drawer-pane hr-ref-drawer-pane--sub ${mobileSubmenu ? "is-active" : ""}`}
            aria-hidden={!mobileSubmenu}
            data-lenis-prevent
          >
            {mobileSubmenu && (
              <div className="hr-ref-drawer-sub-content">
                <Link
                  href={MOBILE_SUBMENU_DATA[mobileSubmenu].overviewHref}
                  className="hr-ref-drawer-sub-overview"
                  tabIndex={!mobileOpen ? -1 : 0}
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{MOBILE_SUBMENU_DATA[mobileSubmenu].overviewLabel}</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </Link>

                <div className="hr-ref-drawer-sub-groups">
                  {MOBILE_SUBMENU_DATA[mobileSubmenu].groups.map((group) => (
                    <div key={group.heading} className="hr-ref-drawer-sub-group">
                      <div className="hr-ref-drawer-sub-heading">
                        {group.heading}
                      </div>
                      <ul className="hr-ref-drawer-sub-list">
                        {group.items.map((sub) => (
                          <li key={sub.label}>
                            <Link
                              href={sub.href}
                              className="hr-ref-drawer-sub-link"
                              tabIndex={!mobileOpen ? -1 : 0}
                              onClick={() => setMobileOpen(false)}
                            >
                              <span className="hr-ref-drawer-sub-label">
                                <span
                                  className="hr-ref-drawer-sub-dot"
                                  aria-hidden="true"
                                />
                                <span>{sub.label}</span>
                              </span>
                              <span className="hr-ref-drawer-sub-meta">
                                {renderBadge(sub.badge)}
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="hr-ref-drawer-sub-chevron"
                                  aria-hidden="true"
                                >
                                  <path d="M9 18l6-6-6-6" />
                                </svg>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="hr-ref-drawer-bottom">
          <a
            href="tel:+918814930229"
            className="hr-ref-drawer-phone"
            tabIndex={!mobileOpen ? -1 : 0}
          >
            Call +91 88149 30229
          </a>
          <div className="hr-ref-drawer-cta-row">
            <Link
              href="/contact"
              className="hr-ref-drawer-btn hr-ref-drawer-btn--outline"
              tabIndex={!mobileOpen ? -1 : 0}
              onClick={() => setMobileOpen(false)}
            >
              Free Estimate
            </Link>
            <Link
              href="/contact"
              className="hr-ref-drawer-btn hr-ref-drawer-btn--solid"
              tabIndex={!mobileOpen ? -1 : 0}
              onClick={() => setMobileOpen(false)}
            >
              Get Proposal
            </Link>
          </div>
        </div>
      </aside>

      {enquiryBoot.mounted && (
        <DynamicEnquiryModal
          initialOpen={enquiryBoot.initialOpen}
          initialService={enquiryBoot.initialService}
          initialMode={enquiryBoot.initialMode}
        />
      )}
    </>
  );
}
