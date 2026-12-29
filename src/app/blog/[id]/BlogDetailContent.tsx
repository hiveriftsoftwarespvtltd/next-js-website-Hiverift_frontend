"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Facebook,
  HelpCircle,
  Lightbulb,
  Linkedin,
  List,
  ListOrdered,
  MessageCircle,
  Quote,
  Share2,
  Sparkles,
  Table as TableIcon,
  Twitter,
  Users,
} from "lucide-react";
import { ServiceDetailShell } from "@/app/components/service/ServiceDetailShell";
import { EnquiryModal } from "@/app/components/EnquiryModal";
import { BlogPost, blogPosts } from "@/app/data/blogData";
import { BlogImage } from "@/app/blog/BlogImage";
import {
  getBlogByIdFromApi,
  getBlogsFromApi,
} from "@/app/actions/adminActions";

function FaqItemAccordion({
  faq,
}: {
  faq: { question: string; answer: string };
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="hr-srv-faq-card overflow-hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base text-[#07090f] hover:text-[#3452ff] transition-colors cursor-pointer"
      >
        <span>{faq.question}</span>
        <span
          className={`w-7 h-7 rounded-full flex items-center justify-center bg-[#f0f2f6] text-[#3452ff] shrink-0 ml-4 transition-transform duration-200 ${
            isOpen ? "rotate-180 bg-[#3452ff] text-white" : ""
          }`}
        >
          <ChevronDown size={14} />
        </span>
      </button>
      {isOpen && (
        <div className="px-6 pb-5 pt-2 text-[#475569] text-sm leading-relaxed border-t border-black/8 bg-white">
          {renderFormattedContent(faq.answer)}
        </div>
      )}
    </div>
  );
}

function parseInlineMarkdown(str: string) {
  if (!str.includes("**")) return str;
  const parts = str.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold text-[#07090f]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function isPlaceholderSection(sec: { heading?: string; text?: string }) {
  const heading = (sec.heading || "").trim();
  const text = (sec.text || "").trim();
  if (
    /^(?:\d+[.)]\s*)?new heading$/i.test(heading) &&
    (!text || /^section content\.{0,3}$/i.test(text))
  ) {
    return true;
  }
  if (!heading && !text) return true;
  return false;
}

function renderFormattedContent(text?: string) {
  if (!text) return null;

  const preprocessed = text
    .replace(/\r\n/g, "\n")
    .replace(/([^\n])\n\s*(\*\*[^*]+\*\*)/g, "$1\n\n$2")
    .replace(/(\*\*[^*]+\*\*)\s*\n([^\n])/g, "$1\n\n$2");

  const rawBlocks = preprocessed
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  // Deduplicate exact repeated blocks (e.g. accidental double-paste in CMS)
  const blocks: string[] = [];
  for (const b of rawBlocks) {
    const normalized = b.replace(/\s+/g, " ").toLowerCase();
    const prevNormalized =
      blocks.length > 0
        ? blocks[blocks.length - 1].replace(/\s+/g, " ").toLowerCase()
        : "";
    if (b.length > 60 && normalized === prevNormalized) continue;
    blocks.push(b);
  }

  return blocks.map((block, idx) => {
    const isSubheading =
      (/^\*\*([^*]+)\*\*$/.test(block) && block.length < 120) ||
      /^#{2,4}\s+(.+)$/.test(block);

    if (isSubheading) {
      const headingText = block
        .replace(/^\*\*|\*\*$/g, "")
        .replace(/^#{2,4}\s+/, "")
        .trim();
      return (
        <h3
          key={idx}
          className="text-xl sm:text-2xl font-bold text-[#07090f] mt-8 mb-4 tracking-tight flex items-center gap-3 pt-2"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#3452ff] shrink-0" />
          <span>{headingText}</span>
        </h3>
      );
    }

    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const isList = lines.length > 1 && lines.every((l) => /^[-*•]\s+/.test(l));
    const isOrderedList =
      lines.length > 1 && lines.every((l) => /^\d+[.)]\s+/.test(l));

    if (isList) {
      return (
        <ul key={idx} className="my-5 space-y-2.5 pl-2">
          {lines.map((line, lIdx) => {
            const itemText = line.replace(/^[-*•]\s+/, "").trim();
            return (
              <li
                key={lIdx}
                className="flex items-start gap-3 text-[#334155] font-medium text-base sm:text-lg leading-relaxed"
              >
                <span className="w-2 h-2 rounded-full bg-[#3452ff] mt-2.5 shrink-0" />
                <span>{parseInlineMarkdown(itemText)}</span>
              </li>
            );
          })}
        </ul>
      );
    }

    if (isOrderedList) {
      return (
        <ol key={idx} className="my-5 space-y-2.5 pl-2">
          {lines.map((line, lIdx) => {
            const itemText = line.replace(/^\d+[.)]\s+/, "").trim();
            return (
              <li
                key={lIdx}
                className="flex items-start gap-3 text-[#334155] font-medium text-base sm:text-lg leading-relaxed"
              >
                <span className="w-6 h-6 rounded-md bg-[#3452ff]/12 text-[#3452ff] flex items-center justify-center text-xs font-bold shrink-0 mt-1">
                  {lIdx + 1}
                </span>
                <span>{parseInlineMarkdown(itemText)}</span>
              </li>
            );
          })}
        </ol>
      );
    }

    return (
      <p
        key={idx}
        className="text-[#475569] font-normal text-base sm:text-lg leading-[1.85] mb-6 tracking-[0.005em]"
      >
        {parseInlineMarkdown(block)}
      </p>
    );
  });
}

