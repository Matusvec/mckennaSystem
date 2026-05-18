# Architecture Research

**Domain:** Multi-audience entrepreneur platform (public marketing + authenticated dashboard + coordinator CRM + consultant view + admin + AI chatbot)
**Researched:** 2026-05-17
**Confidence:** HIGH — based on 11 executed SQL migration files, PROJECT_PLAN.md, migration_plan.md, database_analysis.md, and verified against Next.js 15 and next-intl docs

---

## Standard Architecture

### System Overview

```
┌──────────────────────────────────────────────────────────────────────────┐
│  Vercel Edge Network (CDN + middleware layer)                             │
│  middleware.ts: next-intl locale detection + Supabase session refresh    │
├──────────────────────────────────────────────────────────────────────────┤
│  Next.js 15 App Router — single Next.js app, route groups                │
│                                                                          │
│  ┌────────────────┐  ┌──────────────┐  ┌────────────────┐               │
│  │  (public)      │  │  (dashboard) │  │  (staff)       │               │
│  │  marketing     │  │  entrepreneur│  │  coordinator   │               │
│  │  curriculum    │  │  journey     │  │  admin         │               │
│  │  workshops     │  │  chat        │  │  consultant    │               │
│  │  stories       │  │  profile     │  │                │               │
│  └────────────────┘  └──────────────┘  └────────────────┘               │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────┐         │
│  │  (forms)  — standalone animated multi-step forms            │         │
│  │  /apply   /workshops/signup   /follow-up/[period]           │         │
│  └─────────────────────────────────────────────────────────────┘         │
│                                                                          │
│  Route Handlers (Node runtime): /api/chat/stream, /api/webhooks/twilio  │
├──────────────────────────────────────────────────────────────────────────┤
│  Supabase (single project — Postgres + Auth + RLS + pgvector)            │
│                                                                          │
│  participants  participant_deliverables  participant_metrics             │
│  conversations  conversation_messages  conversation_summaries            │
│  document_chunks (pgvector 1536d)  step_progress_events                 │
│  workshops  workshop_signups  mentor_requests                           │
│  user_profiles (role + city_id + participant_id + consultant_id)        │
├──────────────────────────────────────────────────────────────────────────┤
│  External Services                                                       │
│  Anthropic API   OpenAI Embeddings   Resend   Twilio   PostHog          │
│  Google Sheets (iframe embed, not integrated)                            │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## Decision 1: Monorepo vs Single-Package

**Recommendation: Single Next.js app, no monorepo workspace.**

Rationale: A pnpm workspace with separate `apps/web`, `apps/dashboard`, `apps/coordinator` packages adds tooling overhead (shared tsconfig, shared design-system package, coordinating builds) that is not justified by the deployment model. All surfaces will be deployed to a single Vercel project. The boundaries between surfaces are enforced by route groups and middleware, not by separate deployable units. The added complexity of a monorepo — separate package.json files, cross-package imports, turborepo pipeline config — costs 2–3 days of setup and ongoing maintenance friction for no architectural benefit at this scale.

A single-package app with route groups achieves the same separation of concerns with zero extra tooling.

---

## Decision 2: Route Group Layout

The `app/` directory uses a hybrid structure: a top-level `[lang]` dynamic segment wraps all user-facing routes, with route groups inside it for surface isolation. Routes that never need i18n (API routes, webhooks) live outside `[lang]`.

```
app/
├── [lang]/
│   ├── layout.tsx                  # Root layout: fonts, PostHog, Supabase provider
│   │
│   ├── (public)/                   # No auth required; public marketing surface
│   │   ├── page.tsx                # / — marketing landing (RSC, SSG-eligible)
│   │   ├── about/page.tsx
│   │   ├── curriculum/
│   │   │   ├── page.tsx            # Browse all 80 steps (public read)
│   │   │   └── [stage]/[step]/page.tsx
│   │   ├── stories/page.tsx
│   │   ├── workshops/page.tsx
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   │
│   ├── (forms)/                    # Standalone animated form pages (no nav shell)
│   │   ├── layout.tsx              # Minimal layout: brand header only, no sidebar
│   │   ├── apply/page.tsx          # Enrollment application
│   │   ├── workshops/
│   │   │   └── signup/page.tsx
│   │   └── follow-up/
│   │       └── [period]/page.tsx   # 6mo, y1, y2, y3 — pre-filled via token param
│   │
│   ├── (dashboard)/                # Auth-required: entrepreneur surface
│   │   ├── layout.tsx              # Checks session; redirect to /login if none
│   │   ├── dashboard/
│   │   │   ├── page.tsx            # Personal home: current step, next 3–5, cohort sliver
│   │   │   ├── journey/
│   │   │   │   ├── page.tsx        # Full 80-step view filtered to stage
│   │   │   │   └── [step]/page.tsx # Step detail: content + video + log button
│   │   │   ├── chat/page.tsx       # Financial Guide conversation
│   │   │   ├── profile/page.tsx
│   │   │   ├── cohort/page.tsx
│   │   │   └── help/page.tsx       # Mentor request flow
│   │
│   └── (staff)/                    # Auth-required: coordinator + admin + consultant
│       ├── layout.tsx              # Checks session + role; redirects non-staff
│       ├── coordinator/
│       │   ├── page.tsx            # City-scoped participant list
│       │   ├── [participantId]/
│       │   │   ├── page.tsx        # Participant detail
│       │   │   └── log-update/page.tsx  # SBDC entry screen
│       │   ├── cohort/page.tsx
│       │   ├── workshops/page.tsx
│       │   └── mentor-requests/page.tsx
│       ├── consultant/
│       │   ├── page.tsx            # Assigned requests + participant context
│       │   └── sheets/page.tsx     # Google Sheets embed surface (see Decision 11)
│       └── admin/
│           ├── page.tsx            # Cross-cohort analytics
│           ├── content/page.tsx    # Curriculum CMS
│           ├── users/page.tsx
│           └── eval/page.tsx       # AI eval dashboard
│
├── api/
│   ├── chat/
│   │   └── route.ts                # POST: Anthropic streaming (Node runtime)
│   └── webhooks/
│       └── twilio/route.ts         # POST: inbound SMS (Node runtime)
│
└── layout.tsx                      # Bare HTML shell (no lang yet — outer wrapper)
```

**Why `[lang]` wraps route groups, not route groups wrapping `[lang]`:**
next-intl requires the locale segment to be the outermost dynamic segment so middleware rewrites work correctly. Route groups are organizational (no URL impact), so they nest inside `[lang]`.

**Why `(forms)` is its own group:**
Standalone form pages need a different shell (brand header only, no sidebar, no nav). Isolating them in a group with its own `layout.tsx` avoids prop-drilling the shell variant through the public layout.

**Why `(staff)` combines coordinator, admin, and consultant:**
These three roles share the same auth guard (session + non-entrepreneur role check) and share component primitives (participant views, metric tables). A single `layout.tsx` handles the shared auth check; role-specific redirects happen at the page level.

---

## Decision 3: Auth Boundary Architecture

### Middleware: one file, two responsibilities

```typescript
// middleware.ts
import createMiddleware from 'next-intl/middleware'
import { createServerClient } from '@supabase/ssr'
import { NextRequest, NextResponse } from 'next/server'
import { routing } from './i18n/routing'

