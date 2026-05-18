# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an IT administration and security audit workspace for **UPBI (Urban Partnership for Business Innovation)** — specifically the websites **upbi.org** and **igniteupbi.org**. The project includes security auditing tools, web scraping utilities, and Airtable data schema documentation for UPBI's business incubator program.

This is **not** a traditional application codebase — it's a collection of standalone Python scripts and reference documents used for IT auditing and data management. **The active work in 2026 is the Ignite Operating System Rebuild — see next section.**

## Active Initiative: Ignite Operating System Rebuild

The defining project for this repo is replacing the current WordPress + Airtable stack with a single integrated Next.js + Supabase application. The full plan lives in **`PROJECT_PLAN.md`** — read it before making any architectural decisions.

**One-line vision:** turn a "nice to have" resource library into a "need to have" daily operating system for entrepreneurs, with the 80 Steps curriculum as the spine, an AI Financial Guide grounded in the professor's lectures as the personalization layer, and conversational data capture replacing painful forms.

**Five strategic pillars:**
1. **80-Step Operating System** — personalized dashboard filtered by business stage; milestone celebration; cohort visibility (not leaderboards)
2. **Financial Guide AI** — narrow, named, grounded chatbot. Sonnet 4.6 for chat + Haiku 4.5 for extraction. Tool use for structured data writes. Hard guardrails (no tax/legal/investment advice, welfare escalation). Khanmigo-style Socratic. Not a general "ask anything" interface.
3. **Conversational data capture** — three layers: (a) SBDC pattern where coordinators type metrics during calls; (b) chatbot extraction with confirmation flow; (c) SMS micro-asks for international cohorts (Twilio, Mastercard Strive evidence)
4. **Source of truth in Supabase** — execute `migration_plan.md` as-is; add `conversation_summaries`, `document_chunks` (pgvector), `step_progress_events`, `workshop_signups`, `mentor_requests`
5. **New public site** — "Earned Authority" design language: Fraunces + Plus Jakarta Sans, warm cream + ND navy + ND gold + amber accent, "Named Expert + Outcome" hero pattern. Replaces igniteupbi.org WordPress entirely.

