# UPBI Ignite — Operating System

A Next.js 16 + Supabase application replacing WordPress + Airtable for the UPBI
Ignite entrepreneur incubator at Notre Dame's McKenna Center for Human
Development.

> **Status:** UI scaffold is built end-to-end. Real Supabase + Anthropic + Resend
> wiring lands phase-by-phase. See [`.planning/AUTONOMOUS-PROGRESS.md`](./.planning/AUTONOMOUS-PROGRESS.md)
> for the current state of every surface.

## Quickstart

```bash
pnpm install
cp .env.local.example .env.local
pnpm dev        # http://localhost:3000
```

## Commands

| Command              | What it does                                       |
| -------------------- | -------------------------------------------------- |
| `pnpm dev`           | Start Next.js development server (Turbopack)       |
| `pnpm build`         | Production build (typecheck + compile + prerender) |
| `pnpm start`         | Serve the production build locally                 |
| `pnpm lint`          | ESLint with `--max-warnings 0`                     |
| `pnpm typecheck`     | TypeScript type-check without emitting             |
| `pnpm format`        | Prettier with Tailwind class sorting               |
| `pnpm validate:steps`| Assert the 80 Steps seed module is well-formed     |
| `pnpm db:types`      | Generate Supabase Database types (requires `supabase link`) |

## Routes (current)

### Public

- `/` — Marketing home (Named Expert + Outcome hero, 80-steps preview, professor placeholder)
- `/about` — Why Ignite exists, the McKenna Center, the professor, four operating principles
- `/programs` — All 80 steps with stage and milestone filters
- `/mentors` — Mentor network overview + "become a mentor" CTA
- `/contact` — Contact form with FAQ (logs to console; Resend wiring deferred)
- `/apply` — Multi-step animated application form (logs to console; persistence deferred)
- `/login` — Magic-link sign-in
- `/auth/callback`, `/auth/auth-code-error`, `/logout`

### Authenticated (`(authenticated)` route group, gated by `requireUser()`)

- `/dashboard` — Today's Focus + current step + progress + cohort median + Guide CTA
- `/steps` — All 80 steps with done/todo/milestone filters and current-step highlight
- `/steps/[number]` — Step detail with lecture/video placeholders + deep-link prompts to /guide
- `/progress` — Stage breakdowns + milestone tracker
- `/guide` — Financial Guide chat UI (mock LLM, real UI affordances)
- `/coordinator` — SBDC-style single-screen entry (autosave + quick-add)
- `/admin` — Program oversight tools menu
- `/admin/eval/rag` — RAG verification tool (mock retrieval, ready for HNSW)
- `/admin/eval` — Phase 5 threshold scorecard
- `/admin/content` — Step content editor with draft + send-for-review

### API

- `/api/guide` — Mock Financial Guide endpoint (returns canned responses exercising every UI affordance)

## Architecture decisions

**Tailwind v4 CSS-first.** Design tokens (colors, fonts, spacing, shadows,
easings) live in `app/globals.css` under `@theme`. No `tailwind.config.ts`.
See [`docs/design-system.md`](./docs/design-system.md) for the visual rules.

**Earned Authority design language.** Warm cream backdrop, ND navy primary,
ND gold reserved for ceremonial moments (eyebrow text + milestone badges),
amber for CTAs. Fraunces for display, Plus Jakarta Sans for body. Loaded via
`next/font/google` and exposed as `--font-display` / `--font-sans`.

**`proxy.ts` not `middleware.ts`.** Next.js 16 deprecated the `middleware`
export; `proxy.ts` exports `proxy`. The proxy only refreshes the session
cookie — route protection happens in the `(authenticated)` route group layout
via `requireUser()`.

**`motion` not `framer-motion`.** Using the v11+ renamed package. Import from
`motion/react`.

**Seed-data first.** The 80 Steps live in `lib/data/steps.ts` so the UI can
develop ahead of the Supabase schema being live. The `Step` interface mirrors
the eventual `DeliverableStepRow` column names; swap-in-place once
`pnpm db:types` reads the real database.

**No `shadcn init`.** Wrote shadcn-style primitives by hand under
`components/ui/` using Radix UI + CVA + `cn()`. `shadcn init` is currently
incompatible with Tailwind v4 CSS-first config.

## Repository layout

```
app/                          Next.js App Router
├── (authenticated)/          Route group — requires sign-in
│   ├── admin/                Admin tools (eval, content, RAG verification)
│   ├── coordinator/          SBDC entry screen
│   ├── dashboard/            Entrepreneur dashboard
│   ├── guide/                Financial Guide chat
│   ├── progress/             Progress visualisation
│   ├── steps/                80 steps list + detail pages
│   └── layout.tsx            Auth gate via requireUser()
├── api/guide/                Mock Financial Guide endpoint
├── auth/callback/            Supabase OAuth/OTP code exchange
├── login/                    Magic-link login UI
├── logout/                   Sign-out route handler
├── apply/, contact/, ...     Public marketing pages
└── layout.tsx                Root layout + Toaster + skip-link

components/
├── auth/                     SignOutButton
├── layout/                   SiteHeader, SiteFooter, AppShell, BrandMark
└── ui/                       Base shadcn-style primitives

lib/
├── data/steps.ts             80-step seed data
├── design/tokens.ts          TS mirror of the design tokens
├── supabase/                 server.ts, client.ts, middleware.ts, types.ts, auth.ts
└── utils.ts                  cn() helper

supabase/migrations/          11 SQL migrations (pre-Phase-1; need GATE-01 closed before push)

.planning/                    GSD planning artifacts (ROADMAP, REQUIREMENTS, phase plans, ADRs)
docs/                         Generated reference docs (design-system, 80-steps)
```

## Environment variables

Copy `.env.local.example` to `.env.local` and fill values. Production needs:

- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SITE_URL` (for magic-link `emailRedirectTo`)
- `ANTHROPIC_API_KEY` (Phase 5)
- `RESEND_API_KEY` (Phase 1/8 email)
- `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` (Phase 9 SMS)
- `POSTHOG_KEY` (Phase 10 analytics)

## Key reference documents

- [`PROJECT_PLAN.md`](./PROJECT_PLAN.md) — master plan (all 10 tracks, A–J)
- [`.planning/PROJECT.md`](./.planning/PROJECT.md) — GSD project state + requirements
- [`.planning/ROADMAP.md`](./.planning/ROADMAP.md) — 11-phase rollout plan
- [`.planning/AUTONOMOUS-PROGRESS.md`](./.planning/AUTONOMOUS-PROGRESS.md) — what got built this session and what remains
- [`migration_plan.md`](./migration_plan.md) — Airtable → Supabase migration (Phase 1)
- [`eightySteps.md`](./eightySteps.md) — the 80 Steps curriculum (Phase 3 / RAG source)
- [`docs/design-system.md`](./docs/design-system.md) — Earned Authority visual rules
- [`docs/80-steps.md`](./docs/80-steps.md) — human-readable step reference
