# HiveRift.com — Live vs. Local Development Comparison Report

- **Audit Date:** 2026-12-19
- **Live Production Site:** `https://hiverift.com/`
- **Local Development Server:** `http://localhost:3001/` (`d:\HiveRift New Website\hiverift_fullstack\hiverift`)
- **Sitemap Parity:** Live `sitemap.xml` = **571 URLs** | Local `http://localhost:3001/sitemap.xml` = **571 URLs** (Exact route count parity)
- **Individually Verified Local URLs:** 135 routes (100% of static, service, industry hub, location, case study, blog listing, admin, and redirect routes + representative samples of dynamic blog & industry keyword routes)

---

## 1. Classification Summary

| Comparison Status | Count (of 135 verified local URLs) |
|---|---|
| Exists on live and local | 112 |
| Exists in both but content differs | 22 |
| Exists in both but content & SEO differ | 1 |

---

## 2. Critical Divergences Already Present in Local Working Copy (`git status`)

Before this audit began, **22 tracked files** were already modified locally and **5 untracked folders/files** (`public/assets/`, `public/home-exact.html`, `public/ref-home/`, `src/app/components/home-v2/`, `src/app/components/home/HomeRefHeader.tsx`) were present in `hiverift_fullstack/hiverift`:

1. **Homepage (`/`) — Major Content & SEO Divergence:**
   - **Live Title:** `HiveRift | Software Engineering, Web & AI Solutions in Delhi NCR`
   - **Local Title:** `HiveRift | Software Development, Web & AI Solutions in Delhi`
   - **Live H1:** `Software & Website Development Company in Dwarka, Delhi NCR`
   - **Local H1:** `Technology That Moves Your Business Forward.`
   - **Live Word Count:** `2571` words (324 KB HTML)
   - **Local Word Count:** `915` words (84 KB HTML) — **~64% of live homepage SEO copy is currently absent on local `localhost:3001/`!**
2. **Floating Contact Actions (`FloatingActions.tsx`) — Disabled on Public Pages Locally:**
   - Local file contains `if (!pathname.startsWith("/admin")) return null;`, hiding the floating Phone (`+91 88149 30229`) and WhatsApp buttons across all public routes locally.
3. **Data Annotation Service (`/services/data-annotation`) — H1 Changed Locally:**
   - Live H1: `AI Training Data Engineered for 99.8% Precision & Consensus`
   - Local H1: `AI Training Data Engineered for Multi-Reviewer Precision & Consensus`
4. **Other Partially Modified Local Files:**
   - `src/app/components/NotFound.tsx`, `ServiceDetailShell.tsx`, `case-studies/[projectId]/page.tsx`, `industries/[industryId]/page.tsx`, `locations/[slug]/LocationDetailContent.tsx`, and 6 service `*Content.tsx` files (`ai-ml`, `cloud-devops`, `data-annotation`, `ecommerce`, `mobile-development`, `software-development`, `web-development`).
5. **Local Media Assets:**
   - `hiverift_fullstack/hiverift` contains **342 files** across `public/` and `src/assets/` (including newly staged reference assets under `public/assets/` and `public/ref-home/`).

---

## 3. Route-by-Route Live vs. Local Comparison Matrix

