# HiveRift Website Image Duplication Audit (12 Target URLs)

**Date:** 2026-12-21  
**Branch:** `redesign/12-pages-human-centric` (checkpoint tag: `pre-12page-redesign-2026-12-21`, commit `f8718e9`)

## Cross-Page Duplication Found Before Redesign

| Reused Asset | Pages Count | Previously Used On | Resolution |
|---|---:|---|---|
| `/case-studies/image_05.webp` | 7 | `/services/data-annotation`, `/services/software-development`, `/services/ai-ml`, `/solutions`, `/industries/real-estate`, `/industries/healthcare`, `/industries/finance` | Replaced with unique page-specific visuals on all 7 pages |
| `/ref-home/hiverift/hr-sticky-erp.mp4` | 6 | `/services/software-development`, `/services/ai-ml`, `/solutions`, `/industries/real-estate`, `/industries/healthcare`, `/industries/finance` | Replaced with dedicated domain visuals on target pages |
| `/case-studies/image_13.webp` | 5 | `/services/ui-ux`, `/services/digital-marketing`, `/industries/real-estate`, `/industries/healthcare`, `/industries/finance` | Replaced with unique page-specific visuals |
| `/case-studies/image_15.webp` | 5 | `/services/software-development`, `/services/ai-ml`, `/industries/real-estate`, `/industries/healthcare`, `/industries/finance` | Replaced with unique page-specific visuals |
| `/ref-home/hiverift/hr-sticky-apps-ai.mp4` | 4 | `/solutions`, `/industries/real-estate`, `/industries/healthcare`, `/industries/finance` | Removed from all 4 pages (contained stale `1,000+` baked text) |

## Page-by-Page Audit & Replacement Mapping

| # | Page URL | Section | Old Path | Subject / Relevance | Duplicate? | Replacement Path |
|---:|---|---|---|---|---|---|
| 1 | `/services/data-annotation` | Hero Slides | `/case-studies/image_05.webp`, `/ref-home/hiverift/hero-studio-hr.png` | CRM dashboard / generic studio (irrelevant) | Yes (7x) | `/pages/data-annotation/hero-annotator.webp`, `vision-dataset.webp`, `nlp-review.webp` |
| 2 | `/services/ui-ux` | Hero Slides | `/case-studies/image_07.webp`, `image_11.webp`, `image_13.webp` | Architecture/real estate sites (reused) | Yes (5x) | `/pages/ui-ux/hero-product-design.webp`, `ux-research.webp`, `design-system.webp` |
| 3 | `/services/digital-marketing` | Hero Slides | `/ref-home/hiverift/funnel-card-hr.png`, `image_02.webp`, `image_13.webp` | CA & real estate sites (irrelevant) | Yes (5x) | `/pages/digital-marketing/hero-growth-team.webp`, `analytics-seo.webp`, `content-strategy.webp` |
| 4 | `/services/software-development` | Hero Slides | `/case-studies/image_05.webp`, `image_10.webp`, `image_15.webp` | Reused dashboards | Yes (7x) | `/pages/software-development/hero-engineer.webp`, `architecture-team.webp`, `code-review.webp` |
| 5 | `/services/ecommerce` | Hero Slides | `/case-studies/image_01.webp`, `image_03.webp`, `image_14.webp` | Reused D2C sites | Partial | `/pages/ecommerce/hero-shopify-retail.webp`, `product-catalog.webp`, `order-fulfillment.webp` |
| 6 | `/services/ai-ml` | Hero Slides | `/case-studies/hiverift-sales-agent.webp`, `image_05.webp`, `image_15.webp` | Dashboards (lacked human AI engineer hero) | Yes (7x) | `/pages/ai-ml/hero-ai-engineer.webp`, `rag-workspace.webp`, `/ref-home/hiverift/enterprise-rag-architecture.webp` |
| 7 | `/solutions` | Hero Visual | `/ref-home/hiverift/hr-sticky-apps-ai.mp4` | Stale `1,000+` video + generic cards | Yes (4x) | `/pages/solutions/hero-business-tech.webp` |
| 8 | `/industries` | Hero & Directory | *(0 images)* | No photography | N/A | `/pages/industries/hero-consultancy.webp` + unique vertical photography |
| 9 | `/industries/real-estate` | Hero & Sections | Shared `IndustryDetailClient` generic media | Reused across all industries | Yes (7x) | `/pages/real-estate/hero-architecture.webp`, `commercial-property.webp`, `sales-consultation.webp` |
| 10 | `/industries/healthcare` | Hero & Sections | Shared `IndustryDetailClient` generic media | Reused across all industries | Yes (7x) | `/pages/healthcare/hero-doctor-patient.webp`, `clinic-digital.webp`, `telemedicine.webp` |
| 11 | `/industries/finance` | Hero & Sections | Shared `IndustryDetailClient` generic media | Reused across all industries | Yes (7x) | `/pages/finance/hero-fintech-advisor.webp`, `client-advisory.webp`, `secure-portal.webp` |
| 12 | `/locations` | Hero Visual | *(0 images)* | No office/team photography | N/A | `/pages/locations/hero-delhi-team.webp` |