interface BlogDetailContentProps {
  post: BlogPost;
}

export default function BlogDetailContent({ post }: BlogDetailContentProps) {
  const [currentPost, setCurrentPost] = useState<BlogPost>(post);
  const [recentPosts, setRecentPosts] = useState<BlogPost[]>([]);
  const [copied, setCopied] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [shareUrl, setShareUrl] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const slugOrId = currentPost.slug || currentPost.id;
      setShareUrl(
        slugOrId
          ? `${window.location.origin}/blog/${slugOrId}`
          : window.location.href
      );
    }
  }, [currentPost.slug, currentPost.id]);

  useEffect(() => {
    const activeIdentifier = String(post.slug || post.id);
    getBlogByIdFromApi(activeIdentifier).then((data) => {
      if (data) setCurrentPost(data);
    });

    getBlogsFromApi().then((data) => {
      if (data && data.length > 0) {
        setRecentPosts(
          data
            .filter(
              (p) =>
                String(p.slug || p.id) !== activeIdentifier &&
                String(p.id) !== String(post.id)
            )
            .slice(0, 4)
        );
      } else {
        setRecentPosts(
          blogPosts
            .filter(
              (p) =>
                String(p.slug || p.id) !== activeIdentifier &&
                String(p.id) !== String(post.id)
            )
            .slice(0, 4)
        );
      }
    });
  }, [post.id, post.slug]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setReadingProgress(Math.min(100, Math.max(0, progress)));
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyLink = async () => {
    const textToCopy =
      shareUrl ||
      (typeof window !== "undefined"
        ? window.location.href
        : `https://hiverift.com/blog/${currentPost.slug || currentPost.id}`);

    let success = false;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(textToCopy);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success && typeof document !== "undefined") {
      try {
        const ta = document.createElement("textarea");
        ta.value = textToCopy;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        success = true;
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const allList =
    recentPosts.length > 0 ? [currentPost, ...recentPosts] : blogPosts;
  const currentIndex = allList.findIndex(
    (p) => String(p.id) === String(currentPost.id)
  );
  const prevPost = currentIndex > 0 ? allList[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < allList.length - 1
      ? allList[currentIndex + 1]
      : null;

  const sections = (currentPost.content?.sections || []).filter(
    (sec) => !isPlaceholderSection(sec)
  );
  const keyTakeaways = currentPost.content?.keyTakeaways || [];
  const shareTargetUrl =
    shareUrl ||
    `https://hiverift.com/blog/${currentPost.slug || currentPost.id}`;

  return (
    <ServiceDetailShell>
      {/* Top Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-[#3452ff] via-[#6382ff] to-[#3452ff] z-[60] transition-all duration-150"
        style={{ width: `${readingProgress}%` }}
      />

      <div className="bg-[#f0f2f6] pt-28 md:pt-36 pb-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          {/* Top Navigation & Breadcrumbs */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <nav className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#64748b]">
              <Link href="/" className="hover:text-[#3452ff] transition-colors">
                Home
              </Link>
              <ChevronRight size={12} />
              <Link
                href="/blog"
                className="hover:text-[#3452ff] transition-colors"
              >
                Blog
              </Link>
              <ChevronRight size={12} />
              <span className="text-[#3452ff] font-bold">
                {currentPost.category}
              </span>
            </nav>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/10 text-xs font-semibold text-[#07090f] hover:text-[#3452ff] hover:border-[#3452ff]/40 transition-all shadow-xs"
            >
              <ArrowLeft size={13} />
              <span>Back to all articles</span>
            </Link>
          </div>

          {/* Article Header inside clean obsidian card */}
          <header className="max-w-5xl mx-auto mb-12 rounded-[26px] bg-[#07090f] text-white p-7 sm:p-11 border border-white/10 shadow-[0_28px_64px_-24px_rgba(7,9,15,0.45)] relative overflow-hidden text-center">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[260px] rounded-full opacity-35 blur-[110px]"
              style={{
                background:
                  "radial-gradient(circle, #3452ff 0%, transparent 72%)",
              }}
            />
            <div className="relative z-10 space-y-5">
              <div className="hr-srv-kicker-dark mb-0">
                {currentPost.category}
              </div>

              <h1 className="text-2xl sm:text-4xl md:text-5xl font-semibold text-white leading-[1.15] tracking-[-0.03em]">
                {currentPost.title}
              </h1>

              {currentPost.desc && (
                <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto pt-1">
                  {currentPost.desc}
                </p>
              )}

              {/* Author & Meta Bar */}
              <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 py-5 border-t border-white/10 text-sm mt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#3452ff] text-white font-bold text-sm flex items-center justify-center">
                    {currentPost.author
                      ? currentPost.author.charAt(0).toUpperCase()
                      : "H"}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-white leading-tight">
                      {currentPost.author}
                    </div>
                    <div className="text-xs text-slate-400">
                      {currentPost.authorRole}
                    </div>
                  </div>
                </div>

                <div className="h-7 w-px bg-white/15 hidden sm:block" />

                <div className="flex items-center gap-2 text-slate-300 text-xs sm:text-sm">
                  <Calendar size={15} className="text-[#93c5fd]" />
                  <span>{currentPost.date}</span>
                </div>

                <div className="h-7 w-px bg-white/15 hidden sm:block" />

                <div className="flex items-center gap-2 text-slate-300 text-xs sm:text-sm">
                  <Clock size={15} className="text-[#93c5fd]" />
                  <span>{currentPost.readTime}</span>
                </div>
              </div>
            </div>
          </header>

          {/* Hero Featured Image */}
          <div
            data-srv-img-clip=""
            className="max-w-5xl mx-auto mb-14 rounded-[24px] overflow-hidden shadow-xl border border-black/10 bg-white"
          >
            <figure className="m-0">
              <div className="relative aspect-[16/9] w-full bg-slate-50">
                <BlogImage
                  src={currentPost.image}
                  alt={currentPost.imageAlt || currentPost.title}
                  title={currentPost.imageTitle || currentPost.title}
                  category={currentPost.category}
                  width={1200}
                  height={675}
                  fetchPriority="high"
                  className="w-full h-full object-contain"
                />
              </div>
              {currentPost.imageCaption && (
                <figcaption className="px-5 py-3 text-center text-xs text-[#64748b] italic border-t border-black/8 bg-[#f8f9fc]">
                  {currentPost.imageCaption}
                </figcaption>
              )}
            </figure>
          </div>

          {/* Main Content Grid: Article + Sticky Sidebar */}
          <div className="grid lg:grid-cols-12 gap-10 items-start max-w-7xl mx-auto">
            {/* Left Column: Article Body */}
            <article className="lg:col-span-8 bg-white p-6 sm:p-10 md:p-12 rounded-[26px] border border-black/10 shadow-sm">
              {/* Introduction Section */}
              {currentPost.content?.intro && (
                <div className="mb-10">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3452ff] bg-[#3452ff]/8 px-3 py-1 rounded-full mb-4">
                    <Sparkles size={13} />
                    <span>Executive Summary</span>
                  </div>
                  <div className="border-l-2 border-[#3452ff] pl-5 py-1">
                    {renderFormattedContent(currentPost.content.intro)}
                  </div>
                </div>
              )}

              {/* Key Takeaways Box */}
              {keyTakeaways.length > 0 && (
                <div className="my-10 p-6 sm:p-8 bg-[#f8f9fc] border border-black/10 rounded-[22px]">
                  <div className="flex items-center gap-2.5 mb-5 text-[#07090f] font-bold text-lg">
                    <CheckCircle2 size={22} className="text-[#3452ff]" />
                    <span>Key Takeaways</span>
                  </div>
                  <ul className="space-y-3.5">
                    {keyTakeaways.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3.5 text-[#334155] font-medium text-sm sm:text-base leading-relaxed"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#3452ff]/12 text-[#3452ff] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Table of Contents Pill Bar (Mobile/Tablet) */}
              {sections.length > 1 && (
                <div className="my-8 p-6 bg-[#f8f9fc] border border-black/8 rounded-2xl lg:hidden">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#07090f] mb-3">
                    <ListOrdered size={16} className="text-[#3452ff]" />
                    <span>Table of Contents</span>
                  </div>
                  <div className="space-y-2">
                    {sections.map((sec, idx) => (
                      <a
                        key={idx}
                        href={`#section-${idx}`}
                        className="block text-xs font-semibold text-[#475569] hover:text-[#3452ff] transition-colors py-1"
                      >
                        <span className="text-[#3452ff] mr-2">{idx + 1}.</span>
                        <span>{sec.heading}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Form-Driven Main Sections */}
              <div className="space-y-12 my-10">
                {sections.map((sec, idx) => (
                  <section
                    key={idx}
                    id={`section-${idx}`}
                    className="scroll-mt-32 pt-8 first:pt-0 border-t border-black/8 first:border-0"
                  >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f0f2f6] text-[#07090f] text-xs font-bold uppercase tracking-wider mb-3">
                      <span>Part {idx + 1}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-[#07090f] tracking-tight leading-snug mb-6">
                      {sec.heading}
                    </h2>

                    <div className="article-body">
                      {renderFormattedContent(sec.text)}
                    </div>

                    {sec.pointers && sec.pointers.length > 0 && (
                      <div className="my-6 p-5 sm:p-6 bg-[#f8f9fc] border border-black/8 rounded-2xl">
                        <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-[#07090f]">
                          <List size={14} className="text-[#3452ff]" />
                          <span>Key Highlights &amp; Points</span>
                        </div>
                        <ul className="space-y-2.5">
                          {sec.pointers.map((point, pIdx) => (
                            <li
                              key={pIdx}
                              className="flex items-start gap-3 text-[#334155] font-medium text-sm leading-relaxed"
                            >
                              <span className="w-4 h-4 rounded-full bg-[#3452ff]/12 text-[#3452ff] flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                                •
                              </span>
                              <span>{parseInlineMarkdown(point)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {sec.table &&
                      sec.table.headers &&
                      sec.table.headers.length > 0 && (
                        <div className="my-8 overflow-hidden rounded-2xl border border-black/10 shadow-xs bg-white">
                          {sec.table.caption && (
                            <div className="px-5 py-3 bg-[#f0f2f6] border-b border-black/10 text-xs font-bold text-[#07090f] uppercase tracking-wider flex items-center gap-2">
                              <TableIcon size={14} className="text-[#3452ff]" />
                              <span>{sec.table.caption}</span>
                            </div>
                          )}
                          <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm border-collapse">
                              <thead>
                                <tr className="bg-[#f8f9fc] border-b border-black/10">
                                  {sec.table.headers.map((hdr, hIdx) => (
                                    <th
                                      key={hIdx}
                                      className="px-4 sm:px-6 py-3.5 text-xs font-bold text-[#07090f] uppercase tracking-wider whitespace-nowrap"
                                    >
                                      {hdr}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-black/6">
                                {sec.table.rows.map((row, rIdx) => (
                                  <tr
                                    key={rIdx}
                                    className="hover:bg-[#f5f7ff] transition-colors odd:bg-white even:bg-[#f8f9fc]/60"
                                  >
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`px-4 sm:px-6 py-3 text-[#475569] text-xs sm:text-sm leading-relaxed ${
                                          cIdx === 0
                                            ? "font-semibold text-[#07090f]"
                                            : ""
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                  </section>
                ))}
              </div>

              {/* Editorial Quote Card */}
              {currentPost.content?.quote && (
                <div className="my-12 p-8 sm:p-10 bg-[#07090f] text-white rounded-[24px] relative overflow-hidden shadow-xl border border-white/10">
                  <Quote
                    size={56}
                    className="text-[#3452ff]/25 absolute top-4 right-4"
                  />
                  <p className="text-lg sm:text-xl font-medium italic leading-relaxed text-slate-100 relative z-10">
                    &ldquo;
                    {currentPost.content.quote.replace(/^["“”]|["“”]$/g, "")}
                    &rdquo;
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#93c5fd]">
                    <span className="w-4 h-0.5 bg-[#3452ff] inline-block" />
                    <span>HiveRift Strategic Insight</span>
                  </div>
                </div>
              )}

              {/* Conclusion Section */}
              {currentPost.content?.conclusion && (
                <div className="mt-12 p-8 bg-[#f8f9fc] rounded-[24px] border border-black/10">
                  <div className="flex items-center gap-2 text-[#07090f] font-bold text-xl mb-4">
                    <Lightbulb size={22} className="text-[#3452ff]" />
                    <span>Conclusion &amp; Next Steps</span>
                  </div>
                  <div>
                    {renderFormattedContent(currentPost.content.conclusion)}
                  </div>
                </div>
              )}

              {/* FAQ Section */}
              {((currentPost.faqs && currentPost.faqs.length > 0) ||
                (currentPost.content?.faqs &&
                  currentPost.content.faqs.length > 0)) && (
                <div className="mt-12 pt-8 border-t border-black/10">
                  <div className="flex items-center gap-2.5 mb-6 text-[#07090f] font-bold text-xl">
                    <HelpCircle size={24} className="text-[#3452ff]" />
                    <span>Frequently Asked Questions</span>
                  </div>
                  <div className="space-y-3">
                    {(
                      currentPost.faqs ||
                      currentPost.content?.faqs ||
                      []
                    ).map((faq, fIdx) => (
                      <FaqItemAccordion key={fIdx} faq={faq} />
                    ))}
                  </div>
                </div>
              )}

              {/* Share & Copy Bar */}
              <div className="mt-12 pt-8 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#07090f]">
                    Share this article:
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                        currentPost.title + " " + shareTargetUrl
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
                      title="Share on WhatsApp"
                      aria-label="Share on WhatsApp"
                      suppressHydrationWarning
                    >
                      <MessageCircle size={16} />
                    </a>
                    <a
                      href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(
                        shareTargetUrl
                      )}&title=${encodeURIComponent(currentPost.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-[#0A66C2] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
                      title="Share on LinkedIn"
                      aria-label="Share on LinkedIn"
                      suppressHydrationWarning
                    >
                      <Linkedin size={16} />
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                        currentPost.title
                      )}&url=${encodeURIComponent(shareTargetUrl)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-[#1DA1F2] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
                      title="Share on Twitter / X"
                      aria-label="Share on Twitter or X"
                      suppressHydrationWarning
                    >
                      <Twitter size={16} />
                    </a>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                        shareTargetUrl
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
                      title="Share on Facebook"
                      aria-label="Share on Facebook"
                      suppressHydrationWarning
                    >
                      <Facebook size={16} />
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-4 py-2 bg-[#f0f2f6] hover:bg-[#3452ff]/10 text-[#07090f] hover:text-[#3452ff] font-semibold text-xs rounded-full transition-all flex items-center gap-2 border border-black/8 cursor-pointer"
                >
                  {copied ? (
                    <Check size={14} className="text-[#3452ff]" />
                  ) : (
                    <Share2 size={14} />
                  )}
                  <span>{copied ? "Link Copied!" : "Copy Link"}</span>
                </button>
              </div>

              {/* Previous & Next Post Navigation */}
              <div className="mt-12 grid sm:grid-cols-2 gap-4 pt-8 border-t border-black/8">
                {prevPost ? (
                  <Link
                    href={`/blog/${prevPost.slug || prevPost.id}`}
                    className="p-5 rounded-2xl bg-[#f8f9fc] hover:bg-white border border-black/10 hover:border-[#3452ff]/40 transition-all group text-left flex flex-col justify-between"
                  >
                    <div className="text-[10px] font-bold text-[#64748b] uppercase tracking-widest mb-2 flex items-center gap-1.5">
                      <ArrowLeft size={12} /> Previous Article
                    </div>
                    <div className="text-sm font-bold text-[#07090f] group-hover:text-[#3452ff] line-clamp-2">
                      {prevPost.title}
                    </div>
                  </Link>
                ) : (
                  <div />
                )}

                {nextPost ? (
                  <Link
                    href={`/blog/${nextPost.slug || nextPost.id}`}
                    className="p-5 rounded-2xl bg-[#f8f9fc] hover:bg-white border border-black/10 hover:border-[#3452ff]/40 transition-all group text-right flex flex-col justify-between"
                  >
                    <div className="text-[10px] font-bold text-[#64748b] uppercase tracking-widest mb-2 flex items-center justify-end gap-1.5">
                      Next Article <ArrowRight size={12} />
                    </div>
                    <div className="text-sm font-bold text-[#07090f] group-hover:text-[#3452ff] line-clamp-2">
                      {nextPost.title}
                    </div>
                  </Link>
                ) : (
                  <div />
                )}
              </div>
            </article>

            {/* Right Column: Sticky Sidebar */}
            <aside className="lg:col-span-4 space-y-6 sticky top-28">
              {sections.length > 0 && (
                <div className="hr-srv-card p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 text-base font-bold text-[#07090f] mb-4 pb-3 border-b border-black/8">
                    <ListOrdered size={18} className="text-[#3452ff]" />
                    <span>Table of Contents</span>
                  </div>
                  <nav className="space-y-2.5">
                    {sections.map((sec, idx) => (
                      <a
                        key={idx}
                        href={`#section-${idx}`}
                        className="group flex items-start gap-2.5 text-xs font-semibold text-[#475569] hover:text-[#3452ff] transition-colors py-1 leading-snug"
                      >
                        <span className="w-5 h-5 rounded-md bg-[#f0f2f6] group-hover:bg-[#3452ff] group-hover:text-white flex items-center justify-center text-[10px] font-bold shrink-0 transition-colors">
                          {idx + 1}
                        </span>
                        <span className="line-clamp-2">{sec.heading}</span>
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* Author Card Widget */}
              <div className="hr-srv-card p-6 sm:p-7 text-center">
                <div className="w-16 h-16 bg-[#07090f] text-white font-bold text-xl rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                  {currentPost.author
                    ? currentPost.author.charAt(0).toUpperCase()
                    : "H"}
                </div>
                <h3 className="text-base font-bold text-[#07090f] mb-0.5">
                  {currentPost.author}
                </h3>
                <p className="text-xs font-semibold text-[#3452ff] mb-3">
                  {currentPost.authorRole}
                </p>
                <p className="text-xs text-[#64748b] leading-relaxed">
                  Published by HiveRift&apos;s engineering &amp; digital
                  strategy team. Delivering high-performance software
                  architecture worldwide.
                </p>
              </div>

              {/* Free Consultation CTA Card */}
              <div className="bg-[#07090f] text-white p-7 rounded-[22px] border border-white/10 shadow-xl relative overflow-hidden">
                <div
                  className="pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full opacity-35 blur-[70px]"
                  style={{
                    background:
                      "radial-gradient(circle, #3452ff 0%, transparent 70%)",
                  }}
                />
                <div className="relative z-10 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#3452ff]/20 border border-[#3452ff]/35 text-[#93c5fd] rounded-full text-[11px] font-bold uppercase tracking-wider">
                    <Users size={13} />
                    <span>Engineering Advisory</span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug text-white">
                    Need Custom Web, App or AI Development?
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Speak directly with HiveRift solution architects for project
                    estimations and technical feasibility.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="hr-srv-btn-cobalt w-full"
                  >
                    <span>Schedule Free Call</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Recent Articles Widget */}
              {recentPosts.length > 0 && (
                <div className="hr-srv-card p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-base font-bold text-[#07090f] mb-5 pb-3 border-b border-black/8">
                    <BookOpen size={18} className="text-[#3452ff]" />
                    <span>Recent Insights</span>
                  </div>
                  <div className="space-y-4">
                    {recentPosts.slice(0, 3).map((rPost) => (
                      <Link
                        key={String(rPost.id)}
                        href={`/blog/${rPost.slug || rPost.id}`}
                        className="flex items-center gap-3.5 group"
                      >
                        <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-slate-100 border border-black/8">
                          <BlogImage
                            src={rPost.image}
                            alt={rPost.title}
                            category={rPost.category}
                            width={56}
                            height={56}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-[#07090f] line-clamp-2 leading-snug group-hover:text-[#3452ff] transition-colors">
                            {rPost.title}
                          </h4>
                          <div className="text-[10px] font-semibold text-[#64748b] uppercase tracking-wider mt-1">
                            {rPost.date}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>

          {/* Related Articles Bottom Grid */}
          {recentPosts.length > 0 && (
            <section className="mt-20 pt-14 border-t border-black/10">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
                  <div>
                    <h2 className="text-3xl font-bold text-[#07090f] tracking-tight">
                      Related{" "}
                      <span className="text-[#3452ff]">Articles</span>
                    </h2>
                    <p className="text-[#64748b] text-sm mt-1">
                      Explore more insights from our team
                    </p>
                  </div>
                  <Link
                    href="/blog"
                    className="hr-srv-btn-dark text-xs uppercase tracking-wider"
                  >
                    <span>View All Blogs</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-7">
                  {recentPosts.slice(0, 3).map((rPost) => (
                    <Link
                      key={String(rPost.id)}
                      href={`/blog/${rPost.slug || rPost.id}`}
                      className="hr-srv-card group overflow-hidden flex flex-col"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                        <BlogImage
                          src={rPost.image}
                          alt={rPost.title}
                          category={rPost.category}
                          width={800}
                          height={500}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                        <div className="space-y-2.5">
                          <span className="inline-block px-3 py-1 bg-[#3452ff]/10 text-[#2440eb] rounded-full text-[10px] font-bold uppercase tracking-wider border border-[#3452ff]/20">
                            {rPost.category}
                          </span>
                          <h3 className="text-base font-bold text-[#07090f] group-hover:text-[#3452ff] transition-colors line-clamp-2 leading-snug">
                            {rPost.title}
                          </h3>
                          <p className="text-xs text-[#64748b] line-clamp-2">
                            {rPost.desc}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-black/8 flex items-center justify-between text-xs font-semibold text-[#64748b]">
                          <span>{rPost.date}</span>
                          <span className="text-[#3452ff] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                            Read <ArrowRight size={12} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </ServiceDetailShell>
  );
}
