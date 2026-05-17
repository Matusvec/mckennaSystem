# Technology Stack

**Project:** UPBI Ignite Operating System Rebuild
**Researched:** 2026-05-17
**Confidence:** HIGH — all versions verified against npm registry and official docs

---

## Verified Model IDs (Anthropic)

This is the most critical section to get right. Verified against Anthropic's official model overview page (https://platform.claude.com/docs/en/about-claude/models/overview) on 2026-05-17.

| Use | Model ID | Alias | Notes |
|-----|----------|-------|-------|
| Chat (Financial Guide) | `claude-sonnet-4-6` | `claude-sonnet-4-6` | Dateless format — pinned snapshot, not evergreen. Best speed/intelligence tradeoff. |
| Extraction + summarization | `claude-haiku-4-5-20251001` | `claude-haiku-4-5` | Fastest model, 200k context, $1/$5 per MTok. Haiku 3.5 was retired 2026-02-19 — do not use. |

**Critical note:** The existing migration file `supabase/migrations/20260415120007_ai_layer.sql` (line 76) references `claude-haiku-4-5` in a code comment — which is actually the correct alias. However, it also mentions `claude-haiku-4-5 etc` — ensure all application code uses the verified IDs above. Haiku 3.5 (`claude-haiku-3-5-*`) is retired. The correct extraction model is Haiku **4.5**.

---

## Recommended Stack

### Framework

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Next.js | **16.2.6** | Full-stack framework | npm `next` latest is 16.x. Project was planned against Next.js 15 but Next.js 16 is now stable with the same App Router — migrate forward. Breaking changes are minor (async params now enforced, `middleware.ts` → `proxy.ts` rename). Turborepo 2.0 integration is tighter in v16. |
| TypeScript | **5.x** (bundled with Next.js) | Type safety | Next.js 16 ships with TS 5. Use `strict: true` + `target: "ES2022"`. Include `.next/types/**/*.ts` in `tsconfig.json` for generated route types. |
| React | **19.2** (peer dep of Next.js 16) | UI runtime | React 19.2 is now stable in Next.js 16. Use Server Components for data-heavy pages (dashboard, step detail, coordinator list). Client Components only where you need interactivity or browser APIs. |

**Single-package vs monorepo:** Use a **single `package.json` application** — not a monorepo. There is only one application surface (Next.js app). A monorepo adds overhead (Turborepo setup, inter-package builds, workspace protocol) without benefit at this scope. The consultant Google Sheets embed is not a separate package — it's an iframe or link. Defer monorepo consideration to v2 if a separate mobile app or shared library emerges.

### UI Layer

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Tailwind CSS | **4.3.0** | Utility-first styling | v4 is the stable current release (v4.3 shipped 2026-05-08). CSS-first config (no `tailwind.config.js`). Lightning CSS engine means faster builds. Required by shadcn v4+. |
| shadcn/ui | **4.7.0** (CLI: `shadcn@4.7.0`) | Component system | Not a package you install — components are copied into `components/ui/`. v4 uses Tailwind v4's `@theme inline` + OKLCH color tokens. Use `npx shadcn@4.7.0 init` to scaffold. |
| Framer Motion (Motion) | **12.38.0** (package: `motion`) | Animated multi-step forms | The library was rebranded from `framer-motion` to `motion`. The npm package is now `motion`, not `framer-motion`. Use `AnimatePresence mode="wait"` for step-to-step transitions in standalone form pages. |

**Design-system integration:** shadcn's CSS variable system + Tailwind v4 `@theme inline` is the correct integration point for the Earned Authority color tokens. Map the project's color constants (navy, gold, amber, cream) into shadcn's semantic variable names:

```css
/* globals.css */
:root {
  --background: oklch(97.1% 0.009 80);     /* warm cream #F7F4EF */
  --foreground: oklch(15.2% 0.008 30);     /* warm near-black #1A1614 */
  --primary: oklch(12.6% 0.031 258);       /* ND navy #002147 */
  --primary-foreground: oklch(98.5% 0 0);
  --ring: oklch(71.4% 0.12 92);            /* ND gold accent #C9A84C */
  /* ... */
}
@theme inline {
  --color-background: var(--background);
  --color-primary: var(--primary);
  --font-display: 'Fraunces', Georgia, serif;
  --font-body: 'Plus Jakarta Sans', system-ui, sans-serif;
}
```

