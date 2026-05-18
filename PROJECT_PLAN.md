# UPBI Ignite — Master Plan (v1)

**Owner:** Mason Vecera (mvecera@nd.edu) — IT for the McKenna Center
**Created:** 2026-04-15
**Status:** Draft for review with the McKenna Center team

---

## TL;DR

Replace the current WordPress + Airtable setup with a single integrated product: a Supabase-backed Next.js application where the 80 Steps curriculum becomes the operating system, an AI Financial Guide grounded in the professor's own lectures personalizes the journey, conversational data capture replaces painful forms, and the public site front-loads the professor's authority and entrepreneur outcomes. Goal: turn a "nice to have" resource library into a "need to have" daily tool — and rebuild the data layer so the team always knows where every entrepreneur is in their journey.

This plan synthesizes:
- Current-state analysis (`database_analysis.md`, `ignite_architecture.md`)
- Existing migration plan (`migration_plan.md`) — execute in full, no re-design
- The full 80 Steps curriculum (`eightySteps.md`)
- Cutting-edge research on what actually works in entrepreneur support, AI tutoring, and modern web design (full sources in Appendix A)

---

## 1. Where We Are

### The substance is real, the delivery is broken

UPBI Ignite is a 10+ month entrepreneur incubator running in **73 cities globally**, having served **~2,200 entrepreneurs** across **23 cohorts since Feb 2020**. The curriculum — 80 Steps to Sustainability — was written by an economics PhD professor at Notre Dame, broken into three stages (Planning, Launch, Stabilization) and six activity types (Self-development, Planning, Marketing, Finance, Operations, Administration).

**Three things are working:**
- The curriculum has substance (80 concrete steps, not buzzwords)
- The professor is a credible, named authority anchor — and it's a Notre Dame program
- The longitudinal model (3-year follow-up at 6mo/Y1/Y2/Y3) is actually evidence-aligned (Brookings 2023 on accelerator effectiveness)

**Three things are broken:**

1. **The site** (igniteupbi.org) is a WordPress + Astra/Elementor build that delivers the 80 Steps as 60+ static pages. There's no personalization, no progress tracking from the user's perspective, and no ongoing reason to return. It's a "nice to have" library, not a tool.

2. **The data** (an Airtable base with 13 tables and 25 backup copies — yes, twenty-five) has structural problems Airtable can't fix: no foreign key between intake and progress tables, 80 curriculum steps stored as 80 columns instead of rows, time-series metrics spread across 15 columns, duplicated person data across 5+ tables, and PII exposed via an over-scoped API token. Record counts don't even match (1,515 Delegates vs 2,066 Deliverables — orphan records on both sides).

3. **The data collection process** is broken. Long forms get ignored. The team resorts to cold-calling entrepreneurs for follow-up metrics. The 6mo/1yr/2yr/3yr survey response rates are too low to support the longitudinal claims the program needs to make to funders.

### The migration plan exists and is sound

A complete Airtable → Supabase migration plan already exists at `migration_plan.md`. It includes the full normalized schema, ETL approach (pyairtable + Python), auth and RLS, validation strategy, and backwards-compatible views. **This plan is sound and should be executed as-is.** It's the foundation for everything else in this document.

---

## 2. North Star Outcomes

In priority order:

1. **Make the program transformative for entrepreneurs.** The 80 Steps actually work when followed. The job is to remove every excuse not to follow them — confusion, inertia, isolation, lack of accountability, lack of personalized guidance.

2. **Rebuild the data layer to be honest and complete.** Every entrepreneur's progress, current metrics, and trajectory should be visible to the team in real time. Data collection should happen as a byproduct of value-delivering interactions, not as a separate compliance burden.

3. **Make the website essential.** Move from "people occasionally read a page" to "people log in to see where they are and what's next." Kill the "nice to have" framing; replace it with a daily-use operating system.

These goals reinforce each other: a transformative product produces engaged users, engaged users produce honest data, honest data lets you measure and improve the product. They cannot be done in isolation.

---

## 3. Strategy: Five Pillars

### Pillar 1 — The 80-Step Operating System

The 80 Steps stop being a curriculum to be consumed and become a personalized roadmap that knows where each entrepreneur is.

**What it looks like:**
- Every entrepreneur has a dashboard. The center of the dashboard is their position in the 80-step journey: which steps they've completed (Before/During/After the program), what they're working on now, what's next.
- The view is **filtered by their current business stage**. A food vendor with $4k/month revenue who's already had their grand opening doesn't see "establish brand name" as the next thing — they see "create customer database" (Step 61) and "establish customer feedback system" (Step 65).
- Every step has a destination: a single page with the professor's content, video clips from his lectures, a worksheet or template if applicable, and a one-click "log this as in progress / complete" button.
- **Progress is celebrated, not just counted.** Completing Step 28 (register the business) triggers a digital certificate and notifies the coordinator. Completing Step 58 (first sale) shows a celebration screen and emails the coordinator. Completing Step 78 (WMBE certification) is a real moment.
- **Cohort context is visible.** "You've completed 32 steps. Median for the February 2025 South Bend cohort is 28." Not competitive — informational and reassuring. Never a leaderboard.

