<!-- refreshed: 2026-05-17 -->
# Architecture

**Analysis Date:** 2026-05-17

---

## Important: Pre-Implementation Workspace

This is **not a running application**. It is a planning and tooling workspace. The "architecture" described in the sections below has two distinct layers:

1. **Current de facto architecture** — what exists and runs today: Python audit/scrape scripts, Airtable as source-of-truth, WordPress as the public-facing site, and a complete Supabase schema that has been authored but not yet applied to a live project.
2. **Planned target architecture** — the Ignite Operating System Rebuild: a Next.js 15 + Supabase + Anthropic Claude application described in `PROJECT_PLAN.md` and partially scaffolded in `supabase/`.

No Next.js application, no API routes, no React components, and no deployment exist yet. Read `PROJECT_PLAN.md` before making any architectural decision.

---

## Current De Facto Architecture

### System Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                   CURRENT PUBLIC SURFACE                     │
├──────────────────────────────┬──────────────────────────────┤
│  igniteupbi.org (WordPress)  │      upbi.org (static)       │
│  Astra/Elementor, PHP, Nginx │      standard HTML site      │
│  SiteGround hosting, JS WAF  │                              │
└──────────────────────────────┴──────────────────────────────┘
                  ↑ (manual content publishing)
┌─────────────────────────────────────────────────────────────┐
│              CURRENT SOURCE OF TRUTH (Airtable)             │
│  Base: apptv5NI2vDYRFBcH (SBEAP Database)                   │
│  13 tables, ~7,000 records, 25+ manual backup copies        │
│  API: personal access token (AIRTABLE_ACCESS_TOKEN in .env) │
└─────────────────────────────────────────────────────────────┘
                  ↑ (pyairtable reads, planned ETL writes)
┌─────────────────────────────────────────────────────────────┐
│             THIS WORKSPACE (Python scripts + docs)           │
├──────────────────┬──────────────────┬───────────────────────┤
│ security_audit.py│    scrape.py     │  scrape_ignite.py     │
│ audit any URL    │  upbi.org BFS    │  igniteupbi.org BFS   │
│ → timestamped .md│  → upbi_         │  Playwright bypass    │
│   report         │    structure.md  │  → ignite_            │
│                  │                  │    architecture.md    │
└──────────────────┴──────────────────┴───────────────────────┘
```

### Current Data Flow

```
Airtable (live source of truth)
  └─ Airtable API (via AIRTABLE_ACCESS_TOKEN)
       └─ pyairtable + Python ETL (planned, Track A)
            └─ Supabase Postgres (target, schema authored in supabase/)
                 └─ Next.js application (planned, Tracks B–J)
