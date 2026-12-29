"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { trackHomeEvent } from "./homeAnalytics";

interface NavLinkItem {
  label: string;
  href: string;
  desc?: string;
}

const SERVICES_MENU: NavLinkItem[] = [
  { label: "Custom Web Development", href: "/services/web-development", desc: "Next.js, React & business web platforms" },
  { label: "Custom Software Development", href: "/services/software-development", desc: "Tailored internal tools & portals" },
  { label: "ERP & CRM Development", href: "/services/software-development", desc: "Multi-department operational systems" },
  { label: "eCommerce Development", href: "/services/ecommerce", desc: "Shopify, WooCommerce & headless stores" },
  { label: "Mobile App Development", href: "/services/mobile-development", desc: "Android, iOS, Flutter & React Native" },
  { label: "AI & Machine Learning", href: "/services/ai-ml", desc: "RAG assistants & workflow intelligence" },
  { label: "Cloud & DevOps", href: "/services/cloud-devops", desc: "AWS, Docker, Kubernetes & CI/CD" },
  { label: "UI/UX Design", href: "/services/ui-ux", desc: "Research-led product & interface design" },
  { label: "SEO & Digital Marketing", href: "/services/digital-marketing", desc: "Technical SEO, local SEO & paid growth" },
];

const SOLUTIONS_MENU: NavLinkItem[] = [
  { label: "Enterprise Solutions", href: "/solutions", desc: "Integrated software architecture for growing teams" },
  { label: "Business Automation", href: "/solutions", desc: "Streamlined approvals, alerts & system sync" },
  { label: "AI Solutions", href: "/services/ai-ml", desc: "Practical LLM assistants & private knowledge tools" },
  { label: "eCommerce Solutions", href: "/services/ecommerce", desc: "Conversion-ready storefronts & checkout flows" },
];

const INDUSTRIES_MENU: NavLinkItem[] = [
  { label: "Real Estate", href: "/industries/real-estate" },
  { label: "Healthcare", href: "/industries/healthcare" },
  { label: "Finance", href: "/industries/finance" },
  { label: "Retail & eCommerce", href: "/industries/retail" },
  { label: "SaaS & Startups", href: "/industries/startups" },
  { label: "Logistics", href: "/industries/logistics" },
  { label: "Legal", href: "/industries/legal" },
  { label: "Manufacturing", href: "/industries/manufacturing" },
];

const COMPANY_MENU: NavLinkItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

type OpenMenu = "services" | "solutions" | "industries" | "company" | null;