const handleI18n = createMiddleware(routing)

export async function middleware(request: NextRequest) {
  // Step 1: Supabase session cookie refresh
  // Must happen BEFORE i18n so the refreshed cookie is forwarded correctly
  let response = NextResponse.next({ request })
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { /* get/set/delete cookie helpers */ } }
  )
  const { data: { session } } = await supabase.auth.getSession()

  // Step 2: Route protection (protect /dashboard and /coordinator routes)
  const pathname = request.nextUrl.pathname
  const isDashboardRoute = /^\/[^/]+\/(dashboard|coordinator|consultant|admin)/.test(pathname)
  if (isDashboardRoute && !session) {
    const loginUrl = new URL(`/${request.nextUrl.locale || 'en'}/login`, request.url)
    loginUrl.searchParams.set('next', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Step 3: i18n routing
  return handleI18n(request)
}
```

**Key decisions in auth boundary:**
- Session refresh in middleware (not per-page) is required by `@supabase/ssr` — failure to do this causes stale tokens on RSC pages.
- Auth redirect in middleware happens for the entire protected route tree, so individual layouts don't need to re-check the session for rendering. They still check role (coordinator vs entrepreneur) for fine-grained redirects.
- Server Components read the session via `createServerClient` from `@supabase/ssr` using the forwarded cookies — no client-side auth state needed for server-rendered pages.
- Client components that need auth state (the chat interface, milestone toast, profile form) use a `useSession()` hook backed by `createBrowserClient`.

### Auth flow for magic link (primary) + email/password (fallback)

```
User enters email on /login
  → supabase.auth.signInWithOtp({ email }) — sends magic link
  → Supabase redirects to /auth/callback?code=... (route handler)
  → route handler exchanges code for session, sets cookie
  → redirect to /dashboard or coordinator/admin based on role
```

The `app/auth/callback/route.ts` route handler lives outside `[lang]/` because Supabase's redirect URL doesn't include a locale segment. This is intentional — the callback handler redirects to the localized path after session exchange.

---

## Decision 4: RLS Strategy

The schema already has this implemented correctly in `20260415120010_rls_policies.sql`. This section documents the strategy and adds the one gap: entrepreneur writes to metrics.

### Helper functions (already in `20260415120009_auth_and_profiles.sql`)

```sql
-- Stable, security-definer functions called inside policies
-- Evaluated once per query, not per row (Postgres caches STABLE functions)
public.my_role()          → user_role enum
public.my_city_id()       → bigint (null = all cities)
public.my_participant_id() → bigint (null if not entrepreneur)
public.my_consultant_id()  → bigint (null if not consultant)
```

Using `SECURITY DEFINER` + `STABLE` here is intentional: the functions query `user_profiles` with `auth.uid()`, avoiding a per-row join on every policy check. This is the correct pattern; do not inline the subquery into each policy.

### Why not `auth.jwt() ->> 'role'`

Custom JWT claims (via Supabase's `auth.users.raw_app_meta_data`) would avoid a `user_profiles` lookup entirely, making policies slightly faster. The downside: JWT claims are set at sign-in time and are not updated until the user re-authenticates. If a coordinator's city assignment changes, they would need to sign out and back in to see the change. The `user_profiles` approach refreshes every query, which is correct for this use case. The helper functions add ~0.1ms overhead per query, which is negligible.

### Example policies (representative)

```sql
-- Participants: coordinator sees city only, entrepreneur sees self, consultant sees assigned
create policy participants_coordinator on participants
  for all to authenticated
  using (public.my_role() = 'coordinator' and city_id = public.my_city_id())
  with check (public.my_role() = 'coordinator' and city_id = public.my_city_id());

create policy participants_entrepreneur_self on participants
  for select to authenticated
  using (public.my_role() = 'entrepreneur' and id = public.my_participant_id());

create policy participants_consultant_assigned on participants
  for select to authenticated
  using (
    public.my_role() = 'consultant'
    and id in (
      select participant_id from participant_consultants
      where consultant_id = public.my_consultant_id() and ended_at is null
    )
  );
```

### Metrics write via service role (not RLS)

Entrepreneurs can read their own metrics (SELECT policy exists). Writes to `participant_metrics` from the chatbot's extraction pass and from the SBDC coordinator screen use the **service role key** on the server, bypassing RLS. This is intentional: it lets the application enforce write logic (confirmation flow, field validation) rather than relying on RLS alone. The service role key never reaches the client.

### Preventing policy count explosion

The existing schema avoids fan-out policies on child tables by using a consistent pattern: child table policies do an `IN (SELECT id FROM participants WHERE city_id = my_city_id())` subquery rather than joining to a parent-access policy. The covering index `idx_participants_city_id_covering ON participants(city_id) INCLUDE (id)` makes this subquery a fast index-only scan. This is already implemented in the migration files and should be maintained.

Do not add role-specific views as a substitute for RLS — views can be bypassed by direct table access. RLS is the authoritative boundary.

---

## Decision 5: Server Actions vs API Routes vs RSC

| Pattern | Use when | This project examples |
|---------|----------|-----------------------|
| Server Action (inline or `'use server'` file) | Form mutation where result is a redirect or a revalidation; no streaming needed | SBDC log-update screen, step status toggle, profile update, mentor request submit |
| Route Handler (Node runtime) | Streaming response, webhook inbound, or caller is outside React (Twilio, PostHog) | `/api/chat/stream`, `/api/webhooks/twilio`, `/api/webhooks/resend` |
| RSC (no mutation) | Read data and render — the default for any page that doesn't need client interactivity | Dashboard home, journey view, step detail, coordinator participant list |
| Client component + fetch | Real-time UI driven by optimistic state, infinite scroll, polling | Chat message list (streaming), milestone toast, cohort progress sliver |

**Server Actions win for forms.** The animated standalone form pages (Track H) should use a server action for the final submit. Multi-step state lives in React state on the client during the form wizard; the server action fires only on the final step. This avoids a round-trip route handler and lets Next.js handle revalidation automatically.

**Route handlers are mandatory for streaming.** The Anthropic SDK's streaming response cannot be emitted from a server action — server actions must resolve to a value, not a stream. `/api/chat/stream` is a route handler that returns a `ReadableStream` using the Vercel AI SDK or a raw Anthropic `createMessageStream`.

**Twilio webhook must be a route handler.** Webhooks are POST requests from an external service, not triggered by a user navigating the app. They need a stable URL that doesn't change between deploys. Use a route handler at `/api/webhooks/twilio`.

---

## Decision 6: AI Request Flow (Expanded)

```
Browser (chat page — client component)
  │
  │  POST /api/chat/stream  { conversationId, userMessage }
  ▼
Route Handler  app/api/chat/route.ts
  Node.js runtime  (NOT Edge — needs full Node for Anthropic SDK, Supabase client)
  │
  ├─ 1. Auth check: read session from cookies via @supabase/ssr
  │
  ├─ 2. System prompt assembly (in-process, NOT a separate function)
  │      a. Fetch participant context from Supabase (completed steps, metrics, stage,
  │         last 3 conversation summaries) — one SQL query with LEFT JOINs
  │      b. Retrieve top-k document chunks via pgvector hybrid search:
  │         SELECT content, ... FROM document_chunks
  │         WHERE step_id = ANY(relevant_step_ids)   -- pre-filter by step category
  │         ORDER BY embedding <=> $query_embedding LIMIT 8
  │      c. Assemble: identity block + guardrails + participant context + retrieved chunks
  │      d. Inject prompt cache breakpoint after the static system prompt section
  │         (Anthropic cache_control: "ephemeral" on the first two blocks)
  │
  ├─ 3. Stream Sonnet 4.6 response
  │      AnthropicClient.messages.stream({
  │        model: 'claude-sonnet-4-6',
  │        max_tokens: 1024,
  │        system: assembledSystemPrompt,
  │        messages: conversationHistory,
  │        tools: [get_participant_context, update_participant_data,
  │                search_curriculum, escalate_to_human]
  │      })
  │      Return ReadableStream (text/event-stream) to browser immediately
  │
  ├─ 4. Tool use loop (within the same route handler invocation)
  │      If stream contains tool_use blocks:
  │        Execute tool on Supabase (using service role for writes)
  │        Feed tool_result back into messages array
  │        Continue stream
  │      Repeat until stop_reason === 'end_turn'
  │
  └─ 5. On stream end: fire-and-forget background tasks
         a. PARALLEL Haiku extraction pass:
            AnthropicClient.messages.create({
              model: 'claude-haiku-4-5',
              system: EXTRACTION_SYSTEM_PROMPT,
              messages: [{ role: 'user', content: fullConversationText }],
              tools: [extract_metrics]  // structured JSON output
            })
            → If extractions found: store as pending_extractions in DB
            → Front-end polls /api/chat/pending-extractions and shows confirmation UI
         b. If conversation ended: Haiku summarization pass
            → Write 200-word summary to conversation_summaries
         c. Update conversations.message_count, total_tokens, total_cost_cents
```

### Runtime decision: Node vs Edge

Use **Node.js runtime** for `/api/chat/route.ts`. Reasons:
- The Anthropic SDK uses Node.js streams under the hood. Edge runtime has limited stream support.
- The Supabase client with service role uses Node-specific APIs for some operations.
- The tool use loop requires calling back into Supabase, which is easier with full Node.
- Edge runtime has a 1MB bundle size limit; the Anthropic SDK + Supabase client exceed this.

Edge runtime is appropriate for `middleware.ts` (session refresh + i18n routing) because that runs on every request and needs to be fast. The difference: middleware runs before the route, so it must be lightweight; the chat route handler is invoked only when the user sends a message.

### Prompt caching strategy

The Anthropic API supports `cache_control: {"type": "ephemeral"}` on message blocks. Apply it to:
1. The static part of the system prompt (identity + guardrails) — changes rarely, cache aggressively.
2. The retrieved document chunks — change per-question but are reused in multi-turn conversations.

Do NOT cache the participant context block — it changes every turn as metrics are updated.

Estimated token savings: 60–70% on cached blocks at 5-minute TTL, translating to ~$0.30 per 1,000 messages saved at Sonnet pricing.

### Haiku extraction coordination

The Haiku extraction pass is fire-and-forget from the route handler. It does not block the stream response. The extraction result is stored in a `pending_extractions` field on the `conversations` row (JSONB). The chat client polls this endpoint every 2 seconds after stream completion. When extractions are present, the UI renders a confirmation card ("I noted: $4,500/month revenue, 2 employees. Correct?"). On confirmation, a server action calls the service role to write to `participant_metrics`.

---

## Decision 7: RAG Pipeline Architecture

### Ingestion (batch script, not edge function)

Content ingestion runs as a local Python/Node.js script, not a Vercel function. Reason: embedding 80 steps + lecture transcripts is a one-time operation (and occasional update operation) that can take minutes. It doesn't need to be a web endpoint. A script that reads source files, chunks them, calls the OpenAI embedding API, and upserts into `document_chunks` is simpler and easier to test.

```
scripts/
├── ingest-curriculum.ts    # Reads professor's workbook content (structured per step)
├── ingest-lectures.ts      # Reads Whisper transcripts, tags to steps
└── verify-retrieval.ts     # Interactive tool: enter query, see top-k results
```

### Chunking strategy

Do NOT use sliding window chunking for this corpus. The corpus is curriculum content organized by step. Use **semantic chunking aligned to the existing structure**:

- One chunk per step = one chunk with: step title + explanation + examples + pitfalls + success criteria + worksheet prompts
- Sub-chunks for long steps: if a step's content exceeds 600 tokens, split at section boundaries (explanation | examples | pitfalls), keeping `step_id` on every sub-chunk
- Lecture transcripts: chunk by topic segment (≈ 3–5 minutes of transcript = one chunk), tagged to the most relevant step(s)

**Why not sliding window:** The corpus is ~80 primary chunks plus lecture sub-chunks. Total estimated size: 200–400 chunks at ~300 tokens average. At this size, retrieval precision from structural chunks beats sliding window, which creates context bleed between steps.

### Index: IVFFlat (already in migration)

The schema uses `ivfflat` with `lists = 100`. This is correct for the expected corpus size (200–400 chunks). HNSW would give marginally better recall at higher memory cost; at under 1,000 chunks the difference is immeasurable. Keep IVFFlat. Tune `lists = sqrt(rowcount)` once populated (likely 15–20 for 200–400 rows).

### Retrieval: hybrid (vector + category filter)

```sql
-- Pre-filter by step category, then rank by cosine similarity
SELECT content, source_type, step_id, category, stage,
       embedding <=> $query_embedding AS distance
FROM document_chunks
WHERE (step_id = ANY($relevant_step_ids) OR category = ANY($relevant_categories))
  AND language = $user_language
ORDER BY distance
LIMIT 8;
```

The `relevant_step_ids` and `relevant_categories` are determined by the participant's current stage and the last user message: if the message mentions "marketing," filter to category='M'; if it mentions a specific step, include that step_id. This pre-filter dramatically reduces noise retrieval at small corpus sizes.

### Reranking

No reranker needed at this corpus size. With 200–400 chunks and a tight pre-filter, top-8 cosine similarity is accurate enough. Add reranking (Cohere Rerank or a cross-encoder) only if grounding scores drop below 80% in the eval suite.

---

## Decision 8: Conversation State

### Identification

Conversations are identified by `conversation_id` (bigint PK on the `conversations` table), keyed to `participant_id`. Each chat session = one conversation row. The browser stores `conversationId` in `sessionStorage` (not localStorage) so it resets on tab close but survives navigation within the same tab.

### Message retention

Full message history (`conversation_messages`) is stored indefinitely — it's the audit trail and the ground truth for the eval suite. This is not a PII risk because:
- The table is RLS-protected (entrepreneur sees only their own, coordinator sees city-scoped, admin sees all)
- Messages do not contain government IDs, tax information, or financial account numbers
- The system prompt guardrails prevent the AI from soliciting or repeating sensitive financial data

**Pruning strategy:** The chat UI only loads the last 20 messages into the context window for the streaming request (not all history). Older messages are retrievable by scrolling but are not sent to Anthropic. This prevents context cost explosion on long-running users.

### Session summaries

`conversation_summaries` holds one 200-word summary per conversation, written by Haiku at session end. The next session's system prompt injects the last 3 summaries. This gives the AI cross-session memory without sending full history.

PII handling in summaries: the Haiku summarization prompt instructs the model to refer to the participant by first name only (already present in context) and to express metrics in ranges ("around $4k/month") rather than exact figures, reducing PII density in the summary text.

---

## Decision 9: i18n Architecture

### Routing: `[lang]` segment with next-intl

Use `next-intl` with `defineRouting` and a `[lang]` dynamic segment. The three locales are `en`, `es`, `sw` (Swahili). English is the default — at the root path `/`, middleware redirects to `/en/` unless a preferred locale is detected.

```typescript
// i18n/routing.ts
import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'es', 'sw'],
  defaultLocale: 'en',
  localePrefix: 'always'  // always show /en/, /es/, /sw/ in URL
})
```

**Why `localePrefix: 'always'`:** Makes the URL structure explicit and predictable for SEO and for Supabase auth callback redirect logic. The alternative (`'as-needed'`) hides the default locale, but that complicates the auth callback which needs to know which localized path to redirect to post-login.

### String storage: JSON files vs Supabase table

Use two tiers:
- **UI strings** (button labels, nav items, error messages, static headings): JSON files in `messages/en.json`, `messages/es.json`, `messages/sw.json`. Loaded at build time. This is the standard next-intl pattern and is type-safe via the `IntlMessages` interface.
- **Curriculum content** (step titles, step descriptions, professor's explanatory prose): stored in Supabase. The `document_chunks` table has a `language` column. The `deliverable_steps` table can be extended with translated columns or a `deliverable_steps_i18n` join table. Content editors update curriculum translations in the admin CMS, not by editing JSON files.

The distinction matters because curriculum content is managed by non-developers (the coordinator team, potentially the professor). Putting it in a database makes it editable without a deploy. UI strings change only when features change — JSON files + a deploy is acceptable.

### Auth + i18n intersection

The auth callback (`/auth/callback`) lives **outside** `[lang]/` to receive Supabase's redirect without a locale segment. After exchanging the code for a session, it reads the user's `user_profiles.city_id` and `role`, then redirects to the appropriate localized path:

```typescript
// app/auth/callback/route.ts (outside [lang])
const role = profile.role
const lang = request.cookies.get('NEXT_LOCALE')?.value || 'en'
const destination = role === 'entrepreneur' ? `/${lang}/dashboard`
                  : role === 'coordinator'  ? `/${lang}/coordinator`
                  : `/${lang}/admin`
