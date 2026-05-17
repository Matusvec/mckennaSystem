# UPBI Ignite — Operating System Rebuild

## What This Is

One integrated Next.js + Supabase application for the **UPBI Ignite** entrepreneur incubator at Notre Dame's McKenna Center — replacing the current WordPress site, Airtable database, Google Sheets consultant tooling, and Google Forms with a single product where the 80 Steps curriculum is the spine, an AI Financial Guide grounded in the professor's lectures personalizes the journey, and every interaction (entrepreneur, coordinator, consultant) lives in one well-designed surface instead of being scattered across five tools.

Three audiences, one system: **entrepreneurs** get a personalized operating system instead of a static resource library; **coordinators** get an SBDC-style entry screen instead of cold-calling for metrics; **consultants** keep the Google Sheets they already use but access them from inside the new app instead of as a separate workflow. The product wins by being so much better than what's there now that staff *choose* to switch — not because the old sites get torn down.

## Core Value

**The 80 Steps stop being a document people occasionally read and become a daily-use operating system that knows where each entrepreneur is.** Everything else (AI, forms, dashboards, design) exists to remove excuses to not follow the steps.

## Requirements

### Validated

<!-- Pre-existing artifacts and work that materially exists. Treat as locked. -->

- ✓ **Supabase schema designed** — 11 SQL migration files (~1625 lines) in `supabase/migrations/` cover extensions, enums, lookups, participants/progress, consultants, partners, AI layer, engagement, auth/profiles, RLS policies, and views. *Note: not yet applied to a Supabase project — but the design is checked-in code.* — existing
- ✓ **Airtable → Supabase migration plan documented** — `migration_plan.md` is treated as the authoritative spec for Track A. — existing
- ✓ **Current-state analysis** — `database_analysis.md` documents every structural problem (no FK between intake/progress, 80 steps as columns, time-series spread across 15 columns, PII via over-scoped token, 1515 Delegates vs 2066 Deliverables mismatch). — existing
- ✓ **80 Steps curriculum text captured** — `eightySteps.md` has all 80 step titles across 3 stages × 6 activity types. — existing
- ✓ **Professor's expanded workbook content in hand** — Word/PDF/Docs exist. Track C content blocker is resolved at the source-files level; chunking + RAG ingestion still to do. — existing
- ✓ **Current igniteupbi.org architecture mapped** — `ignite_architecture.md` documents the WordPress + Astra/Elementor site for the eventual 301 redirect plan. — existing
- ✓ **Master plan documented** — `PROJECT_PLAN.md` v1 covers vision, 5 pillars, tech architecture, IA, 10 implementation tracks (A–J), design system specifications, content strategy, metrics, risk register, and 12 open questions. — existing
- ✓ **Domain research completed** — `PROJECT_PLAN.md` Appendix A documents research on entrepreneur support programs (YC, SCORE, Endeavor, Brookings, Kauffman, Aspen, SBDC, Mastercard Strive, BDC), AI tutoring (Khanmigo, Duolingo Max, Ramp, Mercury, Pilot, Shopify Sidekick), and modern web design ("Earned Authority" synthesis). — existing
- ✓ **Codebase architecture mapped (this repo)** — `.planning/codebase/ARCHITECTURE.md` and `STRUCTURE.md` document the current workspace state. — existing

### Active

<!-- v1 scope: full Tracks A–J from PROJECT_PLAN.md PLUS the expansion below. -->

