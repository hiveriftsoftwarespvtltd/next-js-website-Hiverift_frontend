"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  ArrowUpRight,
  Building2,
  Code2,
  MapPin,
  Sparkles,
  CornerDownLeft,
} from "lucide-react";
import { searchGlobal, GlobalSearchItem } from "@/app/data/globalSearchData";

// Global custom event helpers
export function openGlobalSearch(query: string = "") {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("open-global-search", { detail: { query } })
    );
  }
}

export function closeGlobalSearch() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("close-global-search"));
  }
}

interface GlobalSearchModalProps {
  initialOpen?: boolean;
  initialQuery?: string;
}

export function GlobalSearchModal({
  initialOpen = false,
  initialQuery = "",
}: GlobalSearchModalProps = {}) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [entered, setEntered] = useState(false);
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Listen to keyboard shortcut (Ctrl+K, Cmd+K, or /)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in another input/textarea
      const target = e.target as HTMLElement;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "/" && !isInput && !isOpen) {
        e.preventDefault();
        setIsOpen(true);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    const handleCustomOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ query?: string }>)?.detail;
      setIsOpen(true);
      if (detail?.query) {
        setQuery(detail.query);
      }
    };

    const handleCustomClose = () => {
      setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-global-search", handleCustomOpen);
    window.addEventListener("close-global-search", handleCustomClose);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-global-search", handleCustomOpen);
      window.removeEventListener("close-global-search", handleCustomClose);
    };
  }, [isOpen]);

  // Smooth mount transition + body scroll lock + focus input
  useEffect(() => {
    if (!isOpen) {
      setEntered(false);
      setQuery("");
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const raf = prefersReduced
      ? (setEntered(true), 0)
      : requestAnimationFrame(() => setEntered(true));

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
    setSelectedIndex(0);

    return () => {
      document.body.style.overflow = previousOverflow;
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [isOpen]);

  const rawResults = searchGlobal(query);
  const results =
    activeCategory === "All"
      ? rawResults
      : rawResults.filter((item) => item.category === activeCategory);

  // Keyboard navigation within list
  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (e.key === "Enter" && results.length > 0) {
      e.preventDefault();
      const targetItem = results[selectedIndex] || results[0];
      if (targetItem) {
        setIsOpen(false);
        router.push(targetItem.url);
      }
    }
  };

  const getCategoryIcon = (cat: GlobalSearchItem["category"], isSelected: boolean) => {
    const iconColor = isSelected ? "text-white" : undefined;
    switch (cat) {
      case "Keyword":
        return <Search size={14} className={iconColor || "text-[#3452ff]"} />;
      case "Industry":
        return <Building2 size={14} className={iconColor || "text-[#2440eb]"} />;
      case "Service":
        return <Code2 size={14} className={iconColor || "text-blue-600"} />;
      case "Location":
        return <MapPin size={14} className={iconColor || "text-indigo-600"} />;
      default:
        return <Sparkles size={14} className={iconColor || "text-[#3452ff]"} />;
    }
  };

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-[9999] flex items-start justify-center pt-14 sm:pt-20 px-3 sm:px-4 bg-[#03050a]/75 backdrop-blur-md transition-opacity duration-200 ${
        entered ? "opacity-100" : "opacity-0"
      }`}
      style={{
        fontFamily: 'var(--font-inter), "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      {/* Click outside backdrop */}
      <div
        className="fixed inset-0 -z-10"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Reference Command Palette Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filter keywords and solutions"
        className={`w-full max-w-2xl bg-white rounded-[24px] border border-slate-900/10 shadow-[0_32px_90px_-16px_rgba(3,7,24,0.58)] overflow-hidden flex flex-col max-h-[82vh] transition-all duration-200 ease-out ${
          entered ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-2 scale-[0.98]"
        }`}
        onKeyDown={handleListKeyDown}
      >
        {/* Obsidian Reference Top Search Bar */}
        <div className="relative overflow-hidden p-4 sm:p-5 bg-[#07090f] border-b border-white/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 90% 10%, rgba(52, 82, 255, 0.3), transparent 60%), radial-gradient(circle at 10% 90%, rgba(52, 82, 255, 0.14), transparent 50%)",
            }}
          />

          <div className="relative z-10 flex items-center gap-2.5 sm:gap-3">
            <div className="relative flex-1 flex items-center group">
              <Search
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/50 group-focus-within:text-[#93c5fd] transition-colors"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Filter keywords (e.g. Delhi, Portal, App)..."
                className="w-full pl-11 pr-24 py-3 text-sm sm:text-[15px] rounded-full border border-white/15 bg-white/[0.08] text-white placeholder:text-white/45 focus:bg-white/[0.12] focus:border-[#6382ff] focus:outline-none focus:ring-[3px] focus:ring-[#3452ff]/25 transition-all font-medium"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                >
                  <X size={14} />
                </button>
              ) : (
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1 text-[10px] font-mono text-white/65 bg-white/[0.08] px-2.5 py-0.5 rounded-full border border-white/15">
                  <span>ESC to close</span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                if (results.length > 0) {
                  const target = results[selectedIndex] || results[0];
                  setIsOpen(false);
                  router.push(target.url);
                }
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-3 bg-[#3452ff] hover:bg-[#2440eb] text-white rounded-full font-semibold text-xs tracking-tight shadow-[0_10px_24px_-6px_rgba(52,82,255,0.55)] transition-all shrink-0 cursor-pointer"
            >
              <span>Search</span>
              <CornerDownLeft size={13} />
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close search dialog"
              className="sm:hidden p-2 rounded-full bg-white/[0.08] border border-white/15 text-white/75 hover:bg-white hover:text-slate-950 transition-colors cursor-pointer shrink-0"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Category Tabs & Match Counter */}
        <div className="px-4 sm:px-5 py-2.5 bg-[#f0f2f6] border-b border-slate-200/80 flex items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            {["All", "Keyword", "Service", "Industry", "Location"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedIndex(0);
                }}
                className={`px-3 py-1.5 rounded-full font-semibold text-xs transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#3452ff] text-white shadow-sm shadow-[#3452ff]/30"
                    : "bg-white text-slate-600 hover:text-slate-950 hover:bg-white/90 border border-slate-200/80"
                }`}
              >
                {cat === "Keyword"
                  ? "Keywords"
                  : cat === "Service"
                  ? "Services"
                  : cat === "Industry"
                  ? "Industries"
                  : cat === "Location"
                  ? "Locations"
                  : "All"}
              </button>
            ))}
          </div>

          <span className="text-[11px] font-medium text-slate-500 shrink-0 hidden md:inline">
            {results.length} matches
          </span>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-3 sm:p-4 space-y-1.5 flex-1 max-h-[52vh] bg-white">
          {results.length > 0 ? (
            results.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <Link
                  key={item.id}
                  href={item.url}
                  onClick={() => setIsOpen(false)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full p-3 sm:p-3.5 rounded-2xl flex items-center justify-between gap-3 transition-all duration-150 text-left group overflow-hidden ${
                    isSelected
                      ? "bg-[#f0f4ff] border border-[#3452ff]/35 shadow-sm"
                      : "bg-white hover:bg-[#f8fafc] border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                        isSelected
                          ? "bg-[#3452ff] border-[#3452ff] text-white"
                          : "bg-[#f0f2f6] border-slate-200/80 text-slate-600"
                      }`}
                    >
                      {getCategoryIcon(item.category, isSelected)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span
                          className={`font-semibold text-sm leading-snug transition-colors ${
                            isSelected ? "text-[#07090f]" : "text-slate-900"
                          }`}
                        >
                          {item.title}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full max-w-full truncate border ${
                            isSelected
                              ? "bg-[#3452ff]/12 text-[#2440eb] border-[#3452ff]/25"
                              : "bg-[#f0f2f6] text-slate-700 border-slate-200/80"
                          }`}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={`text-xs font-semibold transition-opacity hidden sm:inline ${
                        isSelected ? "text-[#3452ff] opacity-100" : "text-[#3452ff] opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      View
                    </span>
                    <ArrowUpRight
                      size={15}
                      className={isSelected ? "text-[#3452ff]" : "text-slate-400 group-hover:text-[#3452ff]"}
                    />
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="text-center py-12 px-4 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#f0f2f6] text-[#3452ff] flex items-center justify-center mx-auto border border-slate-200/80">
                <Search size={20} />
              </div>
              <h4 className="text-sm font-semibold text-slate-900">
                No solutions found matching &quot;{query}&quot;
              </h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try searching for &quot;Real Estate&quot;, &quot;FinTech&quot;, &quot;CRM&quot;, &quot;SaaS&quot;, &quot;Delhi&quot;, &quot;Shopify&quot;, or &quot;Hospital&quot;.
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer Hotkeys & Quick Suggestions */}
        <div className="px-4 sm:px-5 py-3 border-t border-slate-200/80 bg-[#f0f2f6] flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-500">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="hidden sm:inline font-medium text-slate-600">Quick Searches:</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {["FinTech", "Real Estate", "SaaS", "Delhi", "CRM", "POS"].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setQuery(tag);
                    setSelectedIndex(0);
                  }}
                  className="px-2.5 py-0.5 bg-white border border-slate-200/90 hover:border-[#3452ff] hover:text-[#3452ff] text-slate-700 rounded-full font-medium transition-colors cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 font-mono text-[10px] text-slate-500">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
