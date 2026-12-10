"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Cpu,
  Gauge,
  Globe,
  Layout,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import Swal from "sweetalert2";
import { Header } from "@/app/components/Header";
import { Footer } from "@/app/components/Footer";
import { MobileStickyBar } from "@/app/components/MobileStickyBar";
import { DwarkaOfficeMap } from "@/app/components/DwarkaOfficeMap";
import { submitContactForm } from "@/app/actions/contactActions";
import { trackLeadConversion } from "@/app/utils/analytics";
import type { DwarkaFaqItem } from "./dwarkaData";

interface Props {
  faqs: DwarkaFaqItem[];
}

const DWARKA_SERVICES = [
  {
    title: "Web Development",
    desc: "Fast, responsive corporate websites, React & Next.js web applications, WordPress/PHP platforms, and SEO-first lead portals built for high conversions.",
    href: "/services/web-development",
    cta: "Explore Web Development",
    icon: Globe,
  },
  {
    title: "E-Commerce",
    desc: "Custom D2C & B2B online storefronts with seamless UPI/Razorpay checkout, catalog search, GST invoicing, and inventory management.",
    href: "/services/ecommerce",
    cta: "Explore E-Commerce Solutions",
    icon: ShoppingCart,
  },
  {
    title: "Custom CRM/ERP & Software",
    desc: "Tailored internal dashboards, workflow automation, billing engines, dealer portals, and scalable cloud APIs with zero SaaS lock-in.",
    href: "/services/software-development",
    cta: "Explore Software Development",
    icon: Cpu,
  },
  {
    title: "Mobile Apps",
    desc: "Native and cross-platform Android & iOS applications engineered with real-time notifications, booking flows, and payment integrations.",
    href: "/services/mobile-development",
    cta: "Explore Mobile Development",
    icon: Smartphone,
  },
  {
    title: "UI/UX Design",
    desc: "Interactive Figma wireframes, user journey architecture, and mobile-first design systems engineered for clear trust and higher enquiry rates.",
    href: "/services/ui-ux",
    cta: "Explore UI/UX Design",
    icon: Layout,
  },
  {
    title: "Digital Marketing & SEO",
    desc: "Local Dwarka & Delhi NCR SEO, Google Business optimization, Core Web Vitals tuning, and performance campaigns that turn clicks into leads.",
    href: "/services/digital-marketing",
    cta: "Explore Digital Marketing",
    icon: TrendingUp,
  },
];

const LOCAL_VALUE_PROPS = [
  {
    title: "In-Person Sector 8, Dwarka Office Consultations",
    desc: "Meet our architects face-to-face at A49, Block A, CRPF Road, Sector 8, Dwarka — minutes from Sector 8 & Sector 21 Metro stations and the IGI Airport corridor.",
    icon: MapPin,
  },
  {
    title: "Core Web Vitals & Technical SEO Speed",
    desc: "Every React, Next.js, and WordPress build targets sub-second rendering, clean schema markup, mobile responsiveness, and crawlable architecture from day one.",
    icon: Gauge,
  },
  {
    title: "100% Clean Code & IP Ownership",
    desc: "Zero proprietary vendor lock-in. You receive full source code ownership via Git repository, clean documentation, and transparent milestone sign-offs.",
    icon: Code2,
  },
  {
    title: "Dedicated Post-Launch Support & Maintenance",
    desc: "Ongoing SLA monitoring, uptime checks, security updates, analytics/conversion tracking verification, and quick feature iterations from our local team.",
    icon: ShieldCheck,
  },
];

const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Discovery & Scoping",
    desc: "We align on your business goals, audience, sitemap, feature scope, and milestone timeline during an office or video workshop.",
  },
  {
    step: "02",
    title: "Figma UI/UX Prototyping",
    desc: "Interactive mobile and desktop wireframes in Figma let you validate layout, messaging hierarchy, and user flows before coding starts.",
  },
  {
    step: "03",
    title: "Full-Stack Development & QA",
    desc: "Clean React/Next.js, Node/NestJS, or WordPress/PHP engineering followed by cross-device QA, speed audits, and technical SEO validation.",
  },
  {
    step: "04",
    title: "Launch, Analytics & Maintenance",
    desc: "Zero-downtime deployment, GA4 conversion setup for phone/WhatsApp/forms, Search Console verification, and proactive post-launch care.",
  },
];