return NextResponse.redirect(new URL(destination, request.url))
```

---

## Decision 10: Forms Architecture

### State during wizard

Multi-step form state lives in React state (`useReducer`) during the wizard. It is NOT persisted to localStorage between browser sessions (these are intake forms, not long-lived drafts). The exception is the `/follow-up/[period]` form: it receives a signed token in the URL (generated server-side) that pre-fills participant data; no local state persistence needed.

### Draft saving (coordinator SBDC screen only)

The SBDC log-update screen does use `localStorage` for draft saving, because coordinators fill it out during a live call and may switch tabs. The draft key is `sbdc-draft-${participantId}`. It is cleared on successful submit.

### Validation: Zod schemas shared client/server

```typescript
// lib/schemas/log-update.ts — imported by both the form component and the server action
export const LogUpdateSchema = z.object({
  monthlySales: z.number().min(0).optional(),
  monthlyProfit: z.number().optional(),
  employeeCount: z.number().int().min(0).optional(),
  notes: z.string().max(2000).optional(),
  stepUpdates: z.array(z.object({
    stepId: z.number(),
    status: z.enum(['before', 'during', 'after'])
  }))
})
```

Client-side: `useForm` with `zodResolver` for inline error display.
Server action: re-validates with the same schema before writing. Never trust client-side validation alone.

### Submit flow

Server action for all forms except the chat interface. The animated standalone forms use server actions because the result is either a success state or a revalidation:

```typescript
// Example: workshop signup server action
'use server'
export async function signUpForWorkshop(prevState, formData: FormData) {
  const parsed = WorkshopSignupSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { error: parsed.error.flatten() }
  
  const supabase = createServerClient(...)  // service role for anon inserts
  const { error } = await supabase.from('workshop_signups').insert(parsed.data)
  if (error) return { error: { _form: ['Failed to register. Try again.'] } }
  
  return { success: true }
}
```

Optimistic UI: step status toggles on the journey page use `useOptimistic` (React 19) so the checkbox flips immediately; the server action confirms in the background.

---

## Decision 11: Sheets-Embedding Architecture

**Recommendation: Embed via authenticated iframe with a dedicated "Sheets Hub" page inside the consultant surface.**

The consultant surface (`(staff)/consultant/sheets/page.tsx`) renders an `<iframe>` pointing to the Google Sheets URL. The coordinator/consultant navigates to this page inside the new app, then authenticates with their Google account in the iframe. The new app does NOT hold or proxy Google OAuth tokens — the user logs into Google inside the iframe naturally.

**Why not Sheets API read-only mirror:**
- Consultants actively work in Sheets (editing formulas, adding notes). A read-only mirror is useless.
- Keeping data in sync between Sheets and Supabase in real time adds webhook complexity and creates a dual source of truth.
- The goal per PROJECT.md is "consultants keep working in Sheets, but they reach Sheets through our app" — an iframe achieves exactly this.

**Why not a plain link out:**
An iframe provides the "feels integrated" experience without requiring consultants to context-switch to a separate browser tab. The consultant hub page can show their assigned mentor requests alongside the iframe.

**Security boundary:**
- The iframe has `sandbox="allow-scripts allow-same-origin allow-forms allow-popups"` — required for Google Sheets to function.
- The app does NOT request, store, or pass Google OAuth tokens. The Google auth session lives in the browser's Google cookie, completely separate from the Supabase session.
- The consultant must log into Google in the iframe if they aren't already authenticated. This is intentional — it is not a UX bug.

**CSP consideration:**
Vercel's default Content-Security-Policy will block `frame-src` for `docs.google.com`. Add `frame-src 'self' https://docs.google.com https://sheets.google.com` to `next.config.ts` headers.

