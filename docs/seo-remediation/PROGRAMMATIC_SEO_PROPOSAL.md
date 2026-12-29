# Programmatic SEO Quality Audit & GSC-Gated Consolidation Proposal

**Project:** HiveRift Website Redesign (`hiverift.com`)  
**Task ID:** `SEO-06` — Programmatic SEO Quality Audit  
**Operating Mode:** Read-Only Audit & Remediation Proposal (Zero Source-Code Modifications)  
**Scope:** `/locations/*`, `/industries/real-estate/*`, and `/industries/[industryId]/*`  
**Audit Sources:** `src/app/data/locationsData.ts`, `src/app/data/realEstateKeywordsData.ts`, `src/app/data/industryKeywordsData.ts`, `src/app/data/industryDetailsFull.ts`, `src/app/sitemap.ts`, page templates (`page.tsx` & `*Detail*.tsx`), and crawl dataset (`audit_analysis.json`).

---

## 1. Executive Summary

HiveRift's codebase currently generates **298 programmatic keyword/location detail pages** (plus **13 programmatic hub/index pages**, totaling **311 URLs**). In `sitemap.xml` (571 total URLs), these 298 programmatic detail pages represent **52.2% of the entire site's submitted URL footprint** — and every single one is assigned `priority: 0.85` and `changeFrequency: "weekly"`, outranking core service pages (`0.8`) and case studies (`0.7`).

### Core Findings & Policy Exposure

1. **Severe Scaled Content Abuse Exposure (268 pages at ~95.6%–95.9% boilerplate):**
   - All **47 `/industries/real-estate/*` pages** and **221 `/industries/[industryId]/*` pages** are procedurally assembled from fixed templates where only the `keyword` (~5 words) and `location` (~2–4 words) strings are interpolated. Semantic uniqueness per page is **< 2%**.
2. **Severe Doorway Abuse Exposure (City-Swap Clones, Micro-Localities, & `"near me"` Slugs):**
   - Within `/locations/*` (30 pages), **12 pages (6 Noida ↔ 6 Gurgaon pairs)** are **76.3% to 100.0% verbatim city-swap clones** (pairwise token Jaccard similarity `0.900–0.940`).
   - Multiple micro-locality pages (`dwarka`, `south-delhi`, `sector-62-noida`, `sector-18-noida`, `cyber-city-gurgaon`, `udyog-vihar-gurgaon`) target hyper-local queries despite HiveRift operating from a single New Delhi office, while `locations/[slug]/page.tsx` injects mismatched Noida (`201301`) and Gurgaon (`122002`) postal codes onto the New Delhi street address in JSON-LD `PostalAddress`.
   - Two active `"near me"` doorway slugs exist (`/industries/real-estate/best-real-estate-web-developers-near-me`, `/industries/healthcare/healthcare-web-developers-near-me`), plus a broken third (`/industries/insurance/best-insurance-developers-near-me`).
3. **Heavy Internal Keyword Cannibalization:**
   - Synonym clusters compete against each other within the same city (e.g., `web-development-company-in-noida` vs. `website-development-company-in-noida` vs. `website-design-company-in-noida` vs. `web-design-agency-in-noida` vs. `website-developer-in-noida`).
   - Programmatic pages directly cannibalize core money pages (e.g., `/locations/website-development-company-in-dwarka` vs. root `/website-development-company-in-dwarka`; `/industries/retail/ecommerce-website-development-delhi` vs. `/services/ecommerce`).
4. **Template & Routing Bugs Identified During Read-Only Audit:**
   - `buildKeywordTitle()` in `src/app/utils/seo.ts` appends ` in ${location}` even when the keyword already contains the city, producing broken `<title>` tags such as `"Website Developer in Delhi in Delhi | HiveRift"` and `"Real Estate Website Developer in Noida in Noida & Greater Noida, UP | HiveRift"`.
   - `/industries/insurance` links to **10 broken 404 child URLs** because `"insurance"` exists in `industriesData` but is missing from `FULL_INDUSTRIES_DATA`.
   - `realEstateKeywordsData.ts` classifies 3 pages as `"PropTech & Apps"` but omits an `else if (category === "PropTech & Apps")` branch, causing them to fall back to generic `"Website"` deliverables.

> **Strict Safety Gate:** **Zero URLs are deleted, noindexed, canonicalized, or redirected in this phase.** Every consolidation action in Section 4 is strictly gated behind verified **Google Search Console (GSC)** and **Google Analytics 4 (GA4)** exports (Section 5) so no existing organic traffic, rankings, or converting landing pages are harmed.

---

## 2. Quantitative Inventory & Boilerplate Measurement

### 2.1 Programmatic Footprint Summary

