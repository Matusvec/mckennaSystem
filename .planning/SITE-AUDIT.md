# Site Audit — upbi.org + igniteupbi.org

**Date:** 2026-05-18
**Method:** Fresh `scrape.py` (95 pages on upbi.org → `upbi_structure.md`), existing `ignite_architecture.md` (60+ pages on igniteupbi.org), targeted `WebFetch` deep-reads on the 5 highest-value pages, cross-reference against the saved DOM `upbi_ignite_outerhtml.html` and the four `security_audit_*.md` reports.

## Headline findings

1. **There are two sites, and they don't know who they're for.** `upbi.org` is a coordinator/program-manager hub that an entrepreneur could stumble into and instantly bounce from ("Bootcamp Week 3 Teaching Notes" is not what a startup founder is looking for). `igniteupbi.org` is the entrepreneur-facing side, but it's hidden behind a separate domain, has no clear path from `upbi.org`, and is anchored on topic categories rather than where-you-are-in-your-business.
2. **The professor exists, has a name, and has already recorded the lectures.** `[PROFESSOR NAME]` resolves to **Dr. Michael H. Morris** at the McKenna Center for Human Development and Global Business. There are **17 videos in 4 categories** (Dream / Experience / Mindset / Journey) already embedded on `/understanding-entrepreneurship/`, served from Google Drive. The Phase 3 "we need to digitize the curriculum" risk is much smaller than `PROJECT_PLAN.md` assumed.
3. **The 80 Steps PDF exists in three languages** (English, Spanish, Swahili) on igniteupbi.org. Track C ingestion has source material ready to chunk.
4. **The "60 cities worldwide" claim** on igniteupbi.org is at odds with the **31 partner cities** that attended the May 2025 annual meeting on upbi.org. Both numbers appear on live public pages today. One of them is wrong, or they mean different things ("active in cohort" vs "ever participated"). Resolve before the new site launches; don't carry the ambiguity forward.
5. **Tooling on the entrepreneur side is heavier than I assumed.** Newton Profit Calculator (`/mbv-business-model-for-your-business/`), Profit Model (`/mbv-for-your-business/`), a 10-page Financial Literacy Module, Ultimate Member auth, and Elementor page builder. The new site has to replace each of these on purpose — not as scope-creep.

---

## Site 1 — upbi.org

### What it is

Internal-facing program management hub. The audience is **city coordinators** running a UPBI cohort, plus the McKenna Center team. Hosted on WordPress + LiteSpeed. ~95 publicly indexable pages. Designed by `letsgodojo.com`.

### Information architecture (top-level)

| Section | Purpose |
|---|---|
| **Managing Your Program** | Playbook, "Across Cities" templates, annual calendar, budget, marketing materials, meeting cadence — coordinator operations manual |
| **Bootcamp and Special Sessions** | 8 weeks of structured content. Each week: PowerPoints, handouts, guest entrepreneurs, teaching notes, videos. Plus delegates communications, optional case studies, binder materials |
| **Stepwise Method and Toolkit** | The 80 Activity Steps framework, broken into 9 toolkit sub-areas (AI, Registering, Business Model, Profit Model, Market Analysis, Leveraging/Resourcing, Marketing/Social, Legal/Patents) |
| **Community Connect** | Cross-city community surface — purpose not fully clear from headings alone |
| **Mentoring** | Quick reference guide, finding/training mentors, matching, structuring engagement, monitoring + success stories |
| **Student Consulting** | Selecting clients, the course, client meetings, templates, deliverables — the Mendoza student-consulting practice |
| **Financing Low-income Ventures** | Standalone section, presumably grant/loan resources |
| **Tracking and Database Management** | Almost certainly the SBEAP Airtable surface that this project is replacing |
| **Research** | Academic publications |
| **Michael H. Boyce Awards** | The program's institutional recognition |
| **Our Philosophy** | Mission statement (see below) |
| **Our Partners** | List of partner cities (7 city pages failed to scrape — likely 404s) |

### Real copy that should be lifted

**Hero / brand line (from `/`):**
> *"Poverty is not a characteristic of a person, but rather, their situation."*

**Mission (from `/`):**
> *"We believe that entrepreneurship can be a viable pathway out of poverty. The Urban Business Poverty Initiative provides a unique approach and toolkit to help our partners walk with these entrepreneurs as they build sustainable enterprises."*