---

## Decision 12: Deployment Architecture

### Vercel

Single Next.js project on Vercel. All routes deploy as a single deployment unit. No separate apps per surface. Vercel automatically handles ISR, edge middleware, and route handler function routing.

**Preview branches:** Every PR gets a preview deployment at `https://[branch-slug].vercel.app`. The preview deployment uses Supabase preview branch credentials (see below).

### Supabase branching

Supabase's branching feature (generally available as of 2025) creates an isolated database branch per Git branch. The recommended workflow:

```
main branch → Production Supabase project
PR branch   → Supabase preview branch (ephemeral, auto-created on PR open)
```

Migrations in `supabase/migrations/` are applied automatically to preview branches by the Supabase GitHub Action. Production migrations are applied manually (`supabase db push`) after PR merge, not automatically on deploy. This prevents accidental schema changes from breaking production.

**Env vars per environment:**
```
NEXT_PUBLIC_SUPABASE_URL          — per environment
NEXT_PUBLIC_SUPABASE_ANON_KEY     — per environment
SUPABASE_SERVICE_ROLE_KEY         — server-only, never NEXT_PUBLIC_
ANTHROPIC_API_KEY                 — server-only
OPENAI_API_KEY                    — server-only (embeddings)
TWILIO_ACCOUNT_SID                — server-only
TWILIO_AUTH_TOKEN                 — server-only
RESEND_API_KEY                    — server-only
POSTHOG_KEY                       — NEXT_PUBLIC_ (client-side analytics)
```

