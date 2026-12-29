# HiveRift.com — Existing Functionality & Integration Inventory

- **Audit Date:** 2026-12-19
- **Live Website:** https://hiverift.com/
- **Local Development Project:** `hiverift_fullstack/hiverift` (Next.js App Router) + `hiverift_fullstack/hiverift_backend` (NestJS + MongoDB)
- **Audit Mode:** Read-only inspection (no test enquiries, emails, payments, or external mutations triggered)

---

## 1. Global Navigation & Header Architecture

| Component | File / Location | Expected Behavior | Preservation Requirement |
|---|---|---|---|
| **Primary Header & Mega-Menu** | `src/app/components/Header.tsx`, `header-megamenu.css` | Sticky scroll-aware header with 5 hover/click mega-menus (`Services`, `Solutions`, `Industries`, `Company`, `Locations`), logo link to `/`, direct phone CTA (`tel:+918814930229`), Global Search trigger, and `Get Proposal` / `Book Meeting` modal triggers. | Preserve all top-level and mega-menu links across desktop and mobile. |
| **Locations Sub-Menu** | Dynamic from `locationsData.ts` | Splits 30 Delhi NCR locations into 3 columns: `Delhi`, `Noida`, `Gurgaon`, plus flagship Dwarka link (`/website-development-company-in-dwarka`). | Preserve all 31 location links. |
| **Mobile Navigation Drawer** | `Header.tsx` | Responsive hamburger drawer with expandable accordion groups for Services, Solutions, Industries, Company, Locations, plus quick call/WhatsApp CTAs. | Must remain accessible on mobile viewports. |
| **Home Reference Header (Local Draft)** | `src/app/components/home/HomeRefHeader.tsx` | Newly added local-only header used on local `localhost:3001/` draft; maps `Pricing` -> `/contact`, omits Locations dropdown & Global Search trigger. | Reconcile before redesign so search and all mega-menus remain accessible. |

---

## 2. Footer Navigation & SEO Link Architecture

| Component | File / Location | Expected Behavior |
|---|---|---|
| **Standard Corporate Footer** | `src/app/components/Footer.tsx` | GSAP ScrollTrigger parallax curtain entrance (respects `prefers-reduced-motion`). Contains 3 link columns (`Services` 7 links, `Solutions` 6 links, `Company` 6 links), Social links (LinkedIn, Instagram, Facebook, YouTube), direct contact details (`+91-88149-30229`, `info@hiverift.com`, `support@hiverift.com`, Dwarka Sector 8 office address), legal links (`/privacy`, `/terms`), and 15 SEO keyword pill links to Dwarka, Delhi, Web Dev, and eCommerce landing pages. |
| **Obsidian Footer (Local Home Draft)** | `src/app/components/home/HomeObsidianFooter.tsx` | Dark reference-style footer currently used on local homepage draft. Must retain all live footer links, legal links, contact details, and NAP consistency during redesign. |

---

## 3. Forms, Lead Capture & Conversion Flows (Read-Only Verified)

| Form / Flow | Route / Component | Backend Endpoint / Action | Fields & Expected Behavior |
|---|---|---|---|
| **Contact Page Enquiry Form** | `/contact` (`src/app/contact/`), `contactActions.ts` | `POST /api/v1/submitfrom/contact` | Captures `name`, `email`, `phone`, `company`, `service`, `message` + automatic hidden UTM & attribution fields (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `landing_page`, `sourcePage`). Redirects to `/thank-you` on success. |
| **Global Enquiry Modal** | `EnquiryModal.tsx` (triggered via `open-enquiry-modal` custom event) | `POST /api/v1/submitfrom/contact` | Supports `proposal` and `meeting` modes with pre-selected service context. Accessible from Header, Footer, Service pages, and CTAs. |
| **Lead Popup & Project Enquiry Sections** | `LeadPopup.tsx`, `ProjectEnquiry.tsx` | `POST /api/v1/submitfrom/contact` | Inline and timed/exit-intent lead capture forms embedded on service and landing pages. |
| **Careers Job Application Form** | `/careers` (`JobApplyModal.tsx`), `contactActions.ts` | `POST /api/v1/submitfrom` (multipart `FormData`) | Accepts candidate details + resume file upload + UTM attribution via `fetch` multipart POST. |
| **Thank You Confirmation Page** | `/thank-you` (`ThankYouContent.tsx`) | Client route | Displays post-submission confirmation and fires conversion tracking events (GA4 / Meta Pixel). |

---

## 4. Direct Contact, Communication & Floating Shortcuts

| Channel | Verified Destination(s) | Locations | Notes |
|---|---|---|---|
| **Phone (`tel:`)** | `tel:+918814930229` | Header, Footer, Contact page, Dwarka page, FloatingActions | Single unified Indian business phone number (`+91 88149 30229`). |
| **Email (`mailto:`)** | `mailto:info@hiverift.com`, `mailto:support@hiverift.com` | Footer, Contact page, Legal pages, JSON-LD Schema | General enquiries (`info@`) and technical support (`support@`). |
| **WhatsApp (`wa.me`)** | `https://wa.me/918814930229?text=...` (context-aware prefilled messages per service/page) | FloatingActions, MobileStickyBar, Service pages, Industry pages, Location pages, Dwarka page | **CRITICAL LOCAL DIFF:** `src/app/components/FloatingActions.tsx` locally has `if (!pathname.startsWith("/admin")) return null;`, hiding floating Phone & WhatsApp buttons on all public pages locally! |
| **Office Location Map** | `DwarkaOfficeMap.tsx` | `/contact`, `/website-development-company-in-dwarka` | Interactive map showing HiveRift HQ: A49, 4th Floor, Block A, CRPF Road, Sector 8, Dwarka, New Delhi 110077 (Lat `28.6517`, Lng `77.1906`). |

