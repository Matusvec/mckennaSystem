# Requirements: UPBI Ignite — Operating System Rebuild

**Defined:** 2026-05-17
**Core Value:** The 80 Steps stop being a document people occasionally read and become a daily-use operating system that knows where each entrepreneur is. Everything else (AI, forms, dashboards, design) exists to remove excuses to not follow the steps.

This document defines testable, user-centric requirements for v1. It is the formal spec; `PROJECT.md` is the prose context; `PROJECT_PLAN.md` is the upstream master plan; `.planning/research/SUMMARY.md` informs scope decisions.

## Pre-Track-A Blockers (must complete before any v1 work begins)

These are not requirements in the user-facing sense — they are gating actions that must close before requirements DATA-01 onward can be safely executed. From `research/SUMMARY.md`.

- [ ] **GATE-01**: Anthropic DPA + Zero Data Retention agreement initiated with enterprise sales (Week 1)
- [x] **GATE-02**: White-label / multi-tenancy decision resolved with stakeholders (`tenant_id` column added now if "possibly")
- [x] **GATE-03**: Migration 7 (`20260415120007_ai_layer.sql`) edited — IVFFlat index replaced with HNSW or deferred to post-population script
- [x] **GATE-04**: Migration 10 (`20260415120010_rls_policies.sql`) child-table RLS rewritten from `IN (SELECT ...)` to `= ANY(ARRAY(...))`
- [x] **GATE-05**: All "Haiku 3.5" references updated to `claude-haiku-4-5` in `PROJECT_PLAN.md` and code comments
- [ ] **GATE-06**: Professor's 4-hour content review slot booked on calendar for weeks 5–6
- [ ] **GATE-07**: DPA inventory documented for OpenAI, Twilio, Resend, PostHog (in addition to Anthropic)
- [ ] **GATE-08**: Video hosting decision resolved (where do lecture videos live → YouTube unlisted vs Mux)

---

## v1 Requirements

### Data Foundation (Track A)

- [ ] **DATA-01**: Supabase project provisioned (production + at least one preview branch)
- [ ] **DATA-02**: 11 existing migration files applied with the two pre-Track-A fixes (HNSW index, ARRAY RLS rewrite)
- [ ] **DATA-03**: AI-layer tables verified or added: `conversation_summaries`, `document_chunks` (pgvector 1536d), `step_progress_events`, `workshop_signups`, `mentor_requests`
- [ ] **DATA-04**: Pre-migration Airtable cleanup complete per `migration_plan.md` §2 (enum dupes, program class normalization, the "alejandro" status, empty-cell semantics)
- [ ] **DATA-05**: Two-pass ETL implemented — export from Airtable base `apptv5NI2vDYRFBcH`, transform (80 steps columns → rows, time-series unpivoted to long format), load into Supabase
- [ ] **DATA-06**: Delegates ↔ Deliverables match on email + name + cohort with orphan-row reporting
- [ ] **DATA-07**: Row-count parity validation (Supabase Airtable FDW comparison) passes for all migrated tables
- [ ] **DATA-08**: `airtable_archive` table preserves 100% of raw JSONB from source for forensic recovery
- [ ] **DATA-09**: One-way nightly Airtable → Supabase sync runs during the 2-week parallel period
- [ ] **DATA-10**: Airtable frozen at cutover (PAT permissions reduced to read-only, then rotated)
- [ ] **DATA-11**: Original over-scoped `AIRTABLE_ACCESS_TOKEN` rotated; new short-lived token used only for ETL
- [ ] **DATA-12**: pgvector version verified on Supabase project; HNSW index parameters (`m=16, ef_construction=200`) applied after Track C populates `document_chunks`

### Compliance & FERPA (cross-cutting, lives mostly in Track A/D)

