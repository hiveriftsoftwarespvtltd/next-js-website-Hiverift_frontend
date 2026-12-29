"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { CheckCircle2, ArrowLeft, Clock, MessageSquare } from "lucide-react";
import Link from "next/link";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { SimplexGradientCanvas } from "@/app/components/home/SimplexGradientCanvas";
import { trackThankYouPageView } from "@/app/utils/analytics";

export default function ThankYouContent() {
  const hasTrackedRef = useRef(false);

  useEffect(() => {
    if (hasTrackedRef.current) return;
    hasTrackedRef.current = true;
    trackThankYouPageView();
  }, []);

  return (
    <ServiceDetailShell>
      <section className="hr-srv-hero-stage pb-8" aria-label="Thank You">
        <div className="hr-srv-hero-panel !min-h-[calc(100vh-110px)] flex items-center justify-center">
          <SimplexGradientCanvas color1="#000775" speed={850} blendingMode="organic" />

          <div className="hr-srv-hero-inner w-full max-w-3xl mx-auto text-center !pt-10 !pb-10">
            {/* Success Icon Animation */}
            <div className="flex justify-center mb-6 md:mb-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: 0.1,
                }}
                className="inline-flex items-center justify-center w-16 h-16 md:w-22 md:h-22 bg-[#3452ff] rounded-2xl md:rounded-3xl shadow-[0_18px_42px_rgba(52,82,255,0.45)] relative"
              >
                <CheckCircle2 size={32} className="text-white md:hidden" strokeWidth={2.3} />
                <CheckCircle2 size={44} className="text-white hidden md:block" strokeWidth={2.3} />
                <motion.div
                  animate={{ scale: [1, 1.38, 1], opacity: [0.35, 0, 0.35] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className="absolute inset-0 rounded-2xl md:rounded-3xl bg-[#3452ff] -z-10"
                />
              </motion.div>
            </div>

            <div className="flex justify-center mb-5" data-srv-hero-fade="">
              <div className="hr-srv-eyebrow">
                <span>Success Submission</span>
              </div>
            </div>

            <h1 className="hr-srv-h1 text-center mx-auto mb-5">
              <span className="hr-srv-word-mask">
                <span className="hr-srv-word">Thank</span>
              </span>{" "}
              <span className="hr-srv-word-mask">
                <span className="hr-srv-word">You</span>
              </span>{" "}
              <span className="hr-srv-word-mask">
                <span className="hr-srv-word">for</span>
              </span>
              <br className="hidden md:block" />{" "}
              <span className="hr-srv-word-mask">
                <span className="hr-srv-word hr-srv-h1-accent">Reaching</span>
              </span>{" "}
              <span className="hr-srv-word-mask">
                <span className="hr-srv-word hr-srv-h1-accent">Out!</span>
              </span>
            </h1>

            <p className="hr-srv-hero-lead mx-auto mb-8 md:mb-10 px-2" data-srv-hero-fade="">
              We&apos;ve received your request. Our strategy team is currently reviewing your requirements to provide the best possible roadmap.
            </p>

            {/* Response Time Card */}
            <div
              data-srv-hero-fade=""
              className="max-w-xs md:max-w-md mx-auto bg-white/[0.05] rounded-2xl p-4 md:p-5 border border-white/12 backdrop-blur-md mb-8 md:mb-10 flex items-center gap-4 text-left"
            >
              <div className="w-11 h-11 md:w-12 md:h-12 bg-[#3452ff]/20 border border-[#6382ff]/35 rounded-xl flex items-center justify-center text-[#93c5fd] shrink-0">
                <Clock size={22} />
              </div>
              <div>
                <h4 className="text-xs md:text-sm font-semibold text-white">Immediate Response</h4>
                <p className="text-xs md:text-sm text-white/70">
                  We will connect within <span className="text-[#93c5fd] font-semibold">2 hours</span>.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 px-4" data-srv-hero-fade="">
              <Link href="/" className="hr-srv-btn-cobalt w-full sm:w-auto group">
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                <span>Return Home</span>
              </Link>
              <Link href="/services" className="hr-srv-btn-outline-light w-full sm:w-auto">
                <MessageSquare size={16} className="text-[#93c5fd]" />
                <span>Explore Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </ServiceDetailShell>
  );
}