### Database + Auth

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Supabase Postgres + pgvector | Managed (Supabase project) | All data + embeddings | Already decided; 11 migration files exist as code. pgvector keeps RAG in the same DB as participant data — no separate vector store to manage. |
| `@supabase/supabase-js` | **2.105.4** | Supabase client | Browser + server operations. |
| `@supabase/ssr` | **0.10.3** | Auth cookie handling in Next.js | Required for App Router. Use `createServerClient` in middleware/server components and `createBrowserClient` in client components. Use `supabase.auth.getUser()` (server-verified) for authorization checks — never `getSession()` alone. |

**Auth pattern:** Magic link (passwordless email). Supabase Auth sends the link via Resend (configure Supabase SMTP to use Resend). The `middleware.ts` (or `proxy.ts` in Next.js 16) creates a Supabase client on every request to refresh tokens. Protect all `/dashboard`, `/coordinator`, and `/admin` routes in middleware.

**RLS:** Already designed in `20260415120010_rls_policies.sql`. The helper functions `my_role()`, `my_city_id()`, `my_participant_id()`, `my_consultant_id()` are the correct pattern — stable and fast with the covering index on `participants(city_id) INCLUDE (id)`.

**pgvector index:** The migration uses `ivfflat` with `lists=100`. This is appropriate for the ~1,000-chunk corpus. At ~1,000 vectors, `ivfflat` with `lists=32` would actually be more accurate (rule of thumb: `lists ≈ sqrt(rowcount)`). Consider tuning down once the corpus size is known. For a small corpus (<10k chunks), `hnsw` is now preferred over `ivfflat` in pgvector 0.7+ because it does not require an exact rowcount at index creation time and gives better recall. Check Supabase's current pgvector version before deciding — if 0.7+ is available, use `hnsw (m = 16, ef_construction = 64)`.

### AI Layer

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| `@anthropic-ai/sdk` | **0.96.0** | Anthropic API client | Official TypeScript SDK. Supports streaming, tool use, prompt caching, and Batch API. |

**Prompt caching (important — TTL changed in March 2026):**
- Default TTL is now **5 minutes** (was 1 hour before March 2026). The change was unannounced.
- Write cost: 1.25x base input at 5 min; **2x base input at 1 hour** (`"ttl": "1h"`)
- Read cost: 0.1x base input (same either way)
- For the Financial Guide system prompt + curriculum chunks: use `"ttl": "1h"` — the system prompt is large (persona + guardrails + 80 steps preamble) and users do not always send messages within 5-minute windows.
- The 1-hour TTL is only available on Claude API direct (not Bedrock). Since we're on Vercel direct, this is fine.

```typescript
// Correct pattern for Financial Guide system prompt caching
system: [
  {
    type: "text",
    text: SYSTEM_PROMPT_STATIC,  // persona + guardrails + curriculum index
    cache_control: { type: "ephemeral", ttl: "1h" }  // long-lived
  },
  {
    type: "text",
    text: participantContext,  // dynamic: stage, completed steps, metrics
    cache_control: { type: "ephemeral" }  // 5-min for dynamic context
  }
]
```

**Tool use pattern:** Use `client.beta.messages.toolRunner` (beta, available in 0.96.0) with `betaZodTool` helpers for type-safe tool definitions. This automates the multi-turn loop instead of manually managing `tool_use` / `tool_result` turns. The Financial Guide needs 3–4 tools max: `get_participant_context`, `update_participant_data`, `search_curriculum`, `escalate_to_human`.

**Streaming:** Use `client.messages.stream()` for the Financial Guide chat surface. Next.js Route Handler returns `Response` with `ReadableStream`. Client reads via `EventSource` or `fetch` with streaming body.

**Batch API:** Use `client.messages.batches.create()` for weekly digest emails and async summarization. 50% cost reduction. Process within 24 hours — do not use for real-time user interactions.

**Haiku for extraction:** Haiku 4.5 has a 200k context window, which is smaller than Sonnet 4.6's 1M context, but 200k is more than sufficient for a single conversation's extraction pass. It is 3x cheaper than Sonnet.

### Embeddings

**Recommendation: OpenAI `text-embedding-3-small`. Confidence: HIGH.**

| Option | Dimensions | Cost | MTEB Score | Verdict |
|--------|-----------|------|------------|---------|
| `text-embedding-3-small` | 1536 | $0.02/MTok | ~62% | **Use this** |
| Voyage 3 / 3.5 | 1024 | ~$0.06/MTok | ~68-70% | Skip |

Rationale: The corpus is small (~1,000 chunks from 80 steps + lecture transcripts). At this scale, the 6–8 point MTEB retrieval gap between Voyage and OpenAI does not meaningfully affect product quality — the curriculum content is well-structured domain text, not ambiguous legal or scientific language where Voyage's "tricky negative" training advantage matters most. OpenAI text-embedding-3-small costs 3x less, the existing migration file already specifies `vector(1536)` for this exact model, and the OpenAI SDK (already at `openai@6.38.0`) is a standard dependency. Add Voyage only if retrieval quality testing (Track C validation tool) shows measurable degradation on representative queries.