| Group | Route Pattern | Data Source | Detail Pages | Hub Pages | Sitemap Priority | Avg. Data Words | Static UI Words* | Effective Boilerplate Ratio | Semantic Uniqueness | Policy Risk |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| **A. Locations** | `/locations/[slug]` | `locationsData.ts` | **30** | 1 (`/locations`) | `0.85` | 201 | 177 | **67.1%** avg (**87.5%–100%** on 12 clones) | Medium (18 pages) / Zero (12 clones) | **High** (Doorway + City-Swap) |
| **B. Real Estate** | `/industries/real-estate/[slug]` | `realEstateKeywordsData.ts` | **47** | 1 (`/industries/real-estate`) | `0.85` | ~542 | 246 | **~95.6%** | **< 2%** (keyword + location + 5 templates) | **Critical** (Scaled Content + Doorway) |
| **C. Other Industries** | `/industries/[industryId]/[slug]` | `industryKeywordsData.ts` + `industryDetailsFull.ts` | **221** | 11 (`/industries/[id]`) | `0.85` | ~550 | 300 | **~95.9%** | **< 2%** (keyword + location per industry) | **Critical** (Scaled Content + Doorway) |
| **Total Programmatic** | — | — | **298** | **13** | **`0.85`** | — | — | **~92.8% weighted avg** | — | **Critical** |

*\*Static UI words exclude shared global `<Header>`, `<Footer>`, and internal link pill directories (e.g., the 46 sibling links rendered on every Real Estate page and 19–20 sibling links on every Industry page).*

---

### 2.2 Group A: `/locations/*` (30 Detail Pages)

- **Regional Distribution:** Delhi (`10`), Noida (`10`), Gurgaon (`10`).
- **Boilerplate & Clone Evidence:**
  - Unlike Groups B & C, `locationsData.ts` stores explicit objects per slug. However, normalizing city names reveals that **12 of 30 pages (40%)** are verbatim or near-verbatim city-swap clones between Noida and Gurgaon:

| Cloned Pair (Noida ↔ Gurgaon) | Token Jaccard Similarity | Cloned Data Words | Total Boilerplate (incl. UI) |
|---|---:|---:|---:|
| `affordable-website-development-in-noida` ↔ `affordable-website-development-in-gurgaon` | **0.940** | 208 / 208 (**100.0%**) | **100.0%** |
| `custom-website-development-in-noida` ↔ `custom-website-development-in-gurgaon` | **0.921** | 192 / 192 (**100.0%**) | **100.0%** |
| `website-developer-in-noida` ↔ `website-developer-in-gurgaon` | **0.919** | 192 / 192 (**100.0%**) | **100.0%** |
| `wordpress-website-development-company-in-noida` ↔ `wordpress-website-development-company-in-gurgaon` | **0.912** | 194 / 194 (**100.0%**) | **100.0%** |
| `web-development-company-in-noida` ↔ `web-development-company-in-gurgaon` | **0.903** | 151 / 197 (**76.6%**) | **87.7%** |
| `web-design-agency-in-noida` ↔ `web-design-agency-in-gurgaon` | **0.900** | 184 / 195 (**94.4%**) | **97.0%** |

- **Missing Local Proof:** Zero location pages include verifiable local client case studies, local client testimonials, local project screenshots, or distinct regional service proof. All 30 pages display the exact same `/delhi-ncr-network-map.png` image and route consultations to the single New Delhi office.
- **Metadata & Schema Defects:**
  - `src/app/locations/[slug]/page.tsx` ignores `location.metaTitle` and `location.metaDescription` for `<title>` and `<meta name="description">` (only passing them to `openGraph`), replacing them with `buildKeywordTitle(location.keyword, location.region)` (causing `"in Delhi in Delhi"` duplication) and a single generic meta description template across all 30 pages.
  - `localServiceSchema` fabricates `addressLocality: "Noida"` + `postalCode: "201301"` and `addressLocality: "Gurgaon"` + `postalCode: "122002"` while keeping `siteConfig.address.streetAddress` (New Delhi).

---

### 2.3 Group B: `/industries/real-estate/*` (47 Detail Pages)

- **Category Breakdown (from `detectCategory()`):**
  - `Website`: **20 pages**
  - `Portal`: **10 pages**
  - `CRM & Automation`: **7 pages**
  - `SEO & Marketing`: **4 pages**
  - `Landing Page`: **3 pages**
  - `PropTech & Apps`: **3 pages** *(bug: no deliverable branch exists; falls back to `Website` deliverables)*
