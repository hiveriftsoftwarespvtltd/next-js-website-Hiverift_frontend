"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LottieBox } from "./LottieBox";
import { SimplexGradientCanvas } from "./SimplexGradientCanvas";
import { WaveButton } from "./WaveButton";

const PARTNER_LOGOS = [
  { src: "/logos/tech/meta.svg", alt: "Meta" },
  { src: "/logos/tech/google-ads.svg", alt: "Google Ads" },
  { src: "/logos/tech/linkedin.svg", alt: "LinkedIn" },
  { src: "/logos/tech/hubspot.svg", alt: "HubSpot" },
  { src: "/logos/tech/wordpress.svg", alt: "WordPress" },
  { src: "/logos/tech/shopify.svg", alt: "Shopify" },
  { src: "/logos/tech/woocommerce.svg", alt: "WooCommerce" },
  { src: "/logos/tech/react.svg", alt: "React" },
  { src: "/logos/tech/nextjs.svg", alt: "Next.js" },
  { src: "/logos/tech/nodejs.svg", alt: "Node.js" },
  { src: "/logos/tech/aws.svg", alt: "AWS" },
  { src: "/logos/tech/cloudflare.svg", alt: "Cloudflare" },
  { src: "/logos/tech/openai.svg", alt: "OpenAI" },
  { src: "/logos/tech/n8n.svg", alt: "n8n" },
  { src: "/logos/tech/figma.svg", alt: "Figma" },
  { src: "/logos/tech/adobe.svg", alt: "Adobe" },
  { src: "/logos/tech/canva.svg", alt: "Canva" },
  { src: "/logos/tech/semrush.svg", alt: "Semrush" },
  { src: "/logos/tech/ahrefs.svg", alt: "Ahrefs" },
  { src: "/logos/tech/google-analytics.svg", alt: "Google Analytics" },
  { src: "/logos/tech/google-search-console.svg", alt: "Google Search Console" },
  { src: "/logos/tech/whatsapp-business.svg", alt: "WhatsApp Business" },
  { src: "/logos/tech/docker.svg", alt: "Docker" },
  { src: "/logos/tech/google-cloud.svg", alt: "Google Cloud" },
  { src: "/logos/tech/salesforce.svg", alt: "Salesforce" },
];

const ROTATING_WORDS = ["industry leaders", "500+ Projects", "growth brands"];

const AI_BULLETS = [
  {
    title: "WhatsApp & CRM Webhooks",
    desc: "Route leads instantly to Zoho, HubSpot, or HiveRift Desk with real-time alerts.",
  },
  {
    title: "Private RAG & AI Agents",
    desc: "Custom LLM assistants trained securely on your internal catalogs, policies & SOPs.",
  },
  {
    title: "Role-Based ERP Portals",
    desc: "Multi-branch permissions for sales, finance, billing, GST audit & admin teams.",
  },
  {
    title: "AI Data Annotation",
    desc: "99.8% accuracy NLP, LLM & computer-vision labeling datasets curated in-house.",
  },
];