| Route Path | Live HTTP | Local HTTP | Classification | Notes |
|---|---|---|---|---|
| `/` | 200 | 200 | **Exists in both but content & SEO differ** | Title/H1/WC differ (Live WC=2571 vs Local WC=915) |
| `/about` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=613 vs Local WC=434) |
| `/about/` | 308 | 308 | **Exists on live and local** | Both return HTTP 308 (redirect/gone/404 parity) |
| `/admin` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/admin/blogs` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/admin/case-studies` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/admin/inquiries` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/admin/security` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/admin/testimonials` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/blog` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1043 vs Local WC=778) |
| `/blog/6a6d9a2554dbdacadce080b0` | 301 | 301 | **Exists on live and local** | Both return HTTP 301 (redirect/gone/404 parity) |
| `/blog/6ab39e85797dc8ad04808a9d` | 301 | 301 | **Exists on live and local** | Both return HTTP 301 (redirect/gone/404 parity) |
| `/blog/6aca3dc6c288b9b950901a80` | 301 | 301 | **Exists on live and local** | Both return HTTP 301 (redirect/gone/404 parity) |
| `/blog/6ace238aa1febf8405eb97f7` | 301 | 301 | **Exists on live and local** | Both return HTTP 301 (redirect/gone/404 parity) |
| `/blog/6acf85c2a1febf8405eb0174` | 301 | 301 | **Exists on live and local** | Both return HTTP 301 (redirect/gone/404 parity) |
| `/blog?category=Business+Growth` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1085 vs Local WC=837) |
| `/blog?category=Digital+Marketing` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1141 vs Local WC=897) |
| `/blog?category=Mobile+Apps` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1116 vs Local WC=870) |
| `/blog?category=SEO` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1124 vs Local WC=869) |
| `/blog?category=Tech+%26+AI` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1111 vs Local WC=878) |
| `/blog?category=Web+Development` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1010 vs Local WC=742) |
| `/blog?page=19` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1147 vs Local WC=896) |
| `/blog?page=2` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1300 vs Local WC=1052) |
| `/blogs` | 404 | 404 | **Exists on live and local** | Both return HTTP 404 (redirect/gone/404 parity) |
| `/careers` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=460 vs Local WC=306) |
| `/case-studies` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=428 vs Local WC=624) |
| `/case-studies/6aba3ae598fd6dcb730ef71e` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef71f` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef720` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef721` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef722` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef723` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef724` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef725` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef726` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef727` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef728` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef729` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef72a` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef72b` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef72c` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6aba3ae598fd6dcb730ef72d` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/6adb432aa5cdbe20d50cc6f3` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/adv-tushar-garg` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/alibda-interiors` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/buxaa-travel` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/ca-shambhu-kumar` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/ca-shobhit-jain` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/hiverift-desk` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/infinity-luxe-kitchens` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/infinity-luxe-spaces` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/jiyo-life-travel` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/luxury-casino-rental` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/mailpipes-automation` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/paitrik-homes` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/paras-yoga-mat` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/quickfix-bookkeeping` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/santhari-singh` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/case-studies/the-games-carnival` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/contact` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1105 vs Local WC=821) |
| `/industries/education` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/education/admission-lead-generation-agency-delhi-ncr` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/education/coaching-institute-website-design-noida` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/education/college-admission-portal-noida` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/education/course-selling-website-development` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/education/e-learning-app-development-delhi` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/finance` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/food-restaurant` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/healthcare` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/hospitality` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/insurance` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=993 vs Local WC=833) |
| `/industries/legal` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/logistics` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/manufacturing` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/professional-services` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/real-estate` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1362 vs Local WC=1081) |
| `/industries/real-estate/apartment-booking-portal-development` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/real-estate/best-real-estate-web-developers-near-me` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/real-estate/broker-crm-integration-noida` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/real-estate/builder-project-launch-landing-page` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/real-estate/builder-website-development-company-gurgaon` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/retail` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/industries/startups` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/landing-contact` | 301 | 301 | **Exists on live and local** | Both return HTTP 301 (redirect/gone/404 parity) |
| `/locations` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1066 vs Local WC=1413) |
| `/locations/affordable-website-development-in-delhi` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/affordable-website-development-in-gurgaon` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/affordable-website-development-in-noida` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/business-website-development-in-delhi` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/custom-website-development-in-delhi` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/custom-website-development-in-gurgaon` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/custom-website-development-in-noida` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/web-design-agency-in-delhi` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/web-design-agency-in-gurgaon` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/web-design-agency-in-noida` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/web-development-company-in-delhi` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/web-development-company-in-gurgaon` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/web-development-company-in-noida` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-design-company-in-delhi` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-design-company-in-gurgaon` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-design-company-in-noida` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-developer-in-delhi` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-developer-in-gurgaon` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-developer-in-noida` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-development-company-in-cyber-city-gurgaon` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-development-company-in-dwarka` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-development-company-in-gurgaon` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-development-company-in-noida` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-development-company-in-sector-18-noida` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-development-company-in-sector-62-noida` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-development-company-in-south-delhi` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/website-development-company-in-udyog-vihar-gurgaon` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/wordpress-website-development-company-in-delhi` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/wordpress-website-development-company-in-gurgaon` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/locations/wordpress-website-development-company-in-noida` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/login` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/pricing` | 301 | 301 | **Exists on live and local** | Both return HTTP 301 (redirect/gone/404 parity) |
| `/privacy` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=412 vs Local WC=197) |
| `/q` | 410 | 410 | **Exists on live and local** | Both return HTTP 410 (redirect/gone/404 parity) |
| `/services` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1108 vs Local WC=1316) |
| `/services/` | 308 | 308 | **Exists on live and local** | Both return HTTP 308 (redirect/gone/404 parity) |
| `/services/ai-ml` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/services/cloud-devops` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/services/data-annotation` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1061 vs Local WC=1059) |
| `/services/digital-marketing` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/services/ecommerce` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1216 vs Local WC=966) |
| `/services/mobile-development` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/services/software-development` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/services/ui-ux` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/services/web-development` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/solutions` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=1393 vs Local WC=1129) |
| `/terms` | 200 | 200 | **Exists in both but content differs** | H1/Content differ (Live WC=539 vs Local WC=307) |
| `/thank-you` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |
| `/website-development-company-in-dwarka` | 200 | 200 | **Exists on live and local** | Parity verified (status, title, H1, content range match) |

---

## 4. Dynamic Routes Not Individually Probed on Localhost (Covered by Identical Data & Sitemap)

- **Remaining Blog Articles (~220 of 225):** Served dynamically by `src/app/blog/[id]/page.tsx` from the same live API / local backend structure; 5/5 sampled matched live.
- **Remaining Industry Keyword Pages (~263 of 268):** Served dynamically by `src/app/industries/[industryId]/[slug]/page.tsx` and `src/app/industries/real-estate/[slug]/page.tsx`; 10/10 sampled matched live and local `sitemap.xml` includes all 571 URLs identically.
