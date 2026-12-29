"use client";

import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Minus,
  Phone,
  Plus,
  Search,
  Users,
} from "lucide-react";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { ServiceReferenceHero } from "@/app/components/service/ServiceReferenceHero";
import { EnquiryModal } from "@/app/components/EnquiryModal";
import { FaqAnswerContent } from "@/app/components/FaqAnswerContent";
import { createFAQSchema } from "@/app/config/schema";
import { submitContactForm } from "@/app/actions/contactActions";
import Link from "next/link";
import { blogPosts, BlogPost } from "@/app/data/blogData";
import { BlogImage } from "@/app/blog/BlogImage";
import { getBlogsFromApi } from "@/app/actions/adminActions";

const POSTS_PER_PAGE = 12;

const blogFaqItems = [
  {
    question: "How long does digital marketing take to show results?",
    answer:
      "SEO typically takes 3-6 months, while paid ads can show results in days.",
  },
  {
    question: "Is digital marketing good for small businesses?",
    answer:
      "Absolutely! It's the most cost-effective way to reach a targeted audience.",
  },
  {
    question: "Which is better SEO or paid advertising?",
    answer:
      "Both have benefits. SEO is for long-term growth, while Ads are for immediate results.",
  },
  {
    question: "How much does digital marketing cost?",
    answer: "Costs vary based on your goals and industry. We offer flexible packages.",
  },
  {
    question: "Can I do digital marketing by myself?",
    answer: "Yes, but hiring experts ensures better ROI and saves you time.",
  },
  {
    question: "How do you measure success?",
    answer:
      "We track KPIs like leads, conversions, traffic, and overall ROI.",
  },
];

interface BlogContentProps {
  initialPosts?: BlogPost[];
  allPosts?: BlogPost[];
  recentPosts?: BlogPost[];
  currentPage?: number;
  totalPages?: number;
  totalCount?: number;
  initialCategory?: string;
  initialQuery?: string;
}