- **Boilerplate Mechanics:**
  - Every page is generated by `buildKeywordData(keyword)` from `REAL_ESTATE_KEYWORDS_LIST`.
  - **100% shared across all 47 pages:** `techHighlights` (8 items), `features` (12 items), all 5 `faqs` (differing only by `${keyword}` / `${location}` interpolation), hero metric cards (`< 0.5s`, `100% RERA`, `0s WhatsApp`, `100% Code Ownership`), and a 46-link sibling keyword directory (`47 × 46 = 2,162` internal doorway links).
  - **Shared across 3–23 pages per bucket:** `deliverables` (only 5 sets cover all 47 URLs; 23 pages share the exact same `Website` deliverables).
  - **Zero unique evidence** per slug (no builder case studies, no RERA state-specific differences between UP-RERA, HRERA, and Delhi RERA).

---

### 2.4 Group C: `/industries/[industryId]/*` (221 Detail Pages across 11 Industries)

| Industry ID | Industry Title | Detail Pages | Custom Industry Template? | Unique Evidence per Slug |
|---|---|---:|---|---|
| `healthcare` | Healthcare & Life Sciences | 21 | Yes (shared by all 21) | None (`keyword` + `location` only) |
| `finance` | Finance & FinTech | 20 | Yes (shared by all 20) | None (`keyword` + `location` only) |
| `education` | Education & E-Learning | 20 | Yes (shared by all 20) | None (`keyword` + `location` only) |
| `hospitality` | Travel & Hospitality | 20 | Yes (shared by all 20) | None (`keyword` + `location` only) |
| `retail` | Retail & eCommerce | 20 | Yes (shared by all 20) | None (`keyword` + `location` only) |
| `manufacturing` | Manufacturing & Industrial | 20 | Yes (shared by all 20) | None (`keyword` + `location` only) |
| `logistics` | Logistics & Supply Chain | 20 | Yes (shared by all 20) | None (`keyword` + `location` only) |
| `professional-services` | Professional Services & Consulting | 20 | Yes (shared by all 20) | None (`keyword` + `location` only) |
| `food-restaurant` | Restaurants & Food Businesses | 20 | Yes (shared by all 20) | None (`keyword` + `location` only) |
| `startups` | Tech Startups & SaaS Platforms | 20 | Yes (shared by all 20) | None (`keyword` + `location` only) |
| `legal` | Legal & Law Firms | 20 | Yes (shared by all 20) | None (`keyword` + `location` only) |
| `insurance` *(broken)* | Insurance *(in `industriesData` only)* | **0 valid (10× 404)** | Missing from `FULL_INDUSTRIES_DATA` | Broken links on `/industries/insurance` |
| **Total** | **11 active (+1 broken hub)** | **221** | — | **~95.9% intra-industry boilerplate** |

- **Boilerplate Mechanics:** Within any single industry, all 20–21 sibling pages share identical `badge`, `proofMetrics` (4), `deliverables[1..5]` (5 of 6), `challengeVsSolution`, `techHighlights`, `features[1..9]` (9 of 10), and all 5 `faqs` (only `${matchedKeyword}` and `${location}` interpolated). Even `deliverables[0]` is a mechanical template: `"${matchedKeyword} Architecture"`.

---

## 3. Cannibalization & Overlapping Keyword Clusters

### 3.1 Group A — Location Cannibalization Clusters

| Cluster | Competing URLs | Nature of Overlap |
|---|---|---|
| **Root vs. Location Dwarka Collision** | `/website-development-company-in-dwarka` *(root static, prio 0.9)* vs. `/locations/website-development-company-in-dwarka` *(prio 0.85)* | **Direct 1:1 keyword & intent cannibalization** between a primary root page and a programmatic location page. |
| **Delhi Core Web Dev / Design (7 URLs)** | `/locations/web-development-company-in-delhi`, `website-design-company-in-delhi`, `web-design-agency-in-delhi`, `website-developer-in-delhi`, `custom-website-development-in-delhi`, `business-website-development-in-delhi`, `affordable-website-development-in-delhi` | Synonym & modifier fragmentation competing for the same Delhi web development/design SERPs, and competing with `/services/web-development`. |
| **Noida Core Web Dev / Design (7 URLs)** | `/locations/website-development-company-in-noida`, `web-development-company-in-noida`, `website-design-company-in-noida`, `web-design-agency-in-noida`, `website-developer-in-noida`, `custom-website-development-in-noida`, `affordable-website-development-in-noida` | Includes near-identical slug pair `website-development-company-in-noida` vs. `web-development-company-in-noida` plus 5 synonym variants. |
| **Gurgaon Core Web Dev / Design (7 URLs)** | `/locations/website-development-company-in-gurgaon`, `web-development-company-in-gurgaon`, `website-design-company-in-gurgaon`, `web-design-agency-in-gurgaon`, `website-developer-in-gurgaon`, `custom-website-development-in-gurgaon`, `affordable-website-development-in-gurgaon` | Includes near-identical slug pair `website-development-company-in-gurgaon` vs. `web-development-company-in-gurgaon` plus 5 synonym variants. |
| **WordPress City-Swap Cluster (3 URLs)** | `/locations/wordpress-website-development-company-in-delhi`, `...-in-noida`, `...-in-gurgaon` | Noida & Gurgaon are 100% city-swap clones; low differentiation from Delhi. |
| **Micro-Locality Sub-Hubs (6 URLs)** | `...-south-delhi`, `...-dwarka`, `...-sector-62-noida`, `...-sector-18-noida`, `...-cyber-city-gurgaon`, `...-udyog-vihar-gurgaon` | Hyper-local doorway pages without physical branch offices or locality-specific case studies. |