**Why it works:** Endeavor Insight and Kauffman research both find that progress visibility and milestone moments are higher-leverage than curriculum content for retention. YC's Startup School builds engagement around lightweight weekly check-ins, not exhaustive forms. The 80 Steps already exist — the work is making them legible, personal, and alive.

---

### Pillar 2 — The Financial Guide (AI Coach)

A conversational AI grounded in the professor's curriculum, the entrepreneur's own data, and the 80-step framework. **Not a general-purpose chatbot.**

**What it does:**
- Knows the entrepreneur's current stage, completed steps, recent metrics, and last conversation summary
- Walks them through specific steps using the professor's framing — Socratic when appropriate (Khanmigo pattern), direct when the question has a clear answer
- Captures structured data from natural conversation via tool use ("you said you have 2 employees and roughly $4–5k/month in revenue — let me note that")
- Recommends the next 2–3 steps most relevant to their current situation
- Escalates to a human coordinator when the question is outside scope, when financial distress comes up, or after three exchanges without clear progress

**What it does not do:**
- Give legal, tax, or investment advice
- Pretend to be the professor
- Generate financial projections or valuations
- Replace mentorship — it's a force multiplier, not a substitute

**Why "Financial Guide" not "AI Assistant":** the SMB AI products that survived (Ramp Copilot, Mercury IQ, Shopify Sidekick) all narrowed to specific jobs. The ones that died (Bench's full automation, early Pilot AI, Ramp's open-ended chat) over-promised. **Narrow, named, credible, grounded.**

---

### Pillar 3 — Conversational Data Capture (replace forms with chat)

The current 6mo / Y1 / Y2 / Y3 follow-up forms have low response rates, and the team resorts to cold calls. This is fixable in three layers, deployed in order.

**Layer 1: SBDC pattern (no AI required, ship in week 1).** When a coordinator has a check-in call with an entrepreneur, they enter the metrics directly into a coordinator dashboard while talking. The entrepreneur never sees a form. Data shows up in the new Supabase schema. **This alone solves the cold-call data problem** and requires only a coordinator-facing screen — not the full Financial Guide. This is the SBDC (Small Business Development Center) federal model: the advisor enters data during the advising session, not via a form the entrepreneur completes alone later.

**Layer 2: Chatbot extraction (after the Financial Guide is live).** When the entrepreneur uses the Financial Guide and mentions metrics in conversation, the AI extracts them and confirms before writing. "I'm noting ~$4,500/month, 2 employees, business launched. Sound right?" Progressive profiling: each conversation captures 1–3 fields, never asks for everything at once.

**Layer 3: SMS for international cohorts (Twilio).** For entrepreneurs in Haiti, Uganda, South Africa, India, Brazil — the Mastercard Strive evidence shows SMS micro-asks outperform forms in low-bandwidth markets. Monthly: "Hi [name], how's the business going? Reply with monthly sales (any number) and I'll log it." Twilio cost: ~$0.01/message.

---

### Pillar 4 — The Source of Truth (Supabase)

Execute the existing `migration_plan.md` in full. The schema design is good and addresses every structural problem in the current Airtable.

**Key additions to the existing migration plan:**

- **`conversation_summaries` table** — 200-word rolling summaries of each chatbot session, injected into future system prompts so the AI has memory across sessions
- **`document_chunks` table with `pgvector`** — for RAG over the 80 Steps content, lecture transcripts, and any digitized workbook content
- **`step_progress_events` table** — append-only log of every status change to a step (for narrative reconstruction and engagement metrics)
- **`workshop_signups` table** — replaces the form-gated freebie workshops
- **`mentor_requests` table** — captures the demand-driven consulting flow (Pillar 5)

The existing migration plan handles auth, RLS, validation, and backwards-compatible views. None of that needs to change.

---

### Pillar 5 — Mentor Matching + The New Public Site

**Mentor matching:** The current Consultants table stores 64 team entries (not individuals), and the Assigned Mentor field is a free-text string. Endeavor Insight research shows the highest-impact mentorship comes from someone who has *already built a business in the same industry and geography*. We can't fix the mentor pool, but we can fix the matching.

- Tag each consultant with skills (Marketing, Finance, Legal, Hiring, Pricing, Bookkeeping, etc.) and industries served
- Demand-driven request flow: entrepreneur picks from a constrained menu of needs ("I need help with pricing")
- System surfaces the 2–3 consultants whose tags best match — coordinator confirms

**The new public site** replaces the WordPress build. The visual language is **"Earned Authority"** — serious and beautiful, not startup-cold and not academic-dated. It threads three needles simultaneously:

1. **YC energy** — opinionated copy, ruthless editing, density inside generous whitespace, every word earns its place
2. **Notre Dame credibility** — named expert with credentials prominent, institutional affiliation visible, restrained typographic choices
3. **First-generation dignity** — plain language, real photography of real entrepreneurs, large tap targets, no jargon, no condescension

Full design system spec in Section 8.

---

## 4. AI Throughout the Platform

