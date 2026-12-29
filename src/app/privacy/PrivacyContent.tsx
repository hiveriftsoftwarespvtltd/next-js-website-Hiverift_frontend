"use client";

import Link from "next/link";
import { ArrowLeft, Database, Mail, Phone, MapPin, Fingerprint, Eye, ShieldCheck } from "lucide-react";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { SimplexGradientCanvas } from "@/app/components/home/SimplexGradientCanvas";

export default function PrivacyContent() {
  return (
    <ServiceDetailShell>
      {/* Hero Section - Obsidian + Cobalt Reference Header */}
      <section className="hr-srv-hero-stage" aria-label="Privacy Policy">
        <div className="hr-srv-hero-panel !min-h-[380px]">
          <SimplexGradientCanvas color1="#000775" speed={850} blendingMode="organic" />

          <div data-srv-hero-parallax="" className="hr-srv-hero-inner max-w-5xl mx-auto">
            <div className="hr-srv-breadcrumb" data-srv-hero-fade="">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link href="/" className="hr-srv-back-pill">
                  <ArrowLeft size={14} />
                  <span>Home</span>
                </Link>
                <span className="hr-srv-back-pill cursor-default">Privacy Policy</span>
              </div>

              <div className="hr-srv-eyebrow">
                <Fingerprint size={13} />
                <span>Data Privacy &amp; Security Standards</span>
              </div>
            </div>

            <div className="max-w-3xl">
              <h1 className="hr-srv-h1">
                <span className="hr-srv-word-mask">
                  <span className="hr-srv-word">Privacy</span>
                </span>{" "}
                <span className="hr-srv-word-mask">
                  <span className="hr-srv-word hr-srv-h1-accent">Policy</span>
                </span>
              </h1>

              <p className="hr-srv-hero-lead" data-srv-hero-fade="">
                We take intellectual property and client privacy seriously. This policy details how HiveRift collects, protects, and governs client and visitor data in accordance with international standards and India&apos;s DPDP Act 2023.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Privacy Content */}
      <section className="hr-srv-section-white border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="space-y-14">
            <div className="grid md:grid-cols-3 gap-6 pb-12 border-b border-black/10" data-srv-stagger="">
              <div data-srv-card="" className="hr-srv-card-cool p-7 flex flex-col items-center text-center">
                <div className="hr-srv-icon-box mb-4">
                  <Eye size={20} />
                </div>
                <h4 className="font-semibold text-xs uppercase tracking-[0.14em] text-slate-950 mb-2">
                  Transparency
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We tell you exactly what we do with data.
                </p>
              </div>
              <div data-srv-card="" className="hr-srv-card-cool p-7 flex flex-col items-center text-center">
                <div className="hr-srv-icon-box mb-4">
                  <Database size={20} />
                </div>
                <h4 className="font-semibold text-xs uppercase tracking-[0.14em] text-slate-950 mb-2">
                  Security
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Encrypted storage and secure servers.
                </p>
              </div>
              <div data-srv-card="" className="hr-srv-card-cool p-7 flex flex-col items-center text-center">
                <div className="hr-srv-icon-box mb-4">
                  <ShieldCheck size={20} />
                </div>
                <h4 className="font-semibold text-xs uppercase tracking-[0.14em] text-slate-950 mb-2">
                  Compliance
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Aligned with India&apos;s DPDP Act 2023.
                </p>
              </div>
            </div>

            <div className="space-y-8 text-slate-600 text-base leading-relaxed">
              <div data-srv-reveal="" className="hr-srv-card p-7 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-950 mb-3">
                  1. Who We Are
                </h2>
                <p>
                  HiveRift Softwares Pvt. Ltd. is a company registered in India, with its principal office at 4th Floor, A-49, (New) CRPF Rd, Block A, Sector 8 Dwarka, New Delhi, Delhi, 110077. For privacy matters, contact: info@hiverift.com.
                </p>
              </div>

              <div data-srv-reveal="" className="hr-srv-card p-7 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-950 mb-4">
                  2. What Data We Collect
                </h2>
                <ul className="space-y-3 list-none pl-0">
                  <li className="flex gap-3 items-start">
                    <span className="w-2 h-2 bg-[#3452ff] rounded-full mt-2 flex-shrink-0" />
                    <span>
                      <strong className="text-slate-950 font-semibold">Contact form data:</strong> Name, email, phone number, and project details.
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <span className="w-2 h-2 bg-[#3452ff] rounded-full mt-2 flex-shrink-0" />
                    <span>
                      <strong className="text-slate-950 font-semibold">Cookies &amp; analytics:</strong> Google Analytics 4, Google Tag Manager, and Meta (Facebook) Pixel data to understand visitor behavior, measure campaign performance, and improve our website.
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <span className="w-2 h-2 bg-[#3452ff] rounded-full mt-2 flex-shrink-0" />
                    <span>
                      <strong className="text-slate-950 font-semibold">Marketing data:</strong> If you subscribe to our newsletter.
                    </span>
                  </li>
                </ul>
              </div>

              <div data-srv-reveal="" className="hr-srv-card p-7 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-950 mb-3">
                  3. How We Use Your Data
                </h2>
                <p>
                  To respond to your enquiries, deliver our services, and improve our website. We do not sell, rent, or share your personal data with third parties for their marketing purposes.
                </p>
              </div>

              <div data-srv-reveal="" className="hr-srv-card p-7 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-950 mb-3">
                  4. Your Rights
                </h2>
                <p>
                  Under India&apos;s DPDP Act 2023, you have the right to access, correct, or delete your data. To exercise these rights, email: info@hiverift.com.
                </p>
              </div>

              <div
                data-srv-dark-clip=""
                className="p-8 sm:p-10 rounded-[26px] bg-[#07090f] text-white border border-white/10 shadow-[0_28px_64px_-24px_rgba(7,9,15,0.45)] relative overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-30 blur-[90px]"
                  style={{ background: "radial-gradient(circle, #3452ff 0%, transparent 70%)" }}
                />
                <div className="relative z-10">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93c5fd] mb-2">
                    Data Protection Contact
                  </span>
                  <h3 className="text-2xl font-medium tracking-tight text-white mb-7">
                    Contact Our Data Officer
                  </h3>
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/[0.06] border border-white/10 rounded-xl flex items-center justify-center text-[#93c5fd] shrink-0">
                        <Mail size={18} />
                      </div>
                      <a href="mailto:info@hiverift.com" className="font-semibold text-white hover:text-[#93c5fd] transition-colors">
                        info@hiverift.com
                      </a>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/[0.06] border border-white/10 rounded-xl flex items-center justify-center text-[#93c5fd] shrink-0">
                        <Phone size={18} />
                      </div>
                      <a href="tel:+918814930229" className="font-semibold text-white hover:text-[#93c5fd] transition-colors">
                        88149 30229
                      </a>
                    </div>
                    <div className="flex items-start gap-4 text-left">
                      <div className="w-10 h-10 bg-white/[0.06] border border-white/10 rounded-xl flex items-center justify-center text-[#93c5fd] shrink-0 mt-0.5">
                        <MapPin size={18} />
                      </div>
                      <span className="font-medium text-white/85 leading-relaxed text-sm sm:text-base">
                        4th Floor, A-49, (New) CRPF Rd, Block A, Sector 8, Dwarka, New Delhi, Delhi 110077, India
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ServiceDetailShell>
  );
}