---

### 3.2 Group B — Real Estate Cannibalization Clusters

| Cluster | Competing URLs (Count) | Nature of Overlap |
|---|---|---|
| **RE Web Dev — Delhi / NCR (5 URLs)** | `real-estate-website-development-in-delhi`, `real-estate-web-development-company-in-delhi`, `real-estate-web-development-company-delhi-ncr`, `real-estate-lead-generation-website-delhi`, `real-estate-website-development-in-south-delhi` | Near-duplicate head terms (`website-development-in-delhi` vs. `web-development-company-in-delhi`) sharing identical `Website` deliverables. |
| **RE Web Dev — Gurgaon (7 URLs)** | `real-estate-web-design-company-in-gurgaon`, `real-estate-web-development-company-in-gurgaon`, `real-estate-web-development-agency-gurgaon`, `builder-website-development-company-gurgaon`, `luxury-real-estate-website-design-gurgaon`, `real-estate-website-development-in-cyber-city-gurgaon`, `real-estate-web-design-agency-golf-course-road` | 7 URLs targeting Gurgaon real estate web design/dev with 95%+ identical text. |
| **RE Web Dev — Noida (5 URLs)** | `real-estate-website-developer-in-noida`, `real-estate-web-development-company-in-noida`, `real-estate-website-developer-in-sector-62-noida`, `commercial-real-estate-website-development-noida`, `real-estate-broker-website-noida` | 5 URLs targeting Noida real estate web dev with 95%+ identical text. |
| **RE Property Portals (10 URLs)** | `property-portal-development-company-in-noida`, `property-listing-website-development-delhi`, `real-estate-listing-platform-delhi`, `real-estate-portal-development-dwarka-delhi`, `custom-property-search-portal-development`, `property-management-portal-development-noida`, `apartment-booking-portal-development`, `commercial-leasing-portal-development`, `next-js-real-estate-portal-development`, `property-agent-portal-development-gurgaon` | All 10 pages render the exact same 4 `Portal` deliverables. |
| **RE CRM & Lead Automation (7 URLs)** | `real-estate-crm-integration-delhi-ncr`, `real-estate-crm-software-company-delhi-ncr`, `real-estate-lead-automation-agency-delhi-ncr`, `real-estate-marketing-automation-delhi-ncr`, `whatsapp-lead-automation-for-real-estate-noida`, `broker-crm-integration-noida`, `site-visit-booking-automation-real-estate` | All 7 pages render the exact same 4 `CRM & Automation` deliverables. |
| **RE SEO & Landing Pages (7 URLs)** | `real-estate-seo-company-delhi-ncr`, `real-estate-digital-marketing-agency-gurgaon`, `real-estate-google-ads-and-seo-agency`, `real-estate-speed-optimization-delhi-ncr`, `real-estate-landing-page-design-gurgaon`, `builder-project-launch-landing-page`, `real-estate-lead-funnel-agency-delhi` | Thin permutations competing with `/services/digital-marketing` and `/industries/real-estate`. |
| **`"Near Me"` Doorway Slug (1 URL)** | `best-real-estate-web-developers-near-me` | Classic doorway anti-pattern; `"near me"` is resolved by Google via user geolocation + GBP, not literal slug stuffing. |

---

### 3.3 Group C — Other Industries & Cross-Section Cannibalization

1. **Cross-Section Cannibalization with Core `/services/*` Pages:**
   - `/industries/retail/ecommerce-website-development-delhi`, `custom-ecommerce-development-noida`, `headless-commerce-development-delhi`, `next-js-ecommerce-agency-gurgaon`, `shopify-developer-in-delhi`, `shopify-plus-agency-gurgaon`, `woocommerce-website-design-delhi-ncr` compete directly with `/services/ecommerce`.
   - `/industries/startups/saas-website-development-delhi`, `mvp-development-company-gurgaon`, `startup-web-development-agency-noida`, `react-web-application-development-gurgaon`, `software-product-engineering-delhi` compete directly with `/services/software-development` and `/services/web-development`.
   - Every industry contains a generic `*-seo-agency-*` and `*-technology-solutions-delhi` slug (22+ pages) competing with `/services/digital-marketing` and the parent `/industries/[industryId]` hub.