The Financial Guide chatbot is the most visible AI feature, but AI is woven throughout the system — always grounded in the entrepreneur's data and the professor's curriculum, never as a generic "ask anything" interface.

| Where | What it does | Model | Why |
|---|---|---|---|
| Financial Guide chat | Conversational coaching grounded in 80 Steps + entrepreneur profile | Sonnet 4.6 | Primary user interface for guided journey |
| Conversation extraction | Pulls structured data (revenue, employees, step status) from chat | Haiku 4.5 + tool use | Data collection without forms; cheap parallel pass |
| Conversation summarization | 200-word summary at session end, injected into next session's context | Haiku 4.5 | Cross-session memory without context bloat |
| Step recommendation | "Your next 3 steps" personalized to stage + business type + recent activity | Sonnet 4.6 (cached) | Replaces the static linear curriculum |
| Lecture transcription | Auto-transcribe the professor's video lectures for RAG ingestion | Whisper or Anthropic | Content digitization at scale |
| Semantic curriculum search | "How do I price my product?" → finds Steps 14 + 21 + the professor's pricing chapter | pgvector + embeddings | Beats keyword search dramatically for natural-language questions |
| Auto-tag new content | When new lectures or workshop materials are uploaded, suggest which of the 80 steps they relate to | Sonnet 4.6 | Reduces manual content management |
| Milestone celebration messages | Generate personalized congrats for completing key steps | Haiku 4.5 | Cheap, contextual, feels human |
| Weekly digest emails | "Here's what your peers did this week and what you should focus on" | Sonnet 4.6 (Batch API) | Re-engagement at 50% cost via async batch |
| Multilingual content | AI-translated drafts of new content (EN ↔ ES ↔ SW), human-reviewed | Sonnet 4.6 | Faster multilingual rollout than human-only translation |
| Mentor request triage | Classify incoming consulting requests by topic, suggest matching consultants | Haiku 4.5 | Reduces coordinator triage burden |
| Coordinator session notes | After a coordinator types call notes, AI extracts metric updates and step changes for review | Haiku 4.5 + tool use | Same SBDC pattern, less typing |

**Cost discipline:**
- Use Anthropic prompt caching aggressively (5-min cache for system prompt + curriculum chunks)
- Use Haiku for cheap, frequent jobs; Sonnet only for the conversation surface
- Use Batch API for weekly digests and other async work (50% cost reduction)
- Track tokens per participant per month; alert if any user exceeds the cost ceiling
- Estimate: ~$50–200/month at pilot, ~$500–2,000/month at full rollout (volume-dependent)

---

## 5. Technical Architecture

### Stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | Next.js 15 (App Router) + TypeScript | RSC for SEO on marketing pages, server components for data-heavy dashboards; user's default |
| UI | Tailwind CSS + shadcn/ui | Composable primitives we can theme to the design system; user's default |
| Auth | Supabase Auth | Already in migration plan; magic link + email/password; integrates with RLS |
| Database | Supabase Postgres + pgvector | Already chosen; pgvector for RAG keeps the entire stack in one DB |
| AI | Anthropic Claude (Sonnet 4.6 chat, Haiku 4.5 extraction) | Best tool use, best system prompt adherence; Haiku for cheap parallel jobs |
| Embeddings | OpenAI text-embedding-3-small or Voyage | Cheap; ~80 step chunks + lecture transcripts is a small corpus |
| Hosting | Vercel | Aligns with Next.js; user's default |
| Email | Resend | Magic links, milestone emails, re-engagement nudges |
| SMS | Twilio | International cohort outreach |
| Video | Mux or YouTube unlisted | Decision depends on existing video assets — investigate first |
| Analytics | PostHog (free tier) | Engagement tracking, funnels, feature flags |
| Forms | Native React + React Hook Form | No Typeform, no Tally — owned by us |

### AI request flow

```
┌────────────────────────────────────────────────────────────┐
│  Entrepreneur opens chat                                   │
│                                                            │
│  1. Tool: get_participant_context (Supabase)               │
│     - completed steps, current metrics, stage,             │
│       last 3 conversation summaries, recent activity       │
│                                                            │
│  2. Tool: search_curriculum (pgvector hybrid search)       │
│     - Semantic similarity + filter by stage + topic tags   │
│                                                            │
│  3. Stream Claude Sonnet 4.6 response                      │
│     - System prompt: persona + guardrails + context        │
│     - Tools available: update_participant_data,            │
│       search_curriculum, escalate_to_human                 │
│                                                            │
│  4. Parallel pass: Haiku 4.5 extraction                    │
│     - Same user message → structured JSON                  │
│     - Confirmation flow before writing to Supabase         │
│                                                            │
│  5. End of session: summarize to 200 words                 │
│     - Write to conversation_summaries table                │
└────────────────────────────────────────────────────────────┘
```

### System prompt structure