The `embedding_model` column in `document_chunks` stores the model name, which makes switching forward straightforward without a schema change.

### Transactional Comms

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Resend | **6.12.3** | Transactional email | Magic link delivery, milestone emails, weekly digests, coordinator notifications. Use with `react-email@6.1.4` for JSX templates. Configure Supabase Auth to use Resend as SMTP for magic link emails — keeps magic links and product emails in one provider. Free tier: 3,000 emails/month, 100/day. Sufficient for pilot. |
| `twilio` | **6.0.2** | SMS (Track I) | Outbound personalized SMS + inbound webhook receiver. In Next.js 16, the Twilio webhook handler goes in `app/api/sms/webhook/route.ts`. Twilio sends a `POST` with URL-encoded form body — parse with `URLSearchParams`, validate signature with `twilio.validateRequest()` before processing. |

**Note on Resend + Supabase magic links:** Supabase dashboard → Auth → Email settings → configure custom SMTP. Use Resend's SMTP relay (`smtp.resend.com:465`, TLS). This routes all auth emails through Resend for delivery reliability and logging.

### Analytics

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| `posthog-js` | **1.373.5** | Product analytics | Free tier: 1M events/month, 5K session recordings, unlimited team members. Sufficient for pilot (est. 50–200 MAU). Feature flags are included free — use for incremental rollout of the Financial Guide chatbot (Track E). |

**Next.js 16 integration pattern:** Add PostHog provider in `app/layout.tsx` as a Client Component wrapper. Use `posthog.capture()` for key events: `step_completed`, `chat_message_sent`, `milestone_reached`, `coordinator_logged_update`. Enable `autocapture: false` on initial setup — the audience is mobile-heavy and low-bandwidth; selective event capture reduces overhead.

### Form Validation

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| `react-hook-form` | **7.76.0** | Form state | Uncontrolled inputs by default — minimal re-renders. Works with shadcn form components via `FormField`. |
| `zod` | **4.4.3** | Schema validation | `@hookform/resolvers@5.2.2` provides `zodResolver` adaptor. Define Zod schemas for all forms — they double as TypeScript types. |

**Standalone animated form pages pattern:** React Hook Form + Framer Motion `AnimatePresence` with `mode="wait"` for step-to-step transitions. Each form step is a separate component that mounts/unmounts. React Hook Form's `trigger()` validates only the current step's fields before advancing. Store completed-step data in a parent state object or React context, submit on final step.

### Internationalization

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| `next-intl` | **4.12.0** | EN/ES/SW routing and translations | v4 targets Next.js 16. `defineRouting` in `src/i18n/routing.ts` with `locales: ['en', 'es', 'sw']` and `localePrefix: 'as-needed'` (no prefix for English default, `/es/...` and `/sw/...` for other locales). In Next.js 16, middleware is in `proxy.ts` not `middleware.ts`. |

**Strategy:** The `localePrefix: 'as-needed'` setting means English URLs (`/curriculum`, `/dashboard`) remain clean while Spanish (`/es/curriculum`) and Swahili (`/sw/curriculum`) get prefixes. This aligns with the requirement that the public site is SEO-friendly for English and the international cohort URLs are shareable and distinguishable.

**Content translation:** The 80 Steps text already exists in EN/ES/SW. Use AI-draft-then-human-review workflow for new content (Sonnet 4.6 `claude-sonnet-4-6`). Store translations in the standard `next-intl` messages JSON format per locale.

### Audio Transcription (Track C)

**Recommendation: OpenAI Whisper API (`openai.audio.transcriptions.create`). Confidence: HIGH.**

Rationale: Anthropic does not offer a transcription API — Claude processes audio only indirectly via tool use. OpenAI's Whisper API (`whisper-1` model via `openai@6.38.0`) handles batch lecture transcription reliably. For Track C content digitization, this is a one-time or infrequent offline job, not a user-facing latency-sensitive path. Use `gpt-4o-transcribe` if lecture audio quality is poor (heavy accent, background noise, low bitrate) — it outperforms whisper-1 on difficult audio at ~3x the cost. Start with whisper-1; escalate to gpt-4o-transcribe only if quality is unsatisfactory.

The `openai` package is already required for embeddings, so there is no additional dependency.

### Video Hosting

**Recommendation: YouTube unlisted (for now) with `react-player@2.x` as the embed wrapper. Confidence: MEDIUM.**

