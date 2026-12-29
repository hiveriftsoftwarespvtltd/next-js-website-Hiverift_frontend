"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

interface FooterLinkItem {
  label: string;
  href: string;
}

const SERVICES_LINKS: FooterLinkItem[] = [
  { label: "Website Development", href: "/services/web-development" },
  { label: "Custom Software Development", href: "/services/software-development" },
  { label: "Mobile App Development", href: "/services/mobile-development" },
  { label: "UI/UX Design", href: "/services/ui-ux" },
  { label: "E-commerce Development", href: "/services/ecommerce" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "Search Engine Optimization (SEO)", href: "/services/digital-marketing#seo" },
  { label: "Google Ads Management", href: "/services/digital-marketing#google-ads" },
  { label: "Meta Ads Management", href: "/services/digital-marketing#meta-ads" },
  { label: "AI Development & Automation", href: "/services/ai-ml" },
  { label: "CRM & ERP Development", href: "/services/software-development#erp-crm" },
  { label: "Website Maintenance & Hosting", href: "/services/cloud-devops" },
];

const SOLUTIONS_LINKS: FooterLinkItem[] = [
  { label: "Business Automation", href: "/solutions#business-automation" },
  { label: "AI-Powered Business Solutions", href: "/services/ai-ml" },
  { label: "CRM Solutions", href: "/solutions#crm" },
  { label: "ERP Solutions", href: "/solutions#erp" },
  { label: "E-commerce Solutions", href: "/services/ecommerce" },
  { label: "Lead Generation Systems", href: "/services/digital-marketing" },
  { label: "Marketing Automation", href: "/solutions#marketing-automation" },
  { label: "Custom Business Software", href: "/services/software-development" },
];

const INDUSTRIES_LINKS: FooterLinkItem[] = [
  { label: "Real Estate", href: "/industries/real-estate" },
  { label: "Education", href: "/industries/education" },
  { label: "Healthcare", href: "/industries/healthcare" },
  { label: "Travel & Tourism", href: "/industries/hospitality" },
  { label: "E-commerce & Retail", href: "/industries/retail" },
  { label: "Finance", href: "/industries/finance" },
  { label: "Manufacturing", href: "/industries/manufacturing" },
  { label: "Professional Services", href: "/industries/professional-services" },
];

const COMPANY_LINKS: FooterLinkItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Our Projects", href: "/case-studies" },
  { label: "Case Studies", href: "/case-studies#case-studies" },
  { label: "Pricing", href: "/pricing-calculator" },
  { label: "Contact Us", href: "/contact" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
];

const LEGAL_LINKS: FooterLinkItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cookie Policy", href: "/privacy#cookies" },
  { label: "Refund Policy", href: "/terms#refund" },
];