The `SUPABASE_SERVICE_ROLE_KEY` is only used in server actions and route handlers. It never appears in client components.

---

## Decision 13: Airtable Parallel Run Sync Strategy

**Recommendation: One-way push from Airtable to Supabase during the 2-week parallel run. Read from both selectively.**

The 2-week parallel run (per Track A/B plan) runs while coordinators use both Airtable and the new system. The sync strategy:

**New records created in Airtable → push to Supabase (one-way):**
Run a nightly Python sync script that queries Airtable for records modified in the last 24 hours and upserts them into Supabase. Uses `pyairtable` + the existing ETL transform logic from `migration_plan.md`. Conflict resolution: Airtable is authoritative during the parallel run.

**Records updated in the new system → NOT pushed back to Airtable:**
Coordinators using the new system during the parallel run are pioneers. Their updates stay in Supabase only. At the end of the parallel run, Supabase becomes authoritative and Airtable is frozen.

**Why not bidirectional sync:**
Bidirectional sync with Airtable requires webhooks (Airtable webhooks are rate-limited and unreliable), conflict resolution logic, and field mapping maintenance. The parallel run is short (2 weeks). One-way nightly push is predictable, auditable, and easy to turn off.

**Why not read from both:**
The new coordinator UI should only read from Supabase. Reading from both creates inconsistent UI state (different record counts depending on which source is newer). Coordinators during the parallel run accept that the new system may be 24 hours behind Airtable for records updated there.