Rationale: The professor's lecture videos may already be on YouTube (open question from `PROJECT.md`). If they are, unlisted YouTube embeds are zero cost and zero infrastructure. Mux is the right answer only if: (a) videos are not on YouTube, (b) the team needs custom branding without YouTube chrome, or (c) analytics per-video per-user are required. Mux costs ~$10/month per 100GB stored + bandwidth. At pilot scale (~20 video lectures), YouTube unlisted is the right pragmatic call.

Use `react-player@2.x` (maintained by Mux as of 2025) as the React embed component — it wraps YouTube, Vimeo, and Mux interchangeably behind the same API, so switching from YouTube to Mux later is a one-line config change, not a component rewrite.

If Mux is chosen: `next-video@3.x` is the official Next.js integration. It handles upload, processing, and playback ID management.

### Deployment

| Technology | Purpose | Why |
|------------|---------|-----|
| Vercel | Hosting + CI/CD | Native Next.js support. Zero-config deployment. Preview branches for every PR — critical for showing stakeholders the coordinator vs entrepreneur vs public surfaces before merging. |

**Environment variable strategy (3 targets):**

| Variable | Production | Preview | Development |
|----------|-----------|---------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | production project | preview/staging project | local Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | prod anon key | staging anon key | local anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | prod service role | staging service role | local service role |
| `ANTHROPIC_API_KEY` | production key | shared dev key (budget-limited) | same dev key |
| `OPENAI_API_KEY` | production key | dev key | dev key |
| `RESEND_API_KEY` | production key | test key | test key |
| `TWILIO_ACCOUNT_SID` | production | test (Twilio test creds) | test |
| `TWILIO_AUTH_TOKEN` | production | test | test |
| `POSTHOG_KEY` | production project | dev project | dev project |
| `TWILIO_PHONE_NUMBER` | prod number | test number | test number |

**Preview branch strategy:** Each PR gets a Vercel preview URL. Use Supabase's branch preview feature (available on Pro tier) to give each Vercel preview its own Supabase branch with isolated data. This prevents PR testing from contaminating production participant data. On Supabase free tier, use a single shared staging project instead.

**Node.js runtime:** Use Node.js 22.x LTS on Vercel (Node 18 is EOL). Set in `package.json → engines → node: ">=22.0.0"`.

---

## Supporting Libraries (install as needed per track)

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `@hookform/resolvers` | 5.2.2 | Zod ↔ RHF bridge | All forms (Track B, D, H) |
| `react-email` | 6.1.4 | Email templates in JSX | Magic link + milestone emails (Track A) |
| `@radix-ui/*` | (shadcn manages) | Headless UI primitives | Via shadcn — do not import directly |
| `react-player` | 2.x | Video embed (YouTube/Mux) | Step detail pages (Track D4) |
| `openai` | 6.38.0 | Whisper transcription + embeddings | Track C content digitization |
| `pyairtable` | 3.3.0 (Python) | Airtable ETL export | Track A migration scripts only |
| `psycopg2-binary` | latest (Python) | Postgres load for ETL | Track A migration scripts only |
| `lucide-react` | latest | Icons | Bundled with shadcn install |
| `class-variance-authority` | latest | Component variant API | Bundled with shadcn install |
| `clsx` + `tailwind-merge` | latest | Class merging utility | Bundled with shadcn install |

---

## What NOT to Use

| Category | Skip | Use Instead | Why |
|----------|------|-------------|-----|
| External forms | Typeform, Tally, Google Forms | React Hook Form + Framer Motion | Brand consistency, data ownership, forms as a design moment |
| Generic AI | Open-ended "ask Claude anything" | Financial Guide with strict guardrails | SMB AI products that survived all narrowed scope |
| Dark mode | Any dark theme | Warm cream base only | Wrong audience — adult business owners, not developers |
| Leaderboards | Competitive cohort ranking | Cohort median only | Documented risk of demoralizing laggers |
| Airtable long-term | Continuing Airtable after cutover | Supabase as single source of truth | Data integrity — divergence during parallel run is the primary risk |
| Turbo/monorepo | Turborepo / pnpm workspaces | Single `package.json` app | Only one application surface; monorepo overhead is not justified |
| framer-motion (old pkg) | `framer-motion` npm package | `motion` npm package | Library was rebranded; `framer-motion` still works as an alias but `motion` is canonical |
| Mux (initially) | Mux for lecture videos | YouTube unlisted + react-player | Zero cost if videos already exist on YouTube; switch path is one line |
| Voyage embeddings | `voyageai` package | `text-embedding-3-small` via `openai` | Corpus is small (<1000 chunks), 3x price premium not justified at this scale |
| getSession() for auth | `supabase.auth.getSession()` for server-side auth checks | `supabase.auth.getUser()` | `getSession()` reads unverified cookie data; `getUser()` contacts Auth server |