export function TrustedBentoSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [hasRotated, setHasRotated] = useState(false);
  const [logosPaused, setLogosPaused] = useState(false);
  const bentoRef = useRef<HTMLElement>(null);
  const logosMarqueeRef = useRef<HTMLDivElement>(null);
  const logosTrackRef = useRef<HTMLDivElement>(null);
  const logosGroupRef = useRef<HTMLDivElement>(null);
  const hooksVideoRef = useRef<HTMLVideoElement>(null);
  const crossVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setHasRotated(true);
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  // Dynamically calibrate logo marquee duration to preserve exact ~30px/s slow speed across all 25 logos
  useEffect(() => {
    const group = logosGroupRef.current;
    const track = logosTrackRef.current;
    const marquee = logosMarqueeRef.current;
    if (!group || !track) return;

    const updateSpeed = () => {
      const w = group.getBoundingClientRect().width;
      if (w > 0) {
        track.style.setProperty("--hr-logo-duration", `${Math.max(40, w / 30).toFixed(1)}s`);
      }
    };
    updateSpeed();

    const ro = new ResizeObserver(updateSpeed);
    ro.observe(group);

    let io: IntersectionObserver | null = null;
    if (marquee && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries[0]) setLogosPaused(!entries[0].isIntersecting);
        },
        { rootMargin: "150px 0px", threshold: 0 }
      );
      io.observe(marquee);
    }

    return () => {
      ro.disconnect();
      if (io) io.disconnect();
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const bentoCtx = gsap.context(() => {
      // Background parallax on #studio (bg-1.webp) and Live In 4 Clear Steps photo
      const parallaxLayers = gsap.utils.toArray<HTMLElement>(
        ".hr-bento-bg-parallax",
        bentoRef.current
      );
      parallaxLayers.forEach((layer) => {
        const trigger = layer.closest(".hr-bento-card") || layer;
        gsap.fromTo(
          layer,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    }, bentoRef);

    return () => {
      bentoCtx.revert();
    };
  }, []);

  // Pause background & showcase videos when offscreen without resetting currentTime
  useEffect(() => {
    const videos = [hooksVideoRef.current, crossVideoRef.current].filter(
      (v): v is HTMLVideoElement => Boolean(v)
    );
    if (!videos.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videos.forEach((v) => v.pause());
      return;
    }

    const observers = videos.map((vid) => {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        },
        { rootMargin: "160px 0px", threshold: 0.01 }
      );
      io.observe(vid);
      return io;
    });

    return () => observers.forEach((io) => io.disconnect());
  }, []);

  return (
    <>
      {/* 5. TRUSTED BY TICKER + ROTATING WORDS */}
      <section id="trusted" className="hr-trusted-section">
        <SimplexGradientCanvas
          color1="#ffb10a"
          speed={850}
          initialClock={720}
          blendingMode="linear"
        />
        <div
          className="hr-trusted-fade-overlay"
          style={{
            background:
              "linear-gradient(0deg, rgb(240,242,246) 4%, rgba(240,242,246,0) 30%, rgba(240,242,246,0) 75%, rgb(240,242,246) 96%)",
          }}
        />

        <div className="hr-trusted-inner">
          <div
            ref={logosMarqueeRef}
            className="hr-logos-marquee"
            aria-label="Technology and Marketing Platforms"
          >
            <div
              ref={logosTrackRef}
              className={`hr-logos-track ${logosPaused ? "is-paused" : ""}`}
            >
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  ref={dupIdx === 0 ? logosGroupRef : undefined}
                  className="hr-logos-group"
                  aria-hidden={dupIdx === 1}
                >
                  {PARTNER_LOGOS.map((logo) => (
                    <div
                      key={`${dupIdx}-${logo.alt}`}
                      className="hr-logo-chip"
                      title={logo.alt}
                    >
                      <img
                        src={logo.src}
                        alt={dupIdx === 0 ? logo.alt : ""}
                        width={28}
                        height={28}
                        loading="lazy"
                        decoding="async"
                      />
                      <span>{logo.alt}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="hr-trusted-headings">
            <h2 className="hr-rotating-title">Trusted by</h2>
            <div className="hr-rotating-line" aria-live="polite">
              <span
                key={wordIndex}
                className={`hr-rotating-word ${hasRotated ? "is-animating" : ""}`}
              >
                <span className="hr-rotating-word-inner">
                  {ROTATING_WORDS[wordIndex]}
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BENTO GRID SHOWCASE ROWS */}
      <section
        ref={bentoRef}
        className="hr-bento-section"
        aria-label="Platform Capabilities"
      >
        <div className="hr-bento-container">
          {/* Row 6a: 3 Equal Columns */}
          <div className="hr-bento-row-3 hr-bento-row-anim">
            {/* Card 1: White UI/UX */}
            <Link
              href="/services/ui-ux"
              className="hr-bento-card hr-bento-card--white hr-bento-card--uiux no-underline group"
            >
              <div>
                <span className="hr-bento-badge">UI/UX</span>
                <h3 className="hr-bento-title text-black">
                  UI/UX &amp; Product Design
                </h3>
                <p className="hr-bento-copy text-black">
                  Figma prototypes, design token libraries &amp; smooth
                  interactive UX engineered to lift conversion across web and
                  mobile.
                </p>
              </div>
              <div className="w-[88%] mx-auto pt-6 hr-bento-media-scrub">
                <LottieBox src="/ref-home/lottie/lottie_uiux.json" loop />
              </div>
            </Link>

            {/* Card 2: Cobalt SEO & Growth */}
            <div className="hr-bento-card hr-bento-card--cobalt">
              <div>
                <h3 className="hr-bento-title text-white">
                  SEO &amp; Growth Marketing
                </h3>
                <p className="hr-bento-copy text-white">
                  Technical SEO schema, Delhi NCR local hubs, Meta CAPI event
                  tracking &amp; PPC funnels built for compounding inbound ROI.
                </p>
              </div>
              <div className="mt-8 -mx-2">
                <img
                  src="/ref-home/hiverift/funnel-card-hr.png"
                  alt="HiveRift growth marketing, local SEO and WhatsApp funnel stack"
                  width={822}
                  height={700}
                  className="w-full h-auto block rounded-lg"
                />
              </div>
            </div>

            {/* Card 3: Amber D2C eCommerce */}
            <div className="hr-bento-card hr-bento-card--amber hr-d2c-card">
              <div>
                <h3 className="hr-bento-title text-black">
                  D2C eCommerce Catalogs
                </h3>
                <p className="hr-bento-copy text-black">
                  Instant indexed catalog search, smart variant filters &amp;
                  sub-second discovery powering brands like Santhari Singh &amp;
                  BUXAA.
                </p>
              </div>
              <div className="hr-d2c-video-wrap overflow-hidden shadow-lg">
                <video
                  src="/ref-home/hiverift/hr-bento-commerce.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>

          {/* Row 6b: Full-Width Dark Visual Hooks Card (AI & APIs) */}
          <div className="hr-bento-row-anim">
            <div className="hr-visual-hooks-card">
              <video
                ref={hooksVideoRef}
                src="/ref-home/demo-media/visual-hooks-bg-3.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="absolute inset-0 w-full h-full object-cover z-0 opacity-100 rounded-[20px] pointer-events-none"
              />
              <div
                className="absolute inset-0 z-1 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at top right, rgba(0, 0, 0, 0) 17%, rgb(0, 0, 0) 53%)",
                }}
              />

              <div className="relative z-10">
                <span className="hr-bento-badge hr-bento-badge--hooks">
                  AI &amp; APIs
                </span>
                <h3 className="hr-bento-title text-white">
                  Custom ERP, CRM &amp; AI Systems
                </h3>
                <p className="hr-bento-copy text-white">
                  HiveRift connects your websites, internal teams, and private
                  LLMs through custom APIs and webhook bridges built cleanly
                  around your business workflow.
                </p>

                <div className="hr-visual-hooks-bullets">
                  {AI_BULLETS.map((b) => (
                    <div key={b.title} className="hr-hook-bullet">
                      <strong>{b.title}</strong>
                      <span>{b.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-center hr-visual-hooks-lottie-col">
                <div className="hr-visual-hooks-lottie">
                  <LottieBox
                    src="/ref-home/lottie/lottie_ai_apis.json"
                    loop
                    speed={0.9}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Row 6c: 7/12 + 5/12 Columns */}
          <div className="hr-bento-row-7-5 hr-bento-row-anim">
            {/* Left White: Cross-Platform Web & Mobile Apps */}
            <div className="hr-bento-card hr-bento-card--white hr-bento-anim-card">
              <div className="hr-cross-text-wrap">
                <h3 className="hr-bento-title text-[#0a0000]">
                  Cross-Platform Web &amp; Mobile Apps
                </h3>
                <p className="hr-bento-copy">
                  Pixel-accurate web platforms and 60 FPS iOS &amp; Android apps
                  in Flutter and React Native — engineered for every device
                  viewport.
                </p>
              </div>
              <div className="hr-cross-video-wrap w-full aspect-video overflow-hidden">
                <video
                  ref={crossVideoRef}
                  src="/ref-home/hiverift/hr-bento-responsive.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>

            {/* Right White: 30+ Delhi NCR Service Hubs */}
            <div className="hr-bento-card hr-bento-card--white hr-bento-anim-card">
              <div className="hr-hubs-text-wrap">
                <h3 className="hr-bento-title text-black">
                  30+ Delhi NCR Service Hubs
                </h3>
                <p className="hr-bento-copy">
                  Consistent UI architecture, local schema markup &amp; fast
                  cloud deployments across Dwarka, New Delhi, Noida, Gurgaon
                  &amp; global markets.
                </p>
              </div>
              <div
                className="w-[80%] mx-auto mt-[1vh] aspect-square"
                style={{
                  filter: "drop-shadow(0px 25px 14px rgba(0,0,0,0.075))",
                }}
              >
                <LottieBox
                  src="/ref-home/lottie/lottie_hubs.json"
                  loop={false}
                />
              </div>
            </div>
          </div>

          {/* Row 6d: Full-Width Navy Commerce Card (#studio) */}
          <div className="hr-bento-row-anim">
            <div
              id="studio"
              className="hr-bento-card hr-bento-card--navy hr-bento-card--studio hr-bento-anim-card items-center text-center"
            >
              <div
                className="hr-bento-bg-parallax absolute inset-x-0 -top-[8%] -bottom-[8%] bg-cover bg-center pointer-events-none z-0"
                style={{
                  backgroundImage: "url(/ref-home/main/2025/02/bg-1.webp)",
                }}
              />
              <div
                className="absolute inset-0 pointer-events-none z-1"
                style={{ backgroundColor: "rgba(2, 25, 67, 0.4)" }}
              />

              <div className="relative z-10 w-full mx-auto hr-studio-text-row">
                <h3 className="hr-bento-title text-white">
                  Revenue-Focused eCommerce Stores
                </h3>
                <p className="hr-bento-copy text-white">
                  Launch Shopify Plus and headless D2C storefronts with 1-click
                  Razorpay / UPI checkout, Shiprocket shipping sync, WhatsApp
                  cart recovery &amp; mobile-first galleries.
                </p>
                <div className="hr-studio-cta-wrap">
                  <WaveButton
                    label="Explore Commerce"
                    href="/services/ecommerce"
                    variant="commerce"
                  />
                </div>
              </div>

              <div className="relative z-10 w-full mx-auto hr-studio-showcase-row">
                <div className="relative w-full">
                  <img
                    src="/ref-home/hiverift/woo-hr.jpg"
                    alt="HiveRift D2C eCommerce storefront experience"
                    width={1604}
                    height={801}
                    className="w-full aspect-[1604/801] h-auto block rounded-t-[20px] shadow-2xl"
                  />
                  <div
                    className="absolute top-1/2 right-0 w-[14vw] aspect-[5/7] -translate-y-1/2 translate-x-1/2 z-20 pointer-events-none"
                    style={{
                      filter: "drop-shadow(0px 25px 30px rgba(0,0,0,0.2))",
                    }}
                  >
                    <LottieBox
                      src="/ref-home/lottie/lottie_woo_sales.json"
                      loop={false}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 6e: 5/12 + 7/12 Columns */}
          <div className="hr-bento-row-5-7 hr-bento-row-anim">
            {/* Left Amber: Cloud DevOps */}
            <div className="hr-bento-card hr-bento-card--amber hr-devops-card">
              <div className="hr-devops-text-wrap">
                <h3 className="hr-bento-title text-black">
                  Cloud DevOps &amp; Ongoing SLA
                </h3>
                <p className="hr-bento-copy text-black">
                  AWS, Docker, Kubernetes CI/CD, 24/7 uptime monitoring,
                  security patching &amp; continuous CRO evolution long after
                  go-live.
                </p>
              </div>
              <div className="w-[90%] mx-auto mt-5">
                <img
                  src="/ref-home/hiverift/updates-hr.png"
                  alt="HiveRift continuous DevOps releases and SLA monitoring"
                  width={867}
                  height={728}
                  className="w-full aspect-[867/728] h-auto block"
                />
              </div>
            </div>

            {/* Right Stacked 2 Cards */}
            <div className="flex flex-col gap-[20px]">
              {/* Top Cobalt Card */}
              <div className="hr-bento-card hr-bento-card--cobalt hr-stack-card relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="hr-bento-title text-white">
                    Modern Engineering Stack
                  </h3>
                  <p className="hr-bento-copy text-white">
                    Next.js 15, React, TypeScript, Node.js, Go, Flutter &amp;
                    PostgreSQL — clean, typed architectures with zero lock-in.
                  </p>
                </div>
                <img
                  src="/ref-home/main/2022/08/Google_Fonts_logo2-1.png"
                  alt="HiveRift modern React, Next.js and TypeScript engineering stack"
                  width={600}
                  height={460}
                  className="hr-stack-geo-img pointer-events-none"
                />
              </div>

              {/* Bottom White Speed Card */}
              <div className="hr-bento-card hr-bento-card--white hr-speed-card flex-1">
                <div>
                  <h3 className="hr-bento-title text-[#0a0000]">
                    Sub-Second Page Speed
                  </h3>
                  <p className="hr-bento-copy text-black">
                    From 4.2s legacy websites down to{" "}
                    <strong>0.7s production load times</strong> — engineered for
                    95+ Google Lighthouse &amp; higher ad conversion ROI.{" "}
                    <Link
                      href="/case-studies"
                      className="hr-inline-underline-link"
                    >
                      <strong>See Client Results</strong>
                    </Link>{" "}
                    &middot;{" "}
                    <Link href="/contact" className="hr-inline-underline-link">
                      <strong>Pricing &amp; Plans</strong>
                    </Link>
                  </p>
                </div>
                <div className="w-[50%] max-sm:w-full mt-[calc(1vh+20px)] aspect-[1657/280]">
                  <LottieBox
                    src="/ref-home/lottie/lottie_speed.json"
                    loop
                    speed={0.7}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Row 6f: 6/12 + 6/12 Columns */}
          <div className="hr-bento-row-6-6 hr-bento-row-anim">
            {/* Left White: Delhi, Noida & Gurgaon Hub */}
            <div className="hr-bento-card hr-bento-card--white hr-hub-card">
              <div className="hr-hub-card-text">
                <h3 className="hr-bento-title text-black">
                  Delhi, Noida &amp; Gurgaon Hub
                </h3>
                <p className="hr-bento-copy text-black">
                  Speak directly with senior engineers or book an in-person
                  consultation at 4th Floor, A-49, CRPF Rd, Sector 8 Dwarka, New
                  Delhi.
                </p>
              </div>
              <div className="w-full mt-auto">
                <img
                  src="/ref-home/main/2023/05/helpcenter-salient-1.png"
                  alt="HiveRift Delhi NCR senior engineering office desk"
                  width={900}
                  height={638}
                  className="w-full aspect-[900/638] h-auto block"
                />
              </div>
            </div>

            {/* Right Slate Photo: Live In 4 Clear Steps */}
            <div
              className="hr-bento-card hr-steps-card text-white relative overflow-hidden"
              style={{ backgroundColor: "#75797d" }}
            >
              <div
                className="hr-bento-bg-parallax absolute inset-x-0 -top-[6%] -bottom-[6%] bg-cover bg-top pointer-events-none z-0"
                style={{
                  backgroundImage:
                    "url(/ref-home/main/2022/07/surface-HVrda0rOHqk-unsplash-1-1.jpg)",
                }}
              />
              <div className="relative z-10">
                <h3 className="hr-bento-title text-white">
                  Live In 4 Clear Steps
                </h3>
                <p className="hr-bento-copy text-white">
                  Share Requirements &rarr; Plan &amp; UI Architecture &rarr;
                  Weekly Staging Sprints &rarr; Zero-Downtime Launch &amp;
                  Growth.
                </p>
                <div className="h-[30vh]" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
