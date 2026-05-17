# Project Research Summary

**Project:** UPBI Ignite — Operating System Rebuild
**Domain:** Entrepreneur incubator platform (curriculum OS + AI coach + coordinator CRM + public site)
**Researched:** 2026-05-17
**Confidence:** HIGH — all four research files based on verified sources; stack versions confirmed against npm registry and Anthropic official docs

---

## Load-Bearing Findings (Phase-Ordering Blockers)

These 7 findings directly change phase ordering, block phase start, or require actions before Track A begins. The roadmapper must address each one explicitly.

### 1. FERPA/DPA must happen in Week 1, not at launch

Anthropic's API is not FERPA-compliant by default. There is no automatic sub-processor agreement. Before any entrepreneur PII enters a prompt payload — even in development — a Data Processing Addendum (DPA) and Zero Data Retention agreement must be signed with Anthropic. ND compliance will also require DPAs with OpenAI (embeddings), Twilio, Resend, and PostHog. This is a Track A Week 1 deliverable, not a Track J item. If this slips, it becomes a hard production blocker.

**Action:** Add "initiate Anthropic DPA" as Track A Day 1 task. Add DPA inventory (all 5 vendors) as Track A deliverable.

### 2. IVFFlat index in migration 7 must be changed to HNSW before Track A applies migrations

`20260415120007_ai_layer.sql` creates an IVFFlat index at migration time with `lists = 100`. IVFFlat requires data to exist at index-build time — on an empty table, k-means clustering produces a vestigial index that silently returns zero results from vector queries even when matching content exists. The symptom (chatbot responds fluently but never cites a step) will be invisible without active monitoring. For a corpus of ~200–400 chunks, HNSW is the correct index type: it self-adjusts as rows are inserted and requires no rebuild.

**Action:** Before applying migrations, edit migration 7 to remove the IVFFlat `CREATE INDEX` statement. Replace with HNSW: `CREATE INDEX ON document_chunks USING hnsw (embedding vector_cosine_ops) WITH (m = 16, ef_construction = 200)`. Add a health-check assertion that `count(*) WHERE embedding IS NOT NULL > 0` before enabling the chatbot.

### 3. RLS subquery anti-pattern in migration 10 will cause coordinator queries to be slow

Child-table RLS policies in `20260415120010_rls_policies.sql` use correlated subqueries: `participant_id IN (SELECT id FROM participants WHERE city_id = my_city_id())`. This executes per-row. A coordinator loading a city with 200 participants x 80 deliverables triggers 16,000 subquery evaluations. Supabase Performance Advisor explicitly flags this pattern (lint `auth_rls_initplan`, rule 0003).

**Action:** Before applying migrations, change all child-table RLS policies from `IN (SELECT ...)` to `= ANY(ARRAY(SELECT ...))`. The `ARRAY(...)` subquery is treated as a constant by the planner and executed once. Run `EXPLAIN ANALYZE` on the 5 most common coordinator queries before Track B ships.

### 4. White-label / multi-tenancy decision is schema-gating

The open question "UPBI Ignite only, or template for other McKenna Center programs?" must be resolved before Track A applies migrations. Adding `tenant_id` retroactively to 12+ tables after data is loaded costs 4–8 weeks of engineering. Adding it as a no-op column now (nullable, `DEFAULT 1`) costs nothing. The decision must happen at the first stakeholder meeting.

**Action:** Frame as Week 1 schema-gating question. If the answer is "possibly," add `tenant_id bigint references tenants(id) DEFAULT 1` to `participants`, `program_classes`, `cities`, and `deliverable_steps` before Track A migrations run.

### 5. Haiku 3.5 is retired — all references must be updated to Haiku 4.5

`claude-haiku-3-5-*` was retired 2026-02-19. PROJECT_PLAN.md and PROJECT.md both specify "Haiku 3.5" for extraction and summarization. The correct model is `claude-haiku-4-5-20251001` (pinned) or alias `claude-haiku-4-5`.

**Action:** In roadmap and code, use `claude-haiku-4-5` everywhere. Update PROJECT_PLAN.md and PROJECT.md references. Treat as a hard dependency for Track E.

### 6. Prompt cache TTL dropped to 5 minutes (March 2026) — cost estimates in PROJECT_PLAN.md are 3–5x understated

