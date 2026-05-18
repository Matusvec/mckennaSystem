# Site Update Plan — what the new app must do, page by page

**Source:** `SITE-AUDIT.md`, `PROJECT_PLAN.md`, the current Next.js scaffold, `eightySteps.md`, and the 95-page + 60-page IA captures of upbi.org / igniteupbi.org.

This document is the bridge between "what's on the two existing WordPress sites right now" and "what the new Next.js app must ship before we can decommission them."

## TL;DR — five strategic moves

1. **Stop being two sites; become one.** Public marketing + entrepreneur app + coordinator surface live in one Next.js codebase. Redirect both legacy domains.
2. **Re-anchor on the 80 Steps as the navigation spine for entrepreneurs.** The 9 topic categories from igniteupbi.org become a secondary "browse by topic" filter, not the primary IA.
3. **Use Dr. Morris's actual lectures and the existing 17 videos as the AI Guide's grounding corpus.** Phase 3 (Content Digitization) is mostly transcription + chunking, not "go ask Dr. Morris to write a book."
4. **Replace every CMS-edited surface with a structured content model** (Supabase + the existing `/admin/content` editor we already built). No more 60 separate Elementor pages.
5. **Give the program a public outcomes story.** Founder spotlights, before/after metrics, alumni quotes. Both current sites have zero of this. It's the single highest-leverage content addition.

---

## Decisions Mason needs to make before this plan can run

