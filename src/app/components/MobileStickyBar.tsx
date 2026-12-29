"use client";

import { Phone, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
import { openEnquiryModal } from "./EnquiryModal";

export function MobileStickyBar() {
  const scrollToEnquiry = (e: React.MouseEvent) => {
    e.preventDefault();
    const el =
      document.getElementById("dwarka-enquiry-form") ||
      document.getElementById("enquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/contact";
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#07090f]/95 backdrop-blur-md border-t border-white/15 p-2 shadow-2xl safe-area-bottom">
      <div className="flex items-center gap-2">
        {/* Call CTA */}
        <a
          href="tel:+918814930229"
          className="flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-white/10 border border-white/10 text-white active:scale-95 transition-transform"
          aria-label="Call HiveRift"
        >
          <Phone size={16} className="text-[#93c5fd] mb-0.5" />
          <span className="text-[10px] font-bold font-mono">Call Us</span>
        </a>

        {/* Popup Form Trigger CTA */}
        <button
          onClick={() => openEnquiryModal()}
          className="flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-white/10 border border-white/10 text-white active:scale-95 transition-transform cursor-pointer"
          aria-label="Get Free Consultation"
        >
          <Calendar size={16} className="text-[#93c5fd] mb-0.5" />
          <span className="text-[10px] font-bold font-mono">Consultation</span>
        </button>

        {/* Start Project Primary CTA */}
        <Link
          href="#dwarka-enquiry-form"
          onClick={scrollToEnquiry}
          className="flex-[2] flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-[#3452ff] hover:bg-[#2440eb] text-white font-bold text-xs shadow-md shadow-[#3452ff]/30 active:scale-95 transition-transform"
        >
          <span>Start Project</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
