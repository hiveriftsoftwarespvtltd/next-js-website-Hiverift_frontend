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
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { SimplexGradientCanvas } from "@/app/components/home/SimplexGradientCanvas";
import { MobileStickyBar } from "@/app/components/MobileStickyBar";
import { DwarkaOfficeMap } from "@/app/components/DwarkaOfficeMap";
import { FaqAnswerContent } from "@/app/components/FaqAnswerContent";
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
    desc: "Custom D2C & B2B online storefronts with smooth UPI/Razorpay checkout, catalog search, GST invoicing, and inventory management.",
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
    desc: "Meet our architects face-to-face at A49, Block A, CRPF Road, Sector 8, Dwarka - minutes from Sector 8 & Sector 21 Metro stations and the IGI Airport corridor.",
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
        confirmButtonColor: "#3452ff",
      });
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 8) {
      Swal.fire({
        icon: "warning",
        title: "Valid Phone Required",
        text: "Please enter a valid 10-digit phone number.",
        confirmButtonColor: "#3452ff",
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
          confirmButtonColor: "#3452ff",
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
        confirmButtonColor: "#3452ff",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ServiceDetailShell>
      {/* Section 1: Hero Banner (Reference Obsidian + Cobalt) */}
      <ServiceReferenceHero
        backHref="/"
        backLabel="Home"
        breadcrumbLabel="Website Development Company in Dwarka"
        badge="Sector 8, Dwarka, New Delhi • CRPF Road Office"
        titleLeading="Website Development Company in"
        titleHighlight="Dwarka, New Delhi"
        description="Custom business websites, React & Next.js web applications, WordPress/PHP platforms, and e-commerce stores engineered by our team in Sector 8, Dwarka."
        primaryCtaLabel="Get a Project Quote"
        onPrimaryCtaClick={scrollToForm}
        secondaryCtaLabel="Call +91 88149 30229"
        secondaryCtaHref="tel:+918814930229"
        metrics={[
          { val: "Sector 8", label: "Dwarka, New Delhi" },
          { val: "30 Mins", label: "Local Response SLA" },
          { val: "100% IP", label: "Clean Code Ownership" },
          { val: "99+ Score", label: "Core Web Vitals" },
        ]}
        trustBadges={[
          "CRPF Road, Sector 8 Dwarka Office",
          "React, Next.js & WordPress",
          "Strict NDA & Zero Lock-In",
        ]}
        showcase={
          <div className="bg-[#07090f] rounded-[16px] p-6 sm:p-8 text-white relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-56 h-56 bg-[#3452ff]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-5">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-[#93c5fd]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                    Sector 8, Dwarka Engineering Hub
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[#c7d5ff] bg-[#3452ff]/25 border border-[#6382ff]/40 px-2.5 py-0.5 rounded-full">
                  New Delhi 110077
                </span>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-white leading-snug">
                  In-Person Consultations on CRPF Road, Sector 8
                </h2>
                <p className="text-sm text-white/65 leading-relaxed mt-2">
                  Skip faceless templates and offshore delays. Meet our web designers and full-stack developers directly at our Dwarka studio.
                </p>
              </div>

              <div className="space-y-2.5 text-xs bg-white/[0.04] rounded-2xl p-4 sm:p-5 border border-white/10">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/55">Office Location:</span>
                  <span className="font-semibold text-[#93c5fd] text-right">A49, 4th Floor, Sector 8, Dwarka</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/55">Metro Connectivity:</span>
                  <span className="font-semibold text-white text-right">Sector 8 &amp; Sector 21 Metro</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/55">Office Hours:</span>
                  <span className="font-semibold text-white text-right">Mon–Sat 10:00 AM – 7:00 PM</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/55">Direct Helpline:</span>
                  <span className="font-semibold text-[#93c5fd] text-right">+91 88149 30229</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="hr-srv-btn-cobalt flex-1 min-w-[160px]"
                >
                  <span>Request Free Quote</span>
                  <ArrowRight size={15} />
                </button>
                <a
                  href="https://wa.me/918814930229?text=Hi%20HiveRift%20Dwarka%20team%2C%20I%20would%20like%20to%20discuss%20a%20website%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="dwarka_hero_cta"
                  className="hr-srv-btn-outline-light flex-1 min-w-[150px]"
                >
                  <MessageCircle size={15} className="text-[#93c5fd]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        }
      />

      {/* Section 2: Core Services Grid */}
      <section className="hr-srv-section-white border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="max-w-3xl mb-12" data-srv-reveal="">
            <div className="hr-srv-kicker-light">
              <Code2 size={13} />
              <span>Full-Stack Engineering</span>
            </div>
            <h2 className="hr-srv-h2 text-slate-950">
              Our Website &amp; Software Services in{" "}
              <span className="hr-srv-h2-cobalt">Dwarka</span>
            </h2>
            <p className="hr-srv-lead mt-4 text-slate-600 leading-relaxed">
              From high-converting corporate portals to custom CRM software and mobile apps, every engagement is delivered by our Sector 8 engineering team.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" data-srv-stagger="">
            {DWARKA_SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.href}
                  data-srv-card=""
                  className="hr-srv-card p-6 sm:p-7 flex flex-col justify-between group"
                >
                  <div>
                    <div className="hr-srv-icon-box mb-5 group-hover:bg-[#3452ff] group-hover:text-white group-hover:border-[#3452ff] transition-colors duration-250">
                      <Icon size={21} />
                    </div>
                    <h3 className="text-lg font-medium tracking-tight text-slate-950 mb-2 group-hover:text-[#3452ff] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {svc.desc}
                    </p>
                  </div>

                  <Link
                    href={svc.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3452ff] hover:text-[#2440eb]"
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
      <section className="hr-srv-section-cool border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="max-w-3xl mb-12" data-srv-reveal="">
            <div className="hr-srv-kicker-light">
              <MapPin size={13} />
              <span>Sector 8, Dwarka • Delhi NCR Advantage</span>
            </div>
            <h2 className="hr-srv-h2 text-slate-950">
              Why Businesses in Dwarka &amp; Delhi NCR{" "}
              <span className="hr-srv-h2-cobalt">Choose HiveRift</span>
            </h2>
            <p className="hr-srv-lead mt-4 text-slate-600 leading-relaxed">
              Skip faceless templates and offshore delays. Collaborate directly with experienced web designers and full-stack developers right here in Dwarka.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6" data-srv-stagger="">
            {LOCAL_VALUE_PROPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  data-srv-card=""
                  className="hr-srv-card p-6 sm:p-7 flex items-start gap-4"
                >
                  <div className="hr-srv-icon-box shrink-0 mt-0.5">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-medium tracking-tight text-slate-950 mb-1.5">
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
      <section className="hr-srv-section-white border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="max-w-3xl mb-12" data-srv-reveal="">
            <div className="hr-srv-kicker-light">
              <ShieldCheck size={13} />
              <span>Predictable Delivery</span>
            </div>
            <h2 className="hr-srv-h2 text-slate-950">
              How We Build{" "}
              <span className="hr-srv-h2-cobalt">Your Website</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" data-srv-stagger="">
            {DELIVERY_STEPS.map((item) => (
              <div
                key={item.step}
                data-srv-card=""
                className="hr-srv-card-cool p-6 relative flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#3452ff] text-white text-xs font-semibold tracking-wider mb-4 shadow-xs">
                    Step {item.step}
                  </div>
                  <h3 className="text-lg font-medium tracking-tight text-slate-950 mb-2">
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
      <section className="hr-srv-section-cool border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12" data-srv-reveal="">
            <div className="hr-srv-kicker-light">
              <span>Answers &amp; Clarity</span>
            </div>
            <h2 className="hr-srv-h2 text-slate-950">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3.5" data-srv-stagger="">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqs.includes(idx);
              return (
                <div
                  key={faq.question}
                  data-srv-card=""
                  className="hr-srv-card overflow-hidden !rounded-2xl"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#f6f7fa] transition-colors"
                  >
                    <h3 className="text-sm sm:text-base font-medium text-slate-950">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      size={18}
                      className={`text-[#3452ff] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-200 border-t border-black/8 ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 pb-5 pt-3 text-sm text-slate-600 leading-relaxed">
                        <FaqAnswerContent faq={faq} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Verified NAP & Embedded Enquiry Form (Obsidian + Simplex Glow) */}
      <section id="dwarka-enquiry-form" className="hr-srv-section-dark !bg-[#000000]">
        <SimplexGradientCanvas color1="#000775" speed={800} blendingMode="organic" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Verified NAP Card */}
            <div className="lg:col-span-5 space-y-6" data-srv-reveal="">
              <div>
                <div className="hr-srv-eyebrow mb-4">
                  <MapPin size={13} />
                  <span>Visit or Call Our Dwarka Office</span>
                </div>
                <h2 className="hr-srv-h2 text-white">
                  Start Your Website Project in Dwarka
                </h2>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">
                  Book an in-person consultation at our Sector 8, Dwarka office or request a technical proposal within 24 hours.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md space-y-4">
                <div className="flex items-start gap-3">
                  <Building2 size={18} className="text-[#93c5fd] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white tracking-wide">
                      HIVERIFT SOFTWARES PRIVATE LIMITED
                    </div>
                    <p className="text-xs text-white/55 mt-0.5">
                      Registered Engineering Studio - New Delhi
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm text-white/80">
                  <MapPin size={18} className="text-[#93c5fd] shrink-0 mt-0.5" />
                  <span>
                    A49, 4th Floor, Block A, CRPF Road, Sector 8, Dwarka, New Delhi 110077
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm text-white/80">
                  <Phone size={18} className="text-[#93c5fd] shrink-0" />
                  <a
                    href="tel:+918814930229"
                    data-track-location="dwarka_nap_block"
                    className="font-semibold text-white hover:text-[#93c5fd] transition-colors"
                  >
                    +91 88149 30229
                  </a>
                </div>

                <div className="flex items-center gap-3 text-sm text-white/80">
                  <Clock size={18} className="text-[#93c5fd] shrink-0" />
                  <span>Mon–Sat 10:00 AM – 7:00 PM</span>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href="tel:+918814930229"
                    data-track-location="dwarka_nap_cta"
                    className="hr-srv-btn-cobalt flex-1 min-w-[140px] !py-2.5 !text-xs"
                  >
                    <Phone size={14} />
                    <span>Call Now</span>
                  </a>
                  <a
                    href="https://wa.me/918814930229?text=Hi%20HiveRift%20Dwarka%2C%20I%20need%20a%20website%20quote."
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-location="dwarka_nap_cta"
                    className="hr-srv-btn-outline-light flex-1 min-w-[140px] !py-2.5 !text-xs"
                  >
                    <MessageCircle size={14} className="text-[#93c5fd]" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-white/60">
                <CheckCircle2 size={14} className="text-[#93c5fd] shrink-0" />
                <span>Direct access via Sector 8 / Sector 21 Metro &amp; IGI Airport road.</span>
              </div>

              <DwarkaOfficeMap variant="dark" accent="cobalt" />
            </div>

            {/* Embedded Enquiry Form */}
            <div className="lg:col-span-7" data-srv-reveal="">
              <form
                onSubmit={handleSubmit}
                className="p-6 sm:p-8 rounded-[22px] bg-white text-slate-950 shadow-2xl border border-black/10 space-y-5"
              >
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3452ff] mb-1.5">
                    Dwarka Local Desk
                  </span>
                  <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-950">
                    Get a Free Project Quote
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Tell us about your website or software goals - our team in Dwarka responds within 30 business minutes.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="dwarka-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="dwarka-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6f7fa] border border-black/12 text-sm text-slate-950 focus:bg-white focus:border-[#3452ff] focus:ring-2 focus:ring-[#3452ff]/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="dwarka-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="dwarka-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6f7fa] border border-black/12 text-sm text-slate-950 focus:bg-white focus:border-[#3452ff] focus:ring-2 focus:ring-[#3452ff]/20 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="dwarka-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Work Email
                    </label>
                    <input
                      id="dwarka-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6f7fa] border border-black/12 text-sm text-slate-950 focus:bg-white focus:border-[#3452ff] focus:ring-2 focus:ring-[#3452ff]/20 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="dwarka-service" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Service Needed
                    </label>
                    <select
                      id="dwarka-service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6f7fa] border border-black/12 text-sm text-slate-950 focus:bg-white focus:border-[#3452ff] focus:ring-2 focus:ring-[#3452ff]/20 outline-none transition-all"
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
                  <label htmlFor="dwarka-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Project Details
                  </label>
                  <textarea
                    id="dwarka-message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe your business website, timeline, or key features..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6f7fa] border border-black/12 text-sm text-slate-950 focus:bg-white focus:border-[#3452ff] focus:ring-2 focus:ring-[#3452ff]/20 outline-none resize-none transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="hr-srv-btn-cobalt w-full !py-3.5 disabled:opacity-60"
                >
                  <span>{isSubmitting ? "Submitting..." : "Get a Project Quote"}</span>
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <MobileStickyBar />
    </ServiceDetailShell>
  );
}