---

## Decision 14: Suggested Build Order

Based on the track dependencies documented in PROJECT_PLAN.md and the schema already in place:

```
WEEKS 1–2:  Supabase setup (apply migrations, invite coordinator test users)
            [Track A, parallel start]

WEEKS 2–4:  Airtable ETL + validation
            Content acquisition (professor workbook — critical path)
            [Track A completion, Track C begins]

WEEKS 3–5:  Coordinator Tools (login, participant list, SBDC entry screen)
            Design system tokens + shadcn theme (unblocks all subsequent UI)
            [Track B]
            Dependency: Track A (Supabase schema + auth + data loaded)

WEEKS 4–7:  Content digitization: chunk + embed + pgvector index
            [Track C]
            Dependency: Professor's workbook files in hand (open question)

WEEKS 5–8:  Entrepreneur dashboard (login, onboarding, journey, step detail)
            [Track D]
            Dependency: Track A (data), Track B (design system established)

WEEKS 7–10: Financial Guide v0 (chat UI + RAG + tools + eval suite)
            [Track E]
            Dependency: Track C (RAG corpus must be populated before pilot)

WEEKS 8–10: Mentor matching + consultant surface
            [Track G, runs alongside Track E]
            Dependency: Track B (coordinator inbox), Track D (dashboard entry point)

WEEKS 9–11: Conversational data capture
            [Track F]
            Dependency: Track E (chatbot must be live and stable)

WEEKS 10–13: Public site + forms + design system polish
            [Track H]
            Dependency: Design system tokens (from Track B), curriculum browse (data from A)
            Runs mostly in parallel with Track F/G

WEEKS 12–14: SMS integration
            [Track I]
            Dependency: Track F (data capture pipeline) + Twilio account setup

WEEKS 14–15: Performance, accessibility, mobile polish, launch
            [Track J]
            Dependency: All tracks substantially complete
```