2. **Cross-Industry Overlap:**
   - **Legal vs. Professional Services:** `/industries/legal/law-firm-website-development-delhi` & `law-firm-web-development-delhi-ncr` overlap with `/industries/professional-services/law-accounting-firm-web-development`.
   - **Finance vs. Professional Services:** `/industries/finance/accounting-firm-website-design-delhi` & `tax-advisory-web-application` overlap with `/industries/professional-services/ca-firm-website-development-noida` & `tax-consultant-website-design-noida`.
3. **Intra-Industry Synonym Duplication (Every Industry):**
   - E.g. Healthcare: `hospital-website-development-delhi` vs. `medical-website-development-company-delhi` vs. `nabh-compliant-hospital-website`; `clinic-appointment-booking-system-gurgaon` vs. `online-doctor-appointment-platform` vs. `doctor-consultation-website-design-delhi-ncr`; `telemedicine-app-development-india` vs. `telehealth-platform-development-noida`; `healthcare-web-developers-near-me`.
   - E.g. Hospitality: `hotel-website-development-delhi` vs. `direct-hotel-booking-software` vs. `resort-booking-engine-development-delhi-ncr`; `travel-agency-website-design-gurgaon` vs. `travel-portal-development-gurgaon` vs. `online-travel-agency-web-development`.
   - E.g. Legal: `law-firm-website-development-delhi` vs. `law-firm-web-development-delhi-ncr` vs. `corporate-law-firm-website-delhi` vs. `boutique-law-firm-web-design` vs. `advocate-website-design-gurgaon`.

---

## 4. Safe, GSC-Gated 3-Tier Consolidation Roadmap

> **Golden Rule:** No URL moves into Tier 2 or Tier 3 execution until its 16-month & 90-day GSC and GA4 performance is audited against the Gate Criteria in Section 5. **Any URL currently generating qualified organic traffic, rankings (Top 10), conversions, or authoritative backlinks is automatically promoted to Tier 1 (Keep & Enrich) unless it is actively cannibalizing a higher-performing canonical URL.**

### Tier Definitions

| Tier | Action | Criteria (Post-GSC Verification) | Target Outcome |
|---|---|---|---|
| **Tier 1: Keep & Enrich** | Keep `200 OK`, keep in `sitemap.xml`, upgrade content & proof | Core city hubs, distinct high-intent verticals, OR any existing URL passing the GSC Protected Traffic / Conversion / Backlink Gate. | Eliminate thinness; achieve **>60% unique substantive content** with real case studies, local/regulatory proof, pricing tables, and fixed metadata/schema. |
| **Tier 2: Merge via 301 Redirect (after GSC Check)** | `301 Permanent Redirect` to canonical Tier-1 parent/pillar, remove from `sitemap.xml` and internal link grids | Cannibalizing synonym variants, Noida↔Gurgaon city-swap clones, and overlapping sub-locality/sub-topic pages that share the same search intent as a Tier-1 page. | Consolidate link equity, crawl budget, and ranking signals onto one authoritative URL per intent without losing historical clicks or backlinks. |
| **Tier 3: Deprioritize / Consolidate** | `301 Redirect` to parent hub (`/industries/[id]` or `/locations`) if any impressions/links exist, OR remove from `sitemap.xml` & internal links first | `"Near me"` doorway slugs, zero-impression/zero-click scaled keyword permutations, generic `*-technology-solutions-delhi` clones, and broken `/industries/insurance/*` links. | Eliminate Google Doorway Abuse & Scaled Content Abuse footprint cleanly with zero 404 regressions. |

---

### 4.1 Proposed Consolidation Blueprint by Group (Subject to GSC Gate)

#### Group A: `/locations/*` (30 Pages → Proposed ~6–9 Tier-1 Pillars + 1 Root Dwarka Page)

