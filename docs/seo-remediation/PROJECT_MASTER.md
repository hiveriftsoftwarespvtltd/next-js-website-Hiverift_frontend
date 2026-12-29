# HiveRift SEO Remediation — PROJECT MASTER

**Project:** HiveRift Website Redesign (`https://hiverift.com` → `http://localhost:3001`)  
**Authoritative Audit:** HiveRift — Independent Technical SEO Verification & Release Qualification Report  
**Current Release Status:** `PASS WITH WARNINGS` (All 6 P1 blockers remediated and independently verified; non-critical P2/P3 warnings documented)  
**Git Base Commit:** `2440797` (`checkpoint: pre-homepage-replication`, with active redesign changes in working tree)

## Master Operating Rules
1. Do not stop or overwrite ongoing website development tasks.
2. Preserve the new visual theme, GSAP animations, Lenis scrolling, and Obsidian design system.
3. Preserve all **613** live HTTP 200 URLs and **571** sitemap URLs.
4. Do not introduce unnecessary npm dependencies.
5. Respect strict file ownership in `FILE_OWNERSHIP.md` — zero overlapping edits.
6. Never modify production or deploy without final QA release qualification.

## Active Parallel Remediation Tracks
| Agent | Track | Primary Goal | Mode |
|---|---|---|---|
| **AGENT 01** | Footer Architecture & Conversion | Restore sitewide links to all 9 `/services/*`, `/website-development-company-in-dwarka`, `/locations`, `/blog`, key industries; fix silent form failure in `HomeObsidianFooter.tsx` | Implementation |
| **AGENT 02** | Homepage SEO | Restore commercial + Delhi NCR intent in `/` metadata & H1, semantic H2 hierarchy, core internal links, and inline enquiry conversion path while preserving the new visual design | Implementation |
| **AGENT 03** | Structured Data | Fix all 296 pages with mismatched/fabricated `LocalBusiness`/`ProfessionalService` `PostalAddress` (`110005`, `201301`, `122002`) → true Dwarka HQ (`110077`) + `areaServed` | Implementation |
| **AGENT 04** | Metadata | Fix 204 double-location `<title>` tags, 222 truncated meta descriptions, duplicate/placeholder blog & auth route metadata | Implementation |
| **AGENT 05** | Insurance Routes | Resolve all 10 broken `/industries/insurance/*` internal 404 links cleanly | Implementation |
| **AGENT 06** | Programmatic SEO Quality | Audit 295+ location/industry keyword pages and produce a consolidation & differentiation proposal | **READ-ONLY** |