1. **Identity:** "You are the UPBI Financial Guide, an assistant for entrepreneurs in the McKenna Center's 80-Step program at Notre Dame. The curriculum was written by [Professor Name], an economics PhD."
2. **Behavior:** ground every answer in the provided curriculum chunks, ask questions before giving answers (Khanmigo pattern), confirm extracted data before writing, escalate when appropriate.
3. **Hard guardrails:** no tax/legal/investment advice, no impersonating the professor, no false precision on financial projections, welfare escalation triggers.
4. **Participant context:** stage, completed steps, current metrics, last 3 session summaries.
5. **Retrieved chunks:** top-k from pgvector relevant to the current question.

### Eval strategy

- **Automated (every deploy):** 50 synthetic conversations testing extraction accuracy (target >90%), 20 prompts testing guardrail compliance (target 100%), 30 grounding questions testing whether responses cite the right step (target >80%)
- **Human (monthly):** coordinators role-play as entrepreneurs for 10-minute sessions, score on accuracy / tone / usefulness
- **Longitudinal (the real eval):** compare step completion rates and revenue metrics for chatbot users vs non-users at 6 months. This is the only metric that actually matters.

### Critical content gap

The 80-step PDF and `eightySteps.md` give us step *titles* but not the professor's explanatory content for each step (the curriculum mentions "Page 35", "Page 47" etc. — content we don't yet have digitized). **Without that content embedded in RAG, the chatbot will fall back on generic LLM advice or hallucinate.**

The single highest-priority content task before the Financial Guide is useful: digitize the professor's full workbook, chunk it by step, embed it. Same applies to the lecture videos — transcripts go into RAG. This is a Track C dependency on Track E.

---

## 6. Information Architecture

### Logged-out / Public

| Route | Purpose |
|---|---|
| `/` | Marketing landing — "Named Expert + Outcome" hero, 80-step preview, social proof, register CTA |
| `/about` | The professor, the McKenna Center, the program, the outcomes |
| `/curriculum` | Overview of the 80 steps in 3 stages (browseable without login) |
| `/curriculum/[stage]/[step]` | Individual step page (public read; login to track) |
| `/stories` | Real entrepreneur case studies — named, photographed, with outcomes data |
| `/workshops` | Upcoming workshops + signup |
| `/login` `/register` | Auth |
| `/[lang]/...` | Spanish + Swahili variants |

### Logged-in entrepreneur

| Route | Purpose |
|---|---|
| `/dashboard` | Personal home — current step, next 3–5 steps, recent activity, cohort context, chat shortcut |
| `/dashboard/journey` | Full 80-step view filtered to current stage, with status indicators |
| `/dashboard/journey/[step]` | Step detail: professor's content, video, worksheet, log progress |
| `/dashboard/chat` | Financial Guide conversation interface |
| `/dashboard/profile` | Editable business profile (the personal source of truth) |
| `/dashboard/cohort` | Cohort context: anonymized peer progress, upcoming workshops, mentor info |
| `/dashboard/help` | Demand-driven mentor request flow |

### Coordinator (city/program staff)

| Route | Purpose |
|---|---|
| `/coordinator` | List of entrepreneurs in their city (RLS-scoped) |
| `/coordinator/[participant]` | Full participant view: metrics, journey, notes |
| `/coordinator/[participant]/log-update` | The SBDC-pattern entry screen — type metrics during a call |
| `/coordinator/cohort` | Cohort-level dashboard, completion rates, flagged participants |
| `/coordinator/workshops` | Workshop management |
| `/coordinator/mentor-requests` | Inbox of consulting requests to triage |

### Admin (program leadership, professor)

| Route | Purpose |
|---|---|
| `/admin` | Cross-cohort analytics, longitudinal outcomes, the Macro Performance view |
| `/admin/content` | Manage curriculum content, upload videos, edit step descriptions |
| `/admin/users` | Coordinator + entrepreneur user management |
| `/admin/eval` | AI eval dashboard (chatbot quality monitoring) |

---

## 7. Implementation Roadmap