**Track A — Data Foundation**
- [ ] Spin up Supabase project (production + preview) and apply the 11 existing migration files
- [ ] Add the AI-layer additions to the schema: `conversation_summaries`, `document_chunks` (pgvector), `step_progress_events`, `workshop_signups`, `mentor_requests` *(verify what's already in migration files; supplement where missing)*
- [ ] Pre-migration cleanup in Airtable (enum dupes, program class normalization, the "alejandro" status, etc. per `migration_plan.md` §2)
- [ ] Two-pass ETL: export Airtable → transform → load. Match Delegates ↔ Deliverables on email + name + cohort
- [ ] Validation: row-count parity, spot checks, Supabase Airtable-FDW comparison
- [ ] Set up Supabase Auth + RLS policies; invite first 3 coordinators as test users

**Track B — Coordinator Tools (SBDC pattern)**
- [ ] Coordinator login with city-scoped participant list (RLS-driven)
- [ ] Participant detail view: profile, journey, recent metrics
- [ ] "Log update during call" screen — large touch-friendly inputs for monthly sales / profit / employees / step status; autosaves; <60s to fill
- [ ] Step status changes (Before/During/After) without entrepreneur involvement
- [ ] Free-text note logging on participant records
- [ ] **Embed/link consultants' Google Sheets** from inside the coordinator/consultant surface — they keep working in Sheets, but they reach Sheets through our app, not through bookmarks
- [ ] Train coordinators on the new flow; run parallel with Airtable for 2 weeks

**Track C — Content Digitization**
- [ ] Get the professor's workbook content into structured form (one doc per step: explanation, examples, worksheet template, pitfalls, success criteria)
- [ ] Get lecture video files (or YouTube links); transcribe via Whisper or Anthropic
- [ ] Tag each chunk to the relevant step(s)
- [ ] Embed into pgvector with metadata (step_number, category, stage, content_type)
- [ ] Build a manual review tool so the team can verify retrieval quality for representative queries

**Track D — Entrepreneur Operating System (the dashboard)**
- [ ] Entrepreneur login + conversational onboarding (collect minimum profile, no long form)
- [ ] Dashboard home: current step, next 3–5 steps, recent activity, cohort progress sliver, chat shortcut
- [ ] Journey view: all 80 steps filtered to current stage, status indicators
- [ ] Step detail page: professor's content + video + worksheet + log button + personal notes
- [ ] Profile page: editable business info
- [ ] Cohort page: anonymized peer progress (median, never leaderboard)
- [ ] Milestone celebration: completing key steps (28, 33, 48, 49, 58, 78) triggers acknowledgment screens, certificates, coordinator notifications
- [ ] White-glove migration of first 20 active entrepreneurs

**Track E — Financial Guide v0 (the AI chatbot)**
- [ ] Chat UI in dashboard: streaming, message history, attachment support
- [ ] System prompt: persona + hard guardrails (no tax/legal/investment advice, no impersonation, welfare escalation) + participant context injection
- [ ] Tools: `get_participant_context`, `update_participant_data`, `search_curriculum`, `escalate_to_human`
- [ ] RAG retrieval: pgvector hybrid search (semantic + step category filter)
- [ ] Dual-pass extraction: Sonnet 4.6 for chat, Haiku 3.5 + tool use for structured data
- [ ] Confirmation flow: AI confirms extracted data before writing
- [ ] Conversation summary on session end → `conversation_summaries`
- [ ] Eval suite: extraction accuracy (>90%), guardrail compliance (100%), grounding tests (>80%)
- [ ] Pilot with one US cohort; expand after 3 stable weeks

**Track F — Conversational Data Capture (forms become chat)**
- [ ] Progressive profiling — each chat session captures 1–3 fields max
- [ ] Replace 6mo / Y1 / Y2 / Y3 follow-up surveys with chat-based check-ins
- [ ] Inactivity-triggered check-ins ("It's been 30 days — how's it going?")

**Track G — Mentor Matching + Cohort Layer**
- [ ] Skill + industry taxonomy on each consultant
- [ ] Help request form: entrepreneur picks from constrained menu of needs
- [ ] Coordinator inbox to triage incoming requests
- [ ] Consultant view: requests assigned to them with participant context
- [ ] Session logging: post-session notes auto-update metrics
- [ ] Cohort visibility surfaced on entrepreneur dashboard

**Track H — New Public Site + Forms**
- [ ] Design system implementation (Fraunces + Plus Jakarta Sans, ND navy + gold + amber, warm cream base) per `PROJECT_PLAN.md` §8
- [ ] Marketing landing page using "Named Expert + Outcome" hero pattern
- [ ] About page (the professor, the McKenna Center, the program, the outcomes)
- [ ] Public curriculum browse (all 80 steps with stage navigation, public read)
- [ ] Stories page — real entrepreneur case studies with photos and outcomes data from Supabase
- [ ] Workshops page + signup funnel
- [ ] Multilingual (English, Spanish, Swahili) via `next-intl`
- [ ] SEO + Open Graph + sitemap + analytics
- [ ] **Standalone animated form pages** replacing Google Forms — public URLs (e.g., `/apply`, `/workshops/signup`, `/follow-up/6mo`), brand-styled, multi-step with Framer Motion animation, draft saving, data lands in Supabase
- [ ] **Coexistence strategy:** new site lives alongside existing WordPress sites; we win by being better, not by tearing down. 301 redirects only after measurable adoption.

**Track I — SMS for International Cohorts**
- [ ] Twilio integration (outbound + inbound)
- [ ] Monthly outbound SMS template per active participant, personalized
- [ ] Inbound handler: parse responses, extract numbers, log to `participant_metrics`
- [ ] Coordinator escalation after 2 unanswered attempts

**Track J — Polish & Launch**
- [ ] Performance audit (Lighthouse + real cheap-Android device testing — the audience is mobile-heavy)
- [ ] Accessibility audit (WCAG AA minimum, AAA on primary text)
- [ ] Coordinator training docs
- [ ] Entrepreneur onboarding flow polish
- [ ] Public launch announcement

### Out of Scope

<!-- Explicit v1 exclusions with reasoning. -->

- **Native mobile app (iOS/Android)** — Web-first this summer; mobile is v2. Web with PWA install + mobile-responsive design covers ~80% of native value. Native app development is a separate effort, not blocked by anything in v1.
- **Forcing consultants off Google Sheets** — Consultants like their Sheets. The new app embeds/links to Sheets rather than replacing them. We get unification (one place to log in) without forcing a workflow migration. Re-evaluate per task: some consultant work *should* live in the new system; some shouldn't.
- **Immediate decommission of igniteupbi.org WordPress** — The current sites stay live. We build a competitor that wins on quality. The 301-redirect cutover (Track H9) happens only after adoption is proven.
- **Decommission of upbi.org** — Same logic. Out of scope for v1; reconsider after Ignite-side adoption succeeds.
- **General-purpose chatbot** — The Financial Guide is narrow, named, grounded. No "ask Claude anything" interface. Hard guardrails prevent advice scope creep.
- **Tax / legal / investment advice from AI** — Explicit guardrail. AI never gives these even if asked directly.
- **Leaderboards / competitive cohort framing** — Show median, never rank. Demoralizing laggers is a documented risk.
- **Form-gated free content** — The 80 Steps curriculum is browseable without login. Login unlocks tracking and personalization, not content.
- **Typeform / Tally / external form tools** — Forms are owned by us (Next.js + React Hook Form + Framer Motion). One stack, brand-consistent.
- **Dark mode** — Wrong audience. Warm cream base, not "developer aesthetic."

## Context

**The team and the program.** UPBI Ignite is run out of Notre Dame's McKenna Center. The curriculum was written by an economics PhD professor at Notre Dame (name pending — see Key Decisions). The program runs in 73 cities globally, has served ~2,200 entrepreneurs across 23 cohorts since Feb 2020, and uses a 10+ month program plus 3-year follow-up (6mo / Y1 / Y2 / Y3 surveys). The owner of this rebuild is **Mason Vecera (mvecera@nd.edu)** — IT for the McKenna Center.

**What's currently scattered.** The current stack is genuinely fragmented: WordPress (`igniteupbi.org`) for static curriculum pages, Airtable for the participant database (13 tables, 25 backup copies, structural problems), Google Sheets / Excel for consultant workflows, Google Forms for the 6mo/Y1/Y2/Y3 surveys (low response rates → cold calls). This rebuild is partly a unification project: bring these into one app where they belong together.

**What's already done in this repo.**
- `PROJECT_PLAN.md` (v1) is the master synthesis document — read before any architectural decision
- `migration_plan.md` is the Airtable → Supabase migration spec — execute as-is
- `database_analysis.md` is the problem inventory
- `schema_airtable.md` is the Airtable schema we're migrating away from
- `eightySteps.md` is the curriculum text (titles only — expanded prose lives in the professor's workbook)
- `ignite_architecture.md` is the current WordPress site map
- `supabase/migrations/*.sql` (11 files, ~1625 lines) is the proposed Supabase schema in executable form
- `.planning/codebase/` contains the architecture and structure maps written during `/gsd-map-codebase`

**The expanded vision** (added 2026-05-17, beyond what's in `PROJECT_PLAN.md`).
- **Consultants stay in Sheets, but inside our app.** Embed Google Sheets via iframe or link out from a unified consultant home page. Don't fight their habits.
- **Forms are a design moment, not a chore.** Animated standalone form pages (Framer Motion, brand-styled, multi-step, draft-saving) replace boring Google Forms. The form *itself* is part of how the system signals "we take this seriously."
- **Adoption-by-quality.** Old sites stay live; new site wins by being better. No forced migration.
- **Mobile app is parked v2.** Not in summer scope. Mention in conversations, don't build.

**Timeline.** Summer 2026 — roughly 2026-05-17 through 2026-08-31 (~15 weeks). PROJECT_PLAN.md estimated 18–20 weeks; we're compressing to ~15 with a "push the pace" mandate. Some end-loaded tracks (I, J) may slip past summer.

## Constraints

- **Tech stack**: Next.js 16 (App Router) + TypeScript + Tailwind v4 + shadcn/ui — Mason's default and aligns with the design-system spec. (Research correction: was "Next.js 15" in `PROJECT_PLAN.md`; v16 is stable as of 2026-05-17. Middleware file is `proxy.ts` in v16.)
- **Tech stack**: Supabase (Postgres + Auth + RLS + pgvector) — already chosen; migrations exist as code; aligns with `migration_plan.md`. **Two pre-Track-A migration fixes required:** (a) replace IVFFlat index in migration 7 with HNSW, (b) rewrite child-table RLS policies in migration 10 from `IN (SELECT ...)` to `= ANY(ARRAY(...))`. See `.planning/research/SUMMARY.md` findings 2 and 3.
- **Tech stack**: Anthropic Claude — `claude-sonnet-4-6` for chat, `claude-haiku-4-5` for extraction + summarization. (Research correction: `PROJECT_PLAN.md` says "Haiku 3.5" — that model was retired 2026-02-19. Use Haiku 4.5.)
- **Tech stack**: `motion` package (NOT `framer-motion` — library was rebranded). Current version 12.38.0.
- **Tech stack**: Vercel for hosting, Resend for email, Twilio for SMS, PostHog for analytics — all aligned with Mason's defaults
- **Timeline**: ~15 weeks (May–August 2026) — full Tracks A–J in one summer; "push the pace"
- **Budget (AI)**: PROJECT_PLAN.md estimate is **3–5x understated** because Anthropic dropped default prompt-cache TTL from 1h to 5min in March 2026. Realistic: ~$150–600/month at pilot, ~$1,500–6,000/month at full rollout. Mitigation: explicit `"ttl": "1h"` on static system-prompt block (2x write cost, big read savings); Batch API for digests (50% off); per-user token monitoring with alerts. Exact ceiling pending (Key Decision)
- **Compliance**: Notre Dame FERPA / IRB / data-residency review pending — relevant because we collect PII and process it with AI. Block production rollout until cleared.
- **Security**: Existing Airtable PAT (`AIRTABLE_ACCESS_TOKEN` in `.env`) is over-scoped (full create on 25 bases). Rotate immediately on migration completion. Never log PII server-side. RLS enforced day one.
- **Audience**: Mobile-heavy, often low-bandwidth (international cohorts in Haiti, Uganda, South Africa, India, Brazil). Performance and accessibility are first-class concerns, not polish phase.
- **Voice**: Direct, plain English. Not jargon. Not corporate. Honest about effort — "this is 80 steps, and they're real work." Never patronizing.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Execute `migration_plan.md` as-is, not redesign | The plan is sound; redesigning loses 2 weeks for no quality gain | — Pending (Track A) |
| Supabase + pgvector for everything including RAG | One database for participant data + embeddings simplifies infra and queries | — Pending (Tracks A, C) |
| Sonnet 4.6 (chat) + Haiku 3.5 (extraction) | Best tool-use compliance + cost discipline | — Pending (Track E) |
| "Narrow, named, grounded" AI — Financial Guide, not generic assistant | The SMB AI products that survived (Ramp Copilot, Mercury IQ, Shopify Sidekick) all narrowed; the open-ended ones died | — Pending (Track E) |
| Build coordinator tools (B) before entrepreneur experience (D) | Coordinators are the trust anchor; if they reject the system it dies | — Pending |
| Earned Authority design language (Fraunces + Plus Jakarta Sans, warm cream + ND navy + ND gold + amber) | Threads YC energy + ND credibility + first-gen dignity without picking one at the others' expense | — Pending (Track H) |
| Keep consultants in Google Sheets, embed/link from app | Don't fight habits; unify access point, not workflow | — Pending (Track B, G) |
| Standalone animated form pages, not chatbot-only | User explicitly wants beautiful forms to replace boring Google Forms — distinct UX from chat | — Pending (Track H) |
| Coexist with old sites; win by quality, not by force | Lower migration risk; preserves traffic until adoption is real | — Pending (Track H9) |
| Web-first, native mobile app deferred to v2 | Cover 80% of value via mobile-responsive + PWA; native is a separate effort | — Pending |
| All 10 tracks (A–J) in v1 scope, summer 2026 | User wants the full plan; ~15 weeks; push the pace | — Pending |
| Pilot Track E with one US cohort before broader rollout | AI risk; need to validate guardrails and grounding before international rollout | — Pending |
| Cohort context shown as median, never leaderboard | Risk of demoralizing laggers documented in `PROJECT_PLAN.md` §11 | — Pending |

## Open Questions (resolve early, track in STATE.md)

These were in `PROJECT_PLAN.md` §12 and remain open as of 2026-05-17. They block specific phases but not project initialization.

1. **Professor name + bio + photo + credentials** — Track H authority anchor needs everything publishable. (Blocks: H2 About page, H1 hero pattern)
2. **Existing video hosting** — Where are lecture recordings now? Move or wrap? (Blocks: C3, D4 step detail video player)
3. **Cohort cadence going forward** — Rolling, monthly, biannual? (Affects: D dashboard cohort context, F survey scheduling)
4. **Mentor pool size + capacity per consultant** — (Blocks: G2 demand-driven matching design)
5. **AI budget ceiling (monthly USD)** — (Affects: Track E model choices, caching strategy)
6. **Domain strategy** — `app.igniteupbi.org` subdomain vs `igniteupbi.org/dashboard` path-based vs new domain (Blocks: Track H9 cutover plan)
7. **Notre Dame compliance review (FERPA / IRB / data residency)** — (Blocks: production rollout — Track J)
8. **Workshop logistics** — How many/year, in-person/virtual/hybrid, who runs them? (Blocks: H6 workshops page schema, G workshop_signups data shape)
9. **Coordinator early-tester volunteers** — Names of 2–3 coordinators willing to be pilot users (Blocks: B6 training plan, E9 pilot cohort selection)
10. **Stakeholder sign-off** — Who approves this plan? Professor, McKenna director, ND IT, ND compliance, funders? (Blocks: external announcement, Track H launch)
11. **White-label scope** — UPBI Ignite only, or template for other McKenna programs? (Affects: data model multi-tenancy, theming architecture — best decided before Track A if changing the schema)

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-05-17 after initialization (`/gsd-new-project`)*