- [ ] **COMP-01**: Immutable `audit_log` table — user_id, action, resource_type, resource_id, IP, user_agent, timestamp; 7-year retention; SECURITY DEFINER insert-only policy
- [ ] **COMP-02**: "Export my data" (DSAR) — authenticated user can request a ZIP of all their participant-owned data via Supabase Edge Function; ZIP delivered by Resend email link with 24h expiry
- [ ] **COMP-03**: "Delete my data" — soft delete with 30-day grace period, cascade to AI interaction logs (`conversation_summaries`, `document_chunks` referencing user), audit-logged
- [ ] **COMP-04**: AI data handling consent — explicit opt-in checkbox at entrepreneur onboarding (not buried in ToS); stored as `consent_ai_processing_at` timestamp; blocks chatbot access if absent
- [ ] **COMP-05**: Role-based access logs — every coordinator access of a participant record logged in `audit_log`
- [ ] **COMP-06**: Session inactivity timeout — 30 minutes idle invalidates session; "session expired" redirect with re-auth prompt
- [ ] **COMP-07**: PII never sent to Anthropic by name/email — use opaque `participant_id` (bigint) in all prompt payloads
- [ ] **COMP-08**: PostHog session recording configured with `maskAllInputs: true` and explicit blocklist of PII selectors
- [ ] **COMP-09**: Privacy policy + ToS pages published on public site listing all 5 sub-processors (Anthropic, OpenAI, Twilio, Resend, PostHog) with links to their DPAs
- [ ] **COMP-10**: Data residency documented (Supabase region selected and locked in writing for ND compliance review)

### Authentication (Track A)

- [ ] **AUTH-01**: User can sign up via magic link sent to their email (Resend-routed)
- [ ] **AUTH-02**: User can fall back to email/password if magic link fails or is preferred
- [ ] **AUTH-03**: User can reset password via email link
- [ ] **AUTH-04**: User session persists across browser refresh; uses `getUser()` (server-side) not `getSession()`
- [ ] **AUTH-05**: User can log out from any authenticated page; session cookie cleared
- [ ] **AUTH-06**: Role-based access enforced via RLS — entrepreneur sees self only; coordinator sees their city's participants; consultant sees assigned mentor requests; admin sees all
- [ ] **AUTH-07**: First 3 coordinators invited as test users (manual via Supabase Auth UI initially)
- [ ] **AUTH-08**: Coordinator login redirects to `/coordinator`; entrepreneur to `/dashboard`; admin to `/admin`

### Coordinator Tools (Track B)

- [ ] **COORD-01**: Coordinator sees city-scoped participant list at `/coordinator` (RLS-driven filtering, no client-side filter)
- [ ] **COORD-02**: Coordinator can view a participant's detail page with profile, journey, recent metrics
- [ ] **COORD-03**: "Log update during call" screen — large touch-friendly inputs for monthly sales / profit / employee count / step status changes; autosaves draft every 5 seconds
- [ ] **COORD-04**: Coordinator can complete a log-update in under 60 seconds (measured: 5-field happy path)
- [ ] **COORD-05**: Coordinator can change step status (Before/During/After) without entrepreneur involvement
- [ ] **COORD-06**: Coordinator can add free-text notes to participant records (timestamped, attributed to the coordinator)
- [ ] **COORD-07**: Coordinator can quick-add a new participant during an intake call (minimum: name, email, city, program class)
- [ ] **COORD-08**: Coordinator can schedule a follow-up reminder against a participant; reminder appears on coordinator dashboard on the chosen date
- [ ] **COORD-09**: Coordinator has saved views / filters ("South Bend participants inactive 90+ days," "Cohort 23 with revenue > $1k/mo")
- [ ] **COORD-10**: Coordinator can select multiple participants and send a bulk nudge email
- [ ] **COORD-11**: Coordinator session notes (free text) → Haiku 4.5 extracts metric updates and step changes for coordinator review before writing
- [ ] **COORD-12**: Training run completed with 2–3 pilot coordinators; 2-week parallel run with Airtable documented (primary/fallback protocol written, divergence checked daily)

### Consultant Surface (Track B/G overlap)

- [ ] **CONS-01**: Consultant has a unified home page at `/consultant` listing their assigned mentor requests
- [ ] **CONS-02**: Consultant can open a participant's profile via a deep link from a mentor request
- [ ] **CONS-03**: Consultant Google Sheets embedded via iframe at `/consultant/sheets/[sheetId]` (CSP allows `docs.google.com` and `sheets.google.com`)
- [ ] **CONS-04**: Consultants do NOT need separate Google login — Sheets handle their own auth (documented in user guide)
- [ ] **CONS-05**: Consultant can log a session note after a mentor session; metric updates extracted via Haiku 4.5 for review

### Content Digitization (Track C)