| Proposed Tier | URLs / Clusters | Target Canonical Destination (for Tier 2/3) | Rationale |
|---|---|---|---|
| **Tier 1 (Keep & Enrich)** | `/website-development-company-in-dwarka` *(root)*, `/locations/web-development-company-in-delhi`, `/locations/website-development-company-in-noida`, `/locations/website-development-company-in-gurgaon` *(plus optionally 1 UI/UX Design pillar per city ONLY if GSC proves distinct non-cannibalizing demand)* | Self-canonical | Primary city-level hubs covering Delhi, Noida, Gurgaon, and Dwarka HQ. Must be enriched with city-specific client case studies, industries served, transparent pricing tiers, and accurate single-office `PostalAddress` + `areaServed` schema. |
| **Tier 2 (Merge via 301 after GSC Check)** | • `/locations/website-development-company-in-dwarka` → `/website-development-company-in-dwarka`<br>• Delhi synonyms (`website-design-company-in-delhi`, `web-design-agency-in-delhi`, `website-developer-in-delhi`, `custom-website-development-in-delhi`, `business-website-development-in-delhi`, `affordable-website-development-in-delhi`) → `/locations/web-development-company-in-delhi`<br>• Noida synonyms (`web-development-company-in-noida`, `website-design-company-in-noida`, `web-design-agency-in-noida`, `website-developer-in-noida`, `custom-website-development-in-noida`, `affordable-website-development-in-noida`) → `/locations/website-development-company-in-noida`<br>• Gurgaon synonyms (`web-development-company-in-gurgaon`, `website-design-company-in-gurgaon`, `web-design-agency-in-gurgaon`, `website-developer-in-gurgaon`, `custom-website-development-in-gurgaon`, `affordable-website-development-in-gurgaon`) → `/locations/website-development-company-in-gurgaon`<br>• WordPress city-swaps (`wordpress-website-development-company-in-delhi/noida/gurgaon`) → `/services/web-development` (or 1 consolidated WordPress pillar if GSC shows demand) | Respective City Pillar or `/services/web-development` | Resolves the 6 verbatim Noida↔Gurgaon clones (`90%–100%` identical), the `web-` vs `website-` slug duplicates, and root Dwarka cannibalization. |
| **Tier 3 (Deprioritize / Consolidate)** | Micro-locality pages (`...-south-delhi`, `...-sector-62-noida`, `...-sector-18-noida`, `...-cyber-city-gurgaon`, `...-udyog-vihar-gurgaon`) | Respective City Pillar (`/locations/web-development-company-in-delhi`, `...-noida`, `...-gurgaon`) | Hyper-local doorways without local branch offices; fold locality coverage into a structured "Service Areas" section on each Tier-1 city pillar. |

#### Group B: `/industries/real-estate/*` (47 Pages → Proposed Hub + 4–5 Solution Pillars)

| Proposed Tier | URLs / Clusters | Target Canonical Destination (for Tier 2/3) | Rationale |
|---|---|---|---|
| **Tier 1 (Keep & Enrich)** | Hub `/industries/real-estate` + up to 4–5 genuinely distinct solution pillars (e.g., `real-estate-website-development-in-delhi` [or top GSC performer], `property-portal-development-company-in-noida`, `real-estate-crm-integration-delhi-ncr`, `real-estate-seo-company-delhi-ncr`, `real-estate-landing-page-design-gurgaon`) | Self-canonical | One deeply engineered, case-study-backed pillar per real estate solution category instead of 47 near-identical clones. Must add UP-RERA / HRERA / Delhi-RERA compliance detail, real architecture diagrams, and client results. |
| **Tier 2 (Merge via 301 after GSC Check)** | Remaining 38–40 overlapping Delhi/Gurgaon/Noida builder, portal, CRM, landing page, and marketing keyword variants | Respective Tier-1 Real Estate Solution Pillar (or `/industries/real-estate`) | Consolidates 20 Website clones, 10 Portal clones, and 7 CRM clones into 1 authoritative pillar per intent. |
| **Tier 3 (Deprioritize / Consolidate)** | `best-real-estate-web-developers-near-me`, micro-locality variants (`cyber-city-gurgaon`, `golf-course-road`, `sector-62-noida`, `dwarka-delhi`, `south-delhi`), and broken-template `PropTech & Apps` pages (unless GSC shows traffic) | `/industries/real-estate` | Removes `"near me"` doorway and sub-locality spam; eliminates the 47×46 internal link mesh. |

#### Group C: `/industries/[industryId]/*` (221 Pages → Proposed 11 Enriched Industry Hubs + Selective High-Demand Sub-Pillars)

| Proposed Tier | URLs / Clusters | Target Canonical Destination (for Tier 2/3) | Rationale |
|---|---|---|---|
| **Tier 1 (Keep & Enrich)** | The **11 Industry Hub pages** (`/industries/healthcare`, `finance`, `education`, `hospitality`, `retail`, `manufacturing`, `logistics`, `professional-services`, `food-restaurant`, `startups`, `legal`) + **only** individual child slugs that pass the GSC Protected Traffic Gate (estimated 10–25 total across all 11 industries, enriched with unique vertical proof) | Self-canonical | Concentrates domain authority on the 11 rich industry hubs (`FULL_INDUSTRIES_DATA`), which already contain deeper vertical structure than the 221 generated child pages. |
| **Tier 2 (Merge via 301 after GSC Check)** | • Service-overlapping slugs (e.g., Retail eCommerce/Shopify/WooCommerce slugs → `/services/ecommerce`; Startup MVP/SaaS slugs → `/services/software-development`; Industry SEO slugs → `/services/digital-marketing` or parent industry hub)<br>• Intra-industry synonym clusters (e.g., 5 law firm web design variants → `/industries/legal`; 4 hospital/clinic web variants → `/industries/healthcare`) | Parent `/industries/[industryId]` hub or canonical `/services/*` page | Stops cross-section cannibalization with core money pages and ends 95.9% boilerplate duplication across 20–21 siblings per industry. |
| **Tier 3 (Deprioritize / Consolidate)** | • `/industries/healthcare/healthcare-web-developers-near-me`<br>• All zero-impression / zero-click long-tail permutations across the 11 industries<br>• Broken `/industries/insurance/*` links (fix source hub `/industries/insurance` so it stops generating 10 dead 404 links) | Parent `/industries/[industryId]` hub | Eliminates ~190+ scaled doorway URLs from the index and `sitemap.xml`, cutting crawl waste by ~35%+. |