| # | Decision | Why it's blocking | Default if not decided |
|---|----------|-------------------|------------------------|
| D-A | "60 cities" vs "31 cities" — which is the public number, what's the precise definition? | Both numbers appear on live sites today; we need ONE truthful, defensible number on the new site. | Use *"X partner cities across N countries"* with explicit definition: "X = cohorts active in 2026; N = countries with at least one cohort." Verify X and N before launch. |
| D-B | Is the `upbi.org` internal program-management content (bootcamp slides, teaching notes, etc.) *meant* to be public? | Determines whether `/coordinator` is gated by login or open. | Default: gate behind login. The audience is partner-city coordinators, not the open internet. |
| D-C | Domain strategy after cutover — keep `upbi.org`, keep `igniteupbi.org`, or replace both with a single new domain? | Drives the 301 redirect map. | Keep `upbi.org` for the public site (it's the canonical brand). Redirect `igniteupbi.org/*` → `upbi.org/*` per the redirect map below. |
| D-D | Video hosting — GATE-08 (still open) | Determines whether step-detail video embeds use YouTube unlisted (free, less control) or Mux (paid, better embed + analytics + signed URLs). | If kept open at launch: use YouTube unlisted for the 17 existing videos, leave a clean swap-path to Mux later by routing through a `<VideoPlayer src={...}>` component. |
| D-E | Does Dr. Morris's photo + bio exist in a usable form? | The "Named Expert" hero pattern depends on a professional portrait + 2-paragraph bio. | Use the placeholder card we already built until the real assets arrive. Don't ship with a stock photo. |
| D-F | Is "letsgodojo.com" attribution preserved? | Footer credit decision. | Drop on the new site unless Mason has a contractual reason. |
| D-G | Real outcome metrics — what claims can we make truthfully? | "2.3× Y1 revenue growth" is in our roadmap with a TODO; we need a defensible figure or remove the line. | Remove the unverified metric. Add 2–3 alumni quote tiles instead (specific person, specific business, specific outcome). |

---

## Map: old URL → new URL (the 301 redirect plan)

### upbi.org (the coordinator/program-manager site)

Source URL → Destination on new site.

| upbi.org path | New path | Audience | Notes |
|---|---|---|---|
| `/` | `/` (new marketing home) | Public | Rewrite hero, keep philosophy quote |
| `/our-philosophy/` | `/about` (philosophy section anchored) | Public | Lift the verbatim philosophy paragraph |
| `/our-partners/` | `/about#partners` | Public | List of partner cities |
| `/research/` | `/research` | Public | New dedicated route — academic publications + bio |
| `/community-connect/` | `/about#community` | Public | Fold into about |
| `/financing-low-income-ventures/` | `/library/financing` | Authenticated | Move into the entrepreneur library |
| `/tracking-and-database-management/` | *gone* | — | This is the Airtable surface that the new site **replaces** |
| `/managing-your-program/` and all sub-pages | `/coordinator/playbook` and sub-pages | Coordinator (gated) | Coordinator-only knowledge base |
| `/bootcamp-and-special-sessions/` and all sub-pages | `/coordinator/bootcamp` and sub-pages | Coordinator (gated) | Curriculum, weekly slides, teaching notes |
| `/toolkit/` and all sub-pages | `/library/toolkit/...` | Authenticated | Mapped onto step categories |
| `/toolkit/navigating-80-activity-steps/` | `/programs` | Public | The public-facing 80-step browser |
| `/toolkit/using-ai-in-your-business/` | `/library/toolkit/ai` | Authenticated | |
| `/toolkit/michael-h-boyce-awards/` | `/about#boyce-awards` | Public | Recognition callout |
| `/mentoring/` and all sub-pages | `/coordinator/mentoring/...` | Coordinator | Methodology lives in coordinator zone |
| `/student-consulting/` and all sub-pages | `/coordinator/student-consulting/...` | Coordinator | |
| `/upbi-description-{city}` (Baton Rouge, Cleveland, Gainesville, Lafayette, LA, Milwaukee, San Diego) | `/cities/{city}` if content exists, otherwise 410 Gone | Public | These currently 404 on the live site — fix the broken-link debt |

### igniteupbi.org (the entrepreneur library site)

| igniteupbi.org path | New path | Audience | Notes |
|---|---|---|---|
| `/` | `/dashboard` (if logged in) or `/programs` (if not) | Mixed | Replace the current Ignite homepage entirely |
| `/planning-and-strategy/` and sub-pages | `/library/planning/...` | Authenticated | |
| `/operations/` and sub-pages | `/library/operations/...` | Authenticated | |
| `/marketing/` and 10 sub-pages | `/library/marketing/...` | Authenticated | Deepest existing content — migrate text verbatim |
| `/financial-management-and-accounting/` and sub-pages | `/library/financials/...` | Authenticated | |
| `/human-resources/` and sub-pages | `/library/people/...` | Authenticated | |
| `/legal-insurance-and-location-decision/` and sub-pages | `/library/legal/...` | Authenticated | |
| `/technology-in-your-business/` and sub-pages | `/library/technology/...` | Authenticated | |
| `/understanding-entrepreneurship/` | `/library/intro-track` | Authenticated | The 17-video onboarding library |
| `/leadership/` | `/library/leadership` | Authenticated | Stub today; flesh out |
| `/financial-literacy-home-page/` and 10 sub-pages | `/library/financial-literacy/...` | Authenticated | Whole module preserved |
| `/mbv-business-model-for-your-business/` | `/tools/profit-model` | Authenticated | Replace Newton calculator with native React tool |
| `/mbv-for-your-business/` | `/tools/profit-model` | Authenticated | Same destination |
| `/changes-to-your-mbv/` | `/tools/profit-model#changes` | Authenticated | |
| `/module-2/` ("Watch MBV in Action") | `/library/profit-model/walkthrough` | Authenticated | |
| `/login/`, `/register/`, `/account/`, `/password-reset/` | `/login`, `/onboarding`, `/preferences`, *(self-service via Supabase email link)* | All | Ultimate Member retired |
| `/test-log-in/`, `/sample-page/`, `/main-home-page/`, `/thankyou/` | *410 Gone* | — | Editorial cleanup |
| `/wp-content/uploads/2026/03/80-Steps-final-typeset1.pdf` | `/curriculum/80-steps-en.pdf` (mirror in `/public`) | All | Preserve link equity for direct PDF hotlinks |
| Spanish + Swahili PDFs | `/curriculum/80-steps-es.pdf`, `/curriculum/80-steps-sw.pdf` | All | Same |

**Redirect implementation:** Vercel `vercel.json` with explicit 301 entries, or Next.js `redirects()` in `next.config.ts`. Build the table programmatically from this document so it doesn't drift.

---

## Page-by-page updates to the new app (against the current Next.js scaffold)

This walks every page already in the new app and says (a) what to change in light of the audit, and (b) what content to lift from the live sites.

### Public marketing pages

#### `/` — home page

| Current state | Update |
|---|---|
| Hero: *"Eighty steps. One operating system for your business."* | Replace with *"Build a business that lasts."* (lifted from igniteupbi.org — sharper than what I wrote). Subline can keep the "personalized OS" framing. |
| Sub-hero references `[PROFESSOR NAME]` | Replace with **Dr. Michael H. Morris** (verified from upbi.org). |
| Outcome stat *"2.3× average Y1 revenue growth"* with TODO | Either replace with a verified metric Mason confirms, or remove this card. Substitute: an alumni-quote tile if any exist. |
| "Named Expert" section uses portrait placeholder | Keep placeholder until Mason supplies a real portrait. Add the *"poverty is not a characteristic of a person, but rather, their situation"* quote attribution. |
| "How Ignite works" three habits | Tighten to mirror the actual program: (1) Apply to a cohort. (2) Walk the 80 steps with your coordinator. (3) Ask the Financial Guide anything — grounded in Dr. Morris's lectures. |
| Final CTA is "Start your application" | Keep. Add secondary "Bring Ignite to your city" link → coordinator/partner inquiry. |

#### `/about` — about page

| Current state | Update |
|---|---|
| Generic "Why Ignite exists" content I wrote | Replace with verbatim philosophy paragraph from upbi.org `/our-philosophy/`. Specifically the *"for every step we can help an individual take, the individual will take two more steps on their own"* line — that's the actual outcome story. |
| Bio section has `[PROFESSOR NAME]` placeholder | Dr. Michael H. Morris, McKenna Center for Human Development and Global Business, University of Notre Dame. Add phone +1 574-631-9880 and email mmorri24@nd.edu. Wait on photo. |
| McKenna Center section | Keep — accurate. Link to mckennacenter.nd.edu. |
| Four principles cards | Keep — they're good. Tighten copy to be more about "walking with" entrepreneurs (the verbatim philosophy verb) rather than "earned authority." |
| **Missing:** Michael H. Boyce Awards | Add a card linking to recognition / awards. Anchor `/about#boyce-awards`. |
| **Missing:** Partner-city list | Add a section listing the 31 (or 60 — pending D-A) partner cities. Pull the data from upbi.org `/our-partners` and from the `/upbi-description-{city}` pages where they exist. |

#### `/programs` — the 80-step browser

| Current state | Update |
|---|---|
| All 80 steps rendered with stage filter | Keep — this is good. |
| Milestone callout in copy | Verify the 6 milestones (28/33/48/49/58/78) match the published 80 Steps PDF — these came from PROJECT.md / ROADMAP and may not match the document Mason actually uses. |
| **Missing:** "Browse by topic" secondary filter | Add a topic filter overlay using the 9 igniteupbi.org categories (Planning, Operations, Marketing, Financials, HR, Legal, Tech, Entrepreneurship, Leadership). Each step in `lib/data/steps.ts` gets a `topic` field; categorization derived from `eightySteps.md`. |
| **Missing:** PDF download links | Add buttons "Download 80 Steps Guide" in English / Spanish / Swahili pointing to `/curriculum/80-steps-{lang}.pdf` |
| **Missing:** Stage-progress visualization | A horizontal bar showing the 3 stages with step counts, mirroring how the cohort page does it for participant stages |

#### `/apply` — application form

| Current state | Update |
|---|---|
| 4-step animated form | Add a 0th step or top-of-page note: *"Application open to entrepreneurs in our partner cities. See the list at /about#partners. If your city isn't listed, fill in the 'Bring Ignite to my city' form instead."* |
| Submit currently logs to console | Add a real Resend trigger when `RESEND_API_KEY` is set: notify mespino6@nd.edu + the local-city coordinator email. |
| **Missing:** "Bring Ignite to my city" alternate flow | New variant of the apply form for city-program leaders who want to bring UPBI to a new city. Routes to mmorri24@nd.edu. |

#### `/mentors` — mentor network page

| Current state | Update |
|---|---|
| 6 placeholder mentor cards | Keep as scaffold, but the existing mentoring section on upbi.org has real methodology — pull the "Quick Mentor Reference Guide" and "Finding and training mentors" content into a `/mentors/become-a-mentor` deeper page for prospective mentors. |
| Generic "become a mentor" CTA | Make the CTA specific: link to a real form, route to mespino6@nd.edu. |

#### `/contact` — contact page

| Current state | Update |
|---|---|
| Generic contact form + FAQ | Add a "What do you want to talk about?" select with explicit routes: applying → mespino6@nd.edu; partnering / bringing to a new city → mmorri24@nd.edu; press → mckennacenter@nd.edu; mentoring → mespino6@nd.edu. |
| Address placeholder | Use real address: McKenna Center, 4139 Jenkins Nanovic Halls, Notre Dame, IN 46556. (Lifted from igniteupbi.org footer.) |
| Email placeholder `contact@upbi.org` | Replace with the real per-inquiry emails above. |

#### `/workshops` — workshops calendar

| Current state | Update |
|---|---|
| 4 stub workshops | Replace with real workshop data once we have a `workshops` table. Until then, keep placeholders but label them clearly. |
| **Missing:** "Watch past workshops" library link | Many of the bootcamp videos on upbi.org are filmed workshops — surface them here if appropriate. |

#### `/privacy`, `/terms`, `/accessibility`

Keep as-is — they're placeholder-with-disclaimer. Final language waits on Notre Dame Office of General Counsel + IRB review.

#### New public pages to add

| Path | Purpose | Source content |
|---|---|---|
| `/research` | Dr. Morris's academic publications + program research | upbi.org `/research/` |
| `/cities/[slug]` | Per-city landing page — coordinator name, cohort cadence, local stories | upbi.org `/upbi-description-{city}/` template (currently 404'd) |
| `/cities/bring-ignite-to-my-city` | Application form for hosting a new cohort | New |
| `/library` (public preview) | Public peek at the 80-step content (locked content with login wall after first step) | igniteupbi.org content + the 80 Steps PDFs |
| `/tools/profit-model` | Native React rebuild of the Newton Calculator | igniteupbi.org `/mbv-business-model-for-your-business/` |

### Authenticated entrepreneur pages

#### `/dashboard`, `/steps`, `/steps/[number]`, `/progress`, `/cohort`, `/preferences`, `/onboarding`, `/dashboard/help`, `/milestone/[step]`

These all exist and the structure is sound. Updates:

- Every `[PROFESSOR NAME]` token → "Dr. Morris" (replace globally).
- `/steps/[number]` "From [PROFESSOR NAME]'s lecture" card — once transcripts of the 17 videos are produced, render the relevant excerpt. Until then, the placeholder copy is honest.
- `/dashboard/help` urgency selector → add the actual mentor-matching email destination (mespino6@nd.edu).
- `/preferences` language picker → unlock all three options (English, Spanish, Swahili) once Phase 8 i18n lands. The infrastructure is there.

#### New entrepreneur pages to add

| Path | Purpose | Source content |
|---|---|---|
| `/library/intro-track` | The 17 entrepreneurship videos in their 4 categories | igniteupbi.org `/understanding-entrepreneurship/` |
| `/library/financial-literacy/[topic]` | 10-page financial literacy module | igniteupbi.org `/financial-literacy-home-page/` and sub-pages |
| `/library/topics/[category]` | Topic browse view (Planning, Marketing, etc.) | igniteupbi.org sub-pages |
| `/tools/profit-model` | Newton-style profit calculator, native React | igniteupbi.org `/mbv-*/` |

### Coordinator pages (gated, currently we only have `/coordinator`)

The coordinator surface needs substantial new build. The upbi.org sections each become a coordinator route:

| Path | Purpose | Source content |
|---|---|---|
| `/coordinator/playbook` | Program management playbook | upbi.org `/managing-your-program/` |
| `/coordinator/playbook/cities/[slug]` | Per-city program description | upbi.org `/managing-your-program/across-cities/` |
| `/coordinator/playbook/calendar` | Annual calendar | upbi.org `/managing-your-program/annual-calendar-and-starter-kit/` |
| `/coordinator/playbook/budget` | Sample budget + funding options | upbi.org `/managing-your-program/sample-budget-and-funding-options/` |
| `/coordinator/bootcamp/week-[n]` | Week-by-week bootcamp content (8 weeks total) | upbi.org `/bootcamp-and-special-sessions/week-N/...` — slides, handouts, videos, teaching notes per week |
| `/coordinator/mentoring` | Mentor methodology | upbi.org `/mentoring/` |
| `/coordinator/student-consulting` | Student consulting methodology | upbi.org `/student-consulting/` |
| `/coordinator/financing` | Financing low-income ventures | upbi.org `/financing-low-income-ventures/` |
| `/coordinator/templates` | Marketing materials, co-marketing ventures, meeting templates | upbi.org `/managing-your-program/marketing-materials/`, `/co-marketing-ventures/` |

### Admin pages

Existing admin shell is sound. Updates:

- `/admin/eval/rag` — once the 17 videos and 80 Steps PDF are ingested, the seed-query reference set should include real entrepreneur questions sourced from coordinator interviews. Current 5 seed queries are good placeholders.
- `/admin/content` — should be able to edit the new library content (lifted from igniteupbi.org sub-pages) once it's in the DB. The step-content editor we built is reusable.
- **New: `/admin/cities`** — manage the partner-city list. CRUD against a `partner_cities` Supabase table. Adds the missing capability that upbi.org's "Across Cities" template never realized properly.
- **New: `/admin/applications`** — review incoming `/apply` submissions. Approve / reject / waitlist.

---

## Content migration checklist

Tasks for the actual content move. Each item is a discrete unit of work.

### Tier 1 — must-have before public launch

- [ ] **Transcribe the 17 entrepreneurship videos.** Use Whisper or similar. Output: 17 markdown files in `content/intro-track/`. Estimated: ~3 days of someone-watching + cleanup.
- [ ] **Chunk the 80 Steps PDF.** Already exists as `eightySteps.md`. Use the LangChain RecursiveCharacterTextSplitter (or equivalent) into `document_chunks` with `step_number` metadata. Embed with Anthropic-recommended embedding model.
- [ ] **Chunk the 10-page Financial Literacy Module.** Scrape each page text, save as markdown, chunk + embed.
- [ ] **Mirror the 3 PDFs into `/public/curriculum/`.** Preserves link equity for any external sites that hotlink to them.
- [ ] **Real partner-city list.** Source-of-truth: ask Mason or pull from upbi.org. Add to `lib/data/cities.ts` or a Supabase `partner_cities` table.
- [ ] **Replace `[PROFESSOR NAME]` everywhere.** Global find/replace to "Dr. Morris" (or "Dr. Michael H. Morris" on first reference per page).
- [ ] **Replace placeholder contact info everywhere.** Real address, real emails, real phone.
- [ ] **301 redirect map** in `vercel.json` or `next.config.ts`, generated from the tables above.

### Tier 2 — high-value, can ship after launch but soon

- [ ] **Migrate the marketing section** (10 sub-pages — the deepest written content on igniteupbi.org) into step-detail pages for steps that map to the Marketing topic.
- [ ] **Build the Newton Profit Calculator as native React.** Currently links to an Elementor page; replicate the math + UX at `/tools/profit-model`.
- [ ] **Coordinator bootcamp routes.** 8 weeks × 5 sub-pages = 40 routes. These can be a flat content-driven render (one page reads from `content/coordinator/bootcamp/week-N/`).
- [ ] **Mentor methodology.** 5 pages migrated under `/coordinator/mentoring`.
- [ ] **Student consulting methodology.** 5 pages migrated under `/coordinator/student-consulting`.

### Tier 3 — nice-to-have, can keep for v2

- [ ] **Per-city landing pages.** 7+ partner cities. Each gets `/cities/[slug]` with cohort info, local coordinator, alumni stories.
- [ ] **Research publications page.** Static list of Dr. Morris's papers with abstracts.
- [ ] **Alumni spotlights.** New asset — needs interviews + photos. 3 to start.

---

## Decisions implicit in the audit that affect the existing scaffold

These are concrete things I'd change in the code I've already written based on the audit.

1. **`app/page.tsx` hero text** — swap *"Eighty steps. One operating system for your business."* for *"Build a business that lasts."* with the sub-hero contextualizing it.
2. **`lib/data/steps.ts`** — add a `topic` field per step so the topic-browse filter works. Categorization seeded from `eightySteps.md` cross-referenced with the 9 igniteupbi.org topics.
3. **Add a `lib/data/cities.ts`** with the partner-city list (or a Supabase table — table is better long-term).
4. **`app/(authenticated)/dashboard/page.tsx`** — the "Continue with Step 28" placeholder should respect the entrepreneur's actual current step once the data layer is wired. Stage label needs cleanup ("Launch stage" not "Launch").
5. **`/about` page** — restructure to lead with the *philosophy paragraph* rather than the synthetic "Why Ignite exists" intro I wrote.
6. **`components/layout/site-footer.tsx`** — add the real McKenna Center address. The current footer attribution is fine.
7. **`app/api/guide/route.ts`** — once transcripts and the 80 Steps PDF are ingested, the mock response becomes a real Anthropic call with citations. Placeholder behavior is already correct.

---

## Risk register

| Risk | Impact | Mitigation |
|---|---|---|
| Mason has no high-resolution photo of Dr. Morris | Medium | Use placeholder card. Don't launch hero with stock photo. |
| The 17 videos are unlicensed for re-hosting | High — they're the core curriculum | Confirm rights with Dr. Morris before any move off Google Drive |
| "60 cities worldwide" is overstated | Medium — credibility risk | Resolve D-A before marketing copy is final |
| Bootcamp slides have copyrighted images from third parties | Medium — when we mirror them | Audit + replace before public surface |
| Coordinator email volume increases when we expose the apply form | Low | Add rate limiting + spam filter on apply submission |
| Ultimate Member users have to re-register on new Supabase Auth | Low — small user base today | Email migration: send each existing user a magic link to re-authenticate, deprecate old auth after grace period |
| WordPress sitemap.xml / Google indexed URLs go 404 | High for SEO | Comprehensive 301 redirect map per table above, plus `sitemap.xml` regeneration on launch |
| Spanish + Swahili translations atrophy if maintained in two places | Medium | Single source of truth: i18n strings in the new app from day one |

---

## Sequencing — how this folds into the GSD phase plan

The audit doesn't add new phases; it sharpens what the existing phases must deliver.

| Phase | What the audit changes |
|---|---|
| **Phase 0** (open) | Add D-A through D-G to the gate list. They're decisions Mason needs to make. |
| **Phase 1** (Data Foundation) | Add `partner_cities`, `cohort_workshops`, `library_content` tables to the migration plan. Plus the application submission table referenced in `/apply`. |
| **Phase 3** (Content Digitization) | **Scope just shrank.** The 17 videos exist; transcribe + embed. The 80 Steps PDF + Financial Literacy Module + the 10-page Marketing section give us the chunk corpus. We don't need Dr. Morris to write new material. |
| **Phase 4** (Entrepreneur OS) | The current `(authenticated)` route group needs the `/library/*` family added. Newton profit calculator rebuild lives here. |
| **Phase 7** (Mentor matching) | Inputs: the upbi.org `/mentoring/` methodology, which is already documented — replicate, don't reinvent. |
| **Phase 8** (Public site) | Most of the content lift is here — philosophy paragraph, partner-city list, research page, cities pages, redirect map. i18n unlocks the Spanish + Swahili UI. |
| **Phase 10** (Launch) | Add: 301 redirect cutover, sitemap regeneration, WordPress decommission, DNS swap. |

---

## How to use this document

1. Mason reviews D-A through D-G and answers each. Update SITE-AUDIT.md / this file with the decisions.
2. Schedule a 30-minute pass with Dr. Morris to confirm: photo + bio assets, video re-hosting rights, "60 cities" definition, real outcome metrics he's comfortable making public, what alumni quotes are usable.
3. Update `app/page.tsx`, `app/about/page.tsx`, and the placeholder tokens (`[PROFESSOR NAME]` etc.) based on items 1–2.
4. Build the redirect table from the URL maps above and ship it as part of Phase 8.
5. Add the Tier 1 content migration tasks to the Phase 3 + Phase 8 plans.