- [ ] **CONTENT-01**: Professor's 80-step workbook converted from Word/PDF/Docs into structured per-step format (one document per step: explanation, examples, worksheet template, common pitfalls, success criteria)
- [ ] **CONTENT-02**: Lecture videos identified, transcribed via OpenAI Whisper (`whisper-1`) with per-step time-coded chunks
- [ ] **CONTENT-03**: Each content chunk tagged with metadata: `step_number`, `category`, `stage`, `content_type` (workbook / lecture / worksheet / pitfall)
- [ ] **CONTENT-04**: Chunks embedded with OpenAI `text-embedding-3-small` (1536d) and inserted into `document_chunks`
- [ ] **CONTENT-05**: HNSW index built on `document_chunks.embedding` after population (NOT at migration time)
- [ ] **CONTENT-06**: Admin retrieval verification tool at `/admin/eval/rag` — input representative entrepreneur queries, see top-k retrieved chunks with similarity scores; spot-check accuracy
- [ ] **CONTENT-07**: Health-check assertion: chatbot refuses to start a session if `document_chunks` row count is below threshold (e.g., 50) — prevents silent RAG-empty failure

### Entrepreneur OS — Dashboard (Track D)

- [ ] **DASH-01**: Entrepreneur completes conversational onboarding (collected: name, business name, business stage, current monthly revenue range, employee count range) — no long form
- [ ] **DASH-02**: Dashboard home shows "Today's Focus" widget — a single opinionated next step with a verb-led label, replacing the "next 3–5 steps" stack
- [ ] **DASH-03**: Dashboard home shows: current step, recent activity (last 7 days), cohort progress sliver (median, never rank), chat shortcut
- [ ] **DASH-04**: Journey view (`/dashboard/journey`) shows all 80 steps filtered to the user's current stage; status indicators (Before/During/After/Completed)
- [ ] **DASH-05**: Step detail page (`/dashboard/journey/[step]`) shows professor's content + embedded video player + downloadable worksheet (if applicable) + log-progress button + personal notes
- [ ] **DASH-06**: Step detail page surfaces 3 "Ask about this step" prompt suggestions that deep-link to the chat with the prompt pre-filled
- [ ] **DASH-07**: Profile page (`/dashboard/profile`) lets entrepreneur edit business info; changes write to `participants` (with RLS check)
- [ ] **DASH-08**: Cohort page (`/dashboard/cohort`) shows anonymized peer progress — median completed step, recent peer milestone count; NO leaderboard, NO rank
- [ ] **DASH-09**: Milestone celebration triggers on completion of steps 28, 33, 48, 49, 58, 78 — full-screen acknowledgment, certificate download, coordinator notification email
- [ ] **DASH-10**: Milestone certificate generated as downloadable PDF (named entrepreneur, step, date, professor's signature, ND/UPBI branding)
- [ ] **DASH-11**: In-app notification bell — shows count, opens panel of recent items (milestones, coordinator messages, replies)
- [ ] **DASH-12**: Email notification preferences page — opt out by category (milestone celebrations / inactivity nudges / cohort updates / mentor responses)
- [ ] **DASH-13**: White-glove migration of first 20 active entrepreneurs — invitation emails personally sent, profile pre-populated from Airtable, coordinator on standby

### Financial Guide AI (Track E)

- [ ] **AI-01**: Chat UI at `/dashboard/chat` — streaming response, message history within session, attachment support (image upload for receipts/invoices)
- [ ] **AI-02**: Mobile-first chat composer — bottom-pinned, thumb-accessible input, voice-input capable
- [ ] **AI-03**: Conversation history sidebar — cross-session navigation, searchable thread names auto-generated by Haiku
- [ ] **AI-04**: System prompt assembled with: persona ("UPBI Financial Guide, an assistant for entrepreneurs in the McKenna Center's 80-Step program at Notre Dame, curriculum by [Professor Name]"), hard guardrails, participant context, retrieved curriculum chunks
- [ ] **AI-05**: Hard guardrails enforced via system prompt: no tax/legal/investment advice; no impersonating the professor; no false-precision financial projections; welfare escalation triggers
- [ ] **AI-06**: Tool use — `get_participant_context`, `update_participant_data`, `search_curriculum`, `escalate_to_human` all working with structured error returns (never throw)
- [ ] **AI-07**: Tool-use loop has explicit iteration ceiling of 10; exceeding produces "let me get a coordinator" fallback
- [ ] **AI-08**: RAG retrieval — hybrid: pgvector semantic search + step-category filter; top-k=5 default
- [ ] **AI-09**: AI response citations — when grounded in a step, response includes citation tag rendered as a clickable link to that step's detail page
- [ ] **AI-10**: Dual-pass extraction — Sonnet 4.6 stream returned to user immediately; Haiku 4.5 parallel pass extracts structured data (revenue / employees / step status) to a pending state
- [ ] **AI-11**: Confirmation flow — extracted data shown to user as a card ("I'm noting ~$4,500/month, 2 employees, business launched. Confirm?") before writing to Supabase
- [ ] **AI-12**: Conversation summary — Haiku 4.5 generates 200-word summary at session end; stored in `conversation_summaries`; last 3 injected into future system prompts
- [ ] **AI-13**: Ground-truth invariant — every system prompt injects fresh `participant_metrics` from Supabase as a separate block; summaries are NEVER treated as a source of verified numbers
- [ ] **AI-14**: Two-tier prompt caching — static block (persona + guardrails + curriculum index) uses `"ttl": "1h"`; dynamic participant-context block uses default 5-min TTL
- [ ] **AI-15**: Conversation feedback — thumbs up/down per AI response writes to `conversation_feedback` table; feeds the eval dashboard
- [ ] **AI-16**: Eval suite — 50 synthetic conversations testing extraction accuracy (target >90%); 20 prompts testing guardrail compliance (target 100%); 30 grounding questions testing citation accuracy (target >80%); runs on every deploy
- [ ] **AI-17**: Coordinator monitoring — pilot cohort conversations reviewable by coordinator at `/admin/eval/conversations`; coordinator can flag for review
- [ ] **AI-18**: Pilot rollout — one US cohort (smallest, most-manageable) gets Financial Guide first; expand to other US cohorts after 3 weeks stable; international cohorts after another 3 weeks
- [ ] **AI-19**: Welfare escalation — system detects financial distress or welfare concern signals; auto-triggers `escalate_to_human` and flags the coordinator inbox
- [ ] **AI-20**: AI is gated by `consent_ai_processing_at` (COMP-04) — no AI session can start without consent

### Conversational Data Capture (Track F)

- [ ] **CAPT-01**: Progressive profiling — each chat session captures at most 1–3 new fields; no exhaustive form fallback
- [ ] **CAPT-02**: 6-month follow-up replaced — chat-based check-in triggered automatically at 6mo post-program; topics: revenue, employees, key milestones, current challenges
- [ ] **CAPT-03**: Y1, Y2, Y3 follow-ups replaced similarly
- [ ] **CAPT-04**: Workshop signup is conversational where the entrepreneur is already logged in; falls back to a standalone form page for public users (Track H)
- [ ] **CAPT-05**: Inactivity-triggered check-in — entrepreneur inactive 30 days gets a chat-initiated "How's it going?" with up-front context fetch

### Mentor Matching (Track G)

- [ ] **MENT-01**: Consultants tagged with skill taxonomy (Marketing, Finance, Legal, Hiring, Pricing, Bookkeeping, etc.) and industries served (food service, retail, services, manufacturing, etc.)
- [ ] **MENT-02**: Entrepreneur help-request form at `/dashboard/help` — picks from constrained menu of needs; free text optional supplement
- [ ] **MENT-03**: Coordinator inbox at `/coordinator/mentor-requests` — triage incoming requests, see suggested matches (top 3 by skill+industry overlap), assign to consultant
- [ ] **MENT-04**: Suggested matches use simple rule-based ranking for v1 (no ML matching); algorithmic ranking is v2
- [ ] **MENT-05**: Consultant view at `/consultant/requests` — assigned requests with full participant context
- [ ] **MENT-06**: Session logging — consultant adds post-session notes; metric updates extracted via Haiku 4.5 for the coordinator to confirm before writing
- [ ] **MENT-07**: Consultant onboarding outreach begins in Track B timeframe (not at Track G kickoff) so skill data exists by the time matching ships

### Public Site (Track H)

- [ ] **SITE-01**: Design system implemented per `PROJECT_PLAN.md` §8 — Fraunces + Plus Jakarta Sans, warm cream + ND navy + ND gold + amber tokens; shadcn v4 theme override
- [ ] **SITE-02**: Marketing landing page (`/`) — "Named Expert + Outcome" hero, 80-step preview, social proof, register CTA
- [ ] **SITE-03**: About page (`/about`) — the professor (named, photo, credentials, bio), the McKenna Center, the program, outcomes data
- [ ] **SITE-04**: Public curriculum browse (`/curriculum`, `/curriculum/[stage]/[step]`) — all 80 steps publicly readable; login unlocks tracking but not content
- [ ] **SITE-05**: Stories page (`/stories`) — real entrepreneur case studies with photos and outcomes data sourced from Supabase
- [ ] **SITE-06**: Workshops page (`/workshops`) — upcoming workshops listed; signup flow
- [ ] **SITE-07**: Public outcome metrics page or section — "400+ entrepreneurs served, 2.3x average revenue growth at Y1" sourced from anonymized Supabase data
- [ ] **SITE-08**: SEO basics — proper meta tags, Open Graph, JSON-LD `EducationalOrganization` schema, sitemap.xml, robots.txt
- [ ] **SITE-09**: 404 page styled to brand; skip-to-content link present from start
- [ ] **SITE-10**: PostHog analytics installed with PII masking; engagement funnels configured (visit → register → first chat)
- [ ] **SITE-11**: Coexistence — new site lives at new URL or path; old WordPress sites stay live until adoption proven (no immediate cutover)
- [ ] **SITE-12**: 301 redirect map prepared (each WordPress URL → Next.js route); executed only after adoption is proven and stakeholder approves

### Standalone Form Pages (Track H)

- [ ] **FORM-01**: Standalone animated form at `/apply` — multi-step program application; brand-styled; uses `motion` package transitions
- [ ] **FORM-02**: Standalone form at `/workshops/[id]/signup` — workshop signup; conditional logic; saves to `workshop_signups`
- [ ] **FORM-03**: Forms support draft save-and-resume via server-side persistence keyed on email; resume link emailed by Resend
- [ ] **FORM-04**: Forms have explicit `prefers-reduced-motion` handling — animations gracefully degrade
- [ ] **FORM-05**: Form validation uses shared Zod schemas (same code client + server-side validation)
- [ ] **FORM-06**: Form analytics — abandonment funnel tracked in PostHog (per step, with reason if available)
- [ ] **FORM-07**: Forms tested on real cheap Android devices (not just DevTools throttling) before launch — performance acceptance criterion

### Multilingual (Track H)

- [ ] **I18N-01**: `next-intl` v4 configured with `[lang]` segment supporting English (`en`), Spanish (`es`), Swahili (`sw`)
- [ ] **I18N-02**: All UI strings extracted to JSON message catalogs per locale
- [ ] **I18N-03**: 80-step curriculum titles localized (already exist in 3 languages per `PROJECT_PLAN.md` §9)
- [ ] **I18N-04**: Language preference persisted in user profile (not just a cookie)
- [ ] **I18N-05**: AI-generated translation workflow — Sonnet 4.6 drafts translations of new content into `es`/`sw`; coordinator-reviewed before publish
- [ ] **I18N-06**: Locale-aware date and number formatting throughout app
- [ ] **I18N-07**: RTL readiness baseline (LTR-only at launch; design tokens / utilities prepared so a future Arabic locale is feasible)

### SMS Integration (Track I)

- [ ] **SMS-01**: Twilio integration — outbound + inbound, HMAC validated on webhook
- [ ] **SMS-02**: Monthly outbound SMS template per active international participant, personalized with name and program context
- [ ] **SMS-03**: Inbound handler parses replies, extracts numerical metrics, logs to `participant_metrics` and the audit log
- [ ] **SMS-04**: Coordinator escalation after 2 unanswered SMS attempts (flagged in coordinator inbox)
- [ ] **SMS-05**: SMS budget alert — per-cohort monthly spend cap; alert at 75% of cap
- [ ] **SMS-06**: SMS opt-in / opt-out flow respected; STOP keyword handled

### Admin Surface

- [ ] **ADMIN-01**: Admin dashboard at `/admin` — cross-cohort metrics, longitudinal outcomes, the Macro Performance view
- [ ] **ADMIN-02**: Content management at `/admin/content` — edit step descriptions, upload new videos, attach worksheets
- [ ] **ADMIN-03**: User management at `/admin/users` — invite coordinators, deactivate users, see audit log of admin actions
- [ ] **ADMIN-04**: AI eval dashboard at `/admin/eval` — extraction accuracy trend, guardrail compliance log, grounding accuracy, prompt cache hit rate, token spend per user per month
- [ ] **ADMIN-05**: Per-user token cost monitor with alert thresholds (alert if a user exceeds $20/month tokens)

### Launch Readiness (Track J)

- [ ] **LAUNCH-01**: Lighthouse audit passes (Performance ≥85, Accessibility ≥95, Best Practices ≥95, SEO ≥95) on key pages
- [ ] **LAUNCH-02**: Real-device testing — chat, dashboard, and forms tested on cheap Android (Moto E or similar) and iPhone SE class; no jank, no broken layouts
- [ ] **LAUNCH-03**: WCAG AA compliance verified on all pages; AAA on primary text
- [ ] **LAUNCH-04**: Coordinator training docs published (video walkthrough + written quick-reference)
- [ ] **LAUNCH-05**: Entrepreneur onboarding flow polished — tested with 5 real entrepreneurs before broad rollout
- [ ] **LAUNCH-06**: Public launch announcement coordinated with McKenna Center / Notre Dame comms
- [ ] **LAUNCH-07**: ND FERPA / IRB review cleared (initiated in Track A, expected to land here)
- [ ] **LAUNCH-08**: Anthropic DPA executed (initiated in Track A as GATE-01)
- [ ] **LAUNCH-09**: All audit log retention, DSAR, "delete my data" flows tested end-to-end with synthetic accounts

---

## v2 Requirements

Deferred to a future milestone. Tracked but not in v1 roadmap.

### Mobile App

- **MOBILE-01**: Native iOS app (React Native / Expo)
- **MOBILE-02**: Native Android app
- **MOBILE-03**: Push notifications via native channels (not just email + in-app)

### Algorithmic Mentor Matching

- **MENT-V2-01**: ML-driven consultant ranking using outcome data
- **MENT-V2-02**: Mentor self-scheduling integration (e.g., Cal.com)

### Cohort Social Layer

- **SOCIAL-01**: Cohort peer message board (requires ND IRB review)
- **SOCIAL-02**: Cohort activity feed narrative (anonymization review required)
- **SOCIAL-03**: Alumni network surface

### Advanced AI

- **AI-V2-01**: Voice-mode Financial Guide (audio input/output via Whisper + ElevenLabs or similar)
- **AI-V2-02**: AI-driven personalized weekly digest emails via Batch API
- **AI-V2-03**: Auto-tag new content suggestions for admins
- **AI-V2-04**: AI translation pipeline with human review queue at scale

### Public Site Decommission

- **CUTOVER-01**: Full WordPress decommission of `igniteupbi.org` after adoption proven
- **CUTOVER-02**: Full `upbi.org` rebuild (out of v1 scope)

### Coordinator Power Tools

- **COORD-V2-01**: Saved coordinator query language ("show me everyone behind on steps 30+")
- **COORD-V2-02**: Bulk import from CSV
- **COORD-V2-03**: Coordinator-to-coordinator messaging

### US Inactivity SMS

- **SMS-V2-01**: Extend SMS check-ins to US participants who opt in (after international cohort patterns validated)

---

## Out of Scope

| Feature | Reason |
|---------|--------|
| Native mobile app for v1 | Web-first this summer; web + PWA install + mobile-responsive covers ~80% of native value. Track in v2. |
| Forcing consultants off Google Sheets | Consultants like their Sheets. The new app embeds/links to Sheets rather than replacing them. Re-evaluate per task — some consultant work should live in the new system; some shouldn't. |
| Immediate decommission of WordPress sites | New site coexists with old sites; we win by being better. 301-redirect cutover happens only after adoption is proven. |
| Decommission of `upbi.org` | Out of scope for v1; reconsider after Ignite-side adoption succeeds. |
| General-purpose chatbot ("ask Claude anything") | The Financial Guide is narrow, named, grounded. Hard guardrails prevent advice scope creep. |
| Tax / legal / investment advice from AI | Explicit guardrail. AI never gives these even if asked directly — would create real harm and legal exposure. |
| Leaderboards / competitive cohort framing | Show median, never rank. Demoralizing laggers is a documented risk. |
| Form-gated free content | The 80 Steps curriculum is browseable without login. Login unlocks tracking and personalization, not content. |
| Typeform / Tally / external form tools | Forms are owned by us (Next.js + React Hook Form + `motion`). One stack, brand-consistent, brandable. |
| Dark mode | Wrong audience. Warm cream base, not "developer aesthetic." |
| Gamification (streaks, points, badges beyond milestone certificates) | Wrong audience. Adult business owners aren't motivated by Duolingo-style mechanics; would undercut "earned authority" voice. |
| Cohort peer chat in v1 | Social moderation overhead; ND compliance IRB review likely required. Defer to v2 with proper scoping. |
| OAuth login (Google/Microsoft) | Magic link + email/password sufficient for v1; adding OAuth providers later is straightforward. |
| Stripe / payments | Program is grant-funded, not paid by entrepreneurs. No payment flow needed. |
| Real-time presence ("3 entrepreneurs working on Step 14 right now") | Cool but adds infra cost and no clear value at this scale. |
| Bidirectional Airtable sync during parallel run | One-way nightly push only. Bidirectional sync has too many race conditions and divergence risks. |
| Voyage embeddings | OpenAI `text-embedding-3-small` is sufficient for ~1000-chunk corpus; Voyage costs 3x more for marginal gain. |
| Monorepo / Turborepo | One deployable Next.js app — monorepo tooling buys nothing for this scope. |
| Edge runtime for AI calls | Anthropic SDK + Supabase service-role client exceed Edge's 1MB bundle. Node.js runtime is the only viable choice. |
| `framer-motion` npm package | Use `motion` — library was rebranded. `framer-motion` is now an alias. |

---

## Traceability

Each requirement maps to exactly one phase. Populated by the roadmapper 2026-05-17.

| Requirement | Phase | Status |
|-------------|-------|--------|
| GATE-01 | Phase 0 | Pending |
| GATE-02 | Phase 0 | Complete |
| GATE-03 | Phase 0 | Complete |
| GATE-04 | Phase 0 | Complete |
| GATE-05 | Phase 0 | Complete |
| GATE-06 | Phase 0 | Pending |
| GATE-07 | Phase 0 | Pending |
| GATE-08 | Phase 0 | Pending |
| DATA-01 | Phase 1 | Pending |
| DATA-02 | Phase 1 | Pending |
| DATA-03 | Phase 1 | Pending |
| DATA-04 | Phase 1 | Pending |
| DATA-05 | Phase 1 | Pending |
| DATA-06 | Phase 1 | Pending |
| DATA-07 | Phase 1 | Pending |
| DATA-08 | Phase 1 | Pending |
| DATA-09 | Phase 1 | Pending |
| DATA-10 | Phase 1 | Pending |
| DATA-11 | Phase 1 | Pending |
| DATA-12 | Phase 1 | Pending |
| COMP-01 | Phase 1 | Pending |
| COMP-02 | Phase 1 | Pending |
| COMP-03 | Phase 1 | Pending |
| COMP-05 | Phase 1 | Pending |
| COMP-06 | Phase 1 | Pending |
| COMP-07 | Phase 1 | Pending |
| COMP-08 | Phase 1 | Pending |
| COMP-09 | Phase 1 | Pending |
| COMP-10 | Phase 1 | Pending |
| AUTH-01 | Phase 1 | Pending |
| AUTH-02 | Phase 1 | Pending |
| AUTH-03 | Phase 1 | Pending |
| AUTH-04 | Phase 1 | Pending |
| AUTH-05 | Phase 1 | Pending |
| AUTH-06 | Phase 1 | Pending |
| AUTH-07 | Phase 1 | Pending |
| AUTH-08 | Phase 1 | Pending |
| COORD-01 | Phase 2 | Pending |
| COORD-02 | Phase 2 | Pending |
| COORD-03 | Phase 2 | Pending |
| COORD-04 | Phase 2 | Pending |
| COORD-05 | Phase 2 | Pending |
| COORD-06 | Phase 2 | Pending |
| COORD-07 | Phase 2 | Pending |
| COORD-08 | Phase 2 | Pending |
| COORD-09 | Phase 2 | Pending |
| COORD-10 | Phase 2 | Pending |
| COORD-11 | Phase 2 | Pending |
| COORD-12 | Phase 2 | Pending |
| CONS-01 | Phase 2 | Pending |
| CONS-02 | Phase 2 | Pending |
| CONS-03 | Phase 2 | Pending |
| CONS-04 | Phase 2 | Pending |
| CONS-05 | Phase 2 | Pending |
| MENT-07 | Phase 2 | Pending |
| CONTENT-01 | Phase 3 | Pending |
| CONTENT-02 | Phase 3 | Pending |
| CONTENT-03 | Phase 3 | Pending |
| CONTENT-04 | Phase 3 | Pending |
| CONTENT-05 | Phase 3 | Pending |
| CONTENT-06 | Phase 3 | Pending |
| CONTENT-07 | Phase 3 | Pending |
| COMP-04 | Phase 4 | Pending |
| DASH-01 | Phase 4 | Pending |
| DASH-02 | Phase 4 | Pending |
| DASH-03 | Phase 4 | Pending |
| DASH-04 | Phase 4 | Pending |
| DASH-05 | Phase 4 | Pending |
| DASH-06 | Phase 4 | Pending |
| DASH-07 | Phase 4 | Pending |
| DASH-08 | Phase 4 | Pending |
| DASH-09 | Phase 4 | Pending |
| DASH-10 | Phase 4 | Pending |
| DASH-11 | Phase 4 | Pending |
| DASH-12 | Phase 4 | Pending |
| DASH-13 | Phase 4 | Pending |
| ADMIN-01 | Phase 4 | Pending |
| ADMIN-02 | Phase 4 | Pending |
| ADMIN-03 | Phase 4 | Pending |
| AI-01 | Phase 5 | Pending |
| AI-02 | Phase 5 | Pending |
| AI-03 | Phase 5 | Pending |
| AI-04 | Phase 5 | Pending |
| AI-05 | Phase 5 | Pending |
| AI-06 | Phase 5 | Pending |
| AI-07 | Phase 5 | Pending |
| AI-08 | Phase 5 | Pending |
| AI-09 | Phase 5 | Pending |
| AI-10 | Phase 5 | Pending |
| AI-11 | Phase 5 | Pending |
| AI-12 | Phase 5 | Pending |
| AI-13 | Phase 5 | Pending |
| AI-14 | Phase 5 | Pending |
| AI-15 | Phase 5 | Pending |
| AI-16 | Phase 5 | Pending |
| AI-17 | Phase 5 | Pending |
| AI-18 | Phase 5 | Pending |
| AI-19 | Phase 5 | Pending |
| AI-20 | Phase 5 | Pending |
| ADMIN-04 | Phase 5 | Pending |
| ADMIN-05 | Phase 5 | Pending |
| CAPT-01 | Phase 6 | Pending |
| CAPT-02 | Phase 6 | Pending |
| CAPT-03 | Phase 6 | Pending |
| CAPT-04 | Phase 6 | Pending |
| CAPT-05 | Phase 6 | Pending |
| MENT-01 | Phase 7 | Pending |
| MENT-02 | Phase 7 | Pending |
| MENT-03 | Phase 7 | Pending |
| MENT-04 | Phase 7 | Pending |
| MENT-05 | Phase 7 | Pending |
| MENT-06 | Phase 7 | Pending |
| SITE-01 | Phase 8 | Pending |
| SITE-02 | Phase 8 | Pending |
| SITE-03 | Phase 8 | Pending |
| SITE-04 | Phase 8 | Pending |
| SITE-05 | Phase 8 | Pending |
| SITE-06 | Phase 8 | Pending |
| SITE-07 | Phase 8 | Pending |
| SITE-08 | Phase 8 | Pending |
| SITE-09 | Phase 8 | Pending |
| SITE-10 | Phase 8 | Pending |
| SITE-11 | Phase 8 | Pending |
| SITE-12 | Phase 8 | Pending |
| FORM-01 | Phase 8 | Pending |
| FORM-02 | Phase 8 | Pending |
| FORM-03 | Phase 8 | Pending |
| FORM-04 | Phase 8 | Pending |
| FORM-05 | Phase 8 | Pending |
| FORM-06 | Phase 8 | Pending |
| FORM-07 | Phase 8 | Pending |
| I18N-01 | Phase 8 | Pending |
| I18N-02 | Phase 8 | Pending |
| I18N-03 | Phase 8 | Pending |
| I18N-04 | Phase 8 | Pending |
| I18N-05 | Phase 8 | Pending |
| I18N-06 | Phase 8 | Pending |
| I18N-07 | Phase 8 | Pending |
| SMS-01 | Phase 9 | Pending |
| SMS-02 | Phase 9 | Pending |
| SMS-03 | Phase 9 | Pending |
| SMS-04 | Phase 9 | Pending |
| SMS-05 | Phase 9 | Pending |
| SMS-06 | Phase 9 | Pending |
| LAUNCH-01 | Phase 10 | Pending |
| LAUNCH-02 | Phase 10 | Pending |
| LAUNCH-03 | Phase 10 | Pending |
| LAUNCH-04 | Phase 10 | Pending |
| LAUNCH-05 | Phase 10 | Pending |
| LAUNCH-06 | Phase 10 | Pending |
| LAUNCH-07 | Phase 10 | Pending |
| LAUNCH-08 | Phase 10 | Pending |
| LAUNCH-09 | Phase 10 | Pending |

**Coverage:**
- v1 requirements: 153 total (8 GATE + 12 DATA + 10 COMP + 8 AUTH + 12 COORD + 5 CONS + 7 CONTENT + 13 DASH + 20 AI + 5 CAPT + 6 MENT + 12 SITE + 7 FORM + 7 I18N + 6 SMS + 5 ADMIN + 9 LAUNCH)
- Mapped to phases: 153
- Unmapped: 0

Note: The original REQUIREMENTS.md listed "113 total" in the coverage target. The actual requirement count is 153 — each individual REQ-ID block was counted; the original total was understated by 40 items (the arithmetic in the parenthetical was already correct at 153).

---
*Requirements defined: 2026-05-17*
*Last updated: 2026-05-17 after initialization*