export default function DwarkaLandingContent({ faqs }: Props) {
  // Keep every FAQ answer expanded and visible in initial HTML DOM for SEO/accessibility
  const [openFaqs, setOpenFaqs] = useState<number[]>(() =>
    faqs.map((_, idx) => idx)
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    service: "Website Development",
    message: "",
  });

  const scrollToForm = () => {
    const el = document.getElementById("dwarka-enquiry-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Name Required",
        text: "Please enter your name.",
        confirmButtonColor: "#10b981",
      });
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 8) {
      Swal.fire({
        icon: "warning",
        title: "Valid Phone Required",
        text: "Please enter a valid 10-digit phone number.",
        confirmButtonColor: "#10b981",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = new FormData();
      payload.append("name", formData.name.trim());
      payload.append("phone", formData.phone.trim());
      payload.append("email", formData.email.trim());
      payload.append("company", formData.company.trim() || "Dwarka Local Inquiry");
      payload.append("service", formData.service);
      payload.append(
        "message",
        formData.message.trim() || `Dwarka Landing Page Quote Request for ${formData.service}`
      );

      const res = await submitContactForm(payload);
      if (res.success) {
        trackLeadConversion("dwarka_landing_form", formData.service);
        Swal.fire({
          icon: "success",
          title: "Quote Request Received!",
          text: "Thank you! Our Sector 8, Dwarka team will contact you shortly.",
          confirmButtonColor: "#10b981",
        });
        setFormData({
          name: "",
          phone: "",
          email: "",
          company: "",
          service: "Website Development",
          message: "",
        });
      } else {
        throw new Error(res.message || "Submission failed.");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Could not submit your request. Please call +91 88149 30229.";
      Swal.fire({
        icon: "error",
        title: "Submission Notice",
        text: msg,
        confirmButtonColor: "#10b981",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-emerald-500 selection:text-white">
      <Header />

      <main>
        {/* Section 1: Hero Banner */}
        <section className="relative bg-gradient-to-br from-[#eaf8f0] via-[#f5fbf7] to-white pt-[172px] sm:pt-36 pb-14 sm:pb-20 border-b border-emerald-100 overflow-hidden">
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, rgba(16, 185, 129, 0.16) 1px, transparent 0)",
              backgroundSize: "34px 34px",
            }}
          />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
            <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-600 mb-5 flex items-center gap-2">
              <Link href="/" className="hover:text-emerald-700 transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-emerald-800">Website Development Company in Dwarka</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 shadow-xs text-xs font-bold text-emerald-800 mb-5">
              <MapPin size={14} className="text-emerald-600 shrink-0" />
              <span>Sector 8, Dwarka, New Delhi • CRPF Road Office</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.3rem] font-black text-slate-950 tracking-tight leading-[1.14] max-w-4xl">
              Website Development Company in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#059669] via-[#10b981] to-[#0d9488]">
                Dwarka, New Delhi
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
              Custom business websites, React &amp; Next.js web applications, WordPress/PHP platforms, and e-commerce stores engineered by our team in Sector 8, Dwarka.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToForm}
                className="px-7 py-3.5 rounded-full bg-[#10b981] hover:bg-[#059669] text-white font-bold text-sm sm:text-base shadow-md shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Get a Project Quote</span>
                <ArrowRight size={17} />
              </button>

              <a
                href="tel:+918814930229"
                data-track-location="dwarka_hero_cta"
                className="px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-bold text-sm sm:text-base shadow-xs transition-all flex items-center justify-center gap-2"
              >
                <Phone size={16} className="text-emerald-600" />
                <span>Call +91 88149 30229</span>
              </a>

              <a
                href="https://wa.me/918814930229?text=Hi%20HiveRift%20Dwarka%20team%2C%20I%20would%20like%20to%20discuss%20a%20website%20project."
                target="_blank"
                rel="noopener noreferrer"
                data-track-location="dwarka_hero_cta"
                className="px-6 py-3.5 rounded-full bg-emerald-950 hover:bg-emerald-900 text-white font-bold text-sm sm:text-base shadow-xs transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle size={16} className="text-emerald-400" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </section>

        {/* Section 2: Core Services Grid */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="max-w-3xl mb-12">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                Full-Stack Engineering
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Our Website &amp; Software Services in Dwarka
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                From high-converting corporate portals to custom CRM software and mobile apps, every engagement is delivered by our Sector 8 engineering team.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {DWARKA_SERVICES.map((svc) => {
                const Icon = svc.icon;
                return (
                  <div
                    key={svc.href}
                    className="p-6 rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200 hover:border-emerald-400 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                        <Icon size={22} />
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                        {svc.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">
                        {svc.desc}
                      </p>
                    </div>

                    <Link
                      href={svc.href}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 group-hover:text-emerald-800"
                    >
                      <span>{svc.cta}</span>
                      <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Local Dwarka Value Proposition */}
        <section className="py-16 sm:py-20 bg-[#f7fcf9] border-b border-emerald-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="max-w-3xl mb-12">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-100 border border-emerald-300 px-3 py-1 rounded-full mb-3">
                Sector 8, Dwarka • Delhi NCR Advantage
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Why Businesses in Dwarka &amp; Delhi NCR Choose HiveRift
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Skip faceless templates and offshore delays. Collaborate directly with experienced web designers and full-stack developers right here in Dwarka.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {LOCAL_VALUE_PROPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-6 sm:p-7 rounded-2xl bg-white border border-emerald-100 shadow-xs flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={21} />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: 4-Step Delivery Process */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="max-w-3xl mb-12">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                Predictable Delivery
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                How We Build Your Website
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {DELIVERY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200 relative flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-flex items-center justify-center px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black tracking-wider mb-4">
                      Step {item.step}
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: On-Page FAQs */}
        <section className="py-16 sm:py-20 bg-[#fafdfb] border-b border-emerald-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="text-center mb-10">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                Answers &amp; Clarity
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqs.includes(idx);
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(idx)}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 transition-colors"
                    >
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">
                        {faq.question}
                      </h3>
                      <ChevronDown
                        size={18}
                        className={`text-emerald-600 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-200 border-t border-slate-100 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 sm:px-6 pb-5 pt-3 text-sm text-slate-600 leading-relaxed space-y-2.5">
                          <p>{faq.answer}</p>
                          {faq.relatedLink && (
                            <div>
                              <Link
                                href={faq.relatedLink.href}
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 underline decoration-emerald-300 underline-offset-4"
                              >
                                <span>{faq.relatedLink.label}</span>
                                <ArrowRight size={13} />
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 6: Verified NAP & Embedded Enquiry Form */}
        <section id="dwarka-enquiry-form" className="py-16 sm:py-20 bg-slate-950 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Verified NAP Card */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-emerald-400 bg-emerald-950 border border-emerald-800 px-3 py-1 rounded-full mb-3">
                    Visit or Call Our Dwarka Office
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    Start Your Website Project in Dwarka
                  </h2>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    Book an in-person consultation at our Sector 8, Dwarka office or request a technical proposal within 24 hours.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                  <div className="flex items-start gap-3">
                    <Building2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-black text-white tracking-wide">
                        HIVERIFT SOFTWARES PRIVATE LIMITED
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Registered Engineering Studio — New Delhi
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-sm text-slate-300">
                    <MapPin size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      A49, 4th Floor, Block A, CRPF Road, Sector 8, Dwarka, New Delhi 110077
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <Phone size={18} className="text-emerald-400 shrink-0" />
                    <a
                      href="tel:+918814930229"
                      data-track-location="dwarka_nap_block"
                      className="font-bold text-white hover:text-emerald-400 transition-colors"
                    >
                      +91 88149 30229
                    </a>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <Clock size={18} className="text-emerald-400 shrink-0" />
                    <span>Mon–Sat 10:00 AM – 7:00 PM</span>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href="tel:+918814930229"
                      data-track-location="dwarka_nap_cta"
                      className="flex-1 min-w-[140px] py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs text-center transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <Phone size={14} />
                      <span>Call Now</span>
                    </a>
                    <a
                      href="https://wa.me/918814930229?text=Hi%20HiveRift%20Dwarka%2C%20I%20need%20a%20website%20quote."
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-location="dwarka_nap_cta"
                      className="flex-1 min-w-[140px] py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-xs text-center transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle size={14} className="text-emerald-400" />
                      <span>WhatsApp Us</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                  <span>Direct access via Sector 8 / Sector 21 Metro &amp; IGI Airport road.</span>
                </div>

                <DwarkaOfficeMap variant="dark" />
              </div>

              {/* Embedded Enquiry Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  className="p-6 sm:p-8 rounded-2xl bg-white text-slate-900 shadow-2xl space-y-5"
                >
                  <div>
                    <h3 className="text-xl font-black text-slate-900">
                      Get a Free Project Quote
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Tell us about your website or software goals — our team in Dwarka responds within 30 business minutes.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="dwarka-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="dwarka-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="dwarka-phone" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="dwarka-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="dwarka-email" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Work Email
                      </label>
                      <input
                        id="dwarka-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="dwarka-service" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Service Needed
                      </label>
                      <select
                        id="dwarka-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                      >
                        <option value="Website Development">Website Development</option>
                        <option value="E-Commerce Store">E-Commerce Development</option>
                        <option value="Custom CRM / ERP Software">Custom CRM / ERP &amp; Software</option>
                        <option value="Mobile App Development">Mobile App Development</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                        <option value="Digital Marketing & SEO">Digital Marketing &amp; SEO</option>
                        <option value="AI Automation">AI Automation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="dwarka-message" className="block text-xs font-bold text-slate-700 mb-1.5">
                      Project Details
                    </label>
                    <textarea
                      id="dwarka-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your business website, timeline, or key features..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                  >
                    <span>{isSubmitting ? "Submitting..." : "Get a Project Quote"}</span>
                    <Send size={16} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileStickyBar />
    </div>
  );
}