---

## 5. Search, Filtering & Pagination Functionality

| Feature | Route / Component | Expected Behavior |
|---|---|---|
| **Global Site Search Modal** | `GlobalSearchModal.tsx` + `globalSearchData.ts` | Keyboard-accessible (`Ctrl+K`, `Cmd+K`, or `/`) command palette searching Services, Industries, Locations, and Solutions with category filter pills, keyboard arrow navigation, and instant routing. |
| **Blog Category Filter & Pagination** | `/blog` (`BlogContent.tsx`) | Supports query-string filtering (`/blog?category=Web+Development`, `SEO`, `Tech+%26+AI`, `Digital+Marketing`, `Mobile+Apps`, `Business+Growth`) and pagination (`/blog?page=2` through `/blog?page=19`). Fetches live articles from `GET /api/v1/blogs`. |
| **Portfolio / Case Studies Filter** | `/case-studies` (`CaseStudiesPortfolio.tsx`) | Category filtering across 16+ portfolio projects with cards linking to `/case-studies/[projectId]`. |

---

## 6. Page-Specific Interactive Components

- **Web Development Service (`/services/web-development`):** `WebDevEstimator.tsx` (interactive project scope/cost estimator), `CustomWebTerminal.tsx` (animated live terminal showcase), `ArchitectureComparison.tsx`, `InteractiveProcessTimeline.tsx`, `WebTechCanvas.tsx`, `RegionalDelhiSeoSection.tsx`.
- **eCommerce Service (`/services/ecommerce`):** `EcommerceScopeEstimator.tsx`, `EcommerceLiveTerminal.tsx`, `EcommerceArchitectureComparison.tsx`, `EcommerceProcessTimeline.tsx`, `EcommerceTechCanvas.tsx`.
- **Other Service Pages:** Dedicated Hero Showcase components (`AIMLHeroShowcase`, `CloudHeroShowcase`, `DataAnnotationHeroShowcase`, `MarketingHeroShowcase`, `MobileHeroShowcase`, `SoftwareHeroShowcase`, `UIUXHeroShowcase`) + `ServiceDetailShell.tsx`.
- **Shared Interactive Modals & Widgets:** `ArchitectureModal.tsx`, `FAQ.tsx` / `FAQSection.tsx` (accessible accordions), `GoogleReviews.tsx`, `LiveBusinessActivity.tsx`, `IndustriesSlider.tsx`, `ScrollToTop.tsx`, `MobileStickyBar.tsx`.

---

## 7. Admin CMS & Authentication (`/login`, `/admin/*`)

- **Routes:** `/login`, `/admin`, `/admin/blogs`, `/admin/case-studies`, `/admin/inquiries`, `/admin/testimonials`, `/admin/security`.
- **Protection:** Client-side `AdminGuard.tsx` + JWT authentication (`POST /api/v1/auth/login`, OTP verification in NestJS `auth` module) + `robots.txt` `Disallow: /admin/`.
- **Capabilities:** CRUD management for Blogs, Case Studies, Testimonials, and Lead Inquiries (status, priority, assignee, follow-up date, internal notes, bulk purge).

---

## 8. Third-Party Integrations, Analytics & Backend API

| Integration / System | Identifier / Endpoint | Implementation File |
|---|---|---|
| **Google Analytics 4 (GA4)** | `G-FL7L7KBZRR` | `src/app/layout.tsx`, `AnalyticsAndUtmTracker.tsx`, `utils/analytics.ts` |
| **Google Tag Manager (GTM)** | `GT-PLHSKGK5` | `src/app/layout.tsx` (script + noscript iframe) |
| **Meta (Facebook) Pixel** | `2034288817486971` | `src/app/layout.tsx` (script + noscript img) |
| **UTM Attribution Tracker** | First-touch / session UTM storage | `AnalyticsAndUtmTracker.tsx`, `utils/utm.ts` |
| **Animation & UI Stack** | GSAP + ScrollTrigger, Lenis Smooth Scroll, Framer Motion / `motion/react`, Lucide Icons | `Footer.tsx`, home & service components |
| **Backend REST API (NestJS + MongoDB)** | Prod: `https://api.hiverift.com/api/v1` / Local: `http://localhost:7001/api/v1` | `src/app/config/api.config.ts` (`GET /blogs`, `GET /case-studies`, `GET /testimonials`, `POST /submitfrom/contact`, `POST /submitfrom`, `POST /auth/login`) |
| **Edge Redirect & Gone Proxy** | `src/proxy.ts` | Enforces `301` for `/pricing` & `/landing-contact` -> `/contact`, `410 Gone` for `/q/*`, and `301` for legacy blog slugs + 21 GSC MongoDB ObjectId blog URLs -> canonical `/blog/[slug]`. |
