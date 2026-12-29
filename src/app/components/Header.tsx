"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  Calendar,
  ArrowRight,
  ShoppingCart,
  Code,
  Brain,
  Cloud,
  Landmark,
  Factory,
  Layers,
  Building2,
  Briefcase,
  FileText,
  Users,
  ShieldCheck,
  Zap,
  Plane,
  ShoppingBag,
  GraduationCap,
  MapPin,
  Rocket,
  Utensils,
  Stethoscope,
  Search
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LocationDetail } from "@/app/data/locationsData";
import "./header-megamenu.css";

const DynamicEnquiryModal = dynamic(
  () => import("./EnquiryModal").then((m) => m.EnquiryModal),
  { ssr: false }
);
const DynamicGlobalSearchModal = dynamic(
  () => import("./GlobalSearchModal").then((m) => m.GlobalSearchModal),
  { ssr: false }
);

function triggerEnquiryModal(service?: string, mode: "proposal" | "meeting" = "proposal") {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-enquiry-modal", { detail: { service, mode } }));
  }
}

function triggerGlobalSearch(query: string = "") {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-global-search", { detail: { query } }));
  }
}

type ActiveMenu = "services" | "solutions" | "industries" | "company" | "locations" | null;

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const [renderedMenu, setRenderedMenu] = useState<ActiveMenu>(null);
  const [isClosingMenu, setIsClosingMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<ActiveMenu>(null);
  const [locationsList, setLocationsList] = useState<LocationDetail[]>([]);
  const [enquiryBoot, setEnquiryBoot] = useState<{
    mounted: boolean;
    initialOpen: boolean;
    initialService?: string;
    initialMode: "proposal" | "meeting";
  }>({ mounted: false, initialOpen: false, initialMode: "proposal" });
  const [searchBoot, setSearchBoot] = useState<{
    mounted: boolean;
    initialOpen: boolean;
    initialQuery: string;
  }>({ mounted: false, initialOpen: false, initialQuery: "" });
  const pathname = usePathname();
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const unmountTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const delhiLocations = locationsList.filter((l) => l.region === "Delhi");
  const noidaLocations = locationsList.filter((l) => l.region === "Noida");
  const gurgaonLocations = locationsList.filter((l) => l.region === "Gurgaon");

  const clearMenuTimers = useCallback(() => {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current);
      menuTimeoutRef.current = null;
    }
    if (unmountTimeoutRef.current) {
      clearTimeout(unmountTimeoutRef.current);
      unmountTimeoutRef.current = null;
    }
  }, []);

  const openMenu = useCallback(
    (menu: ActiveMenu) => {
      clearMenuTimers();
      if (!menu) {
        setActiveMenu(null);
        setIsClosingMenu(true);
        unmountTimeoutRef.current = setTimeout(() => {
          setRenderedMenu(null);
          setIsClosingMenu(false);
        }, 160);
        return;
      }
      setIsClosingMenu(false);
      setActiveMenu(menu);
      setRenderedMenu(menu);
    },
    [clearMenuTimers]
  );

  const closeMenusWithFade = useCallback(() => {
    clearMenuTimers();
    setActiveMenu(null);
    if (renderedMenu) {
      setIsClosingMenu(true);
      unmountTimeoutRef.current = setTimeout(() => {
        setRenderedMenu(null);
        setIsClosingMenu(false);
      }, 160);
    }
  }, [clearMenuTimers, renderedMenu]);

  const closeMenusImmediately = useCallback(() => {
    clearMenuTimers();
    setActiveMenu(null);
    setRenderedMenu(null);
    setIsClosingMenu(false);
    setIsMobileMenuOpen(false);
    setMobileExpanded(null);
  }, [clearMenuTimers]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (
      (activeMenu === "locations" ||
        renderedMenu === "locations" ||
        mobileExpanded === "locations") &&
      locationsList.length === 0
    ) {
      import("@/app/data/locationsData").then((m) => {
        setLocationsList(m.LOCATIONS_DATA);
      });
    }
  }, [activeMenu, renderedMenu, mobileExpanded, locationsList.length]);

  useEffect(() => {
    const handleOpenEnquiry = (e: any) => {
      setEnquiryBoot((prev) => {
        if (prev.mounted) return prev;
        return {
          mounted: true,
          initialOpen: true,
          initialService: e?.detail?.service,
          initialMode: e?.detail?.mode === "meeting" ? "meeting" : "proposal",
        };
      });
    };

    const handleOpenSearch = (e: any) => {
      setSearchBoot((prev) => {
        if (prev.mounted) return prev;
        return {
          mounted: true,
          initialOpen: true,
          initialQuery: e?.detail?.query || "",
        };
      });
    };

    const handleKeyShortcut = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (e.key === "Escape") {
        setActiveMenu(null);
        setIsMobileMenuOpen(false);
        setIsClosingMenu(true);
        if (unmountTimeoutRef.current) clearTimeout(unmountTimeoutRef.current);
        unmountTimeoutRef.current = setTimeout(() => {
          setRenderedMenu(null);
          setIsClosingMenu(false);
        }, 160);
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchBoot((prev) =>
          prev.mounted ? prev : { mounted: true, initialOpen: true, initialQuery: "" }
        );
      } else if (e.key === "/" && !isInput) {
        e.preventDefault();
        setSearchBoot((prev) =>
          prev.mounted ? prev : { mounted: true, initialOpen: true, initialQuery: "" }
        );
      }
    };

    window.addEventListener("open-enquiry-modal", handleOpenEnquiry);
    window.addEventListener("open-global-search", handleOpenSearch);
    window.addEventListener("keydown", handleKeyShortcut);

    return () => {
      window.removeEventListener("open-enquiry-modal", handleOpenEnquiry);
      window.removeEventListener("open-global-search", handleOpenSearch);
      window.removeEventListener("keydown", handleKeyShortcut);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    closeMenusImmediately();
  }, [pathname, closeMenusImmediately]);

  useEffect(() => () => clearMenuTimers(), [clearMenuTimers]);

  const handleMouseEnter = (menu: ActiveMenu) => {
    openMenu(menu);
  };

  const handleMouseLeave = () => {
    clearMenuTimers();
    menuTimeoutRef.current = setTimeout(() => {
      closeMenusWithFade();
    }, 180);
  };

  const toggleMobileSubmenu = (menu: ActiveMenu) => {
    setMobileExpanded((prev) => (prev === menu ? null : menu));
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 select-none"
      style={{
        fontFamily:
          'var(--font-inter), "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {/* Main Navigation Bar matching reference clean single-row Salient header */}
      <div
        className={`transition-all duration-300 border-b ${
          isScrolled
            ? "bg-white/97 backdrop-blur-md border-slate-900/8 shadow-[0_2px_14px_rgba(15,23,42,0.03)]"
            : "bg-white border-transparent"
        }`}
        onMouseLeave={handleMouseLeave}
      >
        <div className="mx-auto px-4 sm:px-7 max-w-full flex items-center justify-between h-[64px] xl:h-[78px]">

          {/* Left: Brand Logo + Left-Aligned Primary Nav (Reference Visual Layout) */}
          <div className="flex items-center gap-6 xl:gap-8 min-w-0">
            <Link
              href="/"
              className="flex items-center focus:outline-none shrink-0 group"
              aria-label="HiveRift Home"
            >
              <Image
                src="/ref-home/hiverift/logo.png"
                alt="HiveRift"
                width={759}
                height={185}
                sizes="(max-width: 640px) 116px, 175px"
                priority
                loading="eager"
                className="h-[26px] sm:h-[32px] xl:h-[38px] w-auto max-w-[116px] sm:max-w-[185px] object-contain block transition-opacity duration-200 group-hover:opacity-85"
              />
            </Link>

            {/* Desktop Nav Items preserving ALL existing triggers, labels, order, and routes */}
            <nav
              aria-label="Main Menu"
              className="hidden xl:flex shrink-0 items-center gap-0.5 2xl:gap-1.5"
            >
              {/* 1. Services Trigger */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("services")}
              >
                <button
                  type="button"
                  onClick={() =>
                    openMenu(activeMenu === "services" ? null : "services")
                  }
                  aria-expanded={activeMenu === "services"}
                  className={`relative px-2.5 py-2 text-[14.5px] font-medium tracking-[-0.01em] transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer after:content-[''] after:absolute after:left-2.5 after:right-2.5 after:bottom-1 after:h-[1.5px] after:bg-[#0f172a] after:origin-left after:transition-transform after:duration-300 ${
                    activeMenu === "services" || pathname.startsWith("/services")
                      ? "text-[#3452ff] after:scale-x-100"
                      : "text-[#0f172a] hover:text-[#3452ff] after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${
                      activeMenu === "services"
                        ? "rotate-180 text-[#3452ff]"
                        : "text-slate-400"
                    }`}
                  />
                </button>
              </div>

              {/* 2. Solutions Trigger */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("solutions")}
              >
                <button
                  type="button"
                  onClick={() =>
                    openMenu(
                      activeMenu === "solutions" ? null : "solutions"
                    )
                  }
                  aria-expanded={activeMenu === "solutions"}
                  className={`relative px-2.5 py-2 text-[14.5px] font-medium tracking-[-0.01em] transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer after:content-[''] after:absolute after:left-2.5 after:right-2.5 after:bottom-1 after:h-[1.5px] after:bg-[#0f172a] after:origin-left after:transition-transform after:duration-300 ${
                    activeMenu === "solutions" ||
                    pathname.startsWith("/solutions")
                      ? "text-[#3452ff] after:scale-x-100"
                      : "text-[#0f172a] hover:text-[#3452ff] after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  <span>Solutions</span>
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${
                      activeMenu === "solutions"
                        ? "rotate-180 text-[#3452ff]"
                        : "text-slate-400"
                    }`}
                  />
                </button>
              </div>

              {/* 3. Industries Trigger */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("industries")}
              >
                <button
                  type="button"
                  onClick={() =>
                    openMenu(
                      activeMenu === "industries" ? null : "industries"
                    )
                  }
                  aria-expanded={activeMenu === "industries"}
                  className={`relative px-2.5 py-2 text-[14.5px] font-medium tracking-[-0.01em] transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer after:content-[''] after:absolute after:left-2.5 after:right-2.5 after:bottom-1 after:h-[1.5px] after:bg-[#0f172a] after:origin-left after:transition-transform after:duration-300 ${
                    activeMenu === "industries" ||
                    pathname.startsWith("/industries")
                      ? "text-[#3452ff] after:scale-x-100"
                      : "text-[#0f172a] hover:text-[#3452ff] after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  <span>Industries</span>
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${
                      activeMenu === "industries"
                        ? "rotate-180 text-[#3452ff]"
                        : "text-slate-400"
                    }`}
                  />
                </button>
              </div>

              {/* 4. Company Trigger */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("company")}
              >
                <button
                  type="button"
                  onClick={() =>
                    openMenu(activeMenu === "company" ? null : "company")
                  }
                  aria-expanded={activeMenu === "company"}
                  className={`relative px-2.5 py-2 text-[14.5px] font-medium tracking-[-0.01em] transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer after:content-[''] after:absolute after:left-2.5 after:right-2.5 after:bottom-1 after:h-[1.5px] after:bg-[#0f172a] after:origin-left after:transition-transform after:duration-300 ${
                    activeMenu === "company"
                      ? "text-[#3452ff] after:scale-x-100"
                      : "text-[#0f172a] hover:text-[#3452ff] after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  <span>Company</span>
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${
                      activeMenu === "company"
                        ? "rotate-180 text-[#3452ff]"
                        : "text-slate-400"
                    }`}
                  />
                </button>
              </div>

              {/* 5. Locations We Serve Trigger */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("locations")}
              >
                <button
                  type="button"
                  onClick={() =>
                    openMenu(
                      activeMenu === "locations" ? null : "locations"
                    )
                  }
                  aria-expanded={activeMenu === "locations"}
                  className={`relative px-2.5 py-2 text-[14.5px] font-medium tracking-[-0.01em] transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer after:content-[''] after:absolute after:left-2.5 after:right-2.5 after:bottom-1 after:h-[1.5px] after:bg-[#0f172a] after:origin-left after:transition-transform after:duration-300 ${
                    activeMenu === "locations"
                      ? "text-[#3452ff] after:scale-x-100"
                      : "text-[#0f172a] hover:text-[#3452ff] after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  <span className="hidden 2xl:inline">Locations We Serve</span>
                  <span className="2xl:hidden">Locations</span>
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${
                      activeMenu === "locations"
                        ? "rotate-180 text-[#3452ff]"
                        : "text-slate-400"
                    }`}
                  />
                </button>
              </div>

              {/* 6. Case Studies Direct Link */}
              <Link
                href="/case-studies"
                className={`relative px-2.5 py-2 text-[14.5px] font-medium tracking-[-0.01em] transition-colors whitespace-nowrap after:content-[''] after:absolute after:left-2.5 after:right-2.5 after:bottom-1 after:h-[1.5px] after:bg-[#0f172a] after:origin-left after:transition-transform after:duration-300 ${
                  pathname === "/case-studies"
                    ? "text-[#3452ff] after:scale-x-100"
                    : "text-[#0f172a] hover:text-[#3452ff] after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                Case Studies
              </Link>

              {/* 7. Pricing Calculator Direct Link */}
              <Link
                href="/pricing-calculator"
                className={`relative px-2.5 py-2 text-[14.5px] font-medium tracking-[-0.01em] transition-colors whitespace-nowrap after:content-[''] after:absolute after:left-2.5 after:right-2.5 after:bottom-1 after:h-[1.5px] after:bg-[#16a34a] after:origin-left after:transition-transform after:duration-300 ${
                  pathname === "/pricing-calculator"
                    ? "text-[#16a34a] after:scale-x-100"
                    : "text-[#0f172a] hover:text-[#16a34a] after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                Pricing Calculator
              </Link>
            </nav>
          </div>

          {/* Right Action Controls preserving Search + Phone + Get Proposal CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 xl:gap-3 ml-auto shrink-0">
            {/* Global Search Button Pill (Active Across All Pages) */}
            <button
              type="button"
              onClick={() => triggerGlobalSearch()}
              className="flex items-center gap-1.5 p-1.5 sm:px-3 sm:py-1.5 rounded-full border border-slate-900/15 bg-slate-50/70 hover:bg-white hover:border-slate-900/35 text-xs text-slate-600 hover:text-[#0f172a] transition-all group cursor-pointer"
              title="Filter keywords & solutions across all industries (Ctrl+K)"
            >
              <Search
                size={13.5}
                className="text-slate-500 group-hover:text-[#3452ff] transition-colors"
              />
              <span className="hidden md:inline truncate max-w-[108px] 2xl:max-w-[140px] text-left font-medium">
                Filter keywords...
              </span>
              <kbd className="hidden 2xl:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-white border border-slate-200 rounded">
                ⌘K
              </kbd>
            </button>

            {/* Quick Call Link matching clean reference nav-call styling */}
            <a
              href="tel:+918814930229"
              className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[14px] font-medium tracking-[-0.01em] text-[#0f172a] hover:text-[#3452ff] transition-colors whitespace-nowrap"
            >
              <Phone size={14} strokeWidth={1.8} />
              <span>Call: 88149 30229</span>
            </a>

            {/* Get Proposal Pill CTA matching reference Salient outline button + wave hover */}
            <button
              type="button"
              onClick={() => triggerEnquiryModal()}
              className="hidden xl:inline-flex items-center justify-center px-[18px] py-[8px] rounded-full border border-slate-900/25 bg-transparent hover:bg-[#0f172a] hover:border-[#0f172a] text-[#0f172a] hover:text-white text-[13.5px] font-medium leading-[1.2] transition-colors duration-200 cursor-pointer whitespace-nowrap group/cta"
            >
              <span className="inline-flex overflow-hidden">
                {"Get Proposal".split("").map((ch, idx) => (
                  <span
                    key={`${idx}-${ch}`}
                    className="inline-block transition-transform duration-300 group-hover/cta:-translate-y-0.5"
                    style={{ transitionDelay: `${idx * 14}ms` }}
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                ))}
              </span>
            </button>

            {/* Mobile Menu CTA + Reference Hamburger ("Menu" + lines) */}
            <div className="flex items-center gap-1.5 sm:gap-2 xl:hidden">
              <button
                type="button"
                onClick={() => triggerEnquiryModal()}
                className="inline-flex items-center px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-slate-900/25 text-[#0f172a] hover:bg-[#0f172a] hover:text-white text-[11.5px] sm:text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                Get Proposal
              </button>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center gap-1 sm:gap-1.5 py-1.5 pl-1 pr-0.5 text-[#0f172a] hover:text-[#3452ff] rounded-lg focus:outline-none cursor-pointer transition-colors"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
              >
                <span className="text-[13px] sm:text-[14px] font-medium tracking-[-0.01em]">
                  Menu
                </span>
                {isMobileMenuOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
              </button>
            </div>
          </div>

        </div>

        {/* ========================================================================= */}
        {/* DESKTOP MEGA MENUS (Floating Reference Rounded Panels + Smooth Transitions) */}
        {/* ========================================================================= */}

          {renderedMenu && (
            <div
              onClick={closeMenusWithFade}
              onMouseEnter={handleMouseLeave}
              className="hidden xl:block hr-mm-backdrop"
              data-closing={isClosingMenu ? "true" : "false"}
              aria-hidden="true"
            />
          )}

          {/* 1. SERVICES MEGA MENU */}
          {renderedMenu === "services" && (
            <div
              key="mega-services"
              onMouseEnter={() => handleMouseEnter("services")}
              onMouseLeave={handleMouseLeave}
              className="hidden xl:block hr-mm-stage"
            >
              <div
                className="hr-mm-panel"
                data-closing={isClosingMenu ? "true" : "false"}
              >
                <div className="hr-mm-surface">
                  <div className="grid grid-cols-12 gap-7 items-stretch">

                    {/* Column 1: Web & Software Development */}
                    <div className="col-span-3 flex flex-col">
                      <div className="hr-mm-col-head">
                        <Code size={15} className="text-[#3452ff]" />
                        <h4 className="hr-mm-col-title">Web &amp; Software</h4>
                      </div>

                      <div className="space-y-1">
                        <Link
                          href="/services/web-development"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 0 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                            <span>› Website Development</span>
                            <span className="hr-mm-tag shrink-0">0.28s</span>
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Next.js 15, React, Sub-second TTFB, 99+ Core Vitals
                          </p>
                        </Link>

                        <Link
                          href="/services/software-development"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 1 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                            <span>› Software Development</span>
                            <span className="hr-mm-tag shrink-0">12ms</span>
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Enterprise Microservices, Go/NestJS, Custom ERP/CRM
                          </p>
                        </Link>

                        <Link
                          href="/services/ui-ux"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 2 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                            <span>› UI/UX Design</span>
                            <span className="hr-mm-tag shrink-0">AAA</span>
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Tokenized Figma Design Systems, WCAG 2.2 AAA Accessibility
                          </p>
                        </Link>
                      </div>
                    </div>

                    {/* Column 2: eCommerce & Mobile */}
                    <div className="col-span-3 flex flex-col">
                      <div className="hr-mm-col-head">
                        <ShoppingCart size={15} className="text-[#3452ff]" />
                        <h4 className="hr-mm-col-title">eCommerce &amp; Mobile</h4>
                      </div>

                      <div className="space-y-1">
                        <Link
                          href="/services/ecommerce"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 3 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                            <span>› eCommerce Development</span>
                            <span className="hr-mm-tag shrink-0">1-Click</span>
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Shopify Plus, Headless Next.js Commerce, Frictionless Checkouts
                          </p>
                        </Link>

                        <Link
                          href="/services/mobile-development"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 4 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                            <span>› Mobile Development</span>
                            <span className="hr-mm-tag shrink-0">60 FPS</span>
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Flutter, React Native, Native iOS (Swift) &amp; Android (Kotlin)
                          </p>
                        </Link>
                      </div>
                    </div>

                    {/* Column 3: AI, Cloud & Marketing */}
                    <div className="col-span-3 flex flex-col">
                      <div className="hr-mm-col-head">
                        <Brain size={15} className="text-[#3452ff]" />
                        <h4 className="hr-mm-col-title">AI, Cloud &amp; Growth</h4>
                      </div>

                      <div className="space-y-1">
                        <Link
                          href="/services/ai-ml"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 5 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                            <span>› AI &amp; Automation</span>
                            <span className="hr-mm-tag shrink-0">Private VPC</span>
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Fine-Tuned LLMs, Grounded RAG, Autonomous Agents
                          </p>
                        </Link>

                        <Link
                          href="/services/cloud-devops"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 6 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                            <span>› Cloud &amp; DevOps</span>
                            <span className="hr-mm-tag shrink-0">Multi-Region</span>
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Kubernetes Multi-AZ, Terraform GitOps, Blue-Green Deploys
                          </p>
                        </Link>

                        <Link
                          href="/services/data-annotation"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 7 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                            <span>› Data Annotation</span>
                            <span className="hr-mm-tag shrink-0">Data QA</span>
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Computer Vision BBoxes, 3D LiDAR, DICOM, RLHF Consensus
                          </p>
                        </Link>

                        <Link
                          href="/services/digital-marketing"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 8 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                            <span>› Digital Marketing</span>
                            <span className="hr-mm-tag shrink-0">Campaign Reporting</span>
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Server-Side Meta CAPI, Technical Schema SEO, Google PMax
                          </p>
                        </Link>
                      </div>
                    </div>

                    {/* Column 4: Engineering Hub Highlight Card */}
                    <div className="col-span-3 hr-mm-spotlight">
                      <div className="relative z-10">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#3452ff]/20 border border-[#3452ff]/35 text-[#93c5fd] text-[10px] font-semibold uppercase tracking-wider mb-3.5">
                          <ShieldCheck size={11} />
                          <span>Full-Spectrum Partner</span>
                        </div>
                        <h4 className="text-[17px] font-semibold tracking-[-0.02em] text-white mb-2 leading-snug">
                          Integrated Digital Capabilities
                        </h4>
                        <p className="text-xs text-slate-300/80 leading-relaxed mb-5">
                          Eliminate multi-agency chaos. We unite software engineering, mobile apps, private AI, and DevOps under a single accountable SLA.
                        </p>
                      </div>

                      <div className="relative z-10 pt-4 border-t border-white/10">
                        <Link
                          href="/services"
                          onClick={closeMenusImmediately}
                          className="hr-mm-spotlight-btn group"
                        >
                          <span>Explore All 9 Services</span>
                          <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          )}

      {/* 2. SOLUTIONS MEGA MENU */}
      {renderedMenu === "solutions" && (
            <div
              key="mega-solutions"
              onMouseEnter={() => handleMouseEnter("solutions")}
              onMouseLeave={handleMouseLeave}
              className="hidden xl:block hr-mm-stage"
            >
              <div
                className="hr-mm-panel"
                data-closing={isClosingMenu ? "true" : "false"}
              >
                <div className="hr-mm-surface">
                  <div className="grid grid-cols-12 gap-7 items-stretch">

                    {/* Column 1: Enterprise Digital Systems */}
                    <div className="col-span-3 flex flex-col">
                      <div className="hr-mm-col-head">
                        <Layers size={15} className="text-[#3452ff]" />
                        <h4 className="hr-mm-col-title">Enterprise Platforms</h4>
                      </div>

                      <div className="space-y-1">
                        <Link
                          href="/services/software-development"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 0 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                            › ERP &amp; CRM
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Custom business workflows, RBAC &amp; database pooling
                          </p>
                        </Link>

                        <Link
                          href="/solutions"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 1 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                            › SaaS Platforms
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Multi-tenant architecture, billing &amp; developer APIs
                          </p>
                        </Link>

                        <Link
                          href="/solutions"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 2 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                            › Business Automation
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Eliminate manual data re-entry and human bottlenecks
                          </p>
                        </Link>

                        <Link
                          href="/solutions"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 3 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                            › API Integrations
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            High-speed REST, GraphQL &amp; legacy mainframe connectors
                          </p>
                        </Link>
                      </div>
                    </div>

                    {/* Column 2: Cloud & Data Solutions */}
                    <div className="col-span-3 flex flex-col">
                      <div className="hr-mm-col-head">
                        <Cloud size={15} className="text-[#3452ff]" />
                        <h4 className="hr-mm-col-title">Cloud &amp; Data Solutions</h4>
                      </div>

                      <div className="space-y-1">
                        <Link
                          href="/services/cloud-devops"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 4 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                            › Cloud &amp; DevOps
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Kubernetes clusters, GitOps automation &amp; FinOps visibility
                          </p>
                        </Link>

                        <Link
                          href="/services/data-annotation"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 5 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                            › Data Annotation
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Annotation workflows for images, LiDAR, DICOM, and text
                          </p>
                        </Link>

                        <Link
                          href="/services/ai-ml"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group"
                          style={{ "--hr-mm-i": 6 } as React.CSSProperties}
                        >
                          <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                            › Predictive AI Engines
                          </div>
                          <p className="text-xs text-[#475569] mt-0.5 line-clamp-1 leading-relaxed">
                            Forecasting, risk modeling &amp; real-time perception
                          </p>
                        </Link>
                      </div>
                    </div>

                    {/* Column 3: Industry Spotlights */}
                    <div className="col-span-3 flex flex-col">
                      <div className="hr-mm-col-head">
                        <Landmark size={15} className="text-[#3452ff]" />
                        <h4 className="hr-mm-col-title">Industry Blueprints</h4>
                      </div>

                      <div className="space-y-1">
                        <Link
                          href="/industries/finance"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group !flex items-center justify-between !py-2.5 text-[13px] font-medium text-[#07090f] hover:text-[#3452ff]"
                          style={{ "--hr-mm-i": 7 } as React.CSSProperties}
                        >
                          <span>Banking &amp; Financial Services</span>
                          <ArrowRight size={12} className="hr-mm-arrow opacity-0 text-[#3452ff]" />
                        </Link>
                        <Link
                          href="/industries/healthcare"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group !flex items-center justify-between !py-2.5 text-[13px] font-medium text-[#07090f] hover:text-[#3452ff]"
                          style={{ "--hr-mm-i": 8 } as React.CSSProperties}
                        >
                          <span>Healthcare &amp; Telemedicine</span>
                          <ArrowRight size={12} className="hr-mm-arrow opacity-0 text-[#3452ff]" />
                        </Link>
                        <Link
                          href="/industries/retail"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group !flex items-center justify-between !py-2.5 text-[13px] font-medium text-[#07090f] hover:text-[#3452ff]"
                          style={{ "--hr-mm-i": 9 } as React.CSSProperties}
                        >
                          <span>Retail &amp; E-Commerce</span>
                          <ArrowRight size={12} className="hr-mm-arrow opacity-0 text-[#3452ff]" />
                        </Link>
                        <Link
                          href="/industries/logistics"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group !flex items-center justify-between !py-2.5 text-[13px] font-medium text-[#07090f] hover:text-[#3452ff]"
                          style={{ "--hr-mm-i": 10 } as React.CSSProperties}
                        >
                          <span>Smart Logistics &amp; WMS</span>
                          <ArrowRight size={12} className="hr-mm-arrow opacity-0 text-[#3452ff]" />
                        </Link>
                        <Link
                          href="/industries/manufacturing"
                          onClick={closeMenusImmediately}
                          className="hr-mm-item group !flex items-center justify-between !py-2.5 text-[13px] font-medium text-[#07090f] hover:text-[#3452ff]"
                          style={{ "--hr-mm-i": 11 } as React.CSSProperties}
                        >
                          <span>Manufacturing &amp; IoT</span>
                          <ArrowRight size={12} className="hr-mm-arrow opacity-0 text-[#3452ff]" />
                        </Link>
                      </div>
                    </div>

                    {/* Column 4: Solutions Highlight Card */}
                    <div className="col-span-3 hr-mm-spotlight">
                      <div className="relative z-10">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#3452ff]/20 border border-[#3452ff]/35 text-[#93c5fd] text-[10px] font-semibold uppercase tracking-wider mb-3.5">
                          <ShieldCheck size={11} />
                          <span>100% Compliant</span>
                        </div>
                        <h4 className="text-[17px] font-semibold tracking-[-0.02em] text-white mb-2 leading-snug">
                          Industry-Specific Solutions
                        </h4>
                        <p className="text-xs text-slate-300/80 leading-relaxed mb-5">
                          Generic software fails because every sector has unique regulations and transaction logic. We build tailored architectures.
                        </p>
                      </div>

                      <div className="relative z-10 pt-4 border-t border-white/10">
                        <Link
                          href="/solutions"
                          onClick={closeMenusImmediately}
                          className="hr-mm-spotlight-btn group"
                        >
                          <span>Explore All 10 Solutions</span>
                          <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
      )}

{/* 3. INDUSTRIES DROPDOWN MENU */}
{
  renderedMenu === "industries" && (
            <div
              key="mega-industries"
              onMouseEnter={() => handleMouseEnter("industries")}
              onMouseLeave={handleMouseLeave}
              className="hidden xl:block hr-mm-stage"
            >
              <div
                className="hr-mm-panel"
                data-closing={isClosingMenu ? "true" : "false"}
              >
                <div className="hr-mm-surface">
                  <div className="grid grid-cols-12 gap-7 items-stretch">

                    {/* Left Column: 10 Industries Grid */}
                    <div className="col-span-9 flex flex-col">
                      <div className="hr-mm-col-head justify-between">
                        <div className="flex items-center gap-2">
                          <Building2 size={15} className="text-[#3452ff]" />
                          <h4 className="hr-mm-col-title">
                            Sector-Specific Digital Architectures
                          </h4>
                        </div>
                        <Link
                          href="/industries"
                          onClick={closeMenusImmediately}
                          className="text-xs font-semibold text-[#3452ff] hover:text-[#2440eb] flex items-center gap-1 group"
                        >
                          <span>View All Industries</span>
                          <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <Link
                          href="/industries/real-estate"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group !items-center"
                          style={{ "--hr-mm-i": 0 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <Building2 size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                              Real Estate &amp; Property
                            </div>
                            <div className="text-[11px] text-[#475569] mt-0.5">
                              Property portals &amp; CRM sync
                            </div>
                          </div>
                          <ArrowRight size={13} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                        </Link>

                        <Link
                          href="/industries/hospitality"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group !items-center"
                          style={{ "--hr-mm-i": 1 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <Plane size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                              Travel &amp; Hospitality
                            </div>
                            <div className="text-[11px] text-[#475569] mt-0.5">
                              Booking engines &amp; travel APIs
                            </div>
                          </div>
                          <ArrowRight size={13} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                        </Link>

                        <Link
                          href="/industries/retail"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group !items-center"
                          style={{ "--hr-mm-i": 2 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <ShoppingBag size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                              Retail &amp; eCommerce
                            </div>
                            <div className="text-[11px] text-[#475569] mt-0.5">
                              Shopify &amp; marketplace sync
                            </div>
                          </div>
                          <ArrowRight size={13} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                        </Link>

                        <Link
                          href="/industries/manufacturing"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group !items-center"
                          style={{ "--hr-mm-i": 3 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <Factory size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                              Manufacturing &amp; Industrial
                            </div>
                            <div className="text-[11px] text-[#475569] mt-0.5">
                              Custom ERP &amp; dealer portals
                            </div>
                          </div>
                          <ArrowRight size={13} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                        </Link>

                        <Link
                          href="/industries/education"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group !items-center"
                          style={{ "--hr-mm-i": 4 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <GraduationCap size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                              Education &amp; E-Learning
                            </div>
                            <div className="text-[11px] text-[#475569] mt-0.5">
                              LMS &amp; live video classrooms
                            </div>
                          </div>
                          <ArrowRight size={13} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                        </Link>

                        <Link
                          href="/industries/healthcare"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group !items-center"
                          style={{ "--hr-mm-i": 5 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <Stethoscope size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                              Healthcare
                            </div>
                            <div className="text-[11px] text-[#475569] mt-0.5">
                              Appointments &amp; patient portals
                            </div>
                          </div>
                          <ArrowRight size={13} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                        </Link>

                        <Link
                          href="/industries/finance"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group !items-center"
                          style={{ "--hr-mm-i": 6 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <Landmark size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                              Finance &amp; Banking
                            </div>
                            <div className="text-[11px] text-[#475569] mt-0.5">
                              Portals &amp; EMI calculators
                            </div>
                          </div>
                          <ArrowRight size={13} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                        </Link>

                        <Link
                          href="/industries/professional-services"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group !items-center"
                          style={{ "--hr-mm-i": 7 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <Briefcase size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                              Professional Services
                            </div>
                            <div className="text-[11px] text-[#475569] mt-0.5">
                              Consulting &amp; client portals
                            </div>
                          </div>
                          <ArrowRight size={13} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                        </Link>

                        <Link
                          href="/industries/food-restaurant"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group !items-center"
                          style={{ "--hr-mm-i": 8 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <Utensils size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                              Restaurants &amp; Food
                            </div>
                            <div className="text-[11px] text-[#475569] mt-0.5">
                              Direct ordering &amp; POS sync
                            </div>
                          </div>
                          <ArrowRight size={13} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                        </Link>

                        <Link
                          href="/industries/startups"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group !items-center"
                          style={{ "--hr-mm-i": 9 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <Rocket size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13px] text-[#07090f] group-hover:text-[#3452ff] transition-colors">
                              Startups &amp; Emerging
                            </div>
                            <div className="text-[11px] text-[#475569] mt-0.5">
                              Rapid MVP &amp; SaaS platforms
                            </div>
                          </div>
                          <ArrowRight size={13} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                        </Link>
                      </div>
                    </div>

                    {/* Right Column: Highlight Card */}
                    <div className="col-span-3 hr-mm-spotlight">
                      <div className="relative z-10">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#3452ff]/20 border border-[#3452ff]/35 text-[#93c5fd] text-[10px] font-semibold uppercase tracking-wider mb-3.5">
                          <Zap size={11} />
                          <span>Zero Lock-in</span>
                        </div>
                        <h4 className="text-[17px] font-semibold tracking-[-0.02em] text-white mb-2 leading-snug">
                          Proven Sector Impact
                        </h4>
                        <p className="text-xs text-slate-300/80 leading-relaxed mb-5">
                          Discover how our verified architectures solve mission-critical compliance, performance, and scaling challenges.
                        </p>
                      </div>

                      <div className="relative z-10 pt-4 border-t border-white/10">
                        <Link
                          href="/industries"
                          onClick={closeMenusImmediately}
                          className="hr-mm-spotlight-btn group"
                        >
                          <span>Browse Industry Blueprints</span>
                          <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          )
}

{/* 4. COMPANY DROPDOWN MENU (About HiveRift & Insights) */}
{
  renderedMenu === "company" && (
            <div
              key="mega-company"
              onMouseEnter={() => handleMouseEnter("company")}
              onMouseLeave={handleMouseLeave}
              className="hidden xl:block hr-mm-stage"
            >
              <div
                className="hr-mm-panel"
                data-closing={isClosingMenu ? "true" : "false"}
              >
                <div className="hr-mm-surface">
                  <div className="grid grid-cols-12 gap-7 items-stretch">

                    {/* Left Column: Company Links */}
                    <div className="col-span-8 flex flex-col">
                      <div className="hr-mm-col-head">
                        <Users size={15} className="text-[#3452ff]" />
                        <h4 className="hr-mm-col-title">
                          About HiveRift &amp; Insights
                        </h4>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <Link
                          href="/about"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group"
                          style={{ "--hr-mm-i": 0 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <Building2 size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                              <span>› About HiveRift</span>
                              <ArrowRight size={12} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                            </div>
                            <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">
                              Our mission, leadership, and engineering standards
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/industries"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group"
                          style={{ "--hr-mm-i": 1 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <Layers size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                              <span>› Industries We Serve</span>
                              <ArrowRight size={12} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                            </div>
                            <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">
                              Specialized solutions tailored across 10 global sectors
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/case-studies"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group"
                          style={{ "--hr-mm-i": 2 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <Briefcase size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                              <span>› Selected Work &amp; Case Studies</span>
                              <ArrowRight size={12} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                            </div>
                            <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">
                              Verified client outcomes, speed benchmarks &amp; ROAS
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/blog"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group"
                          style={{ "--hr-mm-i": 3 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <FileText size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                              <span>› Insights &amp; Engineering Blog</span>
                              <ArrowRight size={12} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                            </div>
                            <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">
                              Deep architectural guides, AI research &amp; Web Vitals
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/careers"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group"
                          style={{ "--hr-mm-i": 4 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <Users size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                              <span>› Careers &amp; Culture</span>
                              <ArrowRight size={12} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                            </div>
                            <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">
                              Join our elite full-stack engineering team
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/contact"
                          onClick={closeMenusImmediately}
                          className="hr-mm-card group"
                          style={{ "--hr-mm-i": 5 } as React.CSSProperties}
                        >
                          <div className="hr-mm-icon">
                            <Phone size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[13.5px] text-[#07090f] group-hover:text-[#3452ff] transition-colors flex items-center justify-between gap-2">
                              <span>› Contact Us</span>
                              <ArrowRight size={12} className="hr-mm-arrow opacity-0 text-[#3452ff] shrink-0" />
                            </div>
                            <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">
                              Talk directly with a lead solutions architect
                            </p>
                          </div>
                        </Link>
                      </div>
                    </div>

                    {/* Right Column: Office & SLA Card */}
                    <div className="col-span-4 hr-mm-spotlight">
                      <div className="relative z-10">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#3452ff]/20 border border-[#3452ff]/35 text-[#93c5fd] text-[10px] font-semibold uppercase tracking-wider mb-3.5">
                          <ShieldCheck size={11} />
                          <span>Direct Leadership Access</span>
                        </div>
                        <h4 className="text-[17px] font-semibold tracking-[-0.02em] text-white mb-2 leading-snug">
                          Global Engineering Headquarters
                        </h4>
                        <p className="text-xs text-slate-300/80 leading-relaxed mb-4">
                          We deliver enterprise software, mobile apps, and AI systems worldwide with dedicated local project managers and 24/7 SRE coverage.
                        </p>
                        <div className="space-y-2 text-xs text-slate-200/90">
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#3452ff]" />
                            <span>Direct Architect Engagement</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#3452ff]" />
                            <span>NDA &amp; 100% IP Code Ownership</span>
                          </div>
                        </div>
                      </div>

                      <div className="relative z-10 pt-5 border-t border-white/10 mt-5">
                        <button
                          type="button"
                          onClick={() => {
                            closeMenusImmediately();
                            triggerEnquiryModal();
                          }}
                          className="hr-mm-spotlight-btn group"
                        >
                          <span>Schedule Consultation</span>
                          <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          )
}

{/* 5. LOCATIONS WE SERVE DROPDOWN MENU (All 30 Locations Included) */}
{
  renderedMenu === "locations" && (
            <div
              key="mega-locations"
              onMouseEnter={() => handleMouseEnter("locations")}
              onMouseLeave={handleMouseLeave}
              className="hidden xl:block hr-mm-stage"
            >
              <div
                className="hr-mm-panel"
                data-closing={isClosingMenu ? "true" : "false"}
              >
                <div className="hr-mm-surface hr-mm-surface-scroll">
                  <div className="grid grid-cols-12 gap-6 items-stretch">

                    {/* Column 1: Delhi Locations (All 10 Items) */}
                    <div className="col-span-3 flex flex-col">
                      <div className="hr-mm-col-head">
                        <MapPin size={15} className="text-[#3452ff]" />
                        <h4 className="hr-mm-col-title">Delhi Hub</h4>
                      </div>

                      <div className="space-y-0.5">
                        {delhiLocations.map((item) => (
                          <Link
                            key={item.slug}
                            href={`/locations/${item.slug}`}
                            onClick={closeMenusImmediately}
                            className="hr-mm-loc-link group"
                          >
                            <span className="truncate">› {item.keyword}</span>
                            <ArrowRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-1 text-[#3452ff]" />
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Column 2: Noida Locations (All 10 Items) */}
                    <div className="col-span-3 flex flex-col">
                      <div className="hr-mm-col-head">
                        <Building2 size={15} className="text-[#3452ff]" />
                        <h4 className="hr-mm-col-title">Noida Hub</h4>
                      </div>

                      <div className="space-y-0.5">
                        {noidaLocations.map((item) => (
                          <Link
                            key={item.slug}
                            href={`/locations/${item.slug}`}
                            onClick={closeMenusImmediately}
                            className="hr-mm-loc-link group"
                          >
                            <span className="truncate">› {item.keyword}</span>
                            <ArrowRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-1 text-[#3452ff]" />
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Column 3: Gurgaon Locations (All 10 Items) */}
                    <div className="col-span-3 flex flex-col">
                      <div className="hr-mm-col-head">
                        <Landmark size={15} className="text-[#3452ff]" />
                        <h4 className="hr-mm-col-title">Gurgaon Hub</h4>
                      </div>

                      <div className="space-y-0.5">
                        {gurgaonLocations.map((item) => (
                          <Link
                            key={item.slug}
                            href={`/locations/${item.slug}`}
                            onClick={closeMenusImmediately}
                            className="hr-mm-loc-link group"
                          >
                            <span className="truncate">› {item.keyword}</span>
                            <ArrowRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-1 text-[#3452ff]" />
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Column 4: Pan-India Delivery Card */}
                    <div className="col-span-3 hr-mm-spotlight">
                      <div className="relative z-10">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#3452ff]/20 border border-[#3452ff]/35 text-[#93c5fd] text-[10px] font-semibold uppercase tracking-wider mb-3.5">
                          <MapPin size={11} />
                          <span>NCR &amp; Global Delivery</span>
                        </div>
                        <h4 className="text-[17px] font-semibold tracking-[-0.02em] text-white mb-2 leading-snug">
                          Office &amp; Remote Architecture
                        </h4>
                        <p className="text-xs text-slate-300/80 leading-relaxed mb-4">
                          In-person technical scoping across Delhi NCR, South Delhi, Dwarka, Noida Sector 62, and DLF Cyber City Gurgaon.
                        </p>
                        <div className="space-y-1.5 text-xs text-slate-200/90">
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#3452ff]" />
                            <span>Direct Architect Engagement</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#3452ff]" />
                            <span>24/7 Global SRE &amp; Support</span>
                          </div>
                        </div>
                      </div>

                      <div className="relative z-10 pt-4 border-t border-white/10 mt-4 space-y-2.5">
                        <Link
                          href="/locations"
                          onClick={closeMenusImmediately}
                          className="hr-mm-spotlight-btn group"
                        >
                          <span>Schedule Location Scoping</span>
                          <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                        </Link>

                        <Link
                          href="/locations"
                          onClick={closeMenusImmediately}
                          className="inline-flex items-center justify-center w-full gap-1.5 text-[11px] text-[#93c5fd] hover:text-white font-semibold transition-colors py-1"
                        >
                          <span>View All 30 Hubs &amp; Interactive Map</span>
                          <ArrowRight size={11} />
                        </Link>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          )
}

{/* ========================================================================= */}
{/* MOBILE NAVIGATION DRAWER (Responsive Reference Accordions for all Menus) */}
{/* ========================================================================= */}

{
  isMobileMenuOpen && (
    <div className="xl:hidden hr-mob-drawer bg-white border-t border-black/8 shadow-[0_24px_54px_-12px_rgba(7,9,15,0.2)] px-4 sm:px-6 md:px-8 py-5 max-h-[85vh] overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <nav className="flex flex-col space-y-2.5" aria-label="Mobile Navigation">

          {/* 1. Mobile Services Accordion */}
          <div className="rounded-2xl overflow-hidden border border-black/[0.07] bg-[#f8f9fc] transition-colors">
            <button
              type="button"
              onClick={() => toggleMobileSubmenu("services")}
              aria-expanded={mobileExpanded === "services"}
              className="w-full px-4 py-3.5 text-left text-[14px] font-semibold text-[#07090f] flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-white border border-black/[0.06] text-[#3452ff] flex items-center justify-center">
                  <Code size={15} />
                </span>
                <span>Services</span>
              </span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  mobileExpanded === "services" ? "rotate-180 text-[#3452ff]" : "text-slate-400"
                }`}
              />
            </button>

            {mobileExpanded === "services" && (
              <div className="hr-mob-sub px-3.5 pb-3.5 pt-2.5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1 border-t border-black/[0.06] bg-white">
                <Link
                  href="/services/web-development"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › Website Development
                </Link>
                <Link
                  href="/services/ecommerce"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › eCommerce Development
                </Link>
                <Link
                  href="/services/software-development"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › Software Development
                </Link>
                <Link
                  href="/services/mobile-development"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › Mobile Development
                </Link>
                <Link
                  href="/services/ai-ml"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › AI &amp; Automation
                </Link>
                <Link
                  href="/services/cloud-devops"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › Cloud &amp; DevOps
                </Link>
                <Link
                  href="/services/data-annotation"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › Data Annotation
                </Link>
                <Link
                  href="/services/digital-marketing"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › Digital Marketing
                </Link>
                <Link
                  href="/services/ui-ux"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › UI/UX Design
                </Link>
                <Link
                  href="/services"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-semibold text-[#3452ff] border-t border-black/[0.06] mt-1 pt-2.5 sm:col-span-2 md:col-span-3"
                >
                  View All 9 Services &rarr;
                </Link>
              </div>
            )}
          </div>

          {/* 2. Mobile Solutions Accordion */}
          <div className="rounded-2xl overflow-hidden border border-black/[0.07] bg-[#f8f9fc] transition-colors">
            <button
              type="button"
              onClick={() => toggleMobileSubmenu("solutions")}
              aria-expanded={mobileExpanded === "solutions"}
              className="w-full px-4 py-3.5 text-left text-[14px] font-semibold text-[#07090f] flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-white border border-black/[0.06] text-[#3452ff] flex items-center justify-center">
                  <Layers size={15} />
                </span>
                <span>Solutions</span>
              </span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  mobileExpanded === "solutions" ? "rotate-180 text-[#3452ff]" : "text-slate-400"
                }`}
              />
            </button>

            {mobileExpanded === "solutions" && (
              <div className="hr-mob-sub px-3.5 pb-3.5 pt-2.5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1 border-t border-black/[0.06] bg-white">
                <Link
                  href="/services/software-development"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › ERP &amp; CRM
                </Link>
                <Link
                  href="/solutions"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › SaaS Platforms
                </Link>
                <Link
                  href="/services/cloud-devops"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › Cloud &amp; DevOps
                </Link>
                <Link
                  href="/solutions"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › Business Automation
                </Link>
                <Link
                  href="/solutions"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › API Integrations
                </Link>
                <Link
                  href="/services/data-annotation"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors"
                >
                  › Data Annotation
                </Link>
                <Link
                  href="/solutions"
                  onClick={closeMenusImmediately}
                  className="block px-3 py-2 text-xs font-semibold text-[#3452ff] border-t border-black/[0.06] mt-1 pt-2.5 sm:col-span-2 md:col-span-3"
                >
                  View All 10 Solutions &rarr;
                </Link>
              </div>
            )}
          </div>

          {/* 3. Mobile Industries Accordion */}
          <div className="rounded-2xl overflow-hidden border border-black/[0.07] bg-[#f8f9fc] transition-colors">
            <button
              type="button"
              onClick={() => toggleMobileSubmenu("industries")}
              aria-expanded={mobileExpanded === "industries"}
              className="w-full px-4 py-3.5 text-left text-[14px] font-semibold text-[#07090f] flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-white border border-black/[0.06] text-[#3452ff] flex items-center justify-center">
                  <Building2 size={15} />
                </span>
                <span>Industries</span>
              </span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  mobileExpanded === "industries" ? "rotate-180 text-[#3452ff]" : "text-slate-400"
                }`}
              />
            </button>

            {mobileExpanded === "industries" && (
              <div className="hr-mob-sub px-3.5 pb-3.5 pt-2.5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1 border-t border-black/[0.06] bg-white">
                <Link href="/industries/real-estate" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Real Estate &amp; Property
                </Link>
                <Link href="/industries/hospitality" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Travel &amp; Hospitality
                </Link>
                <Link href="/industries/retail" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Retail &amp; eCommerce
                </Link>
                <Link href="/industries/manufacturing" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Manufacturing &amp; Industrial
                </Link>
                <Link href="/industries/education" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Education &amp; E-Learning
                </Link>
                <Link href="/industries/healthcare" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Healthcare
                </Link>
                <Link href="/industries/finance" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Finance &amp; Financial Services
                </Link>
                <Link href="/industries/professional-services" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Professional Services
                </Link>
                <Link href="/industries/food-restaurant" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Restaurants &amp; Food Businesses
                </Link>
                <Link href="/industries/startups" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Startups &amp; Emerging Businesses
                </Link>
                <Link href="/industries" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-semibold text-[#3452ff] border-t border-black/[0.06] mt-1 pt-2.5 sm:col-span-2 md:col-span-3">
                  View All Industries &rarr;
                </Link>
              </div>
            )}
          </div>

          {/* 4. Mobile Company Accordion */}
          <div className="rounded-2xl overflow-hidden border border-black/[0.07] bg-[#f8f9fc] transition-colors">
            <button
              type="button"
              onClick={() => toggleMobileSubmenu("company")}
              aria-expanded={mobileExpanded === "company"}
              className="w-full px-4 py-3.5 text-left text-[14px] font-semibold text-[#07090f] flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-white border border-black/[0.06] text-[#3452ff] flex items-center justify-center">
                  <Users size={15} />
                </span>
                <span>Company</span>
              </span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  mobileExpanded === "company" ? "rotate-180 text-[#3452ff]" : "text-slate-400"
                }`}
              />
            </button>

            {mobileExpanded === "company" && (
              <div className="hr-mob-sub px-3.5 pb-3.5 pt-2.5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1 border-t border-black/[0.06] bg-white">
                <Link href="/about" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › About HiveRift
                </Link>
                <Link href="/industries" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Industries We Serve
                </Link>
                <Link href="/case-studies" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Selected Work &amp; Case Studies
                </Link>
                <Link href="/blog" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Insights &amp; Blog
                </Link>
                <Link href="/careers" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Careers
                </Link>
                <Link href="/contact" onClick={closeMenusImmediately} className="block px-3 py-2 text-xs font-medium text-[#0f172a] hover:text-[#3452ff] hover:bg-[#f5f7ff] rounded-xl transition-colors">
                  › Contact Us
                </Link>
              </div>
            )}
          </div>

          {/* 5. Mobile Locations We Serve Accordion */}
          <div className="rounded-2xl overflow-hidden border border-black/[0.07] bg-[#f8f9fc] transition-colors">
            <button
              type="button"
              onClick={() => toggleMobileSubmenu("locations")}
              aria-expanded={mobileExpanded === "locations"}
              className="w-full px-4 py-3.5 text-left text-[14px] font-semibold text-[#07090f] flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-white border border-black/[0.06] text-[#3452ff] flex items-center justify-center">
                  <MapPin size={15} />
                </span>
                <span>Locations We Serve</span>
              </span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  mobileExpanded === "locations" ? "rotate-180 text-[#3452ff]" : "text-slate-400"
                }`}
              />
            </button>

            {mobileExpanded === "locations" && (
              <div className="hr-mob-sub px-3.5 pb-4 pt-3 space-y-4 border-t border-black/[0.06] bg-white">
                {/* Delhi NCR Quick Link Banner */}
                <Link
                  href="/locations"
                  onClick={closeMenusImmediately}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#07090f] text-white group"
                >
                  <div className="flex items-center gap-2.5">
                    <MapPin size={16} className="text-[#93c5fd]" />
                    <div>
                      <div className="text-xs font-semibold text-white">Delhi NCR Service Matrix</div>
                      <div className="text-[10px] text-slate-300">Explore interactive map &amp; 30 active hubs</div>
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-[#93c5fd] group-hover:translate-x-1 transition-transform" />
                </Link>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {/* Delhi Hub */}
                  <div>
                    <div className="text-[11px] font-semibold text-[#3452ff] uppercase tracking-wider mb-1.5 pb-1 border-b border-black/[0.06]">
                      Delhi Hub
                    </div>
                    <div className="space-y-0.5">
                      {delhiLocations.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/locations/${item.slug}`}
                          onClick={closeMenusImmediately}
                          className="block py-1 text-[11.5px] font-medium text-[#334155] hover:text-[#3452ff] hover:translate-x-0.5 transition-all"
                        >
                          › {item.keyword}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Noida Hub */}
                  <div>
                    <div className="text-[11px] font-semibold text-[#3452ff] uppercase tracking-wider mb-1.5 pb-1 border-b border-black/[0.06]">
                      Noida Hub
                    </div>
                    <div className="space-y-0.5">
                      {noidaLocations.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/locations/${item.slug}`}
                          onClick={closeMenusImmediately}
                          className="block py-1 text-[11.5px] font-medium text-[#334155] hover:text-[#3452ff] hover:translate-x-0.5 transition-all"
                        >
                          › {item.keyword}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Gurgaon Hub */}
                  <div>
                    <div className="text-[11px] font-semibold text-[#3452ff] uppercase tracking-wider mb-1.5 pb-1 border-b border-black/[0.06]">
                      Gurgaon / Gurugram Hub
                    </div>
                    <div className="space-y-0.5">
                      {gurgaonLocations.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/locations/${item.slug}`}
                          onClick={closeMenusImmediately}
                          className="block py-1 text-[11.5px] font-medium text-[#334155] hover:text-[#3452ff] hover:translate-x-0.5 transition-all"
                        >
                          › {item.keyword}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 5. Case Studies Direct Link */}
          <Link
            href="/case-studies"
            onClick={closeMenusImmediately}
            className="px-4 py-3.5 rounded-2xl border border-black/[0.07] bg-[#f8f9fc] text-[14px] font-semibold text-[#07090f] flex items-center justify-between hover:bg-[#f5f7ff] hover:text-[#3452ff] transition-colors"
          >
            <span>Case Studies</span>
            <ArrowRight size={15} className="text-[#3452ff]" />
          </Link>

          {/* 6. Pricing Calculator Direct Link */}
          <Link
            href="/pricing-calculator"
            onClick={closeMenusImmediately}
            className="px-4 py-3.5 rounded-2xl border border-emerald-500/20 bg-emerald-50/70 text-[14px] font-semibold text-emerald-900 flex items-center justify-between hover:bg-emerald-100/70 hover:text-emerald-700 transition-colors"
          >
            <span>Pricing Calculator</span>
            <ArrowRight size={15} className="text-emerald-600" />
          </Link>

          {/* Action Buttons in Mobile Drawer */}
          <div className="pt-3 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                closeMenusImmediately();
                triggerEnquiryModal();
              }}
              className="w-full py-3.5 rounded-full bg-[#3452ff] hover:bg-[#2440eb] text-white font-semibold text-sm shadow-[0_12px_28px_rgba(52,82,255,0.3)] flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Calendar size={16} />
              <span>Get Proposal</span>
            </button>

            <a
              href="tel:+918814930229"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#f0f2f6] hover:bg-[#e5e8f0] text-[#07090f] text-xs font-semibold border border-black/[0.06] transition-colors"
            >
              <Phone size={14} className="text-[#3452ff]" />
              <span>Call: 88149 30229</span>
            </a>
          </div>

        </nav>
      </div>

    </div>
  )
}

      </div >

{
  enquiryBoot.mounted && (
    <DynamicEnquiryModal
      initialOpen={enquiryBoot.initialOpen}
      initialService={enquiryBoot.initialService}
      initialMode={enquiryBoot.initialMode}
    />
  )
}
{
  searchBoot.mounted && (
    <DynamicGlobalSearchModal
      initialOpen={searchBoot.initialOpen}
      initialQuery={searchBoot.initialQuery}
    />
  )
}
    </header >
  );
}