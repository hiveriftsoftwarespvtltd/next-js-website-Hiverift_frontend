"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STICKY_VIDEOS = [
  {
    webm: "/ref-home/hiverift/hr-sticky-websites-loop.webm",
    mp4: "/ref-home/hiverift/hr-sticky-websites-loop.mp4",
    poster: "/ref-home/hiverift/hr-sticky-websites-poster.webp",
    label: "Website Development Showcase",
    loop: true,
  },
  {
    mp4: "/ref-home/hiverift/hr-sticky-erp.mp4",
    label: "Custom ERP & Software Preview",
    loop: true,
  },
  {
    mp4: "/ref-home/hiverift/hr-sticky-apps-ai.mp4",
    label: "Apps, Commerce & AI Preview",
    loop: true,
  },
];

const ERP_CAPABILITIES = [
  "Custom multi-tenant ERP, CRM & HRMS dashboards",
  "WhatsApp Cloud API & automated lead pipelines",
  "Role-based approvals, GST billing & audit trails",
  "Multi-branch retail, clinic & logistics portals",
  "Zero per-seat SaaS licensing fees forever",
  "100% source code & IP ownership handover",
];

export function StickyFeaturesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const desktopVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const mobileVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const blocks = blockRefs.current.filter(Boolean) as HTMLDivElement[];
      blocks.forEach((block, idx) => {
        ScrollTrigger.create({
          trigger: block,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Ensure only visible breakpoint/active video plays, resuming seamlessly without resetting currentTime
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let isInView = true;

    const syncPlayback = () => {
      const isDesktop = window.innerWidth >= 1000;
      desktopVideoRefs.current.forEach((v, idx) => {
        if (!v) return;
        const shouldPlay = !reducedMotion && isInView && isDesktop && idx === activeIdx;
        if (shouldPlay) {
          if (v.paused) v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      });
      mobileVideoRefs.current.forEach((v) => {
        if (!v) return;
        const shouldPlay = !reducedMotion && isInView && !isDesktop;
        if (shouldPlay) {
          if (v.paused) v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInView = entry.isIntersecting;
        syncPlayback();
      },
      { rootMargin: "250px 0px", threshold: 0.01 }
    );

    io.observe(sec);
    syncPlayback();

    const mq = window.matchMedia("(min-width: 1000px)");
    mq.addEventListener("change", syncPlayback);

    return () => {
      io.disconnect();
      mq.removeEventListener("change", syncPlayback);
    };
  }, [activeIdx]);

  return (
    <section ref={sectionRef} id="features" className="hr-sticky-features">
      <div className="hr-sticky-grid">
        {/* Desktop sticky video column */}
        <div className="hr-sticky-media-col">
          {STICKY_VIDEOS.map((vid, idx) => (
            <div
              key={vid.mp4}
              className={`hr-sticky-video-pane ${activeIdx === idx ? "is-active" : ""}`}
            >
              <video
                ref={(el) => {
                  desktopVideoRefs.current[idx] = el;
                }}
                poster={vid.poster}
                autoPlay={idx === 0}
                loop={vid.loop}
                muted
                playsInline
                preload={idx === 0 ? "auto" : "metadata"}
                aria-label={vid.label}
              >
                {vid.webm && <source src={vid.webm} type="video/webm" />}
                <source src={vid.mp4} type="video/mp4" />
              </video>
            </div>
          ))}
        </div>

        {/* Scrollable 3 feature blocks */}
        <div className="hr-sticky-content-col">
          {/* Block 1: Website Development */}
          <div
            ref={(el) => {
              blockRefs.current[0] = el;
            }}
            data-idx={0}
            className="hr-sticky-block"
          >
            <div className="hr-sticky-mobile-media">
              <video
                ref={(el) => {
                  mobileVideoRefs.current[0] = el;
                }}
                poster={STICKY_VIDEOS[0].poster}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label={STICKY_VIDEOS[0].label}
              >
                {STICKY_VIDEOS[0].webm && (
                  <source src={STICKY_VIDEOS[0].webm} type="video/webm" />
                )}
                <source src={STICKY_VIDEOS[0].mp4} type="video/mp4" />
              </video>
            </div>

            <div className="hr-sticky-top-group">
              <h2 className="hr-sticky-heading">Website Development</h2>
              <p className="hr-sticky-text">
                Build Next.js &amp; headless storefronts engineered for sub-second
                speed, schema SEO &amp; compounding lead volume.{" "}
                <Link
                  href="/services/web-development"
                  className="hr-inline-underline-link"
                >
                  Explore Web Engineering &rarr;
                </Link>
              </p>
            </div>

            <div className="hr-testimonial-wrap">
              <blockquote className="hr-testimonial-card">
                <p className="hr-testimonial-quote">
                  &ldquo;HiveRift rebuilt our entire B2B platform with interactive
                  lead workflows, tripling qualified inquiries in 60 days while
                  cutting page load under a second.&rdquo;
                </p>
                <div className="hr-testimonial-avatar">
                  <img
                    src="/ref-home/main/2023/12/amir-soltani-CLy5DoYeKuk-unsplash-jpg.webp"
                    alt="Rajesh Goel"
                    width={52}
                    height={52}
                  />
                </div>
                <span className="hr-testimonial-author-wrap">
                  <span className="hr-testimonial-name">Rajesh Goel</span>
                  <span className="hr-testimonial-role">
                    Managing Director &bull; Apex Infra Projects, New Delhi
                  </span>
                </span>
              </blockquote>
            </div>
          </div>

          {/* Block 2: Custom ERP & Software */}
          <div
            ref={(el) => {
              blockRefs.current[1] = el;
            }}
            data-idx={1}
            className="hr-sticky-block"
          >
            <div className="hr-sticky-mobile-media">
              <video
                ref={(el) => {
                  mobileVideoRefs.current[1] = el;
                }}
                src={STICKY_VIDEOS[1].mp4}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              />
            </div>

            <div className="hr-sticky-top-group">
              <h2 className="hr-sticky-heading">Custom ERP &amp; Software</h2>
              <p className="hr-sticky-text">
                Operate like it&rsquo;s 2026 &mdash; replace disconnected spreadsheets
                with bespoke dashboards tailored to how your team works.
              </p>
            </div>

            <ul className="hr-dot-list">
              {ERP_CAPABILITIES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Block 3: Apps, Commerce & AI */}
          <div
            ref={(el) => {
              blockRefs.current[2] = el;
            }}
            data-idx={2}
            className="hr-sticky-block"
          >
            <div className="hr-sticky-mobile-media">
              <video
                ref={(el) => {
                  mobileVideoRefs.current[2] = el;
                }}
                src={STICKY_VIDEOS[2].mp4}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              />
            </div>

            <div className="hr-sticky-top-group">
              <h2 className="hr-sticky-heading">Apps, Commerce &amp; AI</h2>
              <p className="hr-sticky-text">
                From high-converting Shopify Plus &amp; D2C catalogs to Flutter
                mobile apps and private RAG AI assistants, we ship fast.{" "}
                <Link
                  href="/services/ai-ml"
                  className="hr-inline-underline-link"
                >
                  Explore Enterprise AI &rarr;
                </Link>
              </p>
            </div>

            <div className="hr-testimonial-wrap">
              <blockquote className="hr-testimonial-card">
                <p className="hr-testimonial-quote">
                  &ldquo;Their Dwarka engineering team delivered our patient app,
                  billing ERP, and AI triage desk ahead of schedule with
                  crystal-clear daily sprint visibility.&rdquo;
                </p>
                <div className="hr-testimonial-avatar">
                  <img
                    src="/ref-home/main/2023/12/amir-soltani-CLy5DoYeKuk-unsplash-jpg.webp"
                    alt="Dr. Sunita Kapoor"
                    width={52}
                    height={52}
                  />
                </div>
                <span className="hr-testimonial-author-wrap">
                  <span className="hr-testimonial-name">Dr. Sunita Kapoor</span>
                  <span className="hr-testimonial-role">
                    Founder &bull; CarePulse Health, Gurgaon
                  </span>
                </span>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