---

### 4.2 Phased Execution Roadmap

| Phase | Scope | Prerequisite Gate |
|---|---|---|
| **Wave 0: Data Collection & Non-Destructive Technical Fixes** | Export GSC + GA4 datasets (Section 5). Fix `buildKeywordTitle()` double-city bug, fix `PostalAddress` schema, fix `/industries/insurance` 10× 404 links, fix 3 local HTTP 500 regressions, lower programmatic `sitemap.xml` priority from `0.85` to `0.6`. | None (safe technical hygiene; zero URLs removed). |
| **Wave 1: Zero-Traffic & High-Risk Doorway Cleanup** | 301-redirect `"near me"` slugs, root Dwarka collision (`/locations/website-development-company-in-dwarka` → `/website-development-company-in-dwarka`), and **0-click / <50-impression** city-swap clones & industry permutations. Remove redirected URLs from `sitemap.xml` and internal link grids. | GSC 16-month + 90-day export & GA4 12-month conversion check completed and signed off. |
| **Wave 2: Cannibalizing Cluster Consolidation** | Consolidate remaining overlapping Real Estate, Location, and Industry clusters based on GSC query-level cannibalization proof (always keeping the highest-performing URL in each cluster as the canonical winner). | Wave 1 stable for 28 days in GSC (no unexpected traffic drop); query-level cannibalization audit approved. |
| **Wave 3: Tier-1 Enrichment & Monitoring** | Upgrade all surviving Tier-1 pages with unique case studies, real screenshots, local/regulatory proof, pricing clarity, and distinct FAQs. Monitor GSC impressions, clicks, average position, and GA4 leads at Days 14, 30, 60, and 90. | Wave 2 redirects verified as single-hop `301` with zero chains/loops. |

---

## 5. Mandatory GSC & GA4 Export Gate Criteria (Pre-Approval Checklist)

**No URL consolidation, 301 redirect, or sitemap removal may be approved until the following verified exports are pulled and evaluated.** *(Note: No GSC or GA4 metrics are fabricated in this audit.)*

### 5.1 Required Exports

1. **Google Search Console — Performance (Pages):**
   - Date ranges: **Last 16 months** (full retention window) AND **Last 90 days**.
   - Filters: Page URL contains `/locations/`, `/industries/`, or `/website-development-company-in-dwarka`.
   - Columns: `Page`, `Clicks`, `Impressions`, `CTR`, `Average Position`.
2. **Google Search Console — Performance (Query × Page Matrix):**
   - Date range: **Last 90 days** (via GSC API or Looker Studio / Search Analytics for Sheets).
   - Purpose: Identify exact queries where 2+ HiveRift URLs split impressions/clicks (cannibalization proof) and identify which URL Google currently prefers as the ranking winner.
3. **Google Search Console — Indexing (Page Indexing Report):**
   - Export URLs classified as `Indexed`, `Crawled - currently not indexed`, `Discovered - currently not indexed`, and `Duplicate without user-selected canonical`.
   - Purpose: High ratios of `Crawled - currently not indexed` across `/industries/*` and `/locations/*` directly confirm Google quality-threshold rejection.
4. **Google Search Console — External Links (Top Linked Pages) & Third-Party Backlinks (Ahrefs/Semrush if available):**
   - Purpose: Ensure no URL with external referring domains is dropped without a clean 1-hop `301` to a topically matching Tier-1 page.
5. **Google Analytics 4 (GA4) — Landing Page & Conversions Export:**
   - Date range: **Last 12 months**, filtered to `Session default channel group = Organic Search`.
   - Columns: `Landing page`, `Sessions`, `Engaged sessions`, `Engagement rate`, `Key events` (specifically `lead_conversion`, form submissions, `tel:` / WhatsApp clicks).

### 5.2 Decision Thresholds (Applied Per URL & Per Cluster)

