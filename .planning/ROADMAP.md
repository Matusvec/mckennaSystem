# Roadmap: UPBI Ignite — Operating System Rebuild

## Overview

Eleven phases transform a scattered WordPress + Airtable + Google Sheets + Google Forms stack into one integrated Next.js + Supabase operating system. Phase 0 closes eight pre-migration gates before any code is written. Phases 1–10 follow Tracks A–J from PROJECT_PLAN.md, with FERPA compliance work moved into Phases 1 and 4 (not deferred to Phase 10), consultant outreach starting in Phase 2, and the HNSW vector index built after Phase 3 populates the corpus. The critical path is Phase 1 → Phase 3 → Phase 5. Phases 2, 4, and 8 run in parallel with that path. Phase 10 is verification-of-compliance, not build-compliance.

## Phases

**Phase Numbering:**
- Integer phases (0–10): Full tracks from PROJECT_PLAN.md §7
- Decimal phases (X.Y): Urgent insertions only if needed mid-project

- [ ] **Phase 0: Pre-Track-A Gates** - Close 8 blockers before any migration runs
- [ ] **Phase 1: Data Foundation** - Schema live, Airtable migrated, compliance infrastructure in place
- [ ] **Phase 2: Coordinator Tools** - SBDC entry screen, coordinator CRM, consultant surface bootstrapped
- [ ] **Phase 3: Content Digitization** - Professor's workbook chunked, embedded, indexed, verified
- [ ] **Phase 4: Entrepreneur Operating System** - Dashboard, journey, step detail, milestones, FERPA UI
- [ ] **Phase 5: Financial Guide AI** - Chat, RAG, tools, eval suite, pilot rollout
- [ ] **Phase 6: Conversational Data Capture** - Chat-based follow-ups, progressive profiling, inactivity triggers
- [ ] **Phase 7: Mentor Matching + Cohort Layer** - Consultant matching, cohort visibility, session logging
- [ ] **Phase 8: Public Site + Forms** - Marketing site, design system, standalone forms, multilingual
- [ ] **Phase 9: SMS for International Cohorts** - Twilio outbound/inbound, escalation, opt-out
- [ ] **Phase 10: Polish + Launch** - Lighthouse audit, WCAG verification, compliance sign-off, public launch

## Phase Details

### Phase 0: Pre-Track-A Gates
**Goal**: All eight schema, compliance, model, and calendar blockers are closed before a single migration file touches production
**Depends on**: Nothing (first phase)
**Requirements**: GATE-01, GATE-02, GATE-03, GATE-04, GATE-05, GATE-06, GATE-07, GATE-08
**Success Criteria** (what must be TRUE):
  1. Anthropic DPA + Zero Data Retention request is in flight with enterprise sales (email sent, confirmation received)
  2. White-label / multi-tenancy decision is documented in writing; `tenant_id` column either added to migration files or explicitly deferred with written rationale
  3. Migration 7 (`20260415120007_ai_layer.sql`) has been edited: IVFFlat index replaced with HNSW (`m=16, ef_construction=200`) or deferred to a post-population script
  4. Migration 10 (`20260415120010_rls_policies.sql`) child-table RLS policies use `= ANY(ARRAY(...))` instead of `IN (SELECT ...)`
  5. All `claude-haiku-3-5` references replaced with `claude-haiku-4-5` across PROJECT_PLAN.md and code comments
