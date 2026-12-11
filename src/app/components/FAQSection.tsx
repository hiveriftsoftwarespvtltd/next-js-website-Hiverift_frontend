"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { WEBSITE_CORE_FAQS } from "@/app/data/websiteFaqs";
import { FaqAnswerContent } from "./FaqAnswerContent";

export const searchIntentFAQs = WEBSITE_CORE_FAQS;

export function FAQSection() {
  // Keep all 6 approved FAQs visible in the initial HTML DOM for immediate crawlability
  const [openIndices, setOpenIndices] = useState<number[]>(() =>
    WEBSITE_CORE_FAQS.map((_, idx) => idx)
  );

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: WEBSITE_CORE_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="py-12 lg:py-14 bg-gradient-to-b from-white via-[#f4fbf7] to-white text-slate-900 relative overflow-hidden border-t border-emerald-100"
    >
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
            Frequently Asked{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#16a34a] via-[#10b981] to-[#0ea5e9]">
              Questions
            </span>
          </h2>

          <p className="mt-3 text-[1.125rem] text-slate-600 font-normal leading-relaxed max-w-[680px] mx-auto">
            Clear, authoritative answers to the most common questions about our web development, custom software, and digital marketing capabilities.
          </p>
        </div>

        {/* 2-Column Accordion Grid */}
        <div className="grid md:grid-cols-2 gap-4 lg:gap-6 max-w-6xl mx-auto">
          {WEBSITE_CORE_FAQS.map((faq, index) => {
            const isOpen = openIndices.includes(index);

            return (
              <div
                key={faq.question}
                className={`rounded-2xl border-2 transition-all duration-300 overflow-hidden shadow-sm ${
                  isOpen
                    ? "bg-[#f0fbf5] border-[#10b981] shadow-md ring-2 ring-emerald-400/20"
                    : "bg-white border-slate-200/90 hover:border-emerald-300 hover:shadow-md"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`text-sm sm:text-base font-bold transition-colors ${
                      isOpen ? "text-emerald-900" : "text-slate-900"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                      isOpen
                        ? "bg-emerald-500 text-white rotate-180"
                        : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    }`}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-200 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-emerald-100/90 pt-4 font-normal">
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
  );
}