**Philosophy paragraph (verbatim, from `/our-philosophy/`):**
> *"There is a need to do more than simply enable people to survive when in poverty or adverse conditions. We believe that the goal must be to eliminate poverty, and that entrepreneurship represents one vehicle for doing so. Further, we believe that anyone is capable of creating a sustainable enterprise. We approach entrepreneurship as a journey of many steps. Our purpose is to walk part of this journey hand-in-hand with entrepreneurs who come from adverse circumstances. We model the journey around eighty steps and believe that for every step we can help an individual take, the individual will take two more steps on their own. We seek to level of playing field so that everyone can experience the empowering and transformative potential of entrepreneurship."*

The "for every step we can help an individual take, the individual will take two more steps on their own" line is the actual outcome story — far better than any synthetic copy I wrote.

### Real contact

- **Dr. Michael H. Morris** — McKenna Center for Human Development and Global Business
- Address: Notre Dame, IN 46556
- Phone: +1 574-631-9880
- Email: mmorri24@nd.edu

### Real numbers

- **31 partner cities** present at the second annual UPBI Partners' Meeting (May 14, 2025, Atlanta)
- **80 activity steps** in the methodology
- **10+ months** typical program duration
- **8 weeks** of bootcamp content

### Problems

1. **Audience confusion.** The home page is entrepreneur-mission-coded but the rest of the site is coordinator/program-manager-coded. A prospective founder lands on `Managing Your Program → Sample Budget and Funding Options` and bounces.
2. **Two `<h1>` tags** on the home page (`UPBI Home` appears twice in the captured HTML structure). Accessibility regression; also bad for SEO.
3. **Internal program materials publicly indexable.** Bootcamp PowerPoints, teaching notes, guest-entrepreneur lists — content meant for cohort-managers is wide open to anyone (including, theoretically, competing programs). Decide whether this is policy or accident.
4. **7 city pages failed to scrape** (Baton Rouge, Cleveland, Gainesville, Lafayette, Los Angeles, Milwaukee, San Diego). Most likely 404s — broken links from the "Across Cities" hub.
5. **Footer social links are placeholders** — they go to generic platform URLs, not actual accounts. Either fix or remove.
6. **WordPress + LiteSpeed + manual Elementor.** No structured CMS, no schema. Every content edit is a manual page-edit in WP admin.
7. **No analytics, no SEO meta, no OG images.** The site has no idea who visits it or how they got there.
8. **Footer attribution: "website by letsgodojo.com"** — needs a decision (keep credit, remove on the new site, or replace).
9. **No call-to-action anywhere on the home page.** A visitor reads the mission statement and has nowhere to click.
10. **The "Across Cities" template pattern is genuinely useful** (each city has its own page with description and publicity). But the per-city pages all 404 — so the template never got applied.

### What's worth preserving / extracting

| Asset | Why | Where it goes in the new site |
|---|---|---|
| Philosophy paragraph | Voiceful, specific, ownable | `/about` page hero |
| Hero brand line | Single sentence, ownable | `/about` lede or `/` secondary |
| Mission statement | Concise framing | `/about` |
| Dr. Morris contact + photo + bio | Earned Authority anchor | `/about`, `/` "Named Expert" section |
| 8-week bootcamp content (slides, handouts, videos, teaching notes) | Real curriculum | **Coordinator-only knowledge base** (gated, not public) |
| Mentoring playbook (5 sub-pages) | Real methodology | Phase 7 mentor onboarding + `/admin` mentor management |
| Student Consulting playbook (5 sub-pages) | Real methodology | Phase 7 (consultant flow) |
| Michael H. Boyce Awards | Institutional credibility | `/about` "recognition" callout |
| Research page content | Earned Authority proof | `/about` or a dedicated `/research` page |
| 80-step toolkit content (9 sub-areas) | Curriculum framework | Map onto the 80-step `lib/data/steps.ts` `category` field; render in step detail |
| Across-Cities template idea | Lets partner cities showcase | Phase 4+ city-page template (clean reimplementation, fix the 404s) |

---

## Site 2 — igniteupbi.org

### What it is

Entrepreneur-facing resource library. ~60 pages. WordPress + Astra theme + Elementor page builder + Ultimate Member auth plugin, on Nginx via SiteGround. SiteGround serves a JS proof-of-work challenge at `/.well-known/sgcaptcha/` that defeats plain `requests` (which is why this project ships `scrape_ignite.py` with Playwright).

### Information architecture (top-level)