**Implementation tracks (~18–20 weeks total, see `PROJECT_PLAN.md` §7 for detail):**
- A: Data Foundation (execute migration plan)
- B: Coordinator Tools (SBDC entry screen)
- C: Content Digitization (professor's workbook → RAG) — **critical-path blocker for Track E**
- D: Entrepreneur Operating System (the dashboard)
- E: Financial Guide v0 (chatbot pilot)
- F: Conversational Data Capture
- G: Mentor Matching + Cohort Layer
- H: New Public Site (replaces WordPress)
- I: SMS for international cohorts
- J: Polish & Launch

**Stack:** Next.js 15 (App Router) + TypeScript + Tailwind + shadcn/ui, Supabase (Postgres + Auth + RLS + pgvector), Anthropic Claude (Sonnet 4.6 + Haiku 4.5), Vercel, Resend, Twilio, PostHog. No Typeform — forms are owned by us.

**Single biggest risk:** the professor's explanatory content for each of the 80 steps isn't yet digitized (the curriculum mentions page references to a workbook we don't have). Without that in RAG, the chatbot is hollow. Get this content first.

**Key open questions** (`PROJECT_PLAN.md` §12 has the full list): name/bio of the PhD professor, where his workbook lives today, video hosting, cohort cadence, mentor pool capacity, AI budget ceiling, ND compliance review (FERPA/IRB), domain strategy.

## Key Files

### Scripts
- `security_audit.py` — Comprehensive website security scanner (headers, SSL/TLS, DNS/email, CORS, cookies, rate limiting, user enumeration, clickjacking). Takes a target URL as CLI argument, defaults to `https://igniteupbi.org`. Outputs timestamped markdown reports.
- `scrape.py` — Requests/BeautifulSoup crawler for `https://upbi.org`. Outputs `upbi_structure.md`.
- `scrape_ignite.py` — Playwright-based crawler for `https://igniteupbi.org` (SiteGround serves a JS challenge that defeats plain `requests`, so this one needs a headless browser). Outputs `ignite_architecture.md`.

### Reference documents (source of truth — read before advising)
- **`PROJECT_PLAN.md`** — Master plan for the Ignite Operating System Rebuild. Read this before any architecture, design, or feature work. Synthesizes everything below.
- `migration_plan.md` — Airtable → Supabase (Postgres) migration plan for the SBEAP base. Primary planning document for Track A; execute as-is.
- `database_analysis.md` — Deep-dive analysis of the SBEAP Airtable base: field semantics, data quality issues, token scope. Read for problem context.
- `schema_airtable.md` — Full Airtable schema for UPBI's SBEAP Database (`apptv5NI2vDYRFBcH`). Every field, every type — the source of truth for what we're migrating away from.
- `ignite_architecture.md` — Mapped site architecture for igniteupbi.org (WordPress + Astra/Elementor on Nginx/SiteGround). Needed for the 301 redirect plan in Track H.
- `eightySteps.md` — The "80 Steps to Sustainability" curriculum (3 stages: Planning / Launch / Stabilization). Goes into RAG verbatim plus the professor's expanded workbook content when we have it.
- `upbi_ignite_outerhtml.html` — Raw saved DOM of igniteupbi.org home page, for offline inspection.
- `security_audit_*.md` — Generated security audit reports (timestamped).

## Running Scripts

```bash
# Security audit (default target: igniteupbi.org)
python3 security_audit.py
python3 security_audit.py https://upbi.org   # custom target

# Site structure scrapers (each is hardcoded to its own domain)
python3 scrape.py           # upbi.org         → upbi_structure.md
python3 scrape_ignite.py    # igniteupbi.org   → ignite_architecture.md
```

### Python Dependencies

- `security_audit.py` / `scrape.py`: `requests`, `beautifulsoup4` (plus stdlib `ssl`, `socket`, `subprocess` for `dig`/`nslookup`).
- `scrape_ignite.py`: `playwright` — install browsers with `playwright install chromium` after `pip install playwright`.

```bash
pip install requests beautifulsoup4 playwright
playwright install chromium
```

## Environment

- `.env` contains `AIRTABLE_ACCESS_TOKEN` — a personal access token with full create scope across 25 Airtable bases. Treat it as high-privilege; never echo it into generated reports or commits.

## Architecture Notes

- `security_audit.py` uses a scoring system starting at 100, deducting points per finding. Results are categorized by severity (CRITICAL/HIGH/MEDIUM/LOW/INFO) and collected into a structured markdown report.
- The audit script disables SSL verification (`SESSION.verify = False`) intentionally to test endpoints that may have cert issues — do not "fix" this.
- `scrape.py` uses plain `requests`, but igniteupbi.org is behind a SiteGround JS challenge, so `scrape_ignite.py` uses Playwright instead. If a scraper returns empty/challenge HTML, switch to the Playwright variant rather than debugging headers.
- The Airtable schema tracks individual entrepreneurs through the 80-step program, with fields for business metrics (sales, profit, employees) at multiple time intervals (entry, 6mo, Y1, Y2, Y3). `database_analysis.md` and `migration_plan.md` are the current working documents for the Airtable → Supabase migration — update them in place rather than creating parallel docs.
- Scripts use ANSI color output for terminal display (true color + Unicode supported).

## Working Style in This Repo

- This is a working notebook, not a shipped product — there are no tests, no build system, no linter, no package manifest. Don't add scaffolding that isn't already here.
- Generated artifacts (`security_audit_*.md`, `upbi_structure.md`, `ignite_architecture.md`, `upbi_ignite_outerhtml.html`) are checked in as evidence of point-in-time state. Don't delete old ones when regenerating; let them accumulate timestamped.
