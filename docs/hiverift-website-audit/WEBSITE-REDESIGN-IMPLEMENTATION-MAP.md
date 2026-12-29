# HiveRift.com — Page-by-Page Redesign Implementation Map (Phase 10 Blueprint)

- **Audit Date:** 2026-12-19
- **Design Reference:** `https://hiveriftnew.vercel.app/` ("HiveRift — Websites, Custom ERP & AI Engineering Studio")
- **Target Project:** `hiverift_fullstack/hiverift` (Next.js App Router)
- **Status:** **BLUEPRINT ONLY — AWAITING FOUNDER APPROVAL BEFORE ANY UI/CODE CHANGES.**

---

## 1. Design System & Visual Language Extracted from `https://hiveriftnew.vercel.app/`

To unify the entire website under a premium corporate identity without cloning the homepage layout across internal pages:

- **Brand Identity:** Obsidian dark hero/footer canvases contrasted with crisp light editorial surfaces, high-contrast typography (`Plus Jakarta Sans` + `Inter`), bold kinetic uppercase marquee display statements (`ELEVATE / YOUR / BUSINESS`), bento capability cards, sticky scroll-driven feature storytelling, and clean pill navigation.
- **Shared Global Chrome (Consistent Across All Pages):**
  - **Header:** Unified brand navigation bar with mega-menus (`Services`, `Solutions`, `Industries`, `Company`, `Locations`), direct phone (`+91 88149 30229`), `Get Proposal` CTA, and `Ctrl+K` Global Search trigger preserved.
  - **Footer:** Obsidian architectural footer preserving all 3 link columns, 15 SEO location/service pills, Dwarka Sector 8 HQ + Canada entity details, social links, legal links (`/privacy`, `/terms`), and GSAP parallax reveal.
  - **Motion System:** Lenis smooth scroll + GSAP ScrollTrigger + `motion/react` micro-interactions (all respecting `prefers-reduced-motion`).
- **Non-Negotiable Preservation Rules:**
  - Keep **100% of existing 571 sitemap URLs** + `/industries/insurance`, `/privacy`, `/terms`, `/thank-you` unchanged.
  - Keep **100% of `src/proxy.ts` 301/410 redirect rules** intact.
  - Preserve **every H1, SEO title, meta description, canonical, JSON-LD schema (`Organization`, `LocalBusiness`, `WebSite`, `BreadcrumbList`, `FAQPage`, `BlogPosting`), and core keyword copy**.
  - Preserve **GA4 (`G-FL7L7KBZRR`), GTM (`GT-PLHSKGK5`), Meta Pixel (`2034288817486971`), UTM attribution, and NestJS API forms**.

---

## 2. Page-by-Page Unique Layout & Implementation Map

Each page type uses a **distinct, content-purpose-driven layout** rather than duplicating the homepage structure:

### 2.1 Homepage (`/`)
- **URL:** `https://hiverift.com` (Preserve live SEO title & 2,571-word semantic depth!)
- **Layout Archetype:** Flagship Editorial & Interactive Studio Showcase (direct alignment with `https://hiveriftnew.vercel.app/`).
- **Sections:** Obsidian Hero -> Kinetic Marquee (`ELEVATE / YOUR / BUSINESS`) -> Sticky 3-Pillar Engineering Showcase (`Website Development`, `Custom ERP & Software`, `Apps, Commerce & AI`) -> Filterable Selected Work Showcase -> Trusted-By & Metrics Bento Grid -> Delhi NCR & Global Capability Strip (restoring lost live SEO copy from `COMPLETE-PAGE-CONTENT.md`!) -> Accordion FAQ (`FAQPage` schema) -> Final Obsidian CTA & Footer.
- **Critical Fix vs Current Local Draft:** Restore live SEO title, H1 keyword alignment, and full body copy that was trimmed from 2,571 words down to 915 words on `localhost:3001/`.

### 2.2 About Page (`/about`)
- **Layout Archetype:** Corporate Narrative & Leadership Editorial.
- **Sections:** Split Typographic Story Hero -> Mission & Engineering Philosophy Grid -> India (Dwarka, New Delhi) & Canada (Cambridge, ON) Operating Footprint Visual -> Delivery Metrics & Governance Pillars -> Team / Culture Visual Showcase -> CTA Band.

### 2.3 Services Overview (`/services`)
- **Layout Archetype:** Interactive Capability Matrix & Service Selector.
- **Sections:** High-Contrast Services Hero -> Interactive 9-Service Bento Directory (linking to all 9 individual service pages) -> Engagement Models Comparison (`Dedicated Squad`, `Fixed-Scope Build`, `Growth Retainer`) -> Cross-Service Tech Stack Marquee -> FAQ & Proposal CTA.

### 2.4 Individual Service Pages (9 Pages)
*Routes: `/services/web-development`, `/services/mobile-development`, `/services/ecommerce`, `/services/software-development`, `/services/ui-ux`, `/services/ai-ml`, `/services/cloud-devops`, `/services/data-annotation`, `/services/digital-marketing`*
- **Layout Archetype:** Deep Technical Solution & Conversion Architecture (tailored hero showcase per discipline).
- **Sections:** Service-Specific Interactive Hero (`*HeroShowcase`) -> Problem-vs-Architecture Comparison Grid -> Interactive Tooling (retain `WebDevEstimator`, `CustomWebTerminal`, `EcommerceScopeEstimator`, `EcommerceLiveTerminal`) -> Vertical Sticky Process Timeline -> Technology Ecosystem Grid -> Relevant Case Studies Strip -> Regional Delhi NCR SEO Block (where present) -> Service FAQs + Inline Project Enquiry Form.