| Classification | Exact Data Rule | Required Action |
|---|---|---|
| **Protected (Auto Tier-1)** | `Clicks >= 20` (last 90d) **OR** `Any Organic Lead/Key Event >= 1` (last 12m) **OR** `Avg. Position <= 10` on a non-branded commercial query with `Impressions >= 200` (last 90d) | **Do NOT redirect or remove.** Keep `200 OK` and prioritize for Wave 3 content enrichment. |
| **Cannibalizing Pair (Tier-2 Merge)** | Two or more URLs rank for the **same primary query** in GSC (last 90d) with overlapping intent, AND one URL clearly dominates (`>70%` of clicks or stronger backlinks/position) | Keep the winning URL as Tier-1; `301` redirect the weaker sibling(s) to the winner; update all internal links and `sitemap.xml`. |
| **Zero-Value Scaled Candidate (Tier-3 Consolidate)** | `Clicks = 0` (last 16 months) **AND** `Impressions < 50` (last 90d) **AND** `Organic Conversions = 0` (last 12m) **AND** `Referring Domains = 0` | `301` redirect to the nearest parent hub (`/industries/[id]` or city pillar), remove from `sitemap.xml` and internal link grids. |
| **External Link Preservation Rule** | Any Tier-2 or Tier-3 URL with `Referring Domains >= 1` | **Must** receive a permanent `301` redirect (never `404`/`410`) to the closest topically equivalent Tier-1 page. |

### 5.3 Pre-Deployment Verification Checklist (Before Any Redirect Ships)

- [ ] Every redirected URL is removed from `sitemap.xml` and from all internal navigation / `nearbySlugs` / related-keyword pill grids (zero internal links pointing to `301` URLs).
- [ ] Every redirect resolves in **1 hop (`301` → `200`)** with zero redirect chains or loops.
- [ ] Canonical tags on all surviving Tier-1 pages are self-referencing (`https://hiverift.com/...`).
- [ ] Rollback map (complete `source -> destination` CSV + git commit) is archived in `docs/seo-remediation/` prior to release.

---

## 6. Technical Defects Discovered (Cross-Agent Handoff)

The following source-code defects were observed during read-only inspection and should be remediated by the designated engineering/SEO agents (outside `SEO-06`'s read-only scope):

1. **Double-Location `<title>` & Generic Meta Description Bug (`src/app/utils/seo.ts`, `locations/[slug]/page.tsx`, `industries/real-estate/[slug]/page.tsx`, `industries/[industryId]/[slug]/page.tsx`):**
   - `buildKeywordTitle()` unconditionally appends ` in ${location}`, creating titles like `"Website Developer in Delhi in Delhi | HiveRift"` and `"Diagnostic Lab Portal Development Noida in Noida & Greater Noida | HiveRift"`.
   - `locations/[slug]/page.tsx` also ignores its own curated `location.metaTitle` and `location.metaDescription` in `<title>` / `<meta name="description">`.
2. **Inaccurate `PostalAddress` Schema on Noida & Gurgaon Location Pages (`src/app/locations/[slug]/page.tsx` lines 95–102):**
   - Combines HiveRift's New Delhi `streetAddress` with Noida (`201301`, `Uttar Pradesh`) and Gurgaon (`122002`, `Haryana`) localities/postal codes. Should use the real New Delhi office address consistently while expressing Noida/Gurgaon via `areaServed`.
3. **10× Broken 404 Links on `/industries/insurance` (`src/app/data/industries.ts` vs. `src/app/data/industryDetailsFull.ts`):**
   - Confirmed in `audit_analysis.json` (both live and local): `/industries/insurance` links to 10 `/industries/insurance/*` child URLs that return HTTP `404` + `noindex` because `"insurance"` is absent from `FULL_INDUSTRIES_DATA`.
4. **3 Local HTTP 500 Regressions (`audit_analysis.json`):**
   - `/locations/website-developer-in-delhi`
   - `/industries/real-estate/real-estate-website-developer-in-noida`
   - `/industries/healthcare/diagnostic-lab-portal-development-noida`
   - All 3 returned `200` on live production but `500` on local staging (`localhost:3001`), generating 81 broken internal link hits on local crawl. Must be diagnosed and resolved before launch.
5. **Missing `"PropTech & Apps"` Deliverable Branch (`src/app/data/realEstateKeywordsData.ts` lines 149–249):**
   - `detectCategory()` returns `"PropTech & Apps"` for 3 URLs, but `buildKeywordData()` has no matching `else if` branch, silently serving generic `"Website"` deliverables.
6. **Sitemap Priority Inflation (`src/app/sitemap.ts` lines 121–140):**
   - Assigns `priority: 0.85` and `changeFrequency: "weekly"` to all 298 programmatic pages (above `/services/*` at `0.8` and `/case-studies/*` at `0.7`).
