# HiveRift SEO Remediation — TASK REGISTER

| Task ID | Agent | Severity | Issue Summary | Target Files | Status |
|---|---|---|---|---|---|
| **SEO-01** | AGENT 01 | P1 | Restore sitewide internal links (all 9 `/services/*`, Dwarka, `/locations`, `/blog`, key industries) + fix silent error handling in footer form | `src/app/components/home/HomeObsidianFooter.tsx` | **VERIFIED DONE** |
| **SEO-02** | AGENT 02 | P1 | Restore homepage `/` commercial/Delhi NCR search intent (Title, Meta Desc, H1), semantic H2s (0 decorative H2s), core internal links, and inline project enquiry form while preserving new design | `src/app/page.tsx`, `src/app/components/home/HomeHero.tsx`, `ElevateMarqueeWords.tsx`, `SelectedWorkSection.tsx`, `StickyFeaturesSection.tsx`, `TrustedBentoSection.tsx`, `HomeEnquirySection.tsx` (new) | **VERIFIED DONE** |
| **SEO-03** | AGENT 03 | P1 | Fix 296 pages with mismatched/fabricated `PostalAddress` (`110005`, `201301`, `122002`) in JSON-LD → consistent Dwarka `110077` HQ + `areaServed` | `src/app/locations/[slug]/page.tsx`, `src/app/industries/[industryId]/[slug]/page.tsx`, `src/app/industries/real-estate/[slug]/page.tsx`, `src/app/industries/real-estate/page.tsx` | **VERIFIED DONE** |
| **SEO-04** | AGENT 04 | P1 | Fix 204 double-location titles, 222 `...`-truncated meta descriptions, plus `/login` & `/admin` `noindex, nofollow` metadata layouts | `src/app/utils/seo.ts`, `src/app/login/layout.tsx` (new), `src/app/admin/layout.tsx` (new) | **VERIFIED DONE** |
| **SEO-05** | AGENT 05 | P1 | Resolve 10 broken `/industries/insurance/*` internal 404 links | `src/app/industries/[industryId]/IndustryDetailClient.tsx` | **VERIFIED DONE** |
| **SEO-06** | AGENT 06 | P1/P2 | Audit 298 programmatic location & industry pages; deliver read-only GSC-gated consolidation & differentiation proposal | `docs/seo-remediation/PROGRAMMATIC_SEO_PROPOSAL.md` (Read-Only on `src/`) | **VERIFIED DONE** |