function FooterAccordionColumn({
  id,
  title,
  links,
  openId,
  onToggle,
}: {
  id: string;
  title: string;
  links: FooterLinkItem[];
  openId: string | null;
  onToggle: (id: string) => void;
}) {
  const isOpen = openId === id;
  return (
    <div className="border-b border-white/10 md:border-none pb-3 md:pb-0">
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between md:pointer-events-none text-left py-1.5 md:py-0"
      >
        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
          {title}
        </h3>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 transition-transform duration-200 md:hidden ${
            isOpen ? "rotate-180 text-[#93a8ff]" : ""
          }`}
        />
      </button>

      <ul
        className={`mt-3 space-y-2.5 text-[13.5px] leading-snug ${
          isOpen ? "block" : "hidden md:block"
        }`}
      >
        {links.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="text-slate-400 hover:text-white hover:translate-x-0.5 inline-block transition-all duration-150 no-underline"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HomeObsidianFooter() {
  const [openMobileCol, setOpenMobileCol] = useState<string | null>("services");

  const handleToggleCol = (id: string) => {
    setOpenMobileCol((prev) => (prev === id ? null : id));
  };

  return (
    <footer
      id="contact-footer"
      aria-label="Global Footer"
      className="relative bg-[#07090f] text-slate-300 border-t border-white/10 overflow-hidden"
      style={{
        fontFamily:
          'var(--font-inter), "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {/* Subtle Cobalt Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 w-[520px] h-[420px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(52, 82, 255, 0.42), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 w-[460px] h-[380px] rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(52, 82, 255, 0.32), transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-10 lg:pt-20 lg:pb-12">
        {/* 6-Column Enterprise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-7 pb-12 lg:pb-16">
          {/* Column 1 — HiveRift Branding */}
          <div className="md:col-span-2 lg:col-span-3 space-y-4">
            <Link
              href="/"
              className="inline-block transition-opacity hover:opacity-90"
              aria-label="HiveRift Home"
            >
              <img
                src="/ref-home/hiverift/logo-light.png"
                alt="HiveRift Softwares Pvt. Ltd."
                className="h-9 w-auto object-contain block"
              />
            </Link>

            <p className="text-sm font-semibold text-[#93a8ff] tracking-tight">
              Websites and Marketing Powered by AI
            </p>

            <p className="text-[13.5px] leading-relaxed text-slate-400 max-w-sm">
              HiveRift Softwares Pvt. Ltd. is a full-stack technology and
              digital growth agency delivering high-converting websites, custom
              software, AI automation, eCommerce platforms, and ROI-driven
              performance marketing for ambitious businesses worldwide.
            </p>

            {/* Social Media Links with Authentic Platform Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://www.linkedin.com/company/hiverift-softwares"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HiveRift on LinkedIn"
                className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-[#3452ff] border border-white/12 hover:border-[#3452ff] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/hiverift.global/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HiveRift on Instagram"
                className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-[#3452ff] border border-white/12 hover:border-[#3452ff] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200"
              >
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
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/hiveriftsoftware"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HiveRift on Facebook"
                className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-[#3452ff] border border-white/12 hover:border-[#3452ff] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>

              <a
                href="https://youtube.com/@hiveriftsoftwaresprivatelimite"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HiveRift on YouTube"
                className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-[#3452ff] border border-white/12 hover:border-[#3452ff] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.6 28.6 0 0 0 1.96 12a28.6 28.6 0 0 0 .46 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22.04 12a28.6 28.6 0 0 0-.46-4.81zM10 15V9l5.2 3-5.2 3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 — Services */}
          <div className="lg:col-span-2">
            <FooterAccordionColumn
              id="services"
              title="Services"
              links={SERVICES_LINKS}
              openId={openMobileCol}
              onToggle={handleToggleCol}
            />
          </div>

          {/* Column 3 — Solutions */}
          <div className="lg:col-span-2">
            <FooterAccordionColumn
              id="solutions"
              title="Solutions"
              links={SOLUTIONS_LINKS}
              openId={openMobileCol}
              onToggle={handleToggleCol}
            />
          </div>

          {/* Column 4 — Industries */}
          <div className="lg:col-span-2">
            <FooterAccordionColumn
              id="industries"
              title="Industries"
              links={INDUSTRIES_LINKS}
              openId={openMobileCol}
              onToggle={handleToggleCol}
            />
          </div>

          {/* Column 5 — Company */}
          <div className="lg:col-span-1">
            <FooterAccordionColumn
              id="company"
              title="Company"
              links={COMPANY_LINKS}
              openId={openMobileCol}
              onToggle={handleToggleCol}
            />
          </div>

          {/* Column 6 — Contact Information */}
          <div className="md:col-span-2 lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
              Contact
            </h3>

            <div className="space-y-3 text-[13.5px]">
              <a
                href="mailto:info@hiverift.com"
                className="flex items-start gap-2.5 text-slate-300 hover:text-white transition-colors no-underline"
              >
                <Mail className="w-4 h-4 text-[#93a8ff] shrink-0 mt-0.5" />
                <span className="break-all">info@hiverift.com</span>
              </a>

              <a
                href="tel:+918814930229"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors no-underline font-medium"
              >
                <Phone className="w-4 h-4 text-[#93a8ff] shrink-0" />
                <span>+91 88149 30229</span>
              </a>

              <div className="flex items-start gap-2.5 text-slate-400 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#93a8ff] shrink-0 mt-0.5" />
                <span>
                  A49, 4th Floor, Block A, CRPF Road, Sector 8, Dwarka, New
                  Delhi, Delhi 110077
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3452ff] hover:bg-[#2440eb] text-white text-xs font-semibold transition-colors no-underline"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/pricing-calculator"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-slate-200 hover:text-white text-xs font-semibold transition-colors no-underline"
              >
                <span>Estimate Project Cost</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Bottom Legal Bar */}
        <div className="pt-7 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-400">
          <p className="text-slate-400 m-0">
            Copyright &copy; 2026 HiveRift Softwares Pvt. Ltd. All rights
            reserved.
          </p>

          <nav
            aria-label="Legal Navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-slate-400 hover:text-white transition-colors no-underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