export default function BlogContent({
  initialPosts,
  allPosts,
  recentPosts: initialRecentPosts,
  currentPage: serverCurrentPage = 1,
  totalPages: serverTotalPages = 1,
  totalCount: serverTotalCount,
  initialCategory = "All",
  initialQuery = "",
}: BlogContentProps = {}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [posts, setPosts] = useState<BlogPost[]>(
    allPosts || initialPosts || blogPosts
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [newsletterMessage, setNewsletterMessage] = useState("");

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (allPosts && allPosts.length > 0) {
      setPosts(allPosts);
    } else {
      getBlogsFromApi(activeCategory, searchQuery).then((data) => {
        if (data) {
          setPosts(data);
        }
      });
    }
  }, [allPosts, activeCategory, searchQuery]);

  const dynamicCategories = [
    "All",
    "Web Development",
    "Digital Marketing",
    "SEO",
    "Mobile Apps",
    "Business Growth",
    "Tech & AI",
  ];

  const isClientSearchActive =
    searchQuery.trim().length > 0 && searchQuery.trim() !== initialQuery;

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      activeCategory === "All" ||
      post.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const computedTotalPages = isClientSearchActive
    ? Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE))
    : serverTotalPages;

  const activePage = isClientSearchActive ? 1 : serverCurrentPage;
  const displayedPosts = isClientSearchActive
    ? filteredPosts.slice(0, POSTS_PER_PAGE)
    : initialPosts ||
      filteredPosts.slice(
        (activePage - 1) * POSTS_PER_PAGE,
        activePage * POSTS_PER_PAGE
      );

  const recentSidebarPosts = initialRecentPosts || posts.slice(0, 4);
  const leadPost = displayedPosts[0] || recentSidebarPosts[0] || posts[0];
  const blogFaqSchema = createFAQSchema(blogFaqItems);

  const buildBlogHref = (pageNum: number, cat: string = activeCategory) => {
    const params = new URLSearchParams();
    if (cat && cat !== "All") params.set("category", cat);
    if (pageNum > 1) params.set("page", String(pageNum));
    const qs = params.toString();
    return qs ? `/blog?${qs}` : "/blog";
  };

  const getVisiblePageNumbers = (
    curr: number,
    total: number
  ): (number | "ellipsis")[] => {
    if (total <= 7) return Array.from({ length: total }, (_, idx) => idx + 1);
    const pages: (number | "ellipsis")[] = [1];
    if (curr > 3) pages.push("ellipsis");
    for (
      let p = Math.max(2, curr - 1);
      p <= Math.min(total - 1, curr + 1);
      p++
    ) {
      pages.push(p);
    }
    if (curr < total - 2) pages.push("ellipsis");
    pages.push(total);
    return pages;
  };

  const scrollToFeed = () => {
    const el = document.getElementById("articles-feed");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterStatus("error");
      setNewsletterMessage("Please enter a valid email address.");
      return;
    }

    setNewsletterStatus("submitting");
    setNewsletterMessage("");
    try {
      const fd = new FormData();
      fd.append("name", "Blog Newsletter Subscriber");
      fd.append("email", trimmed);
      fd.append("phone", "Not provided");
      fd.append("company", "Newsletter");
      fd.append("service", "Blog Newsletter");
      fd.append("message", `Newsletter subscription from /blog: ${trimmed}`);
      const res = await submitContactForm(fd);
      if (res.success) {
        setNewsletterStatus("success");
        setNewsletterMessage("You're subscribed! Thanks for joining.");
        setNewsletterEmail("");
      } else {
        setNewsletterStatus("error");
        setNewsletterMessage(res.message || "Could not subscribe right now.");
      }
    } catch {
      setNewsletterStatus("error");
      setNewsletterMessage("Could not subscribe right now. Please try again.");
    }
  };

  return (
    <ServiceDetailShell>
      {/* Hero Section */}
      <ServiceReferenceHero
        accentVariant="slate"
        backHref="/"
        backLabel="Home"
        breadcrumbLabel="Engineering Blog"
        badge="ENGINEERING & GROWTH PLAYBOOKS"
        titleLeading="Engineering Insights,"
        titleHighlight="Real-World Benchmarks"
        titleTrailing="& Architecture"
        description="In-depth technical blueprints, headless commerce playbooks, full-stack architecture patterns, and data-driven marketing guides written by HiveRift's core engineering team."
        primaryCtaLabel="Browse Articles"
        onPrimaryCtaClick={scrollToFeed}
        secondaryCtaLabel="Book Strategy Call"
        onSecondaryCtaClick={() => setIsModalOpen(true)}
        showcase={
          leadPost ? (
            <Link
              href={`/blog/${leadPost.slug || leadPost.id}`}
              className="block p-4 sm:p-5 space-y-4 text-white group"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#93c5fd]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3452ff]" />
                  <span>{leadPost.category}</span>
                </span>
                <span className="text-[11px] font-mono text-white/60">
                  {leadPost.date}
                </span>
              </div>

              <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-black border border-white/10">
                <BlogImage
                  src={leadPost.image}
                  alt={leadPost.title}
                  category={leadPost.category}
                  width={900}
                  height={506}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-1.5">
                <h2 className="text-lg font-bold text-white group-hover:text-[#93c5fd] transition-colors line-clamp-2 leading-snug">
                  {leadPost.title}
                </h2>
                <p className="text-xs text-slate-300/80 line-clamp-2">
                  {leadPost.desc}
                </p>
              </div>
            </Link>
          ) : (
            <div className="p-8 text-white/70 text-sm">
              Engineering &amp; Growth Playbooks
            </div>
          )
        }
      />

      {/* Category Filter Strip */}
      <section className="py-8 bg-white border-b border-black/8">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="flex flex-wrap justify-center items-center gap-2">
            {dynamicCategories.map((cat, i) => (
              <Link
                key={i}
                href={buildBlogHref(1, cat)}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                  activeCategory === cat
                    ? "bg-[#3452ff] text-white border-[#3452ff] shadow-[0_8px_20px_rgba(52,82,255,0.28)]"
                    : "bg-[#f0f2f6] text-[#07090f] hover:text-[#3452ff] hover:bg-white border-black/8"
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section
        id="articles-feed"
        className="hr-srv-section-cool border-b border-black/10"
      >
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-10">
            {/* Left Column - Blog List */}
            <div className="lg:col-span-8 space-y-7">
              {isClientSearchActive && (
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-white border border-black/10 text-xs sm:text-sm">
                  <span className="text-[#475569] font-medium">
                    Showing <strong className="text-[#07090f]">{filteredPosts.length}</strong>{" "}
                    {filteredPosts.length === 1 ? "article" : "articles"} for{" "}
                    <strong className="text-[#07090f]">&ldquo;{searchQuery.trim()}&rdquo;</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="font-semibold text-[#3452ff] hover:underline cursor-pointer"
                  >
                    Clear search
                  </button>
                </div>
              )}

              {displayedPosts.map((post, idx) => (
                <article
                  key={String(post.id || idx)}
                  className="hr-srv-card group flex flex-col md:flex-row overflow-hidden"
                >
                  {/* Left: Image */}
                  <Link
                    href={`/blog/${post.slug || post.id}`}
                    className="md:w-[34%] relative aspect-video md:aspect-auto min-h-[175px] bg-slate-100 overflow-hidden block shrink-0"
                  >
                    <BlogImage
                      src={post.image}
                      alt={post.title}
                      category={post.category}
                      width={800}
                      height={500}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  {/* Right: Content */}
                  <div className="md:w-[66%] p-6 lg:p-8 flex flex-col justify-center">
                    <div className="space-y-3">
                      <span className="inline-block px-3 py-1 bg-[#3452ff]/10 text-[#2440eb] rounded-full text-[10px] font-bold tracking-wider uppercase border border-[#3452ff]/20">
                        {post.category}
                      </span>

                      <h2 className="text-lg lg:text-xl font-bold text-[#07090f] leading-tight tracking-tight group-hover:text-[#3452ff] transition-colors">
                        <Link href={`/blog/${post.slug || post.id}`}>
                          {post.title}
                        </Link>
                      </h2>

                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#64748b] uppercase tracking-wider">
                        <span className="text-[#07090f]">
                          {post.author.toUpperCase()}
                        </span>
                        <span>•</span>
                        <span>Posted on {post.date}</span>
                      </div>

                      <p className="text-[#475569] text-xs sm:text-sm leading-relaxed line-clamp-2">
                        {post.desc}
                      </p>

                      <div className="pt-2">
                        <Link
                          href={`/blog/${post.slug || post.id}`}
                          className="text-xs font-bold text-[#3452ff] uppercase tracking-widest inline-flex items-center gap-2 hover:gap-3 transition-all"
                        >
                          Read More <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              {displayedPosts.length === 0 && (
                <div className="hr-srv-card p-14 text-center">
                  <p className="text-[#64748b] font-semibold text-lg">
                    No posts found in this category yet.
                  </p>
                </div>
              )}

              {/* Crawlable Pagination Anchors */}
              {computedTotalPages > 1 && (
                <nav
                  aria-label="Blog pagination"
                  className="pt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/10"
                >
                  <div className="text-xs font-semibold text-[#475569]">
                    Page {activePage} of {computedTotalPages}
                    {typeof serverTotalCount === "number" &&
                    !isClientSearchActive
                      ? ` (${serverTotalCount} articles)`
                      : ` (${filteredPosts.length} articles)`}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {activePage > 1 ? (
                      <Link
                        href={buildBlogHref(activePage - 1)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-black/10 text-xs font-bold text-[#07090f] hover:border-[#3452ff] hover:text-[#3452ff] transition-colors"
                      >
                        <ArrowLeft size={14} />
                        <span>Previous</span>
                      </Link>
                    ) : null}

                    {getVisiblePageNumbers(activePage, computedTotalPages).map(
                      (item, idx) =>
                        item === "ellipsis" ? (
                          <span
                            key={`e-${idx}`}
                            className="px-2 text-xs font-bold text-slate-400"
                          >
                            ...
                          </span>
                        ) : (
                          <Link
                            key={item}
                            href={buildBlogHref(item)}
                            aria-current={
                              item === activePage ? "page" : undefined
                            }
                            className={`min-w-[36px] h-9 px-3 rounded-xl text-xs font-bold flex items-center justify-center transition-all border ${
                              item === activePage
                                ? "bg-[#3452ff] text-white border-[#3452ff] shadow-sm"
                                : "bg-white text-[#07090f] border-black/10 hover:border-[#3452ff] hover:text-[#3452ff]"
                            }`}
                          >
                            {item}
                          </Link>
                        )
                    )}

                    {activePage < computedTotalPages ? (
                      <Link
                        href={buildBlogHref(activePage + 1)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-black/10 text-xs font-bold text-[#07090f] hover:border-[#3452ff] hover:text-[#3452ff] transition-colors"
                      >
                        <span>Next</span>
                        <ArrowRight size={14} />
                      </Link>
                    ) : null}
                  </div>
                </nav>
              )}

            </div>

            {/* Right Column - Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 self-start">
              {/* Search Widget */}
              <div className="hr-srv-card p-6 sm:p-7">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    scrollToFeed();
                  }}
                  className="relative flex items-center"
                >
                  <input
                    type="text"
                    aria-label="Search blog articles"
                    placeholder="Search blog..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="hr-srv-input pr-14"
                  />
                  <button
                    type="submit"
                    aria-label="Search blog"
                    className="absolute right-2 w-10 h-10 bg-[#3452ff] hover:bg-[#2440eb] text-white rounded-lg flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Search size={17} />
                  </button>
                </form>
              </div>

              {/* Categories Widget */}
              <div className="hr-srv-card p-6 sm:p-7">
                <h3 className="text-lg font-bold text-[#07090f] mb-5 tracking-tight">
                  Categories
                </h3>
                <div className="space-y-1.5">
                  {dynamicCategories.map((cat, i) => (
                    <Link
                      key={i}
                      href={buildBlogHref(1, cat)}
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl transition-all text-sm font-semibold ${
                        activeCategory === cat
                          ? "bg-[#3452ff]/10 text-[#3452ff]"
                          : "hover:bg-[#f0f2f6] text-[#475569]"
                      }`}
                    >
                      <span>{cat}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Latest Posts Widget */}
              <div className="hr-srv-card p-6 sm:p-7">
                <h3 className="text-lg font-bold text-[#07090f] mb-5 tracking-tight">
                  Latest Posts
                </h3>
                <div className="space-y-5">
                  {recentSidebarPosts.slice(0, 4).map((post, i) => (
                    <Link
                      key={i}
                      href={`/blog/${post.slug || post.id}`}
                      className="flex items-center gap-4 group"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                        <BlogImage
                          src={post.image}
                          alt={post.title}
                          category={post.category}
                          width={64}
                          height={64}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="space-y-1 min-w-0">
                        <h4 className="text-sm font-bold text-[#07090f] line-clamp-2 leading-tight group-hover:text-[#3452ff] transition-colors">
                          {post.title}
                        </h4>
                        <div className="text-[10px] font-semibold text-[#64748b] uppercase tracking-wider">
                          {post.date}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Newsletter Widget */}
              <div className="rounded-[22px] bg-[#07090f] text-white border border-white/10 p-6 sm:p-7 space-y-5 relative overflow-hidden">
                <div
                  className="pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full opacity-35 blur-[70px]"
                  style={{
                    background:
                      "radial-gradient(circle, #3452ff 0%, transparent 70%)",
                  }}
                />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-2.5 text-[#93c5fd]">
                    <Mail size={19} />
                    <h3 className="text-sm font-bold tracking-wider uppercase">
                      Get Free Marketing Tips
                    </h3>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Join our newsletter and get the latest marketing tips and
                    strategies.
                  </p>
                  <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                    <input
                      type="email"
                      aria-label="Email address for newsletter"
                      placeholder="Enter your email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterStatus !== "idle") {
                          setNewsletterStatus("idle");
                          setNewsletterMessage("");
                        }
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-sm font-medium text-white outline-none focus:border-[#3452ff] transition-all placeholder:text-slate-400"
                    />
                    <button
                      type="submit"
                      disabled={newsletterStatus === "submitting"}
                      className="hr-srv-btn-cobalt w-full disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {newsletterStatus === "submitting"
                        ? "Subscribing..."
                        : "Subscribe Now"}
                    </button>
                    {newsletterMessage && (
                      <p
                        className={`text-xs font-medium ${
                          newsletterStatus === "success"
                            ? "text-emerald-300"
                            : "text-rose-300"
                        }`}
                      >
                        {newsletterMessage}
                      </p>
                    )}
                  </form>
                </div>
              </div>

              {/* Help Widget */}
              <div className="hr-srv-card p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#3452ff]/10 rounded-xl flex items-center justify-center text-[#3452ff]">
                    <Users size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-[#07090f] tracking-tight">
                    Need Help?
                  </h3>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Our experts are here to help you grow your business.
                </p>
                <div className="space-y-3 pt-1">
                  <div className="flex items-center gap-3 text-[#07090f] font-bold">
                    <Phone size={17} className="text-[#3452ff]" />
                    <span className="text-sm">88149 30229</span>
                  </div>
                  <Link
                    href="/contact"
                    className="flex items-center justify-between text-xs font-bold text-[#3452ff] uppercase tracking-widest group"
                  >
                    <span>Schedule a Call</span>
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Consultation Banner */}
      <section className="hr-srv-section-dark border-b border-white/10">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full opacity-35 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #3452ff 0%, transparent 72%)",
          }}
        />
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl relative z-10">
          <div
            data-srv-dark-clip=""
            className="rounded-[26px] bg-white/[0.03] border border-white/12 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left"
          >
            <div className="space-y-3 max-w-xl">
              <div className="hr-srv-kicker-dark mb-0">
                Engineering Consultation
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-snug">
                Need an Architectural Review or Full-Stack Engineering Team?
              </h3>
              <p className="text-slate-300/85 text-sm leading-relaxed">
                Book a direct 30-minute scoping call with our lead solutions
                architect. We&apos;ll audit your stack, benchmark performance,
                and map out a fixed-cost milestone roadmap.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="hr-srv-btn-cobalt"
              >
                <span>Book Strategy Call</span>
                <ArrowRight size={14} />
              </button>
              <Link href="/contact" className="hr-srv-btn-outline-light">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Complete SSR Article Directory so all published blog articles are crawlable in 1 click */}
      {posts.length > 0 && (
        <section className="bg-[#f4f6fa] py-12 border-t border-b border-black/10">
          <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
            <details className="group rounded-2xl border border-slate-200 bg-white p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3452ff]">
                    Complete Article Directory
                  </div>
                  <h2 className="mt-1 text-lg sm:text-xl font-semibold text-[#07090f]">
                    Browse All {posts.length} Published Engineering &amp; Growth Articles
                  </h2>
                </div>
                <span className="shrink-0 rounded-lg border border-slate-200 bg-[#f8f9fc] px-3.5 py-2 text-xs font-semibold text-[#07090f] group-open:border-[#3452ff] group-open:text-[#3452ff]">
                  Toggle Index
                </span>
              </summary>
              <nav aria-label="All Published Blog Articles" className="mt-6 border-t border-slate-100 pt-6">
                <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
                  {posts.map((post) => (
                    <li key={post.slug || post.id} className="truncate">
                      <Link
                        href={`/blog/${post.slug || post.id}`}
                        className="text-xs sm:text-sm text-slate-600 hover:text-[#3452ff] transition-colors"
                      >
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </details>
          </div>
        </section>
      )}

      {/* FAQ Section preserving schema and exact 6 items */}
      <section className="hr-srv-section-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogFaqSchema) }}
        />
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="text-center mb-14">
            <div className="hr-srv-kicker">FAQ</div>
            <h2 className="hr-srv-h2 text-[#07090f]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4 lg:gap-5">
            {blogFaqItems.map((faq, index) => {
              const isOpen = openFaqIdx === index;
              return (
                <div
                  key={faq.question}
                  className={`hr-srv-faq-card overflow-hidden transition-colors ${
                    isOpen ? "!border-[#3452ff]/55 !bg-white" : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span
                      className={`text-base font-bold transition-colors ${
                        isOpen ? "text-[#3452ff]" : "text-[#07090f]"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <div
                      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        isOpen
                          ? "bg-[#3452ff] text-white"
                          : "bg-[#f0f2f6] text-[#3452ff]"
                      }`}
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-[#475569] leading-relaxed border-t border-black/8 pt-3">
                      <FaqAnswerContent faq={faq} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </ServiceDetailShell>
  );
}