```

---

## Python Script Architecture

### `security_audit.py`

**Invocation:**
```bash
python3 security_audit.py                        # defaults to https://igniteupbi.org
python3 security_audit.py https://upbi.org       # custom target
```

**Entry point:** `TARGET = sys.argv[1] if len(sys.argv) > 1 else "https://igniteupbi.org"` (line 14)

**Scoring system:**
- Starts at `score = 100` (line 36)
- Deducts per finding: CRITICAL −25, HIGH −15, MEDIUM −8, LOW −3 (lines 906–909)
- Grade boundaries: A≥90, B≥80, C≥70, D≥60, F<60 (line 911)
- Score is clamped at 0: `score = max(0, score)` (line 909)

**Result accumulation:**
- All findings are appended to `results: list[dict]` via `add_result(category, status, finding, detail, severity)` (line 49)
- Severity buckets: CRITICAL / HIGH / MEDIUM / LOW / INFO

**Session reuse:**
- `SESSION = requests.Session()` (line 19) is a module-level singleton shared across all checks
- `SESSION.verify = False` intentionally disables SSL verification (line 20) — do not "fix" this; it is required to probe endpoints with cert issues
- `urllib3.disable_warnings()` (line 22) silences the resulting InsecureRequestWarning

**Checks performed (in order):**
1. Connectivity & fingerprinting (CMS, tech stack, WordPress version, plugins)
2. Security headers (HSTS, X-Frame-Options, CSP, X-Content-Type-Options, etc.)
3. SSL/TLS analysis (HTTPS redirect, HSTS, cert expiry, old TLS version probes)
4. DNS & email security (SPF, DMARC, DKIM, DNSSEC, CAA)
5. HTTP methods & CORS (OPTIONS/PUT/DELETE/TRACE, cross-origin reflection)
6. Sensitive files & endpoints (35+ WordPress-specific and generic paths)
7. Rate limiting (10 rapid requests, X-Forwarded-For bypass test)
8. User enumeration (?author=1, REST API, oEmbed, RSS)
9. Cookie security (Secure, HttpOnly, SameSite flags)
10. WordPress-specific (wp-admin, REST API, wp-cron, XML-RPC, debug output)
11. Information disclosure (leaky headers, HTML comments, inline JS secrets)
12. Additional attack surface (open redirects, Host header injection, clickjacking)

**Output:**
- ANSI-colored terminal output (true color + Unicode, Linux-compatible)
- Timestamped markdown report: `security_audit_{DOMAIN}_{YYYYMMDD}_{HHMM}.md` written to the repo root

**Shell dependency:** `run_cmd()` (line 77) shells out to `dig` and `nslookup` for DNS checks — requires these system tools.

---

### `scrape.py`

**Invocation:**
```bash
python3 scrape.py    # hardcoded to https://upbi.org
```

**Crawl pattern:** BFS over internal links using `collections.deque`, two passes (discovery then full scrape). Skips non-HTML assets by extension.

**Output:** `upbi_structure.md` in repo root. Captures: page title, H1/H2/H3 structure, nav links, form fields.

**Limitation:** Uses plain `requests` — blocked by SiteGround JS WAF. Not suitable for `igniteupbi.org`.

---

### `scrape_ignite.py`

**Invocation:**
```bash
python3 scrape_ignite.py    # hardcoded to https://igniteupbi.org
```

**Crawl pattern:** Same BFS logic but uses Playwright (Chromium headless) to bypass SiteGround's JS challenge. Waits 2 seconds per page for content hydration; additional 5 second wait if a robot/challenge title is detected.

**Output:** `ignite_architecture.md` in repo root. Captures: title, H1/H2 headings, nav structure (with depth nesting), footer links, full site map.

**Dependency:** `playwright install chromium` required after `pip install playwright`.

---

## Planned Target Architecture (Ignite Operating System Rebuild)

Source of truth: `PROJECT_PLAN.md`. The 18–20 week implementation plan is divided into Tracks A–J.

### Planned Stack

| Layer | Choice |
|-------|--------|
| Frontend | Next.js 15 (App Router) + TypeScript |
| UI | Tailwind CSS + shadcn/ui |
| Auth | Supabase Auth (magic link + email/password) |
| Database | Supabase Postgres + pgvector |
| AI Chat | Anthropic Claude Sonnet 4.6 |
| AI Extraction | Anthropic Claude Haiku 3.5 + tool use |
| Embeddings | OpenAI text-embedding-3-small (vector(1536)) |
| Hosting | Vercel |
| Email | Resend |
| SMS | Twilio (international cohorts, Track I) |
| Video | Mux or YouTube unlisted (TBD) |
| Analytics | PostHog |

### Planned Application Layers

```
┌──────────────────────────────────────────────────────────────┐
│  PUBLIC SITE (Track H)                                       │
│  Next.js App Router — marketing, curriculum browse, auth     │
│  Routes: / /about /curriculum /stories /workshops /login     │
├─────────────────────────┬────────────────────────────────────┤
│  ENTREPRENEUR DASHBOARD │  COORDINATOR TOOLS (Track B)       │
│  (Track D)              │  /coordinator/*                    │
│  /dashboard/*           │  City-scoped via RLS               │
├─────────────────────────┼────────────────────────────────────┤
│  FINANCIAL GUIDE        │  ADMIN (Track D/G)                 │
│  (Track E)              │  /admin/*                          │
│  /dashboard/chat        │  Cross-cohort analytics            │
│  Claude Sonnet 4.6      │  AI eval dashboard                 │
└─────────────┬───────────┴──────────────┬─────────────────────┘
              │                          │
              ▼                          ▼
┌─────────────────────────────────────────────────────────────┐
│            SUPABASE POSTGRES (Track A)                       │
│  Auth + RLS + pgvector                                       │
│  Schema: supabase/migrations/ (11 migration files)           │
│  Seed: supabase/seed.sql (all 80 steps)                      │
└─────────────────────────────────────────────────────────────┘
```

### AI Request Flow (Financial Guide)

From `PROJECT_PLAN.md` §5:

```
Entrepreneur opens chat
  │
  ├─ 1. get_participant_context (tool call → Supabase)
  │       completed steps, current metrics, stage,
  │       last 3 conversation summaries, recent activity
  │
  ├─ 2. search_curriculum (tool call → pgvector hybrid search)
  │       semantic similarity + filter by stage + topic tags
  │
  ├─ 3. Stream Claude Sonnet 4.6 response
  │       System prompt: persona + guardrails + participant context
  │       Tools: update_participant_data, search_curriculum, escalate_to_human
  │
  ├─ 4. Parallel pass: Haiku 3.5 extraction (same user message → structured JSON)
  │       Confirmation flow before writing to Supabase
  │
  └─ 5. End of session: summarize to 200 words
          Write to conversation_summaries table
```

**Model assignment:**
- Sonnet 4.6 — chat interface, step recommendations, weekly digests (Batch API), auto-tagging content
- Haiku 3.5 — extraction, summarization, milestone celebration messages, mentor request triage, coordinator session note extraction

---

## Supabase Schema (Migration Files)

The `supabase/` directory contains a complete, ordered schema authored on 2026-04-15. Migrations are applied in numeric order; none have been applied to a live project yet.

### Migration Sequence

| File | Purpose |
|------|---------|
| `supabase/migrations/20260415120001_extensions_and_helpers.sql` | Enables `vector`, `pg_trgm`, `citext`; defines `update_updated_at()` trigger function |
| `supabase/migrations/20260415120002_enums.sql` | All Postgres enum types: `participant_status`, `business_stage`, `program_stage`, `deliverable_status`, `metric_period`, `consultant_tier`, `premises_type`, `help_area`, `user_role` |
| `supabase/migrations/20260415120003_lookup_tables.sql` | Reference tables: `cities` (73 cities), `program_classes`, `deliverable_steps` (80 steps as rows), `business_types`, `industries`, `genders`, `ethnicities`, `age_groups`, `skill_sets` |
| `supabase/migrations/20260415120004_participants_and_progress.sql` | Core domain: `participants` (merges Airtable Delegates + Deliverables + Drop Outs + Baltimore), `participant_deliverables` (80 steps as rows), `participant_metrics` (time-series as rows), `follow_up_surveys`, junction tables |
| `supabase/migrations/20260415120005_consultants.sql` | `consultants`, `consultant_skills`, `consultant_industries`, `consultant_teams`, `participant_consultants` |
| `supabase/migrations/20260415120006_partners_resources_archive.sql` | `partners`, `resources`, `airtable_archive` (JSONB rollback safety net) |
| `supabase/migrations/20260415120007_ai_layer.sql` | `document_chunks` (pgvector RAG corpus, `vector(1536)`), `conversations`, `conversation_messages`, `conversation_summaries`, `step_progress_events` (append-only audit log) |
| `supabase/migrations/20260415120008_engagement.sql` | `workshops`, `workshop_signups` (anon insert allowed), `mentor_requests` (demand-driven consulting flow) |
| `supabase/migrations/20260415120009_auth_and_profiles.sql` | `user_profiles` (extends `auth.users` with role/city scoping), auto-create trigger `on_auth_user_created`, RLS helper functions: `my_role()`, `my_city_id()`, `my_participant_id()`, `my_consultant_id()` |
| `supabase/migrations/20260415120010_rls_policies.sql` | RLS enabled on all 35+ tables; policies for admin/coordinator/entrepreneur/consultant roles; anon insert allowed for workshop signups; lookup tables public-readable for unauthenticated marketing site |
| `supabase/migrations/20260415120011_views.sql` | `v_delegates_wide` (backwards-compatible flat view), `v_macro_performance` (replaces the 217-column Airtable analytics table), `v_completion_by_category`, `v_participant_dashboard` (denormalized, used by the entrepreneur dashboard) |

### Seed Data

`supabase/seed.sql` — inserts all 80 deliverable steps with `step_number`, `code` (D001–D080), `title`, `category` (S/P/M/F/O/A/M&O), `stage` (planning/launch/stabilization), and `page_ref` (workbook page number). Apply after all migrations.

### RLS Access Matrix

| Role | participants | deliverables | metrics | conversations | lookup tables |
|------|-------------|--------------|---------|---------------|---------------|
| admin | all | all | all | all | all (write) |
| coordinator | own city only | city's participants | city's participants | city's participants | read-only |
| entrepreneur | self only (SELECT) | own (read+write) | own (SELECT) | own only | read-only |
| consultant | assigned participants (SELECT) | — | — | — | read-only |
| anon | — | — | — | — | read-only (public) |

Entrepreneurs can write `participant_deliverables` directly (marking steps complete from the dashboard). Writes to `participant_metrics` and `participants` go through application-level service role to control which columns can be updated.

---

## Data Migration: Airtable → Supabase

Planned as Track A (weeks 1–4). Full plan in `migration_plan.md`.

**Structural problems being solved:**

| Airtable Problem | Supabase Solution |
|-----------------|-------------------|
| 80 steps stored as 80 columns | `participant_deliverables` table: (participant_id, step_id, status) |
| Time-series metrics as 15 columns | `participant_metrics` table: (participant_id, period, monthly_sales, ...) |
| Delegates ↔ Deliverables no FK (1,515 vs 2,066 records) | Matched on `lower(trim(email))`, fallback to name+cohort; orphans in `airtable_archive` |
| PII exposed via over-scoped API token | RLS from day one; token rotated post-migration |
| 25+ manual backup copies | `airtable_archive` JSONB table + Supabase point-in-time recovery |

**ETL approach:** pyairtable → JSON export → Python transform → Supabase load. Two-pass validation: row counts + Supabase Foreign Data Wrapper comparison against live Airtable.

---

## Implementation Tracks (18–20 weeks total)

From `PROJECT_PLAN.md` §7:

| Track | Weeks | Depends On | Description |
|-------|-------|-----------|-------------|
| A — Data Foundation | 1–4 | — | Execute `migration_plan.md` end-to-end |
| B — Coordinator Tools | 4–6 | A | SBDC-pattern entry screen, city-scoped participant list |
| C — Content Digitization | 4–8 | — | Professor's workbook → RAG chunks → pgvector |
| D — Entrepreneur OS | 6–10 | A, B | Dashboard, 80-step journey view, milestone celebrations |
| E — Financial Guide v0 | 8–12 | C | Chatbot with tool use, extraction, confirmation flow |
| F — Conversational Data Capture | 12–14 | E | Replace 6mo/Y1/Y2/Y3 forms with chat |
| G — Mentor Matching + Cohort Layer | 12–14 | D | Skill taxonomy, demand-driven request flow |
| H — New Public Site | 14–18 | D | Decommission WordPress, 301 redirects per `ignite_architecture.md` |
| I — SMS International Cohorts | 16–18 | E | Twilio integration for Haiti, Uganda, South Africa, etc. |
| J — Polish & Launch | 18–20 | All | Lighthouse, accessibility, mobile, coordinator training |

**Critical path blocker:** Track C (content digitization) gates Track E (Financial Guide). Without the professor's workbook chunked into pgvector, the chatbot falls back to generic LLM output. This is the single highest-priority pre-work item.

---

## Information Architecture (Planned Routes)

From `PROJECT_PLAN.md` §6:

**Public (unauthenticated):** `/`, `/about`, `/curriculum`, `/curriculum/[stage]/[step]`, `/stories`, `/workshops`, `/login`, `/register`, `/[lang]/...`

**Entrepreneur (authenticated):** `/dashboard`, `/dashboard/journey`, `/dashboard/journey/[step]`, `/dashboard/chat` (Financial Guide), `/dashboard/profile`, `/dashboard/cohort`, `/dashboard/help`

**Coordinator:** `/coordinator`, `/coordinator/[participant]`, `/coordinator/[participant]/log-update`, `/coordinator/cohort`, `/coordinator/workshops`, `/coordinator/mentor-requests`

**Admin:** `/admin`, `/admin/content`, `/admin/users`, `/admin/eval`

---

## Architectural Constraints

- **Threading:** Python scripts are single-threaded; `scrape.py` and `scrape_ignite.py` use sequential BFS (not async). `security_audit.py` makes blocking `requests` calls sequentially.
- **SSL verification disabled:** `SESSION.verify = False` in `security_audit.py` is intentional — do not revert. The script needs to probe endpoints that may have certificate issues.
- **No shared state between scripts:** Each script is a standalone module; no imports between them.
- **Supabase RLS is enforced from day one:** No application code should bypass RLS by using the service role for reads that should be scoped. Service role is used only for writes that need to override RLS (e.g., coordinator writing metrics for an entrepreneur).
- **pgvector index:** `ivfflat` with `lists=100` — tune to `sqrt(rowcount)` once the corpus is populated.
- **Multilingual:** English, Spanish, Swahili. The 80 Steps PDF exists in all three. New content uses `next-intl`; `document_chunks.language` column ('en'/'es'/'sw') gates RAG retrieval.

## Anti-Patterns

### Using Airtable as a long-term source of truth
**What happens:** Coordinators continue adding data to Airtable after the migration begins.
**Why it's wrong:** Creates divergence that is expensive to reconcile. The parallel-run window (2 weeks per `migration_plan.md`) must be bounded.
**Do this instead:** Hard cutover after validation pass — freeze Airtable writes on cutover date, run the FDW comparison, then decommission write access.

### Building the Financial Guide without Track C content
**What happens:** The chatbot is deployed without the professor's workbook in pgvector.
**Why it's wrong:** Responses fall back to generic LLM output, breaking the core promise of "grounded in the professor's curriculum." This is the single largest product risk.
**Do this instead:** Block Track E on Track C completion. Do not open the chatbot to entrepreneurs until at least Stage I content (steps 1–27) is embedded.

### Skipping RLS on new tables
**What happens:** A new table is added in a future migration without enabling RLS.
**Why it's wrong:** Data from all participants becomes visible cross-city; PII leaks.
**Do this instead:** Every table that holds participant data must appear in `20260415120010_rls_policies.sql` or its successor. The pattern is established — follow it.

---

*Architecture analysis: 2026-05-17*
