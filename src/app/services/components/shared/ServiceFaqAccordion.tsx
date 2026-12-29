"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import { openEnquiryModal } from "@/app/components/EnquiryModal";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceFaqAccordionProps {
  badgeText?: string;
  heading: string;
  highlightHeading: string;
  subheading: string;
  faqs: FaqItem[];
}

export function ServiceFaqAccordion({
  badgeText = "Frequently Asked Questions",
  heading,
  highlightHeading,
  subheading,
  faqs,
}: ServiceFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="hr-srv-section-white border-t border-slate-200/70">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14" data-srv-reveal="">
          <div className="hr-srv-kicker-light">
            <HelpCircle size={13} />
            <span>{badgeText}</span>
          </div>

          <h2 className="hr-srv-h2 text-slate-950">
            {heading}{" "}
            <span className="hr-srv-h2-cobalt">{highlightHeading}</span>
          </h2>

          <p className="hr-srv-lead mt-4 text-slate-600">{subheading}</p>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-3" data-srv-stagger="">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                data-srv-card=""
                className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-[#f0f2f6] border-[#3452ff]/35"
                    : "bg-white border-slate-200/80 hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-medium text-base sm:text-lg text-slate-950"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="text-xs font-mono font-semibold text-[#3452ff] bg-[#3452ff]/10 px-2.5 py-0.5 rounded-full shrink-0">
                      Q{index + 1}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "rotate-180 bg-[#3452ff] text-white"
                        : "bg-[#f0f2f6] text-slate-600"
                    }`}
                  >
                    <ChevronDown size={16} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24 }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-2 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-200/60">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Contact Help */}
        <div
          data-srv-reveal=""
          className="mt-12 p-6 sm:p-7 rounded-2xl bg-[#f0f2f6] border border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="text-left">
            <h4 className="text-sm sm:text-base font-semibold text-slate-950">
              Have a technical question not answered here?
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Our engineering architects provide direct technical guidance before any contract.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openEnquiryModal()}
            className="hr-srv-btn-dark shrink-0"
          >
            <MessageSquare size={14} className="text-[#ffc444]" />
            <span>Ask an Architect</span>
          </button>
        </div>
      </div>
    </section>
  );
}