The default Anthropic prompt cache TTL changed from 1 hour to 5 minutes in March 2026, unannounced. For this audience (entrepreneurs who open the chatbot once or twice a week), the cache will almost never be warm under the default TTL. The 1-hour TTL is available as an opt-in (`"ttl": "1h"`) at 2x write cost — worth it for the static system prompt block.

**Action:** Use two-tier caching: `"ttl": "1h"` on the static system prompt block (persona + guardrails + curriculum index), default 5-min TTL on the dynamic participant context block. Use Batch API (50% cost) for weekly digests and async summarization. Add `cache_read_input_tokens` vs `cache_creation_input_tokens` ratio to the `/admin/eval` dashboard. Alert if cache hit rate drops below 20%.

### 7. Seven FERPA compliance features belong in Track A/D, not Track J

Notre Dame compliance review will require all 7 of these before clearing production: (1) immutable audit log for PII access, (2) "export my data" (DSAR), (3) "delete my data" with 30-day grace + cascade, (4) data residency documentation with DPA inventory for all 5 vendors, (5) AI data handling consent checkbox at onboarding, (6) role-based access logs for coordinator access events, (7) 30-minute session inactivity timeout. Treating these as Track J means the product will be blocked from production regardless of whether the rest of the code is done.

**Action:** Add FERPA features 1, 2, 3, 4, 6 as Track A schema deliverables. Add features 5 and 7 as Track D deliverables. Track J becomes "verify compliance features are working," not "build them."

---

## Executive Summary

This is a multi-audience SaaS platform — entrepreneur operating system, coordinator CRM, and public marketing site — built as a single Next.js application backed by Supabase. The research confirms the architectural direction in PROJECT_PLAN.md is sound, but identifies several concrete plan-breaking issues that must be addressed before the first migration is applied.