### 2.5 Solutions Overview (`/solutions`)
- **Layout Archetype:** Enterprise Systems & Blueprint Showcase.
- **Sections:** Enterprise Solutions Hero (`ERP`, `CRM`, `SaaS`, `Automation`, `API Integrations`) -> Interactive Architecture Tabs -> Integration Ecosystem Diagram -> Security & Compliance Assurance Strip -> Consultation CTA.

### 2.6 Industries Overview (`/industries`) & Individual Industry Hubs (13 Pages + `/industries/insurance`)
*Routes: `/industries/real-estate`, `/industries/healthcare`, `/industries/finance`, `/industries/education`, `/industries/retail`, `/industries/logistics`, `/industries/hospitality`, `/industries/manufacturing`, `/industries/automotive`, `/industries/media`, `/industries/travel`, `/industries/legal`, `/industries/insurance`*
- **Layout Archetype:** Vertical Playbook & Domain Proof Layout.
- **Sections:** Industry-Specific Editorial Hero -> Sector Pain Points vs. HiveRift Solutions Matrix -> Featured Vertical Workflows & Modules -> Related Sub-Solutions Directory (linking cleanly to all child `/industries/[industryId]/[slug]` keyword pages!) -> Vertical Case Study Spotlight -> Industry FAQ & WhatsApp/Proposal CTA.

### 2.7 Industry Keyword Landing Pages (268 Pages: 221 Industry + 47 Real Estate)
*Routes: `/industries/[industryId]/[slug]` & `/industries/real-estate/[slug]`*
- **Layout Archetype:** High-Intent Commercial Conversion Landing Page (modular, fast-loading, zero bloat).
- **Sections:** Breadcrumb + Intent-Matched Hero with Above-the-Fold Quick Quote Trigger -> Core Solution Capabilities Grid -> Quantified Business Outcomes Strip -> 4-Step Delivery Timeline -> Related Industry Keyword Cluster Links -> Verbatim FAQ Accordion (`FAQPage` schema) -> Focused Conversion Footer CTA.

### 2.8 Locations Overview (`/locations`), Dwarka Pillar (`/website-development-company-in-dwarka`), & 30 Delhi NCR Location Pages (`/locations/[slug]`)
- **Layout Archetype:** Hyper-Local Authority & Proximity Conversion Layout.
- **Sections:** Local Breadcrumb + City/Sector-Specific Hero -> Embedded Interactive Office Map (`DwarkaOfficeMap` on Dwarka/Delhi pages) & Local NAP Trust Card -> Local Service Packages Grid -> Nearby NCR Hub Cross-Linking Matrix (Delhi / Noida / Gurgaon) -> Local Client Proof & Reviews -> Local FAQs + Direct Call/WhatsApp Sticky CTA.

### 2.9 Portfolio Overview (`/case-studies`) & 16 Case Study Detail Pages (`/case-studies/[projectId]`)
- **Layout Archetype:** Editorial Case Study Gallery & Visual Deep-Dive.
- **Overview Sections:** Minimalist Gallery Hero -> Filterable Project Grid (preserve all 16 canonical slug links) -> Client Impact Metrics Strip.
- **Detail Sections:** Full-Bleed Project Visual Hero -> Executive Summary Metadata Bar (Client, Industry, Tech Stack, Timeline) -> Challenge / Solution / Architecture Narrative -> High-Res Visual Screens Showcase -> Measurable Results & Next-Project Navigation.

### 2.10 Blog Listing (`/blog`) & 225 Blog Articles (`/blog/[id]`)
- **Layout Archetype:** Editorial Publication & Long-Form Reader Experience.
- **Listing Sections:** Clean Editorial Header -> Featured Article Spotlight -> Category Filter Pills & Search -> 3-Column Article Grid -> Accessible Pagination (`1..19`) with improved crawlable links to eliminate orphan posts.
- **Article Sections:** Breadcrumb + Reading Progress Bar -> Typographic Article Header (Title, Author, Date, Read Time, Featured Image) -> Sticky Table of Contents Sidebar + Clean Long-Form Reading Column (65–72ch max width) -> Contextual Mid-Article CTA -> Related Articles Cluster (3–4 internal links to fix orphan pages!) -> `BlogPosting` JSON-LD preserved.

### 2.11 Careers (`/careers`), Contact (`/contact`), Legal (`/privacy`, `/terms`), & Thank You (`/thank-you`)
- **Careers:** Culture Hero -> Perks & Growth Bento -> Open Roles Accordion/Cards -> `JobApplyModal` (multipart resume upload preserved).
- **Contact:** Split Conversion Layout (Left: Dwarka HQ Address, Phone, Email, WhatsApp, `DwarkaOfficeMap`; Right: Full Enquiry Form with UTM tracking).
- **Legal (`/privacy`, `/terms`):** Clean distraction-free typographic reading layout with sticky section index.
- **Thank You (`/thank-you`):** Reassuring confirmation card, next-step SLA expectations, and quick links to Case Studies & Blog (preserve conversion pixels).