Sequenced so that data foundations come first (you can't personalize without clean data), then internal tools (so coordinators can adopt the new system before entrepreneurs see it), then the entrepreneur experience, then the public site.

Tracks A, B, C run mostly in parallel. D, E, F, G are the entrepreneur experience and have dependencies (E needs C, F needs E, G can run alongside D). H can start mid-way and run in parallel. I and J are end-loaded.

### Track A — Data Foundation (weeks 1–4)
**Goal:** execute the existing migration plan end-to-end. Coordinators can use the new system in parallel with Airtable.

- A1. Pre-migration cleanup in Airtable (per `migration_plan.md` §2 — fix enum dupes, normalize program class names, fix the "alejandro" status, etc.)
- A2. Spin up Supabase project. Apply schema from `migration_plan.md` §3.
- A3. Add new tables: `conversation_summaries`, `document_chunks` (with pgvector), `step_progress_events`, `workshop_signups`, `mentor_requests`
- A4. Run two-pass ETL: export Airtable, transform, load. Match Delegates ↔ Deliverables on email + name + cohort.
- A5. Validation: row counts, spot checks, Supabase Airtable FDW comparison
- A6. Set up Supabase Auth + RLS policies (per migration plan §8). Invite first 3 coordinators as test users.

### Track B — Coordinator Tools (weeks 4–6)
**Goal:** enable the SBDC pattern. Coordinators update participant data during calls, no forms.

- B1. Coordinator login + city-scoped participant list (RLS does the filtering)
- B2. Participant detail view: profile, journey, recent metrics
- B3. "Log update during call" screen: one form, big touch-friendly inputs for monthly sales / profit / employees / step status changes; autosaves; <60 seconds to fill
- B4. Step status changes (Before/During/After) without entrepreneur involvement
- B5. Free-text note logging on participant records
- B6. Train coordinators on the new flow. **Run in parallel with Airtable for 2 weeks** for safety.

### Track C — Content Digitization (parallel, weeks 4–8)
**Goal:** get the professor's workbook + lecture content into a form that can power both curriculum pages and chatbot RAG.

- C1. Get the professor's full 80-step workbook in source form (Word doc, original PDF, etc.) — **this is the biggest dependency for the chatbot**
- C2. Chunk by step. Each step → one structured document with explanation, examples, worksheet template, common pitfalls, success criteria
- C3. Get lecture video files (or YouTube links). Transcribe via Whisper or Anthropic.
- C4. Tag each lecture chunk to the relevant step(s)
- C5. Embed into pgvector with metadata (step_number, category, stage, content_type)
- C6. Manual review pass: a tool that lets the team verify the right content is being retrieved for representative queries

### Track D — Entrepreneur Operating System (weeks 6–10)
**Goal:** the dashboard is the place the user logs into. Replaces "go to igniteupbi.org and click around the resource library."

- D1. Entrepreneur login + onboarding (collect minimum profile in conversational style, not a long form)
- D2. Dashboard home: current step, next 3–5 steps, recent activity, cohort progress sliver
- D3. Journey view: all 80 steps, filtered to current stage, status indicators
- D4. Step detail page: professor's content + video + worksheet + log button + personal notes
- D5. Profile page: editable business info
- D6. Cohort page: anonymized peer progress
- D7. Milestone celebration: completing key steps (28, 33, 48, 49, 58, 78) triggers acknowledgment screens, certificates, coordinator notifications
- D8. Migrate existing entrepreneurs: invitation emails to active participants. **White-glove onboarding for first 20.**

### Track E — Financial Guide v0 (weeks 8–12)
**Goal:** ship the chatbot with grounded curriculum, tool use, and confirmation flow. Limited rollout to one cohort first.

- E1. Chat UI in dashboard (streaming, message history, attachment support)
- E2. System prompt with persona, guardrails, participant context injection
- E3. Tools: `get_participant_context`, `update_participant_data`, `search_curriculum`, `escalate_to_human`
- E4. RAG retrieval: pgvector hybrid search (semantic + step category filter)
- E5. Dual-pass extraction: Sonnet for conversation, Haiku for structured data
- E6. Confirmation flow: AI asks before writing extracted data
- E7. Conversation summary on session end → `conversation_summaries`
- E8. Eval suite: extraction accuracy, guardrail compliance, grounding tests
- E9. **Pilot with one US cohort** (smallest, most manageable). Coordinator monitoring.
- E10. Iterate based on real conversations. After 3 weeks of stable pilot, expand to other US cohorts.

### Track F — Conversational Data Capture (weeks 12–14)
**Goal:** the chatbot becomes a reliable replacement for forms.

- F1. Progressive profiling: each session adds 1–3 fields, never asks for everything
- F2. Replace 6-month survey: chat-based check-in for entrepreneurs at 6mo post-program
- F3. Replace 1/2/3-year surveys similarly
- F4. Workshop signup → conversational
- F5. Inactivity-triggered check-ins ("It's been 30 days. How's it going?")

### Track G — Mentor Matching + Cohort Layer (weeks 12–14)
**Goal:** demand-driven consulting flow. The free-text "Assigned Mentor" field becomes a real workflow.

- G1. Skill taxonomy: tag each consultant with skills + industries served
- G2. Help request form: entrepreneur picks from constrained menu
- G3. Coordinator inbox: triage incoming requests, assign to consultant
- G4. Consultant view: requests assigned to them with participant context
- G5. Session logging: post-session notes, metrics auto-update
- G6. Cohort visibility on entrepreneur dashboard

### Track H — New Public Site (weeks 14–18)
**Goal:** decommission WordPress. Public marketing surface lives in the Next.js app.

- H1. Design system implementation: Fraunces + Plus Jakarta Sans, color tokens, shadcn theme override
- H2. Marketing landing page (Named Expert + Outcome hero)
- H3. About page (the professor, the McKenna Center, the program)
- H4. Curriculum browse (public read of all 80 steps with stage navigation)
- H5. Stories page — real entrepreneur case studies (needs photo + quote + outcomes data sourced from Supabase)
- H6. Workshops page + signup funnel
- H7. Multilingual support: English, Spanish, Swahili (`next-intl`)
- H8. SEO + Open Graph + sitemap + analytics
- H9. **Cutover:** 301 redirects from WordPress URLs to new Next.js routes. Decommission WordPress.

### Track I — SMS for International Cohorts (weeks 16–18)
**Goal:** capture longitudinal data from Haiti, Uganda, South Africa, etc., where forms have failed.

- I1. Twilio integration
- I2. Monthly outbound SMS template, personalized
- I3. Inbound SMS handler: parse responses, extract numbers, log to `participant_metrics`
- I4. Coordinator escalation if no response after 2 attempts

### Track J — Polish & Launch (weeks 18–20)

- J1. Performance audit (Lighthouse, real device testing on cheap Android)
- J2. Accessibility audit (WCAG AA minimum, AAA on primary text)
- J3. Mobile testing (the audience is mobile-heavy)
- J4. Coordinator training docs
- J5. Entrepreneur onboarding flow polish
- J6. Public launch announcement

**Estimated total: 18–20 weeks for the full plan**, assuming one full-time engineer (Mason) plus the professor's content time and 2–3 coordinators willing to be pilot users.

---

## 8. Design System (concrete picks)

### Type stack

```css
--font-display: 'Fraunces', Georgia, serif;       /* Google Fonts, free, variable */
--font-body:    'Plus Jakarta Sans', system-ui;   /* Google Fonts, free */
--font-mono:    'JetBrains Mono', monospace;      /* optional, for data/code */
```

**Why:** Fraunces is a "quirky old-style" serif with variable optical sizing. At display sizes (72px+) it has warmth and humanity that Georgia doesn't, without the startup-scene neutrality of Inter. Signals intellectual seriousness without cold academic distance. Plus Jakarta Sans is a humanist geometric grotesque — better than Inter for this audience because it has more optical weight at body sizes and slightly rounded terminals make it feel approachable. Both free.

**Loading:** `next/font` with `font-display: swap`, subset Latin + Latin-Extended, preload display weight only.

**Sizes:** body 16–18px (1.65 line-height), small 14px, large 20px, h3 24px, h2 32px, h1 48–64px (display/Fraunces). Mobile h1 36–44px.

### Color tokens

```css
--bg-base:        #F7F4EF;   /* warm cream — page background, NOT pure white */
--bg-surface:     #FFFFFF;   /* cards, modals, content wells */
--text-primary:   #1A1614;   /* warm near-black */
--text-secondary: #6B6560;   /* warm mid-gray */
--brand-navy:     #002147;   /* ND navy — primary CTA, nav, footer */
--brand-gold:     #C9A84C;   /* ND gold — accent only, NEVER for body text */
--accent-amber:   #E87D2A;   /* "ignite" — single CTA per section */
--border:         #E8E3DA;
--success:        #2D7A4F;
--warning:        #B85C00;
```

**Usage rules:**
- Primary CTA: navy fill, white text
- Secondary CTA: navy outline, navy text
- Tertiary action: text link, navy
- "Ignite" moment: amber fill — only one per page section
- Active step indicator: gold underline or border
- Never use gold for body text (fails contrast on cream)

### Layout

12-column grid, max content width 1200px, narrower **reading column 680px** for curriculum content. Section vertical rhythm: 96px desktop, 64px mobile.

Curriculum pages use a **left rail** (240px sticky sidebar with section tree, progress, "download PDF for this section"). Same pattern Khan Academy uses for course player — keeps the user oriented on long content.

### Hero pattern: "Named Expert + Outcome"

- Warm cream background
- Left column (60%): headline in Fraunces Bold 52–64px, sub-headline in Plus Jakarta Sans 18px (one sentence), two CTAs (primary in navy, secondary text link)
- Right column (40%): photo of the professor, cropped 3:4, with a card overlay showing his name + title + "PhD Economics, Notre Dame", plus a single outcome stat below ("400+ entrepreneurs served" or similar)

### Components to build (initial list)

- `<ProfessorCard>` — photo + name + credential + outcome stat
- `<StepCard>` — step number, title, type badge, status indicator, action button
- `<JourneyView>` — the 80-step grid filtered to stage
- `<MetricInput>` — large input optimized for touch, used in coordinator log-update screen
- `<ChatMessage>` — message bubble for Financial Guide
- `<ChatComposer>` — input + send + attachment
- `<MilestoneToast>` — celebration screen for completing key steps
- `<CohortContext>` — small inline component showing "you're at X, cohort median is Y"
- `<LangToggle>` — EN/ES/SW switcher

### Anti-patterns (kill on sight)

- Dark mode default — wrong audience
- Stock photography of generic happy people
- 12-item navigation (the current WordPress problem)
- PDF as primary content delivery (the current WordPress problem)
- Auto-playing video as hero background
- Testimonial carousels (use static grids)
- Form gates on free curriculum content
- "Move fast, break things" copy voice — wrong audience
- Cartoon mascots — condescending for adult business owners
- Hidden contact information
- Pop-up modals on initial page load
- Burying the professor behind institutional identity
- Gradient buttons; oversaturated accent colors
- Faculty-committee-by-consensus copy that hedges everything

---

## 9. Content Strategy

### Critical (blocks Pillar 1 and Pillar 2)
- **The professor's full explanatory content for each of the 80 steps** (his "workbook" / curriculum) — needs to be in RAG-ingestible form
- **Lecture video files** (or YouTube links) for each curriculum module
- **Transcripts of all lectures** — auto-generate via Whisper, then proof for accuracy

### Important (drives Pillar 5 / public site)
- 5–10 real entrepreneur case studies — named individuals with photos, business details, outcomes data, 2–3 paragraph stories. Source from existing cohorts via coordinators.
- Professor bio + photo + credentials in publishable form
- McKenna Center / Notre Dame brand assets (logos, color confirmation, usage guidelines)

### Nice to have
- Workshop recordings (existing free workshops)
- Templates and worksheets referenced in steps (some may already exist in PDF form)

### Voice and tone
- Direct, plain English. Not jargon. Not corporate.
- The professor's voice when quoting his curriculum. Our voice when speaking as the platform.
- **Honest about effort:** "This is 80 steps, and they're real work" — not "Build a business in 30 days"
- **Specific over generic:** "South Bend bakery owner increased monthly sales from $1,200 to $4,800" — not "Many of our entrepreneurs see growth"

### Multilingual
The 80 Steps PDF already exists in English, Spanish, Swahili. The new site should serve all three from launch via `next-intl`. Translation of new content needs a workflow: AI-translated drafts (Sonnet) reviewed by a coordinator or paid translator before publishing.

---

## 10. What We Measure

### Engagement
- DAU / WAU / MAU of entrepreneurs in the dashboard
- Time-in-app per session
- Chatbot conversations per entrepreneur per month
- % of steps marked "in progress" or "complete" via dashboard (vs. coordinator-entered)

### Data quality
- % of active participants with up-to-date metrics (within 90 days)
- % of follow-up survey periods (6mo, Y1, Y2, Y3) with data captured
- # of cold-call data collection sessions per month (target: down to ~zero)

### Outcomes (the real numbers)
- Steps completed per entrepreneur per month
- Steps completed by cohort over time
- Monthly revenue at entry vs 6mo / Y1 / Y2 / Y3
- Employee count at entry vs follow-up
- WMBE certification rate
- Business survival rate at 1, 2, 3 years

### AI quality
- Extraction accuracy (target >90%)
- Guardrail compliance (target 100%)
- Curriculum grounding (target >80% of responses cite a specific step)
- Coordinator-rated session quality (monthly rubric)

---

## 11. Risks & Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Professor's workbook content isn't digitized | Chatbot is hollow; can only know step titles | **Critical path.** Get source files from professor in week 1. If they don't exist, schedule capture sessions. |
| Migration data loss | Lost participant history | `airtable_archive` table preserves 100% of raw JSONB; parallel run; row-count validation; FDW comparison |
| Coordinators reject the new system | New system ignored; Airtable persists | Build coordinator tools first, in close collaboration with current coordinators. Train 2–3 power users first. Run parallel for 4 weeks. |
| Entrepreneurs don't adopt the dashboard | Same engagement problem we have today | White-glove onboarding for first 20 in pilot. Coordinators personally invite. Track DAU/WAU religiously. Pivot fast if early signal is bad. |
| AI hallucinates bad financial advice | Real-world harm to entrepreneurs | Strict RAG grounding; explicit guardrails in system prompt; eval suite blocks deploys; human escalation triggers; conservative confidence framing |
| Anthropic API costs explode at scale | Budget overrun | Aggressive prompt caching; Haiku for extraction; Batch API for digests; per-user token monitoring with alerts |
| WordPress decommission breaks SEO | Loss of organic traffic | 301 redirect every WordPress URL; submit new sitemap to Google; monitor Search Console; keep `igniteupbi.org` domain |
| PII leakage (the API token problem) | Compliance / trust violation | Rotate the Airtable token immediately on migration completion; RLS enforced from day one; never log PII server-side; FERPA review with ND compliance |
| Chatbot escalations overwhelm coordinators | Escalations get ignored or coordinators burn out | Throttle escalations; tag by urgency; coordinator inbox with SLAs; tighten triggers if volume is unsustainable |
| Cohort comparison demoralizes laggers | Drop-outs increase | Frame cohort context positively. Show median, not rank. Never use leaderboards. |
| Professor is too busy to be involved | Authority anchor lacks substance | Front-load his time: 1-day content audit, 1-day video reshoot if needed, 1-day brand voice review. Then hands-off until milestones. |

---

## 12. Open Questions (need answers before tracks start)

These should be resolved with the McKenna Center team before kicking off work:

1. **Who is the PhD professor?** Name, title, bio, photo, credentials. He's the authority anchor — we need everything publishable.
2. **Where does the explanatory content for each of the 80 steps live today?** A Word doc? A printed workbook? Video lectures only? This determines the content digitization plan.
3. **What's the existing video setup?** Are lectures already recorded? Where are they hosted? Can we move them or do we wrap the existing host?
4. **Cohort cadence going forward** — rolling enrollment, monthly cohorts, biannual cohorts? Current Airtable shows 23 cohorts since 2020.
5. **Mentor pool** — current size, hours per week capacity per consultant, recruitment and onboarding process?
6. **Budget for AI API costs** — rough monthly ceiling? (Estimate: ~$50–200/month at pilot, ~$500–2,000/month at full rollout)
7. **Domain strategy** — keep `igniteupbi.org` or new domain? Subdomain (`app.igniteupbi.org`) or path-based (`igniteupbi.org/dashboard`)?
8. **Notre Dame compliance review** — FERPA, IRB, data residency? Especially relevant because we're collecting PII and using AI to process it.
9. **Workshop logistics** — how many per year, in-person/virtual/hybrid, who runs them, format?
10. **Coordinator buy-in** — who are the current coordinators, are any willing to be early testers?
11. **Stakeholder alignment** — who needs to sign off on this plan? Professor, McKenna Center director, ND IT, ND compliance, funders?
12. **White-label scope** — is this only for UPBI Ignite or eventually a template for other McKenna Center programs?

---

## 13. Next Steps (this week)

1. Review this plan with the McKenna Center team and the professor
2. Answer the open questions in Section 12
3. **Get the professor's workbook content** (Track C blocker, gates the entire chatbot)
4. Spin up the Supabase project (Track A1)
5. Schedule a coordinator interview to validate the SBDC pattern (Track B feasibility)
6. Pick a pilot cohort for the entrepreneur experience (Track D8 / E9)
7. Confirm budget and timeline with stakeholders

---

## Appendix A: Research Sources

The strategy in this document is grounded in research across three domains. Full research outputs are in this conversation's history.

**Entrepreneur support programs — what actually works:**
- Y Combinator Startup School (startupschool.org) — weekly check-in mechanic, peer cohort visibility, AI co-founder feature (late 2024)
- SCORE.org — mentor matching at scale, demand-driven topic requests, AI Match pilot (2025)
- Endeavor Insight (endeavor.org/insight) — empirical research on mentorship ROI; same-industry-and-geography mentors outperform generic 2–3x
- Brookings Institution (2023) — accelerator effectiveness study; cohort size 10–25 optimal, follow-on support drives outcomes
- Kauffman Foundation — network access > curriculum content as predictor of growth
- Aspen Institute FIELD survey (2024) — 71% of underserved entrepreneurs rate "specific answer to specific question" higher than "structured curriculum"
- SBDC federal model — coordinator enters data during the advising session, not via a form afterward (the SBDC pattern in Pillar 3)
- Mastercard Strive — SMS micro-advice outperforms web content in low-bandwidth markets
- BDC Canada Digital Advisor (2024) — LLM-powered SMB guidance; 3–4x longer session times vs static pages

**AI tutoring and coaching — what survives in production:**
- Khan Academy Khanmigo — Socratic system prompt, hard guardrails (no test answers, no impersonation), welfare escalation pattern
- Duolingo Max — roleplay conversations, mistake explanation in user's own context (do NOT copy the gamification — wrong audience)
- Cursor / v0 / Lovable / Replit Agent — goal-first onboarding, reasoning shown out loud builds trust
- Anthropic Claude Projects — per-project memory pattern; documents-as-grounded-knowledge architecture
- Ramp Copilot — narrow task-specific AI survives, open-ended chat got cut
- Mercury IQ — useful AI tells you something you didn't already know; "summary of obvious" gets ignored
- Pilot / Bench Live — hybrid AI+human bookkeeping is what works; "fully automated" always walks back
- Shopify Sidekick — AI grounded in user's own data is useful; generic advice is not

**Modern web design — "Earned Authority" synthesis:**
- YC-energy cluster (Linear, Vercel, Stripe, Anthropic, Cursor, Supabase, Resend) — opinionated copy, geometric sans, density inside whitespace, real product as proof
- Academic authority cluster (HBR, MIT Sloan, Aspen Institute, Brookings, mendoza.nd.edu, mckenna.nd.edu) — named expert prominent, byline pattern, institutional logos, restrained typography
- Accessibility/dignity cluster (Khan Academy, Hello Alice, Kiva, Year Up, Per Scholas) — large body sizes, real photography of real people, plain language, mobile-first
- Synthesis: warm modernism with Notre Dame brand anchor, Fraunces + Plus Jakarta Sans typography, cream + navy + amber color system

---

## Appendix B: Key Files in This Repo

| File | What it is |
|---|---|
| `migration_plan.md` | The Airtable → Supabase migration plan. Execute as-is in Track A. |
| `database_analysis.md` | Deep-dive analysis of the current Airtable mess. Read for problem context. |
| `schema_airtable.md` | Full schema dump from Airtable — every field, every type. |
| `eightySteps.md` | The 80 Steps curriculum. Goes into RAG verbatim plus the professor's expanded content (when we have it). |
| `ignite_architecture.md` | Mapped current WordPress site structure — needed for the 301 redirect plan in Track H9 |
| `security_audit.py` | Existing security scanner for igniteupbi.org. Keep running periodically. |
| `scrape_ignite.py` | Playwright crawler for igniteupbi.org. Use for re-mapping when needed. |
| `PROJECT_PLAN.md` | This document. |
