"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { createFAQSchema } from "@/app/config/schema";
import { WEBSITE_CORE_FAQS, type WebsiteFaqItem } from "@/app/data/websiteFaqs";

interface FAQProps {
  items?: WebsiteFaqItem[];
}

export function FAQ({ items }: FAQProps) {
  const displayFaqs = items || WEBSITE_CORE_FAQS;
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqSchema = createFAQSchema(displayFaqs);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4 lg:gap-6 max-w-6xl mx-auto">
              {displayFaqs.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <div
                    key={faq.question}
                    className={`border-2 transition-all duration-300 rounded-2xl overflow-hidden ${isOpen
                        ? "border-emerald-600 bg-emerald-50/20"
                        : "border-gray-100 bg-white hover:border-emerald-200"
                      }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                        <span
                          className={`text-base font-black transition-colors ${isOpen ? "text-emerald-700" : "text-gray-900"
                            }`}
                        >
                          {faq.question}
                        </span>
                          <div
                            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen
                                ? "bg-emerald-600 text-white rotate-180"
                                : "bg-gray-50 text-emerald-600"
                              }`}
                          >
                            {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                          </div>
                        </button>

                        <div
                          className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96" : "max-h-0"
                            }`}
                        >
                            <div className="px-6 pb-6 text-sm font-medium text-gray-600 leading-relaxed space-y-2.5">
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
                      );
          })}
                  </div>
      </div>
    </section>
        );
}
