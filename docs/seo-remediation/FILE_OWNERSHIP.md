# HiveRift SEO Remediation — FILE OWNERSHIP MATRIX

Strict non-overlapping file locks for parallel execution. No agent may edit a file owned by another agent without orchestrator coordination.

| Owner | Exclusive Write Scope | Protected / Do NOT Touch |
|---|---|---|
| **AGENT 01** | `src/app/components/home/HomeObsidianFooter.tsx` | `src/app/page.tsx`, `HomeRefHeader.tsx`, `Footer.tsx`, `ServiceDetailShell.tsx` (read-only unless escalated) |
| **AGENT 02** | `src/app/page.tsx`, `src/app/components/home/HomeHero.tsx`, `src/app/components/home/ElevateMarqueeWords.tsx`, `src/app/components/home/SelectedWorkSection.tsx`, `src/app/components/home/StickyFeaturesSection.tsx`, `src/app/components/home/TrustedBentoSection.tsx`, `src/app/components/home/HomeFaqSection.tsx`, `src/app/components/home/HomeEnquirySection.tsx` (optional new) | `HomeObsidianFooter.tsx`, `HomeRefHeader.tsx`, `home-reference.css` (read-only unless minimal additive class) |
| **AGENT 03** | `src/app/locations/[slug]/page.tsx` (JSON-LD block only), `src/app/industries/[industryId]/[slug]/page.tsx` (JSON-LD block only), `src/app/industries/real-estate/[slug]/page.tsx` (JSON-LD block only), `src/app/industries/real-estate/page.tsx` (JSON-LD block only) | `src/app/utils/seo.ts`, `src/app/config/schema.ts` (read-only) |
| **AGENT 04** | `src/app/utils/seo.ts`, `src/app/login/layout.tsx` (create if absent), `src/app/admin/layout.tsx` (create if absent) | `src/app/locations/[slug]/page.tsx`, `src/app/industries/**` (Agent 03 owns those) |
| **AGENT 05** | `src/app/industries/[industryId]/IndustryDetailContent.tsx` or `src/app/data/industryKeywordsData.ts` (only for `/industries/insurance/*` fix) | `src/app/industries/[industryId]/[slug]/page.tsx` (Agent 03), `src/app/utils/seo.ts` (Agent 04) |
| **AGENT 06** | `docs/seo-remediation/PROGRAMMATIC_SEO_PROPOSAL.md` (**STRICTLY READ-ONLY on all `src/` files**) | **ALL `src/` files** |
| **ORCHESTRATOR / QA** | `docs/seo-remediation/PROJECT_MASTER.md`, `TASK_REGISTER.md`, `SEO_REMEDIATION_LOG.md`, `FILE_OWNERSHIP.md`, `SEO_RELEASE_CHECKLIST.md` | Never overwrite agent edits |