**Plans**: 7 plans
  - [x] 00-01-PLAN.md — GATE-02: tenant_id reservation (migrations 3+4) + ADR-0001
  - [x] 00-02-PLAN.md — GATE-03: HNSW vector index (migration 7) + ADR-0002
  - [x] 00-03-PLAN.md — GATE-04: RLS ARRAY rewrite of 14 policies (migration 10) + ADR-0003
  - [x] 00-04-PLAN.md — GATE-05: Haiku 3.5 → 4.5 rename across 5 docs
  - [~] 00-05-PLAN.md — GATE-01 (Anthropic ZDR outreach) + GATE-07 (DPA inventory) [DRAFT MODE: artifacts staged; GATE-01 + GATE-07 open pending Mason's outreach + reply]
  - [~] 00-06-PLAN.md — GATE-06 (professor calendar) + GATE-08 (video hosting ADR-0004) [DRAFT MODE: email draft + calendar placeholder + ADR-0004 open stub; GATE-06 + GATE-08 open pending Mason's professor outreach + reply]
  - [ ] 00-07-PLAN.md — Closure: verify.sh + CLOSURE.md + REQUIREMENTS/STATE/PROJECT updates

### Phase 1: Data Foundation
**Goal**: Supabase schema is live with all compliance infrastructure, Airtable data is migrated and validated, and the first coordinators can authenticate
**Depends on**: Phase 0
**Requirements**: DATA-01, DATA-02, DATA-03, DATA-04, DATA-05, DATA-06, DATA-07, DATA-08, DATA-09, DATA-10, DATA-11, DATA-12, COMP-01, COMP-02, COMP-03, COMP-05, COMP-06, COMP-07, COMP-08, COMP-09, COMP-10, AUTH-01, AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-06, AUTH-07, AUTH-08
**Success Criteria** (what must be TRUE):
  1. A coordinator can sign in via magic link and land at `/coordinator`, or fall back to email/password; their session persists across browser refresh and expires after 30 minutes idle
  2. Row counts in Supabase match Airtable exports within the documented tolerance; the `airtable_archive` table holds 100% of raw source JSONB
  3. The `audit_log` table records every coordinator access of a participant record; an admin can query it and cannot delete rows
  4. An authenticated entrepreneur can request "export my data" and receive a Resend-delivered ZIP link within the system; a "delete my data" soft-delete flow exists with 30-day grace period
  5. Supabase region, pgvector version, and all five sub-processor DPA statuses are documented in a written data-residency record
**Plans**: TBD

### Phase 2: Coordinator Tools
**Goal**: Coordinators have a fast, reliable SBDC-style entry screen and a participant management surface; consultants can reach their Google Sheets from inside the app; consultant onboarding outreach is underway
**Depends on**: Phase 1
**Requirements**: COORD-01, COORD-02, COORD-03, COORD-04, COORD-05, COORD-06, COORD-07, COORD-08, COORD-09, COORD-10, COORD-11, COORD-12, CONS-01, CONS-02, CONS-03, CONS-04, CONS-05, MENT-07
**Success Criteria** (what must be TRUE):
  1. A coordinator can log 5 metric updates (sales, profit, employees, two step-status changes) during a 60-minute call without leaving the screen; the form autosaves drafts every 5 seconds
  2. A coordinator can quick-add a new participant (name, email, city, program class) in under 2 minutes during an intake call
  3. A coordinator can schedule a follow-up reminder against a participant and see it appear on their dashboard on the chosen date
  4. A coordinator can select multiple inactive participants and send a bulk nudge email in one action
  5. A consultant can reach their Google Sheets from `/consultant/sheets/[sheetId]` inside the new app without a separate login; their assigned mentor requests appear on the same page
**Plans**: TBD
**UI hint**: yes

### Phase 3: Content Digitization
**Goal**: The professor's 80-step workbook and lecture transcripts are chunked, embedded, and indexed in pgvector; the team can verify retrieval quality for representative queries before the chatbot is enabled
**Depends on**: Phase 1 (document_chunks table must exist)
**Requirements**: CONTENT-01, CONTENT-02, CONTENT-03, CONTENT-04, CONTENT-05, CONTENT-06, CONTENT-07
**Success Criteria** (what must be TRUE):
  1. Every one of the 80 steps has at least one structured chunk in `document_chunks` with verified metadata (`step_number`, `category`, `stage`, `content_type`)
  2. The HNSW index on `document_chunks.embedding` is built and shows non-zero recall on the 10 representative test queries in the admin verification tool
  3. The admin RAG verification tool at `/admin/eval/rag` returns ranked chunks with similarity scores for any query, and the team has approved retrieval quality for at least 20 representative entrepreneur questions
  4. The chatbot health-check assertion blocks session start when `document_chunks` row count is below threshold — this can be confirmed in a local dev environment
**Plans**: TBD
**UI hint**: yes

### Phase 4: Entrepreneur Operating System
**Goal**: Entrepreneurs can log in, complete conversational onboarding, navigate their 80-step journey, view professor content, celebrate milestones, and manage their AI consent and notification preferences
**Depends on**: Phase 1 (schema), Phase 2 (design system tokens established in coordinator UI)
**Requirements**: COMP-04, DASH-01, DASH-02, DASH-03, DASH-04, DASH-05, DASH-06, DASH-07, DASH-08, DASH-09, DASH-10, DASH-11, DASH-12, DASH-13, ADMIN-01, ADMIN-02, ADMIN-03
**Success Criteria** (what must be TRUE):
  1. An entrepreneur completes conversational onboarding (name, business name, stage, revenue range, employee count) and lands on a dashboard showing their current step, "Today's Focus" widget, and a cohort progress sliver — without filling a long form
  2. An entrepreneur navigating to Step 28 can read the professor's content, watch the embedded video, download the worksheet, log completion, and see three "Ask about this step" prompt suggestions that deep-link to the chat
  3. Completing a milestone step (28, 33, 48, 49, 58, or 78) triggers a full-screen acknowledgment and a downloadable certificate with the entrepreneur's name, step, date, and ND/UPBI branding
  4. An entrepreneur can view and edit their notification preferences, toggle the cohort median display, and see their in-app notification bell show recent activity
  5. An admin can view cross-cohort metrics at `/admin` and edit step content at `/admin/content`
**Plans**: TBD
**UI hint**: yes

### Phase 5: Financial Guide AI
**Goal**: The AI Financial Guide is live for a pilot cohort, grounded in the professor's curriculum, with tool-use, dual-pass extraction, conversation memory, eval suite, and cost controls in place
**Depends on**: Phase 3 (RAG corpus populated), Phase 4 (dashboard shell and AI consent flow exist)
**Requirements**: AI-01, AI-02, AI-03, AI-04, AI-05, AI-06, AI-07, AI-08, AI-09, AI-10, AI-11, AI-12, AI-13, AI-14, AI-15, AI-16, AI-17, AI-18, AI-19, AI-20, ADMIN-04, ADMIN-05
**Success Criteria** (what must be TRUE):
  1. An entrepreneur with AI consent can start a chat session, receive a streaming response grounded in the professor's curriculum (with a citation link to the relevant step page), and see extracted data ("I'm noting ~$4,500/month, 2 employees — confirm?") appear as a confirmation card before anything writes to the database
  2. The tool-use loop has a hard ceiling of 10 iterations; exceeding it produces a "let me get a coordinator" fallback instead of an infinite loop; all four tools return structured errors rather than throwing
  3. The eval suite runs on every deploy: extraction accuracy exceeds 90% on 50 synthetic conversations, guardrail compliance is 100% on 20 adversarial prompts, and grounding accuracy exceeds 80% on 30 citation tests
  4. The AI eval dashboard at `/admin/eval` shows cache hit rate, per-user token spend, guardrail events, and conversation feedback scores; a per-user alert fires if monthly token spend exceeds $20
  5. After 3 weeks of stable pilot operation, the Financial Guide is available to the next US cohort
**Plans**: TBD
**Research**: yes
**UI hint**: yes

### Phase 6: Conversational Data Capture
**Goal**: Chat-based check-ins replace the 6mo/Y1/Y2/Y3 survey forms, progressive profiling captures 1–3 fields per session, and inactivity triggers fire automatically
**Depends on**: Phase 5 (chatbot must be live and stable)
**Requirements**: CAPT-01, CAPT-02, CAPT-03, CAPT-04, CAPT-05
**Success Criteria** (what must be TRUE):
  1. A participant who reaches their 6-month post-program anniversary receives a chat-initiated check-in covering revenue, employees, key milestones, and current challenges — without filling a Google Form
  2. A participant who has been inactive for 30 days receives an inactivity-triggered "How's it going?" chat message with their current context pre-loaded
  3. Each chat session captures at most 1–3 new profile fields; no session presents an exhaustive form
  4. A logged-in entrepreneur signing up for a workshop completes the flow conversationally; a public user is routed to the standalone form page
**Plans**: TBD

### Phase 7: Mentor Matching + Cohort Layer
**Goal**: Coordinators can triage mentor requests, assign consultants by skill, and entrepreneurs can request help; cohort visibility is surfaced on the dashboard
**Depends on**: Phase 2 (coordinator inbox and consultant data), Phase 4 (dashboard entry point)
**Requirements**: MENT-01, MENT-02, MENT-03, MENT-04, MENT-05, MENT-06
**Success Criteria** (what must be TRUE):
  1. An entrepreneur can submit a help request at `/dashboard/help` by picking from a constrained need menu; the coordinator inbox shows the request with the top 3 consultant matches ranked by skill and industry overlap
  2. A coordinator can assign a consultant to a request in under 2 minutes; the consultant sees the request and participant context at `/consultant/requests`
  3. A consultant can log a session note after a mentor session; Haiku 4.5 extracts metric updates and step changes for coordinator confirmation before writing
  4. The cohort page at `/dashboard/cohort` shows anonymized peer progress (median completed step, recent peer milestone count) with no rank or leaderboard
**Plans**: TBD
**UI hint**: yes

### Phase 8: Public Site + Forms
**Goal**: The "Earned Authority" public site is live alongside the existing WordPress site, with all 80 steps browseable, standalone animated form pages, multilingual support, and SEO in place
**Depends on**: Phase 1 (Supabase data readable), Phase 4 (design system established)
**Requirements**: SITE-01, SITE-02, SITE-03, SITE-04, SITE-05, SITE-06, SITE-07, SITE-08, SITE-09, SITE-10, SITE-11, SITE-12, FORM-01, FORM-02, FORM-03, FORM-04, FORM-05, FORM-06, FORM-07, I18N-01, I18N-02, I18N-03, I18N-04, I18N-05, I18N-06, I18N-07
**Success Criteria** (what must be TRUE):
  1. A first-time visitor lands on the marketing homepage, sees the professor's name, photo, credentials, and program outcome metrics (e.g., "400+ entrepreneurs, 2.3x average Y1 revenue growth"), and can browse all 80 curriculum steps without logging in
  2. A public user completes the animated `/apply` form on a real cheap Android device (Moto E class) without jank; the data lands in Supabase; draft-and-resume works via email link
  3. The site renders in English, Spanish, and Swahili with all UI strings translated; a logged-in user's language preference is stored in their profile and applied to emails and subsequent sessions
  4. Lighthouse scores on the homepage and `/apply` page meet: Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95; the 404 page is branded and includes a skip-to-content link
  5. The new site coexists with the WordPress sites; the 301 redirect map is prepared and documented but not yet executed
**Plans**: TBD
**UI hint**: yes

### Phase 9: SMS for International Cohorts
**Goal**: International cohort participants receive monthly personalized outbound SMS, can reply with metrics, and coordinators are alerted after two unanswered attempts
**Depends on**: Phase 6 (data capture pipeline), Phase 8 (participant phone numbers and consent UI in place)
**Requirements**: SMS-01, SMS-02, SMS-03, SMS-04, SMS-05, SMS-06
**Success Criteria** (what must be TRUE):
  1. An active international participant receives a monthly outbound SMS personalized with their name and program context; the Twilio webhook signature is validated before any processing
  2. A participant who replies with a revenue figure has it parsed, logged to `participant_metrics` and the audit log, and confirmed back to the coordinator
  3. After 2 unanswered SMS attempts, the coordinator inbox shows a flag for that participant
  4. A participant who replies "STOP" is immediately opted out; no further messages are sent; the monthly per-cohort SMS spend alert fires at 75% of the configured cap
**Plans**: TBD

### Phase 10: Polish + Launch
**Goal**: The system passes Lighthouse and WCAG audits, ND FERPA/IRB review is cleared, coordinator training is complete, and the public launch is coordinated with McKenna Center communications
**Depends on**: All phases substantially complete
**Requirements**: LAUNCH-01, LAUNCH-02, LAUNCH-03, LAUNCH-04, LAUNCH-05, LAUNCH-06, LAUNCH-07, LAUNCH-08, LAUNCH-09
**Success Criteria** (what must be TRUE):
  1. Lighthouse audit passes on the 5 highest-traffic pages: Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95 — verified on a real cheap Android device (Moto E class or equivalent), not only DevTools throttle
  2. WCAG AA is verified on all pages; AAA is verified on primary text; `prefers-reduced-motion` is respected on all animated components
  3. ND FERPA/IRB review is cleared in writing; Anthropic DPA is executed; all audit log retention, DSAR, and "delete my data" flows pass end-to-end tests with synthetic accounts
  4. Coordinator training docs (written quick-reference + video walkthrough) are published; at least 5 real entrepreneurs have completed the onboarding flow in a pre-launch test
  5. Public launch announcement is coordinated with McKenna Center / Notre Dame communications
**Plans**: TBD
**UI hint**: yes

## Progress

**Execution Order:**
Phases execute in sequence (0 → 1 → 2 → ... → 10). Parallel tracks noted in dependencies: Phase 2 can run in parallel with Phase 3 once Phase 1 is complete; Phase 8 can begin design work alongside Phase 4.

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 0. Pre-Track-A Gates | 6/7 | In Progress (4 gates PARTIAL — see GATE-01, GATE-06, GATE-07, GATE-08) |  |
| 1. Data Foundation | 0/TBD | Not started | - |
| 2. Coordinator Tools | 0/TBD | Not started | - |
| 3. Content Digitization | 0/TBD | Not started | - |
| 4. Entrepreneur Operating System | 0/TBD | Not started | - |
| 5. Financial Guide AI | 0/TBD | Not started | - |
| 6. Conversational Data Capture | 0/TBD | Not started | - |
| 7. Mentor Matching + Cohort Layer | 0/TBD | Not started | - |
| 8. Public Site + Forms | 0/TBD | Not started | - |
| 9. SMS for International Cohorts | 0/TBD | Not started | - |
| 10. Polish + Launch | 0/TBD | Not started | - |

---
*Last updated: 2026-05-17 after Phase 0 planning*
