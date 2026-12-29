"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface FaqEntry {
  id: string;
  question: string;
  renderAnswer: () => React.ReactNode;
}

const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "faq-build",
    question: "What does a development partner like HiveRift build?",
    renderAnswer: () => (
      <p>
        HiveRift designs, engineers, tests, and launches high-performing
        websites, Shopify Plus / headless eCommerce stores, custom ERP/CRM
        portals, mobile apps, and private RAG AI systems.
      </p>
    ),
  },
  {
    id: "faq-ip",
    question: "Do I get 100% ownership of the source code and IP?",
    renderAnswer: () => (
      <p>
        Yes. Upon project completion, you retain 100% ownership of all source
        code repositories, designs, cloud accounts, and technical documentation
        with zero vendor lock-in.
      </p>
    ),
  },
  {
    id: "faq-included",
    question: "What is included in a typical HiveRift build?",
    renderAnswer: () => (
      <ul className="hr-dot-list mt-1">
        <li>Dedicated UI/UX system &amp; interactive responsive frontend</li>
        <li>Scalable backend architecture, APIs &amp; database setup</li>
        <li>WhatsApp Business, CRM &amp; Razorpay / Stripe gateway sync</li>
        <li>
          Technical SEO schema markup &amp; 95+ Core Web Vitals optimization
        </li>
        <li>
          <strong>Post-launch warranty &amp; direct engineer support</strong>{" "}
          &mdash; with clear weekly sprints!
        </li>
      </ul>
    ),
  },
  {
    id: "faq-integrations",
    question: "Can you integrate WhatsApp, Zoho/HubSpot CRM & UPI gateways?",
    renderAnswer: () => (
      <p>
        Yes. We wire official{" "}
        <Link href="/solutions" className="hr-inline-underline-link">
          WhatsApp lead webhooks
        </Link>
        , Zoho, HubSpot, Salesforce, Shiprocket, and Razorpay / Cashfree /
        Stripe checkouts directly into your site or portal. See our{" "}
        <Link href="/pricing-calculator" className="hr-inline-underline-link">
          pricing &amp; scope guide
        </Link>
        .
      </p>
    ),
  },
  {
    id: "faq-location",
    question: "Where is HiveRift located and how do we start?",
    renderAnswer: () => (
      <p>
        HiveRift Softwares Pvt. Ltd. operates from Sector 8 Dwarka, New Delhi
        110077, serving Delhi NCR and global teams. Call{" "}
        <strong>+91 88149 30229</strong> or request a tailored architecture quote
        via our{" "}
        <Link href="/contact" className="hr-inline-underline-link">
          Contact page
        </Link>
        .
      </p>
    ),
  },
];

export function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const refreshTimerRef = useRef<number | null>(null);

  const scheduleScrollSync = (delayMs = 520) => {
    if (refreshTimerRef.current !== null) {
      window.clearTimeout(refreshTimerRef.current);
      refreshTimerRef.current = null;
    }
    refreshTimerRef.current = window.setTimeout(() => {
      refreshTimerRef.current = null;
      window.dispatchEvent(new Event("hr-scroll-refresh"));
    }, delayMs);
  };

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current !== null) {
        window.clearTimeout(refreshTimerRef.current);
      }
    };
  }, []);

  const handleToggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scheduleScrollSync(reduced ? 30 : 520);
  };

  return (
    <section
      className="hr-faq-section"
      aria-label="Frequently asked questions"
    >
      <div className="hr-faq-list-wrap">
        <div className="hr-faq-heading-wrap">
          <h3 className="hr-faq-heading">Frequently asked questions</h3>
        </div>

        <div className="hr-faq-accordion">
          {FAQ_ENTRIES.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.id}
                className={`hr-faq-item ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  id={`toggle-btn-${item.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`toggle-panel-${item.id}`}
                  onClick={() => handleToggle(idx)}
                  className="hr-faq-trigger"
                >
                  <span className="hr-faq-question">{item.question}</span>
                  <span className="hr-faq-icon" aria-hidden="true" />
                </button>

                <div
                  id={`toggle-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`toggle-btn-${item.id}`}
                  aria-hidden={!isOpen}
                  className="hr-faq-answer-wrap"
                  onTransitionEnd={(e) => {
                    if (
                      e.target === e.currentTarget &&
                      e.propertyName === "grid-template-rows"
                    ) {
                      scheduleScrollSync(16);
                    }
                  }}
                >
                  <div className="hr-faq-answer-inner">
                    <div className="hr-faq-answer-text">
                      {item.renderAnswer()}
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