**Critical path:** A → C → E. The chatbot (E) cannot be useful without the RAG corpus (C), which cannot be built without the professor's content (C1, open question). If the content acquisition slips, Track E slips by the same number of weeks.

**Parallel work that doesn't block critical path:**
- Track B (coordinator tools) can proceed as soon as Track A schema is applied — it does not depend on Track C or E.
- Track H (public site) can be designed and built in parallel with Tracks C/D — it only needs the step titles (already in `deliverable_steps`) for the curriculum browse page, not the full RAG corpus.
- Track G (mentor matching) can be built once Track B's coordinator inbox exists, independent of the AI tracks.

**Where to compress the 18–20 week estimate to 15 weeks:**
- Tracks B and D can overlap significantly (start D in week 5, before B is fully shipped).
- Track H can start design work in week 3 (type stack, color tokens, component sketches) while Track A ETL is running.
- Track I (SMS) is the most deferrable if pressed — it serves international cohorts and can slip to September without blocking US launch.

---

## Component Boundaries

| Component | Responsibility | Shares Code With |
|-----------|---------------|------------------|
| `(public)` route group | Marketing, curriculum browse, SEO | `(dashboard)` — shares step content components |
| `(dashboard)` route group | Entrepreneur OS, chat, journey | `(public)` — step detail page is same component, different shell |
| `(staff)` route group | Coordinator CRM, admin, consultant | None — staff-only components |
| `(forms)` route group | Standalone form pages, brand shell | `(public)` — shares design tokens |
| `/api/chat/route.ts` | Anthropic streaming, tool use loop | Shared `lib/ai/` utilities |
| `/api/webhooks/twilio/route.ts` | Inbound SMS parsing | Shared `lib/metrics/` extraction logic |
| `lib/supabase/` | Supabase client factories (server, browser, service) | All route groups |
| `lib/ai/` | System prompt assembly, Haiku extraction, summarization | Chat route handler |
| `lib/schemas/` | Zod schemas | All forms + server actions |
| `components/ui/` | shadcn/ui base components + theme | All route groups |
| `components/curriculum/` | StepCard, JourneyView, StepDetail | `(public)` and `(dashboard)` |
| `components/chat/` | ChatMessage, ChatComposer, ExtractionConfirmCard | `(dashboard)` only |
| `components/forms/` | AnimatedFormStep, MultiStepWizard, DraftSaver | `(forms)` only |

---

## Data Flow: Key Paths

### 1. Entrepreneur marks step complete (dashboard → DB)

```
StepDetail page (RSC renders current status)
  → "Mark Complete" button (client component, useOptimistic)
  → optimistic UI update immediately
  → server action updateStepStatus(stepId, 'after')
    → Supabase: upsert participant_deliverables (entrepreneur RLS allows this)
    → INSERT INTO step_progress_events (source='self')
    → revalidatePath('/[lang]/dashboard/journey')
  → coordinator notification via Resend (if milestone step)
```

### 2. Coordinator logs metrics during call (SBDC screen → DB)

```
LogUpdate form (client component with localStorage draft)
  → server action logCoordinatorUpdate(participantId, data)
    → Validates with Zod
    → Supabase service role: upsert participant_metrics
    → Supabase service role: bulk upsert participant_deliverables
    → INSERT INTO step_progress_events (source='coordinator')
    → Clear draft from localStorage
    → revalidatePath('/[lang]/coordinator/[participantId]')
```

### 3. Chat message → extraction → DB write

```
User sends message in chat
  → POST /api/chat/stream
    → Assemble system prompt (participant context + RAG chunks)
    → Stream Sonnet 4.6 response back to browser
    → Tool use loop if tools called (update_participant_data via service role)
  → Stream complete
    → Fire-and-forget: Haiku extraction pass
      → Store pending_extractions in conversations row
    → Fire-and-forget: Haiku summarization (if session ended)
      → Write to conversation_summaries
  Browser polls /api/chat/pending-extractions every 2s
    → Renders ExtractionConfirmCard if pending
    → On confirm: server action writeExtractedMetrics()
      → Supabase service role: upsert participant_metrics
```

### 4. Twilio inbound SMS → metrics