export function HomeHeader() {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<OpenMenu>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openDropdown = (key: OpenMenu) => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpenMenu(key);
  };

  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 120);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs"
          : "bg-white border-b border-slate-100"
      }`}
      onMouseLeave={scheduleClose}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
          aria-label="HiveRift Softwares Pvt. Ltd. - Home"
        >
          <img
            src="/ref-home/hiverift/logo.png"
            alt="HiveRift Softwares Pvt. Ltd."
            className="h-9 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
          <Link
            href="/"
            className="px-3 py-2 text-sm font-medium text-slate-800 hover:text-blue-700 rounded-md transition-colors"
            onMouseEnter={() => openDropdown(null)}
          >
            Home
          </Link>

          {/* Services Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => openDropdown("services")}
          >
            <button
              type="button"
              aria-expanded={openMenu === "services"}
              aria-haspopup="true"
              onClick={() => setOpenMenu(openMenu === "services" ? null : "services")}
              className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                openMenu === "services"
                  ? "text-blue-700 bg-slate-50"
                  : "text-slate-800 hover:text-blue-700"
              }`}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === "services" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMenu === "services" && (
              <div
                onMouseEnter={() => openDropdown("services")}
                className="absolute left-1/2 top-full mt-2 w-[720px] -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-5 shadow-xl"
              >
                <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Engineering &amp; Digital Services
                  </span>
                  <Link
                    href="/services"
                    onClick={() => setOpenMenu(null)}
                    className="text-xs font-semibold text-blue-700 hover:text-blue-800"
                  >
                    View all services &rarr;
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {SERVICES_MENU.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => {
                        trackHomeEvent("service_page_click", {
                          service_name: item.label,
                          placement: "header_nav",
                        });
                        setOpenMenu(null);
                      }}
                      className="rounded-lg p-2.5 hover:bg-slate-50 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900">
                        {item.label}
                      </div>
                      {item.desc && (
                        <div className="mt-0.5 text-xs text-slate-600 leading-snug">
                          {item.desc}
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => openDropdown("solutions")}
          >
            <button
              type="button"
              aria-expanded={openMenu === "solutions"}
              aria-haspopup="true"
              onClick={() => setOpenMenu(openMenu === "solutions" ? null : "solutions")}
              className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                openMenu === "solutions"
                  ? "text-blue-700 bg-slate-50"
                  : "text-slate-800 hover:text-blue-700"
              }`}
            >
              Solutions
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === "solutions" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMenu === "solutions" && (
              <div
                onMouseEnter={() => openDropdown("solutions")}
                className="absolute left-0 top-full mt-2 w-80 rounded-xl border border-slate-200 bg-white p-3 shadow-xl"
              >
                {SOLUTIONS_MENU.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-lg p-2.5 hover:bg-slate-50 transition-colors"
                  >
                    <div className="text-sm font-semibold text-slate-900">
                      {item.label}
                    </div>
                    {item.desc && (
                      <div className="mt-0.5 text-xs text-slate-600">
                        {item.desc}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Industries Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => openDropdown("industries")}
          >
            <button
              type="button"
              aria-expanded={openMenu === "industries"}
              aria-haspopup="true"
              onClick={() => setOpenMenu(openMenu === "industries" ? null : "industries")}
              className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                openMenu === "industries"
                  ? "text-blue-700 bg-slate-50"
                  : "text-slate-800 hover:text-blue-700"
              }`}
            >
              Industries
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === "industries" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMenu === "industries" && (
              <div
                onMouseEnter={() => openDropdown("industries")}
                className="absolute left-1/2 top-full mt-2 w-[440px] -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-4 shadow-xl"
              >
                <div className="mb-2.5 flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Industries We Serve
                  </span>
                  <Link
                    href="/industries"
                    onClick={() => setOpenMenu(null)}
                    className="text-xs font-semibold text-blue-700 hover:text-blue-800"
                  >
                    All industries &rarr;
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {INDUSTRIES_MENU.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      className="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-blue-700 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/case-studies"
            className="px-3 py-2 text-sm font-medium text-slate-800 hover:text-blue-700 rounded-md transition-colors"
            onMouseEnter={() => openDropdown(null)}
          >
            Portfolio
          </Link>

          <Link
            href="/blog"
            className="px-3 py-2 text-sm font-medium text-slate-800 hover:text-blue-700 rounded-md transition-colors"
            onMouseEnter={() => openDropdown(null)}
          >
            Insights
          </Link>

          {/* Company Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => openDropdown("company")}
          >
            <button
              type="button"
              aria-expanded={openMenu === "company"}
              aria-haspopup="true"
              onClick={() => setOpenMenu(openMenu === "company" ? null : "company")}
              className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                openMenu === "company"
                  ? "text-blue-700 bg-slate-50"
                  : "text-slate-800 hover:text-blue-700"
              }`}
            >
              Company
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === "company" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMenu === "company" && (
              <div
                onMouseEnter={() => openDropdown("company")}
                className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"
              >
                {COMPANY_MENU.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-blue-700 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

        </nav>

        {/* Right Utility & CTA */}
        <div className="hidden xl:flex items-center gap-3">
          <a
            href="tel:+918814930229"
            onClick={() => trackHomeEvent("phone_click", { placement: "header" })}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-blue-700 transition-colors"
          >
            <Phone className="h-4 w-4 text-blue-700" />
            <span>+91 88149 30229</span>
          </a>
          <a
            href="#proposal-section"
            onClick={() =>
              trackHomeEvent("consultation_cta_click", {
                cta_label: "Get Proposal",
                placement: "header",
              })
            }
            className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            Get Proposal
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex xl:hidden items-center gap-2">
          <a
            href="#proposal-section"
            onClick={() =>
              trackHomeEvent("consultation_cta_click", {
                cta_label: "Get Proposal",
                placement: "mobile_header",
              })
            }
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            Get Proposal
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-800 hover:bg-slate-50"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[74px] bottom-0 z-50 overflow-y-auto bg-white border-t border-slate-200 px-4 py-5">
          <nav aria-label="Mobile navigation" className="mx-auto max-w-lg space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-900 hover:bg-slate-50"
            >
              Home
            </Link>

            {/* Mobile Services */}
            <div>
              <button
                type="button"
                aria-expanded={mobileAccordion === "services"}
                onClick={() =>
                  setMobileAccordion(mobileAccordion === "services" ? null : "services")
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-slate-900 hover:bg-slate-50"
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "services" && (
                <div className="mt-1 space-y-1 pl-4 border-l-2 border-slate-100 ml-3">
                  {SERVICES_MENU.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => {
                        trackHomeEvent("service_page_click", {
                          service_name: item.label,
                          placement: "mobile_nav",
                        });
                        setMobileOpen(false);
                      }}
                      className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:text-blue-700"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Solutions */}
            <div>
              <button
                type="button"
                aria-expanded={mobileAccordion === "solutions"}
                onClick={() =>
                  setMobileAccordion(mobileAccordion === "solutions" ? null : "solutions")
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-slate-900 hover:bg-slate-50"
              >
                Solutions
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "solutions" && (
                <div className="mt-1 space-y-1 pl-4 border-l-2 border-slate-100 ml-3">
                  {SOLUTIONS_MENU.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:text-blue-700"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Industries */}
            <div>
              <button
                type="button"
                aria-expanded={mobileAccordion === "industries"}
                onClick={() =>
                  setMobileAccordion(mobileAccordion === "industries" ? null : "industries")
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-slate-900 hover:bg-slate-50"
              >
                Industries
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "industries" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "industries" && (
                <div className="mt-1 space-y-1 pl-4 border-l-2 border-slate-100 ml-3">
                  {INDUSTRIES_MENU.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:text-blue-700"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/case-studies"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-900 hover:bg-slate-50"
            >
              Portfolio
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-900 hover:bg-slate-50"
            >
              Insights
            </Link>

            {/* Mobile Company */}
            <div>
              <button
                type="button"
                aria-expanded={mobileAccordion === "company"}
                onClick={() =>
                  setMobileAccordion(mobileAccordion === "company" ? null : "company")
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-slate-900 hover:bg-slate-50"
              >
                Company
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "company" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "company" && (
                <div className="mt-1 space-y-1 pl-4 border-l-2 border-slate-100 ml-3">
                  {COMPANY_MENU.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:text-blue-700"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 mt-4 border-t border-slate-200 space-y-3">
              <a
                href="#proposal-section"
                onClick={() => {
                  trackHomeEvent("consultation_cta_click", {
                    cta_label: "Get Proposal",
                    placement: "mobile_drawer",
                  });
                  setMobileOpen(false);
                }}
                className="flex w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Get Proposal
              </a>
              <a
                href="tel:+918814930229"
                onClick={() => trackHomeEvent("phone_click", { placement: "mobile_drawer" })}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-900"
              >
                <Phone className="h-4 w-4 text-blue-700" />
                Call +91 88149 30229
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