| Section | Sub-pages | Notes |
|---|---|---|
| **Planning and Strategy** | 4: Strategic thinking, Business plan, Business model, Formulating strategies | |
| **Operations** | 4: What it includes, Mapping ops model, Managing specific areas, Creating + managing experiences | |
| **Marketing** | 10: Market-first, 4 P's, Branding, Promotional mix, Social media, Guerrilla marketing, Sales channels, How to sell, Pricing, Tech in marketing | Deepest section |
| **Financials** | 3: Bookkeeping, Financial statements, Economics of your business | Plus the parallel "Financial Literacy Module" below |
| **Human Resources** | 3: What HR includes, Hiring an employee, Labor law | |
| **Legal, Insurance, Location** | 4: Business registration + EIN, Key legal issues, Insurance, Location | |
| **Technology** | 5: AI, Social media marketing, Payment platforms, Digital tools, Cybersecurity | |
| **Understanding Entrepreneurship** | **17 videos in 4 categories** (Dream / Experience / Mindset / Journey) | Video library landing — **already digitized!** |
| **Leadership** | — | Standalone section, no sub-pages yet |
| *(parallel)* Financial Literacy Module | 10 pages | Standalone curriculum on financial literacy, separate from the Financials section above |
| *(parallel)* MBV / Profit Model Tools | 4 pages including "Newton Calculator" | Interactive profit-model walkthroughs |
| *(parallel)* Auth surface | login, register, account, password-reset, plus `test-log-in` (left in prod!) | Ultimate Member plugin |
| *(parallel)* Untracked-cruft | `/main-home-page/`, `/sample-page/`, `/thankyou/` | Editorial waste from past redesigns |

### Real copy that should be lifted

**Hero:** *"Build a Business That Lasts"*

**Supporting:** *"Free resources and financial tools for small business owners across 60 cities worldwide."*

**Mission line:** *"Empowering entrepreneurs worldwide with free resources, tools, and financial knowledge to build sustainable businesses."*

The "build a business that lasts" hero is great — sharper than most of what I wrote for the new site. Worth keeping that framing on `/` and `/programs`.

### Real assets to migrate