```
Twilio POST /api/webhooks/twilio
  → Validate Twilio signature (HMAC check)
  → Parse phone number → look up participant_id
  → Extract metrics from SMS body (Haiku or regex depending on format)
  → Upsert participant_metrics (service role)
  → Reply with Twilio TwiML confirmation
  → Notify coordinator via Resend if response indicates distress keywords
```

---

## Anti-Patterns to Avoid

### Anti-Pattern 1: Service role key in client components

**What people do:** Import `SUPABASE_SERVICE_ROLE_KEY` in a component to bypass RLS for a "quick fix."
**Why it's wrong:** The service role key bypasses ALL RLS policies. If it leaks to the client bundle, any user can read all data for all participants across all cities.
**Do this instead:** All service-role operations live exclusively in server actions and route handlers. Client components use the anon key, which is constrained by RLS.

### Anti-Pattern 2: Putting i18n content in code for curriculum

**What people do:** Hard-code translated curriculum text as TypeScript string constants because "it's faster."
**Why it's wrong:** The professor's team and coordinator network are the content editors. They can't submit a PR. Content in code requires a developer deploy to update.
**Do this instead:** UI strings in JSON files (developer-managed). Curriculum content in Supabase `document_chunks` (content-team-managed via admin CMS).

### Anti-Pattern 3: Sending full message history to Anthropic

**What people do:** Pass all `conversation_messages` rows for a participant into every API call to give the AI full context.
**Why it's wrong:** A participant with 50 conversations has tens of thousands of tokens of history. At Sonnet pricing, this costs ~$1–2 per message at scale, exceeding the budget ceiling quickly.
**Do this instead:** Send only the last 20 messages of the current conversation. Use `conversation_summaries` (last 3 sessions, 200 words each) as the cross-session memory layer. This is the documented architecture in PROJECT_PLAN.md and is already the intent of the `conversation_summaries` table.

### Anti-Pattern 4: Separate Supabase projects per surface

**What people do:** Create separate Supabase projects for "coordinator" and "entrepreneur" to enforce isolation.
**Why it's wrong:** RLS already enforces isolation within a single project. Separate projects mean foreign keys across projects are impossible, cross-surface queries (coordinator viewing entrepreneur data) require two round trips, and migrations must be applied to multiple projects.
**Do this instead:** One Supabase project, RLS as the boundary. The existing migration files are already designed this way.

### Anti-Pattern 5: Bidirectional Airtable sync

**What people do:** Set up webhooks to keep Airtable and Supabase in sync bidirectionally during and after migration.
**Why it's wrong:** Airtable webhooks are rate-limited, unreliable, and the schema difference between old and new means field mapping is fragile. Bidirectional sync creates a distributed data problem with no clear conflict resolution.
**Do this instead:** One-way nightly push Airtable → Supabase during the 2-week parallel run. Freeze Airtable at cutover.

---

## Scaling Considerations

This system serves ~2,200 active participants across 73 cities, with a realistic growth ceiling of ~5,000 participants within the v1 timeframe. At that scale, no architectural changes are needed. For reference:

| Concern | At current scale (~2,200 participants) | At 10x scale (~20,000 participants) |
|---------|----------------------------------------|--------------------------------------|
| Supabase RLS query performance | No issue — covering indexes on city_id + participant_id | Monitor the IN subquery on child tables; consider materialized views if p99 > 100ms |
| pgvector search | IVFFlat with ~400 chunks is instantaneous | Still fine to 10M chunks; just increase `lists` parameter |
| Anthropic API | Budget-driven constraint, not technical | Increase budget ceiling; prompt caching covers most of it |
| Vercel functions | No concern at this scale | No concern at this scale |
| Supabase connection pooling | Use PgBouncer (Supabase default) | Already handled |
| Chat concurrency | Limited by Anthropic API rate limits, not infrastructure | Upgrade Anthropic tier if needed |

---

## Integration Points

| Service | Pattern | Key Detail |
|---------|---------|------------|
| Supabase Auth | `@supabase/ssr` in middleware + RSC; `@supabase/supabase-js` in client | Session refresh in middleware is mandatory |
| Anthropic SDK | Route handler, Node runtime | Streaming via `messages.stream()`, tool use loop in same invocation |
| OpenAI Embeddings | Batch ingestion script only | `text-embedding-3-small`, 1536d, matches `vector(1536)` in schema |
| Resend | Server action / route handler | Milestone emails, magic link (via Supabase, not direct) |
| Twilio | Route handler webhook | Validate HMAC signature before processing |
| PostHog | Client component (`next/script`) + server-side event tracking | Use `NEXT_PUBLIC_POSTHOG_KEY` |
| Google Sheets | iframe embed only | No OAuth integration; no API calls from our server |

---

## Sources

- `supabase/migrations/` — 11 migration files, the authoritative schema design
- `PROJECT_PLAN.md` §5 (technical architecture) and §6 (information architecture)
- `migration_plan.md` §8 (auth + RLS design)
- `.planning/PROJECT.md` (expanded vision, constraints, key decisions)
- next-intl docs (Context7 `/amannn/next-intl`) — middleware composition, `defineRouting`, `localePrefix`
- Next.js 15 docs (Context7 `/vercel/next.js`) — server actions, route handlers, runtime config
- Supabase SSR docs — `@supabase/ssr` middleware session refresh pattern

---
*Architecture research for: UPBI Ignite Operating System Rebuild*
*Researched: 2026-05-17*