---

## Installation

```bash
# Init Next.js 16
pnpm create next-app@latest . --typescript --tailwind --app --src-dir --import-alias "@/*"

# Tailwind v4 is already included in Next.js 16 create-app template

# shadcn/ui (copies components into src/components/ui/)
pnpm dlx shadcn@4.7.0 init

# Supabase
pnpm add @supabase/supabase-js@2.105.4 @supabase/ssr@0.10.3

# Anthropic SDK
pnpm add @anthropic-ai/sdk@0.96.0

# OpenAI (embeddings + Whisper)
pnpm add openai@6.38.0

# Animation (note: package is "motion", not "framer-motion")
pnpm add motion@12.38.0

# Forms
pnpm add react-hook-form@7.76.0 zod@4.4.3 @hookform/resolvers@5.2.2

# i18n
pnpm add next-intl@4.12.0

# Email
pnpm add resend@6.12.3 react-email@6.1.4

# SMS
pnpm add twilio@6.0.2

# Analytics
pnpm add posthog-js@1.373.5

# Video player
pnpm add react-player

# Dev dependencies
pnpm add -D @types/node @types/react @types/react-dom typescript
```

---

## Confidence Audit

| Area | Confidence | Source | Notes |
|------|-----------|--------|-------|
| Anthropic model IDs | HIGH | Anthropic official docs (platform.claude.com, verified 2026-05-17) | Sonnet 4.6 = `claude-sonnet-4-6`; Haiku 4.5 = `claude-haiku-4-5` (alias) or `claude-haiku-4-5-20251001` (pinned). Haiku 3.5 is retired. |
| Prompt caching TTL | HIGH | Anthropic official docs + confirmed by community reports | Default 5 min since March 2026. 1-hour available at 2x write cost via `"ttl": "1h"`. |
| Next.js version | HIGH | npm registry (16.2.6 is latest) | Project was planned against 15 but 16 is now stable. App Router patterns are the same; key breaking change is async params. |
| Tailwind v4 | HIGH | npm registry (4.3.0), official Tailwind release blog | Stable since Jan 2025, v4.3 released May 2026. CSS-first config is the canonical approach. |
| shadcn/ui v4 | HIGH | npm registry (shadcn@4.7.0), Context7 docs | OKLCH tokens + `@theme inline` is the current integration pattern with Tailwind v4. |
| Embeddings model | HIGH | npm registry + comparison analysis | text-embedding-3-small via `openai@6.38.0`. Already specified in migration files (`vector(1536)`). |
| Supabase @supabase/ssr | HIGH | npm registry (0.10.3) + Context7 docs | `createServerClient` / `createBrowserClient` pattern confirmed current. |
| next-intl v4 | HIGH | npm registry (4.12.0) + official release post | v4 targets Next.js 16. `proxy.ts` naming in Next.js 16. |
| framer-motion → motion | HIGH | npm registry (motion@12.38.0) | Package rebranded. `framer-motion` still resolves as alias but canonical package is `motion`. |
| Video hosting | MEDIUM | Web search + Mux/YouTube comparison | Recommendation is YouTube unlisted initially, conditioned on open question about where videos currently live. |
| pgvector index type | MEDIUM | Supabase docs (general) | Migration uses `ivfflat@lists=100`; `hnsw` is preferred for small corpora in pgvector 0.7+. Verify Supabase's current pgvector version before choosing. |
| Whisper vs Anthropic transcription | HIGH | Web search + Anthropic docs | Anthropic does not offer a transcription API. OpenAI Whisper API is the correct choice. |

---

## Sources

- Anthropic model overview: https://platform.claude.com/docs/en/about-claude/models/overview
- Anthropic prompt caching docs: https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- Next.js 16 changelog: https://nextjs.org/blog/next-16
- Tailwind CSS v4 release: https://tailwindcss.com/blog/tailwindcss-v4
- Tailwind CSS v4.3 release: https://tailwindcss.com/blog
- shadcn/ui v4 theming: https://ui.shadcn.com/docs/theming
- Supabase SSR docs: https://supabase.com/docs/guides/auth/server-side/nextjs
- next-intl v4 release: https://next-intl.dev/blog/next-intl-4-0
- Mux + Next.js: https://www.mux.com/docs/integrations/next-js
- PostHog pricing 2026: https://posthog.com/pricing
- Twilio Node.js webhooks: https://www.twilio.com/docs/messaging/tutorials/how-to-receive-and-reply/node-js