The recommended approach is: resolve the 6 pre-Track A actions (schema fixes, DPA initiation, white-label decision, Haiku version correction, professor's review slot, stakeholder meeting), then execute Tracks A–J in the documented sequence with the missing FERPA features moved from J into A and D. The critical path remains A → C → E: the chatbot cannot be useful without RAG corpus, which requires the professor's workbook content (now confirmed as available per PROJECT.md — Word/PDF files exist). The 15-week summer timeline is achievable if the pre-Track A actions complete in Week 1 and Track C does not slip.

The primary risks are compliance (FERPA/DPA blocking production regardless of code quality), cost surprise (AI budget 3–5x underestimated due to TTL change), and silent RAG failure (IVFFlat index on empty table). All three are preventable with the specific actions documented above. Secondary risks are coordinator buy-in during the parallel run and the chatbot's tendency to blend parametric financial knowledge with the professor's curriculum — the eval suite must include citation-required tests and contrasting cases where the professor's framing differs from mainstream financial advice.

---

## Canonical Stack

All versions verified against npm registry and Anthropic official docs on 2026-05-17.

| Layer | Technology | Version | Notes |
|-------|-----------|---------|-------|
| Framework | Next.js | 16.2.6 | Was 15 in plan; 16 is now stable. App Router patterns identical. Breaking change: async params enforced, middleware file is `proxy.ts` in v16. |
| Language | TypeScript | 5.x (bundled) | `strict: true`, `target: "ES2022"` |
| UI runtime | React | 19.2 | Peer dep of Next.js 16. Server Components for data-heavy pages; Client Components for interactivity only. |
| Styling | Tailwind CSS | 4.3.0 | CSS-first config (no `tailwind.config.js`). Required by shadcn v4+. |
| Components | shadcn/ui | 4.7.0 | OKLCH color tokens + `@theme inline`. Use `npx shadcn@4.7.0 init`. |
| Animation | `motion` | 12.38.0 | Package is `motion`, NOT `framer-motion`. Library was rebranded. `framer-motion` still resolves as alias but is not canonical. |
| Database | Supabase Postgres + pgvector | Managed | 11 migration files checked in. pgvector index must be HNSW, not IVFFlat (see Finding 2). |
| Supabase client | `@supabase/supabase-js` | 2.105.4 | |
| Supabase SSR | `@supabase/ssr` | 0.10.3 | `createServerClient` in middleware/RSC; `createBrowserClient` in client components. Always use `getUser()` not `getSession()` for server-side auth. |
| AI chat | `@anthropic-ai/sdk` | 0.96.0 | `client.messages.stream()` for chat. Node.js runtime only — not Edge. |
| AI chat model | `claude-sonnet-4-6` | — | Pinned snapshot, dateless format. |
| AI extraction/summarization | `claude-haiku-4-5` | — | Alias for `claude-haiku-4-5-20251001`. Haiku 3.5 is RETIRED as of 2026-02-19. |
| Embeddings | OpenAI `text-embedding-3-small` | via `openai@6.38.0` | 1536d, matches `vector(1536)` in migration. $0.02/MTok. Corpus too small for Voyage premium. |
| Transcription | OpenAI Whisper (`whisper-1`) | via `openai@6.38.0` | Anthropic has no transcription API. Escalate to `gpt-4o-transcribe` only if audio quality is poor. |
| Forms | `react-hook-form` + `zod` | 7.76.0 / 4.4.3 | `@hookform/resolvers@5.2.2` for `zodResolver`. Zod schemas shared client/server. |
| i18n | `next-intl` | 4.12.0 | v4 targets Next.js 16. Middleware file is `proxy.ts` not `middleware.ts` in v16. |
| Email | `resend` + `react-email` | 6.12.3 / 6.1.4 | Configure Supabase SMTP to route magic links through Resend. |
| SMS | `twilio` | 6.0.2 | Validate HMAC before processing. Budget $50–100/month for 500 international participants (not $5–10 as estimated). |
| Analytics | `posthog-js` | 1.373.5 | Set `maskAllInputs: true` in session recording config. Add to DPA inventory. |
| Video | `react-player` | 2.x | Wraps YouTube/Mux behind same API. YouTube unlisted initially if videos already there. One-line switch to Mux. |
| Deployment | Vercel | — | Node.js 22.x LTS (`engines.node >= 22.0.0`). Supabase preview branches per PR. |

**What NOT to use:** `framer-motion` npm package (use `motion`), `claude-haiku-3-5-*` (retired), Typeform/Tally (own the forms), dark mode, leaderboards, monorepo/Turborepo, `supabase.auth.getSession()` for server-side auth (use `getUser()`), Voyage embeddings (corpus too small), bidirectional Airtable sync.

---

## Features the Existing Plan is Missing

### Priority 1 — FERPA blockers (must be in Track A/D, not Track J)

| Feature | Track | Complexity |
|---------|-------|-----------|
| Immutable audit log (PII access: user_id, action, resource, IP, timestamp; 7-year retention; SECURITY DEFINER insert-only policy) | A | M |
| "Export my data" (DSAR) — ZIP of all participant-owned tables via Supabase Edge Function, emailed via Resend | A | M |
| "Delete my data" — soft delete + 30-day grace + cascade including AI interaction logs | A | L |
| Data residency documentation + DPA inventory (Anthropic, OpenAI, Twilio, Resend, PostHog) | A | S |
| Role-based access logs (coordinator access events logged in audit table, not just RLS-enforced) | A | S |
| AI data handling consent checkbox at onboarding (explicit opt-in, not buried in ToS) | D | S |
| Session inactivity timeout (30 min idle → session invalidation + "session expired" redirect) | A/D | S |

### Priority 2 — Drive adoption (missing from track task lists, high product value)

| Feature | Track | Complexity |
|---------|-------|-----------|
| "Today's Focus" widget — single next step with a verb, not "next 3–5 steps" | D | M |
| "Ask about this step" prompt suggestions — 3 pre-written questions on each step detail page that deep-link directly to chat | D/E | S |
| Conversation history sidebar (cross-session navigation — plan scopes to single-session message history only) | E | S |
| Mobile-first chat composer — bottom-pinned, thumb-accessible input (audience is mobile-heavy) | E | S |
| Coordinator quick-add participant — new intake in under 2 minutes during a call | B | S |
| Coordinator follow-up reminder queue — schedule a follow-up, auto-surfaces on dashboard | B | M |
| Coordinator session notes with Haiku extraction — exists in PROJECT_PLAN.md §4 AI table but is NOT in any Track B or F task list | B | M |
| Password reset flow / magic link failure fallback | A | S |
| Email notification preferences (opt-out by email type without leaving the app) | D | S |

### Priority 3 — Differentiators

| Feature | Track | Complexity |
|---------|-------|-----------|
| AI response citations with step links (grounds responses, drives curriculum engagement) | E | M |
| Conversation feedback — thumbs up/down per AI message, feeds eval dashboard | E | S |
| Milestone certificate PDF download (shareable for WMBE and funding applications) | D | M |
| In-app notification bell | D | M |
| Coordinator saved views / filters ("show all South Bend participants inactive 90+ days") | B | M |
| Bulk coordinator action — send nudge to selected inactive participants in one click | B | M |
| Public outcome metrics dashboard ("400+ entrepreneurs, 2.3x average revenue growth at Y1") | H | M |
| Language preference stored in user profile, not just a cookie | H | S |

### Defer post-launch

- Cohort peer chat (social moderation overhead; ND compliance IRB review likely required)
- Cohort activity feed narrative (anonymization review required)
- US inactivity SMS (build after Track I is proven internationally)
- Consultant assignment history view
- Curriculum content version history

---

## Architecture Summary

Single Next.js 16 application (no monorepo) deployed to Vercel. Route groups provide surface isolation within the `[lang]` dynamic segment: `(public)`, `(dashboard)`, `(staff)`, `(forms)`. All four surfaces share one Supabase project — RLS is the boundary.

AI request flow must use Node.js runtime, not Edge. Anthropic SDK uses Node.js streams; tool-use loop calls back into Supabase; SDK + Supabase client combined exceed Edge's 1MB bundle limit.

Critical path: A → C → E. Parallel workstreams: Track B (needs Track A schema + auth only), Track H (can start design week 3), Track G (needs Track B coordinator inbox).

Airtable parallel run: one-way nightly push (Airtable → Supabase). Supabase is primary from day one. No bidirectional sync. Freeze Airtable at cutover.

Conversation memory: last 20 messages of current conversation sent to Anthropic. Last 3 `conversation_summaries` (200 words each) for cross-session memory. Always inject fresh Supabase ground-truth metrics separately from summaries — never trust summarized numbers as ground truth.

Google Sheets for consultants: iframe embed in `(staff)/consultant/sheets/page.tsx`. Add `frame-src 'self' https://docs.google.com https://sheets.google.com` to CSP in `next.config.ts`. No OAuth integration.

---

## Critical Pitfalls (Top 5)

**1. IVFFlat index on empty table → silent RAG failure for weeks**
Migration 7 creates the index before data exists. HNSW is the replacement. Fix before Track A migrations run. Add health-check endpoint. (PITFALLS.md C-1)

**2. Anthropic DPA absent → production blocked by ND compliance regardless of code quality**
Not a launch checklist item — takes weeks to process. Initiate in Week 1. Use participant_id (bigint) not name/email in API payloads regardless. (PITFALLS.md C-5)

**3. RLS correlated subqueries → coordinator dashboard 3–8 second load times**
`IN (SELECT ...)` on child tables executes per-row. Fix to `= ANY(ARRAY(...))` before Track A migrations run. Run EXPLAIN ANALYZE before Track B ships. (PITFALLS.md C-3)

**4. Conversation summary drift → chatbot "remembers things wrong" after ~8 sessions**
Inject Supabase ground-truth data separately from summaries. Cap summaries to 3 sessions back, expire at 90 days. Never use summary numbers as a substitute for a DB query. (PITFALLS.md H-4)

**5. Prompt cache TTL 5 minutes → cost estimates 3–5x too low**
Use `"ttl": "1h"` on static system prompt block. Track cache hit rate in eval dashboard. Use Batch API for async jobs. (PITFALLS.md C-2)

**Additional pitfalls:**
- Wrong Airtable base for migration — verify base ID `apptv5NI2vDYRFBcH` in the Airtable UI before running ETL (PITFALLS.md C-6)
- White-label schema retrofit costs 4–8 weeks if decided after Track A — resolve before migrations run (PITFALLS.md M-7)
- Animated forms jank on cheap Android devices — test on real hardware in Track H, not Track J (PITFALLS.md H-5)
- Tool-use loop has no iteration ceiling — add `MAX_TOOL_ITERATIONS = 10`; all tool handlers return structured errors, never throw (PITFALLS.md M-5)
- PostHog captures PII in session recordings by default — `maskAllInputs: true` from day one; add to DPA inventory (PITFALLS.md L-3)
- Cohort median demotivates 50% below it — show only to above-median participants; add hide toggle; test with 5 real entrepreneurs before deploying (PITFALLS.md M-8)

---

## Implications for Roadmap

### Pre-Track A Actions (complete before any migrations run)

1. Initiate Anthropic DPA + Zero Data Retention agreement — contact enterprise sales in Week 1.
2. Resolve white-label question — bring to first stakeholder meeting as schema-gating decision.
3. Edit migration 7 — replace IVFFlat index with HNSW, or defer index creation to post-population script.
4. Edit migration 10 — change child-table RLS policies from `IN (SELECT ...)` to `= ANY(ARRAY(...))`.
5. Update all "Haiku 3.5" references in PROJECT_PLAN.md, PROJECT.md, and any code to `claude-haiku-4-5`.
6. Book professor's 4-hour content review slot — on the calendar for weeks 5–6 before starting Track C.

### Suggested Phase Structure

The 10-track (A–J) structure from PROJECT_PLAN.md is correct. Apply these internal sequence constraints.

**Track A — Data Foundation + Compliance Foundation (weeks 1–4)**
FERPA features belong here as schema-level deliverables. Track A is not complete until: schema applied with HNSW + RLS fixes, ETL complete with row-count parity validation, Anthropic DPA in process, DPA inventory documented for all 5 vendors, FERPA schema deliverables in migrations.
Research needed: No.

**Track B — Coordinator Tools (weeks 3–6)**
Start consultant onboarding outreach here (not Track G — it's non-engineering work requiring 3–4 weeks). Add to task list: quick-add participant, follow-up reminder queue, saved views/filters, bulk nudge, coordinator session notes with Haiku extraction.
Research needed: No.

**Track C — Content Digitization (weeks 3–7)**
Professor's workbook files exist. Build retrieval verification tool in week 4 as an admin page. Use HNSW index creation as a post-population script. Structural chunking (one chunk per step) beats sliding window at this corpus size.
Research needed: No.

**Track D — Entrepreneur OS (weeks 5–9)**
Add to task list: "Today's Focus" widget, "Ask about this step" deep-links, AI consent checkbox at onboarding (FERPA), in-app notification bell, email notification preferences, certificate PDF download, personal step notes spec.
Research needed: Possibly for PDF certificate generation approach.

**Track E — Financial Guide v0 (weeks 7–11)**
Cannot start until Track C RAG corpus is populated. Model corrections: `claude-sonnet-4-6` (chat), `claude-haiku-4-5` (extraction/summarization). Add to task list: conversation history sidebar (cross-session), "Ask about this step" prompt suggestions, AI response citations, conversation feedback UI, mobile chat composer spec. Hard iteration ceiling on tool-use loop (10 max). Two-tier prompt caching with `"ttl": "1h"` on static block.
Research needed: Yes — tool-use loop design has enough implementation edge cases to warrant a pre-implementation research pass.

**Track F — Conversational Data Capture (weeks 9–11)**
No major additions. Consider expanding inactivity check-ins to opt-in US entrepreneurs.
Research needed: No.

**Track G — Mentor Matching + Cohort Layer (weeks 9–12)**
Track G v1 scope: coordinator-assigns model only. Algorithmic matching deferred to v2 (requires skill data that won't exist if consultant onboarding didn't start in Track B).
Research needed: No for coordinator-assigns MVP.

**Track H — Public Site + Forms (weeks 10–14)**
Design work starts week 3. Add to task list: 404 page, skip-to-content link (build from start, not Track J), public outcome metrics page, language preference in user profile. Animated form performance: test on real Android hardware in Track H. Pull full sitemap + GSC indexed URL list before 301 redirect map.
Research needed: No.

**Track I — SMS for International Cohorts (weeks 12–15)**
Recalculate budget: Brazil $0.05/message (not $0.01). At 500 international participants: $50–100/month minimum. Consider WhatsApp Business API for Haiti. Pull Twilio pricing CSV before budgeting.
Research needed: No for implementation. Pricing lookup needed before budgeting.

**Track J — Polish + Launch (weeks 14–15)**
Verification-of-compliance, not build-compliance. FERPA features built in Tracks A and D. Primary work: Lighthouse + real Android device testing, WCAG AA audit, coordinator training docs, PostHog masking audit.
Research needed: No.

### Phase Ordering Rationale

- Track A before everything: schema must exist before any surface can be built; migration fixes are cheaper before data exists.
- Track B before Track D: coordinators are the trust anchor.
- Track C before Track E: chatbot without RAG corpus is hollow parametric knowledge.
- FERPA features in Tracks A and D (not J): ND compliance review takes 4–8 weeks; must be initiated by week 4.
- Consultant outreach in Track B (not G): non-engineering data collection must run concurrently with code development.

### Research Flags

Needs research before implementation:
- **Track E (Financial Guide):** Tool-use loop design (iteration ceiling, error propagation, streaming + tool use in one route handler invocation, fire-and-forget Haiku extraction).
- **Track D (certificate PDF):** PDF generation approach (server-side React PDF library vs canvas-based Edge Function).

Standard patterns (skip research):
- Track A, B, C, F, H, J: well-documented patterns.
- Track I: standard Twilio implementation; pricing lookup only.

---

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack versions | HIGH | All verified against npm registry and Anthropic official docs 2026-05-17 |
| Anthropic model IDs | HIGH | Verified at platform.claude.com/docs/en/about-claude/models/overview |
| Prompt cache TTL change | HIGH | Multiple independent sources confirm |
| FERPA compliance requirements | HIGH | ND FERPA docs + Anthropic Privacy Center + DSAR guidance |
| RLS performance fix | HIGH | Supabase official docs + Performance Advisor lint rule 0003 |
| IVFFlat empty-table failure | HIGH | pgvector GitHub Issue #263 confirmed bug |
| Feature gap analysis | HIGH | Gap analysis against Khanmigo, Bonterra Apricot, YC Startup School, Disco |
| Architecture (route groups, AI flow) | HIGH | Based on 11 existing migration files + Next.js 16 App Router patterns |
| pgvector version on Supabase | MEDIUM | Verify Supabase's current pgvector version before finalizing HNSW index choice |
| Video hosting | MEDIUM | Conditioned on whether professor's videos are already on YouTube (Open Question 2) |
| SMS international costs | MEDIUM | Brazil $0.05 confirmed; Haiti requires direct lookup |
| White-label retrofit cost (4–8 weeks) | MEDIUM | Community consensus |

**Overall confidence:** HIGH

### Gaps to Address During Planning

- **Professor's video hosting location** (Open Question 2): determines YouTube unlisted vs Mux for Tracks C and D. Resolve in week 1 stakeholder meeting.
- **AI budget ceiling** (Open Question 5): recalculate estimates using actual 5-minute TTL default behavior.
- **ND compliance review timeline** (Open Question 7): initiate DPA process in Week 1 to create buffer for 4–8 week review.
- **White-label scope** (Open Question 11): must be resolved before Track A migrations run.
- **Cohort peer chat compliance**: get ND compliance guidance on IRB requirements before building Track G peer message board.

---

## Sources

### Primary (HIGH confidence)
- Anthropic official docs (platform.claude.com) — model IDs, prompt caching TTL, ZDR policy
- npm registry — all package versions verified 2026-05-17
- pgvector GitHub Issue #263 — IVFFlat empty-table failure confirmed
- Supabase official docs + Performance Advisor lint 0003 — RLS subquery anti-pattern
- `supabase/migrations/` (11 files, ~1625 lines) — authoritative schema design
- PROJECT_PLAN.md, migration_plan.md, database_analysis.md, .planning/PROJECT.md — project context
- ND FERPA documentation (dulac.nd.edu) — compliance requirements

### Secondary (MEDIUM confidence)
- DEV Community: "Anthropic Silently Dropped Prompt Cache TTL from 1 Hour to 5 Minutes"
- Supabase RLS Best Practices (makerkit.dev)
- Khanmigo, Bonterra Apricot, YC Startup School, Disco — feature gap analysis comparables
- Twilio Brazil SMS Pricing CSV — $0.05/message confirmed
- next-intl v4 release post — Next.js 16 compatibility confirmed
- DEV Community — HNSW vs IVFFlat for small corpora

### Tertiary (MEDIUM-LOW confidence)
- White-label SaaS retrofit cost (4–8 weeks) — community consensus, not empirically measured for this schema
- Cohort psychology / impostor syndrome (Kajabi study) — directional
- Video hosting cost comparison — conditioned on unresolved open question about video location
- Haiti/Uganda SMS carrier pricing — requires direct Twilio pricing CSV lookup

---
*Research completed: 2026-05-17*
*Ready for roadmap: yes*
