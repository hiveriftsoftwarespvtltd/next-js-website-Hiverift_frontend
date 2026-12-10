"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";

export const searchIntentFAQs: {
  question: string;
  answer: string;
  relatedLink?: { label: string; href: string };
}[] = [
    {
      question: "What does a website development company do?",
    answer: "A professional website development company designs, engineers, tests, and deploys high-performing websites and web applications. This includes bespoke UI/UX design, frontend and backend coding, mobile responsiveness, technical SEO configuration, database setup, and ongoing security maintenance.",
      relatedLink: { label: "Explore Web Development", href: "/services/web-development" }
    },
    {
    question: "Should I choose a custom React/Next.js build or WordPress?",
      answer: "WordPress fits simple editorial sites, while custom React and Next.js engineering delivers sub-second load speeds, 99+ Core Web Vitals, bespoke UI/UX, custom CRM/API integrations, and zero plugin bloat.",
      relatedLink: { label: "Compare Custom Web Architecture", href: "/services/web-development" }
    },
    {
    question: "What are the typical project timelines and pricing scope?",
      answer: "Standard corporate websites launch in 2–3 weeks, eCommerce storefronts take 3–5 weeks, and custom software or ERP/CRM portals take 4–8 weeks. Pricing is scoped transparently per milestone with 100% source code ownership and zero hidden agency fees.",
      relatedLink: { label: "Request a Project Scope Proposal", href: "/contact" }
    },
    {
      question: "Can HiveRift build an eCommerce website?",
    answer: "Absolutely. We engineer scalable eCommerce websites equipped with dynamic product catalogues, smart faceted filters, secure shopping carts, customer accounts, inventory synchronization, and frictionless checkout funnels.",
      relatedLink: { label: "Explore eCommerce Solutions", href: "/services/ecommerce" }
    },
    {
      question: "What is included in eCommerce development?",
    answer: "Our eCommerce development includes storefront UI/UX, product catalogue setup, inventory management, multi-gateway payment processing (UPI, credit/debit cards, net banking), automated order confirmation notifications, tax and shipping rule configurations, and customer portal management.",
      relatedLink: { label: "View eCommerce Features", href: "/services/ecommerce" }
    },
    {
      question: "Can HiveRift integrate payment gateways?",
      answer: "Yes. We integrate all leading domestic and international payment gateways including Razorpay, Stripe, Cashfree, PayPal, PayU, and instant UPI QR payments with PCI-DSS compliant encryption and automated webhook handlers."
    },
    {
      question: "Can HiveRift develop custom software?",
    answer: "Yes. Our software engineering team develops custom web applications, internal ERP and CRM solutions, customer portals, billing dashboards, and cloud-based SaaS platforms engineered with Node.js, Next.js, Python, and scalable databases.",
      relatedLink: { label: "Explore Custom Software & ERP", href: "/services/software-development" }
    },
    {
      question: "Can HiveRift build mobile applications?",
    answer: "Yes. We build native iOS and Android applications, as well as high-performance cross-platform mobile apps using Flutter and React Native, delivering smooth 60 FPS performance, offline capability, and native device feature access.",
      relatedLink: { label: "Explore Mobile Development", href: "/services/mobile-development" }
    },
    {
      question: "What digital marketing services does HiveRift provide?",
    answer: "HiveRift delivers full-funnel digital marketing services including Search Engine Optimization (SEO), high-intent Google Search Ads (PPC), Meta Ads (Instagram & Facebook), local map ranking, content strategy, conversion rate optimization (CRO), and advanced analytics tracking.",
      relatedLink: { label: "Explore Digital Marketing", href: "/services/digital-marketing" }
    },
    {
    question: "Are HiveRift websites built with technical SEO readiness?",
      answer: "Yes. We engineer every build with clean semantic HTML, XML sitemaps, canonical tags, Schema.org JSON-LD structured data, Core Web Vitals optimization, Google Search Console setup, and local Google Business Profile alignment.",
      relatedLink: { label: "Explore SEO & Growth Services", href: "/services/digital-marketing" }
    },
    {
    question: "Do you provide post-launch website maintenance and support?",
      answer: "Yes. We provide ongoing SLA maintenance including uptime monitoring, security patching, automated backups, SSL management, Core Web Vitals tuning, and dedicated feature updates.",
      relatedLink: { label: "Explore Cloud & DevOps Support", href: "/services/cloud-devops" }
    },
    {
      question: "Can you integrate WhatsApp into a website?",
      answer: "Yes. We integrate both direct WhatsApp click-to-chat widgets and official WhatsApp Business API endpoints for automated lead capture, instant order updates, and customer support notifications."
    },
    {
      question: "Can you integrate APIs and third-party systems?",
      answer: "Yes. We integrate REST and GraphQL APIs connecting CRM platforms (Zoho, Salesforce, HubSpot), logistics aggregators (Shiprocket, Delhivery), accounting tools, payment processors, and marketing automation software."
    },
    {
      question: "How does the HiveRift project process work?",
      answer: "Our proven process follows four clear phases: 01 Discovery & Requirement Scoping, 02 Architecture & UI/UX Wireframing, 03 Agile Sprint Development with regular staging previews, and 04 Zero-Downtime Launch, SEO Indexation, and continuous support."
    },
    {
    question: "Can I visit your Dwarka, New Delhi office for a consultation?",
      answer: "Yes. You can meet our architects in person at A49, 4th Floor, Block A, CRPF Road, Sector 8, Dwarka, New Delhi 110077 (Mon–Sat, 10:00 AM – 7:00 PM), call +91 88149 30229, or submit an online enquiry.",
      relatedLink: { label: "Visit Our Dwarka Office Page", href: "/website-development-company-in-dwarka" }
    }
  ];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Generate structured FAQ schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": searchIntentFAQs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section id="faq" className="py-12 lg:py-14 bg-gradient-to-b from-white via-[#f4fbf7] to-white text-slate-900 relative overflow-hidden border-t border-emerald-100">
      {/* Schema.org FAQ JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-300/80 rounded-full mb-3 shadow-sm">
            <span className="text-[0.8125rem] font-bold text-[#15803d] uppercase tracking-wider">
              Topical Knowledge Base
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold text-[#0f172a] tracking-tight leading-tight">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#16a34a] via-[#10b981] to-[#0ea5e9]">Questions</span>
          </h2>

          <p className="mt-3 text-[1.125rem] text-slate-600 font-normal leading-relaxed max-w-[680px] mx-auto">
            Clear, authoritative answers to the most common questions about our web development, custom software, and digital marketing capabilities.
          </p>
        </div>

        {/* 2-Column Accordion Grid */}
        <div className="grid md:grid-cols-2 gap-4 lg:gap-6 max-w-6xl mx-auto">
          {searchIntentFAQs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`rounded-2xl border-2 transition-all duration-300 overflow-hidden shadow-sm ${isOpen
                    ? "bg-[#f0fbf5] border-[#10b981] shadow-md ring-2 ring-emerald-400/20"
                    : "bg-white border-slate-200/90 hover:border-emerald-300 hover:shadow-md"
                  }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className={`text-sm sm:text-base font-bold transition-colors ${isOpen ? "text-emerald-900" : "text-slate-900"
                    }`}>
                    {faq.question}
                  </span>
                  <div
                    className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all ${isOpen ? "bg-emerald-500 text-white rotate-180" : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      }`}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-200 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-emerald-100/90 pt-4 font-normal space-y-2.5">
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
  );
}