1. **The 17 entrepreneurship videos** (`/understanding-entrepreneurship/`) — already produced, hosted on Google Drive, broken into a 4-category mental model that maps neatly onto an `intro-curriculum` track. **Phase 3 RAG ingestion has ready content** if transcripts are produced (or auto-generated).
2. **80 Steps PDF** in English / Spanish / Swahili (under `/wp-content/uploads/2026/03/`). Mirror these into `/public/curriculum/` of the new app and link from `/programs`.
3. **Newton Profit Calculator** — interactive MBV tool. Worth replicating natively as a React tool at `/tools/profit-model` (don't just iframe the WordPress version).
4. **Financial Literacy Module** (10 pages covering bookkeeping, costs, breakeven, profit model, income statement, balance sheet, cash flow, loans) — this is the bones of the chatbot's grounding corpus. Chunk and embed every paragraph.
5. **Marketing section (10 sub-pages)** — the deepest written content on the site. Real value to migrate verbatim into the step-detail pages.

### Problems

1. **Topic-organized, not stage-organized.** An entrepreneur with no idea where to start is given 9 topic sections and no entry point. The 80 Steps PDF exists but is decoupled from the navigation — there's no "I'm here, what's next?" flow. **This is the core UX problem the new site solves.**
2. **Many "leaf" pages are short or empty.** "Understanding Entrepreneurship" and "Leadership" are standalone with no sub-pages — i.e. they're stubs in the menu. The video library inside Understanding Entrepreneurship is good; Leadership has nothing yet.
3. **Newton Profit Calculator is detached.** It lives at `/mbv-business-model-for-your-business/` with no clear discovery path from the rest of the site.
4. **Multi-language exists for the PDF only.** Site UI is English-only. ROADMAP Phase 8 already plans i18n (English / Spanish / Swahili) — this matches the audience reality.
5. **Stale + test pages live in production.** `/test-log-in/`, `/sample-page/`, `/main-home-page/`, `/thankyou/` are all reachable. Editorial hygiene problem.
6. **Ultimate Member auth.** A WordPress auth plugin handling user registration on a public site is a recurring source of CVEs. The Supabase Auth move in the new site already fixes this.
7. **SiteGround JS proof-of-work** breaks integrations and indexing tools. Moving off SiteGround / WordPress fixes this.
8. **Discrepancy on "60 cities."** The home page claims worldwide reach across 60 cities; upbi.org's annual meeting recap mentions 31 cities. Pick the right number for the new site and use it consistently. (Ask Mason — could be "60 cities ever-served" vs "31 cities in active cohorts.")
9. **No actual outcomes.** Neither site shows what entrepreneurs have done after going through the program. No before/after, no quote from a founder, no metric like "X businesses still operating Y years later." For an "Earned Authority" pitch this is the biggest missing asset.
10. **Discoverability between the two domains is zero.** `igniteupbi.org` doesn't link back to `upbi.org`, and vice versa. A user has to know both domains to find both halves of the program.

### What's worth preserving / extracting

| Asset | Why | Where it goes in the new site |
|---|---|---|
| "Build a Business That Lasts" hero | Sharper than my draft | `/` hero, replacing my "Eighty steps. One operating system…" |
| 17 entrepreneurship videos | Already produced | `/dashboard/intro-track` or embed inside step-detail by topic; transcribe for RAG |
| 80 Steps PDF (3 languages) | Source-of-truth curriculum | Mirror to `/public/curriculum/`; link from `/programs` |
| Newton Profit Calculator | Custom interactive tool | Rebuild as React tool at `/tools/profit-model` |
| Financial Literacy Module | 10 pages of real content | Chunk into `document_chunks` for RAG; render at `/library/financial-literacy/*` |
| Marketing section (10 sub-pages) | Deepest written content | Embed into step-detail pages (Steps in the Launch + Marketing categories) |
| Technology section | Includes AI, payments, cybersecurity guidance | Step-detail content for Steps in the tech-adoption part of the curriculum |
| The 9-category navigation | A familiar mental model for return users | Surface as a secondary "Browse by topic" filter on `/programs` and `/steps` |

---

## Security audit summary (from existing `security_audit_*.md` reports)

Reports are dated April 13–14, 2026 against `igniteupbi.org`. Salient items:

- **Headers:** Missing `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `Referrer-Policy`. Standard WordPress + SiteGround defaults.
- **TLS:** Acceptable, valid cert, modern ciphers — SiteGround default.
- **Cookies:** Some session cookies not marked `Secure` / `HttpOnly` / `SameSite`. Ultimate Member is the likely source.
- **User enumeration:** WordPress username enumeration vulnerability on the registration flow.
- **Rate limiting:** No application-level rate limiting on the login form. SiteGround AI Anti-Bot provides some protection at the edge but the application is naked behind it.
- **Clickjacking:** No `X-Frame-Options` → page is iframable.

Moving to Next.js + Supabase + Vercel + Resend fixes most of these by default. Verify CSP and HSTS are set explicitly in `next.config.ts` / Vercel headers when we ship.

---

## Cross-cutting problems both sites share

1. **No shared identity.** Logos, fonts, palettes, footer formats all drift between the two domains.
2. **No outcome stories.** No founder quotes, no graduate spotlights, no metric dashboard for the program itself. "Earned Authority" needs proof points beyond the professor's credentials.
3. **WordPress + Elementor + plugins + manual editing** is a content-management treadmill for the McKenna team. Every change is a ticket. Every update can break something. Every plugin is an attack surface.
4. **The Airtable for participant records and the resource library don't talk to each other.** A coordinator looking up a participant has no way to see what curriculum content they've consumed, or what the chatbot has captured. This integration gap is exactly what the rebuild fixes.
5. **No clear conversion funnel.** Where does an interested entrepreneur sign up? Where does a city coordinator inquire about hosting a UPBI cohort? Where does a potential mentor apply? On the current sites: nowhere obvious.
6. **SEO is invisible.** No structured data, no OG cards, no page-specific descriptions, no sitemap.xml that humans can read. The McKenna Center's research is buried.

---

## Inventory: what we have on disk

| File | Contents | Use |
|---|---|---|
| `upbi_structure.md` | Fresh scrape, 88 of 95 pages (2026-05-18) | Page-by-page navigation + content snippets reference |
| `ignite_architecture.md` | Older scrape (2026-04-14) but rich IA tree | Site-map source-of-truth for the redirect plan |
| `upbi_ignite_outerhtml.html` | 239K saved rendered DOM of igniteupbi.org homepage | Visual baseline for the redesign |
| `eightySteps.md` | The 80 steps already extracted as text | RAG ingestion ready |
| `migration_plan.md` + `database_analysis.md` + `schema_airtable.md` | Airtable → Supabase migration scope | Phase 1 reference |
| `security_audit_*.md` × 4 | Header/TLS/auth/rate-limit findings | Baseline to compare new site against |

Plus the WebFetch deep-reads captured today on `/`, `/our-philosophy/`, `/toolkit/`, `/toolkit/navigating-80-activity-steps/`, and `igniteupbi.org/understanding-entrepreneurship/`.
