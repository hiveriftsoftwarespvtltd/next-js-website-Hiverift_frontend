"use client";

import { motion } from "motion/react";
import { Home, ArrowLeft, AlertCircle } from "lucide-react";
import Link from "next/link";
import { HomeRefHeader } from "./home/HomeRefHeader";
import { HomeObsidianFooter } from "./home/HomeObsidianFooter";
import "./home/home-reference.css";

export function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <HomeRefHeader />

      <main className="flex-grow flex items-center justify-center py-24 px-4 mt-16">
        <div className="max-w-2xl w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="inline-flex p-5 rounded-full bg-blue-50 mb-8">
              <AlertCircle size={64} className="text-[#3452ff]" strokeWidth={1.5} />
            </div>

            <h1 className="text-7xl md:text-9xl font-semibold tracking-tight text-slate-900 mb-4">
              404
            </h1>

            <h2 className="text-2xl md:text-4xl font-semibold text-slate-900 mb-5">
              Page Not Found
            </h2>

            <p className="text-base md:text-lg text-slate-600 mb-10 max-w-md mx-auto leading-relaxed">
              The page you are looking for might have been moved, renamed, or is temporarily unavailable.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/"
                className="px-7 py-3.5 bg-[#3452ff] text-white rounded-full font-medium inline-flex items-center gap-2 hover:bg-[#2440e8] transition-colors"
              >
                <Home size={18} />
                Back to Home
              </Link>

              <button
                type="button"
                onClick={() => window.history.back()}
                className="px-7 py-3.5 bg-white border border-slate-300 text-slate-900 rounded-full font-medium inline-flex items-center gap-2 hover:border-slate-900 transition-colors"
              >
                <ArrowLeft size={18} />
                Go Back
              </button>
            </div>
          </motion.div>
        </div>
      </main>

      <HomeObsidianFooter />
    </div>
  );
}
