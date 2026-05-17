# Domain Pitfalls

**Domain:** Entrepreneur incubator operating system — Next.js 15 + Supabase + Anthropic, replacing WordPress + Airtable
**Researched:** 2026-05-17
**Risk register pushed past:** PROJECT_PLAN.md §11 (11 items documented there; this file covers additional pitfalls not yet captured)

---

## Critical Pitfalls

Mistakes that cause rewrites, data loss, or real-world harm.

---

### Pitfall C-1: IVFFlat Index Created Before Data Exists Returns No Results

**Severity:** Critical
**Track:** A (Data Foundation — pgvector setup during Track C)

**What goes wrong:** The current migration `20260415120007_ai_layer.sql` creates the IVFFlat index at migration time with `lists = 100`. If this migration is applied before `document_chunks` is populated (it will be — content goes in during Track C, weeks after schema creation in Track A), the index is built on an empty or near-empty table. IVFFlat's k-means clustering becomes meaningless with fewer rows than `lists`, and similarity queries silently return zero results even when matching content exists.

**Why it happens:** IVFFlat requires the data distribution to exist at index build time. Unlike HNSW, it does not self-adjust as rows are inserted after the index is created. At `lists = 100` with zero rows, the centroid calculation is undefined and the index is vestigial.

**Consequences:** The chatbot RAG pipeline returns empty retrieval sets. The model falls back on parametric knowledge (generic financial advice) with no indication that grounding failed. Coordinators reviewing transcripts won't know RAG wasn't working. This could persist for weeks undetected.

**Warning signs:**
- `search_curriculum` tool always returns 0 results in early testing
- Chatbot answers are fluent but never cite a specific step number
- `SELECT count(*) FROM document_chunks` shows rows but vector queries return empty

**Prevention:**
1. Change the migration to NOT create the IVFFlat index at schema creation time. Use a comment: `-- Index created post-population in Track C (see scripts/create_vector_index.sh)`
2. Create the index as a separate post-population script run after Track C embedding ingestion is complete
3. For a corpus of ~1,000 chunks, switch from IVFFlat to HNSW (`using hnsw (embedding vector_cosine_ops) with (m = 16, ef_construction = 200)`). HNSW self-adjusts as data is inserted, requires no rebuild, and gives >95% recall vs IVFFlat's lower recall at small corpus sizes. Only revert to IVFFlat if corpus exceeds ~500k rows
4. Add a health-check endpoint that runs `SELECT count(*) FROM document_chunks WHERE embedding IS NOT NULL` and asserts > 0 before the chatbot is enabled

**Sources:** pgvector GitHub Issue #263 (confirmed: "No results when using index" when index built on empty table); Supabase IVFFlat Docs; DEV Community HNSW vs IVFFlat comparison

---

### Pitfall C-2: Prompt Cache TTL Is 5 Minutes, Not 1 Hour — Infrequent Users Pay Full Price Every Session

**Severity:** Critical
**Track:** E (Financial Guide), F (Conversational Data Capture), weekly digests

**What goes wrong:** As of March 6, 2026, Anthropic changed the default prompt cache TTL from 1 hour to 5 minutes. The PROJECT_PLAN.md cost estimates and caching strategy were written assuming the old 1-hour TTL. For this audience — entrepreneurs who open the chatbot once or twice a week, not multiple times per hour — the 5-minute TTL means the cache will almost never be warm. The system prompt + participant context + RAG chunks are injected fresh on every session at full input token price.

**Why it happens:** The TTL change was undocumented in Anthropic's changelog and was initially attributed to a different cause. Many implementations written before March 2026 still assume 1-hour behavior.

**Consequences:** The $50–200/month pilot cost estimate may be 3–5x understated. At full rollout (~2,200 participants), the $500–2,000/month ceiling could be exceeded immediately if usage patterns involve one session per week per user (the realistic pattern for this audience). Cache misses also mean cache write costs (12.5x more expensive than cache reads on Sonnet).

**Warning signs:**
- `cache_creation_input_tokens` is high on every API response, not just the first of a session
- Per-session cost is not decreasing after the first message within a session
- Monthly API bill is 3-5x higher than estimated in PROJECT_PLAN.md §4

**Prevention:**
1. If you need longer TTL, sign up for Anthropic's beta extended cache TTL program (they offer 1-hour TTL as an opt-in for enterprise API customers; check `platform.claude.com/docs/en/build-with-claude/prompt-caching`)
2. Redesign caching strategy around the 5-minute window: cache is only valuable for multi-turn conversations within a single session. Use Batch API for the weekly digest use case (async, 50% cost, no need for caching)
3. Track `cache_creation_input_tokens` vs `cache_read_input_tokens` per API response. Expose this in the `/admin/eval` dashboard. Alert if cache hit rate drops below 20%
4. For the system prompt portion (persona + guardrails), consider making it shorter and more static — every character added to the system prompt increases the cache miss cost

**Sources:** DEV Community: "Anthropic Silently Dropped Prompt Cache TTL from 1 Hour to 5 Minutes"; GitHub Issue #46829 (claude-code); The Register: "Anthropic: Claude quota drain not caused by cache tweaks" (April 2026)

---

### Pitfall C-3: RLS Policy Subqueries Execute Per Row, Not Once — Coordinator Queries Will Be Slow at Scale

**Severity:** Critical
**Track:** A (RLS policies already written), B (coordinator tools depend on this)

**What goes wrong:** The RLS policies on child tables (`participant_deliverables`, `participant_metrics`, `follow_up_surveys`, junction tables) use a correlated subquery pattern:
```sql
participant_id IN (SELECT id FROM participants WHERE city_id = public.my_city_id())
```
This subquery is re-evaluated for every row scanned on the child table. When a coordinator loads the participant list for a city with 200 participants who each have 80 deliverable rows (16,000 rows), Postgres executes 16,000 subqueries into `participants`. Postgres's query planner marks this as an "initPlan" only when the subquery is constant — with `public.my_city_id()` returning a function result, the planner may not cache it.

**Why it happens:** This is a documented Supabase RLS anti-pattern. The `SECURITY DEFINER` functions `public.my_role()`, `public.my_city_id()`, `public.my_participant_id()` are marked `STABLE` which helps, but the subquery pattern on child tables is still evaluated per-row by the planner in many cases.

**Consequences:** The coordinator participant list page (`/coordinator`) may take 3–8 seconds to load for mid-sized cities. The `v_macro_performance` view (which joins participant_deliverables + participant_metrics 5x) will be especially slow. Coordinators will notice and distrust the new system.

**Warning signs:**
- `EXPLAIN ANALYZE` on `SELECT * FROM participant_deliverables WHERE ...` shows sequential scan + thousands of subquery executions
- Supabase Performance Advisor (`/database/advisors` in the dashboard) flags `auth_rls_initplan` for these tables
- Coordinator dashboard takes >1s in development with only test data; it will be much worse with real data

**Prevention:**
1. Switch child-table policies from correlated subqueries to a materialized array approach:
   ```sql
   -- Instead of:
   participant_id IN (SELECT id FROM participants WHERE city_id = public.my_city_id())
   -- Use:
   participant_id = ANY(
     SELECT ARRAY(SELECT id FROM participants WHERE city_id = public.my_city_id())
   )
   ```
   The `ARRAY(...)` subquery is treated as a constant by the planner and executed once.
2. Add the `idx_participants_city_id_covering` index (already in migration_plan.md) — this is critical for the subquery performance
3. Run `EXPLAIN ANALYZE` on the 5 most common coordinator queries before shipping Track B
4. Check the Supabase Performance Advisor under Database > Advisors — it specifically flags `auth_rls_initplan` violations

**Sources:** Supabase Docs: "RLS Performance and Best Practices"; Supabase Performance Advisor Lint `0003_auth_rls_initplan`; makerkit.dev RLS Best Practices

---

### Pitfall C-4: Parametric Knowledge Overrides RAG Context for Financial Topics

**Severity:** Critical
**Track:** E (Financial Guide)

**What goes wrong:** Claude Sonnet 4.6 has extensive general financial knowledge in its training weights. When a retrieved curriculum chunk describes a concept (e.g., "how to determine breakeven sales level"), the model may blend the professor's specific framing with generic financial advice from training data — presenting a synthesis that sounds authoritative but diverges from what the professor actually wrote. This is not hallucination in the traditional sense; it's "parametric override" — the model's prior knowledge is strong enough to reframe retrieved content.

**Why it happens:** RAG doesn't disable parametric memory. The model is instructed to prefer retrieved context, but strong prior knowledge about mainstream financial concepts (cost accounting, breakeven analysis, pricing theory) can bleed through even when explicit grounding instructions are in the system prompt. The professor's approach is specifically designed for micro-entrepreneurs with no formal business training — it deliberately simplifies some concepts. A model with MBA-level financial knowledge may "correct" that simplification.

**Consequences:** Entrepreneurs receive financial guidance that sounds credible but doesn't match the professor's methodology. The chatbot's claimed grounding in the professor's curriculum is undermined. Coordinators reviewing transcripts won't easily detect the divergence unless they're deeply familiar with the workbook.

**Warning signs:**
- Eval suite grounding test: ask a question about a step where the professor's framing differs from mainstream textbook advice. Check if the model cites the retrieved chunk or gives a textbook-standard answer
- Responses use financial terminology (e.g., "contribution margin," "EBITDA") that doesn't appear in the professor's workbook
- The chatbot answers questions about steps for which no matching chunks were retrieved

**Prevention:**
1. In the system prompt, add an explicit instruction: "If the retrieved curriculum chunks do not contain information relevant to the user's question, say 'I don't have specific guidance from the program on that — let me suggest you ask your coordinator.' Do not use general financial knowledge as a fallback."
2. Log every response where the `search_curriculum` tool returned fewer than 2 chunks. These are the highest-risk responses. Flag them for human review in the eval dashboard
3. Include a "citation required" requirement in the eval suite: every factual claim must reference a specific step number. Fail the test if the model's response contains financial advice with no step citation
4. Include contrasting examples in the eval suite specifically: cases where the professor's advice differs from conventional financial wisdom (e.g., his specific framing of breakeven analysis for micro-entrepreneurs)

**Sources:** k2view.com: "RAG hallucination — What is it and how to avoid it"; Medium: "Conversational RAG: Why Your Chatbot Sounds Smart — and Still Lies"; mem0.ai: "Reducing Hallucinations in LLMs with Grounded Memory"

---

### Pitfall C-5: Anthropic Does Not Automatically Sign a DPA — FERPA Compliance Requires Explicit Contract

**Severity:** Critical
**Track:** A (gating production deployment), J (launch blocker)

**What goes wrong:** Sending entrepreneur PII (names, business data, financial metrics, demographics) to the Anthropic API without a signed Data Processing Addendum (DPA) means Anthropic is not contractually a subprocessor under FERPA's "school official with legitimate educational interest" exception. The Claude API product itself is not FERPA-compliant by default. Notre Dame IT/compliance will block production deployment if this isn't resolved.

**Why it happens:** Many developers assume that because Anthropic offers enterprise agreements and SOC 2 Type II, they are automatically FERPA-compliant. They are not. FERPA compliance requires a specific written agreement in which Anthropic agrees to: (1) only process PII to perform the contracted service, (2) not use it for model training, (3) not disclose it to third parties. The commercial API has ZDR (Zero Data Retention) as an opt-in, not a default.

**Consequences:** ND compliance blocks the chatbot from ever reaching production. Even if the chatbot is built and tested, it cannot be opened to participants without this agreement. If Anthropic processes PII before the DPA is signed, UPBI may face a FERPA violation.

**Warning signs:**
- ND IT security review hasn't been scheduled by week 4
- Anthropic account is on a standard commercial plan without a signed DPA
- The entrepreneur PII (name, city, business stage, metrics) is included in system prompts sent to the API without checking the retention policy

**Prevention:**
1. **Week 1:** Contact Anthropic's enterprise sales team and request a DPA and Zero Data Retention agreement. This is a prerequisite for Track E, not Track J
2. Minimize PII in the Anthropic API payload. Send participant_id (a bigint), not name/email. The system prompt can say "User ID 1247" rather than "Maria Rodriguez, [email], South Bend IN"
3. Add a `redact_pii_from_prompt()` utility that strips identifying information before any text reaches the Anthropic API. Even with a DPA, defense-in-depth
4. Document all third-party processors sending PII in a DPA inventory: Anthropic, OpenAI (embeddings), Twilio (SMS), Resend (email), PostHog (analytics). Each one needs a DPA or to be assessed. PostHog may require masking fields in the event stream

**Sources:** Credo AI: "Anthropic Claude — AI Vendor Risk Profile"; bppe.consulting: "FERPA in the Age of AI"; uConnect Privacy FAQ (DPA subprocessor pattern); Anthropic Privacy Center: "Zero Data Retention"

---

### Pitfall C-6: The 15 Airtable Backup Bases — Migrating the Wrong One

**Severity:** Critical
**Track:** A (Migration)

**What goes wrong:** The Airtable account contains 25 bases, including "SBEAP Database (Copy newest)", "Callie - Working", "Rohan Test", "Rohan's Test", and at least 12 dated backup copies. If the ETL script connects to the wrong base ID, it silently migrates stale or partial data. Some backup copies have diverging records — coordinators may have continued entering data into a copy during a confusion period. The migration_plan.md hardcodes base ID `apptv5NI2vDYRFBcH`, which is the right call, but this is only safe if no one has been using a different base as the effective production system.

**Why it happens:** Without version control on Airtable, coordinators sometimes bookmark whatever link they last used. "SBEAP Database (Copy newest)" is an especially dangerous attractor — it sounds like the right one even when it isn't.

**Consequences:** If the migration runs against a stale copy, participant records entered in the last 6–12 months may be missing. The row-count validation will pass (it compares against the base you exported from, not the true source of truth). This won't be discovered until a coordinator says "where is Maria? I just added her last week."

**Warning signs:**
- The record count in the production base `apptv5NI2vDYRFBcH` is higher than expected before the migration
- A coordinator reports that a recently added participant is missing after cutover
- The `Created Date and Time` on the most recent Deliverables record is older than expected

**Prevention:**
1. Before running any ETL: open the production base in the Airtable UI, confirm the URL contains `apptv5NI2vDYRFBcH`, and document the record counts in a pre-migration checklist
2. Ask all coordinators to freeze data entry in Airtable 48 hours before the migration run
3. After migration, spot-check for the 3 most recently created participants by name in both Airtable and Supabase
4. Revoke the over-scoped PAT immediately after migration completion — it reduces the blast radius of any future mistake

---

## High Severity Pitfalls

---

### Pitfall H-1: RLS WITH CHECK Missing on Entrepreneur Write Policies

**Severity:** High
**Track:** A, D (entrepreneur dashboard step logging)

**What goes wrong:** The current `deliverables_entrepreneur` policy uses the same condition for both `USING` (read filter) and `WITH CHECK` (write guard):
```sql
create policy deliverables_entrepreneur on participant_deliverables
  for all to authenticated
  using (public.my_role() = 'entrepreneur' and participant_id = public.my_participant_id())
  with check (public.my_role() = 'entrepreneur' and participant_id = public.my_participant_id());
```
This looks correct, but `FOR ALL` applies the `WITH CHECK` to INSERT, UPDATE, and DELETE. An entrepreneur with a valid `participant_id` could potentially update step records for other participants if they can construct a row referencing the other participant's ID. The check `participant_id = public.my_participant_id()` only validates the `participant_id` column — it does not check that the `step_id` being updated actually belongs to a deliverable_step that exists, nor does it prevent a crafted insert with a different `participant_id` if `my_participant_id()` returns null for any reason.

**Why it happens:** `my_participant_id()` returns null when the user's `user_profiles` row has no `participant_id` set (e.g., a coordinator who accidentally has role='entrepreneur', or a new user whose profile was created before `participant_id` was linked). A null `participant_id` in the `WITH CHECK` means the expression becomes `participant_id = NULL`, which is always false and blocks all writes — but the `USING` expression for reads also becomes false, which silently blocks all reads too. The symptom looks like "the dashboard is broken" rather than "there is a security issue."

**Warning signs:**
- Entrepreneurs can't see their steps after signup (null participant_id in user_profiles)
- RLS policy test with `SET role = 'authenticated'; SET request.jwt.claims = ...` reveals unexpected read/write access

**Prevention:**
1. Add a NOT NULL constraint (or assertion) on `user_profiles.participant_id` for users with `role = 'entrepreneur'` — enforce at the application level during the signup/onboarding flow
2. Write an explicit RLS test suite using `psql` with `SET LOCAL role` and `SET LOCAL request.jwt.claims`. Test: (a) entrepreneur can read own deliverables, (b) entrepreneur cannot read other's deliverables, (c) entrepreneur can update own step status, (d) entrepreneur cannot insert a row with another participant's ID
3. Separate the `FOR ALL` policy into explicit `FOR SELECT`, `FOR INSERT`, `FOR UPDATE` policies — this makes the intent clearer and allows different conditions per operation

**Sources:** Supabase Docs: "Row Level Security"; DEV Community: "Supabase RLS in Production: Patterns That Actually Work"

---

### Pitfall H-2: Consultant Assignment Free-Text Field Blocks Mentor Matching Before Data Exists

**Severity:** High
**Track:** G (Mentor Matching)

**What goes wrong:** The `participants.assigned_mentor` column is carried over from Airtable as a plain text field. Track G's mentor matching requires a proper `participant_consultants` junction table with structured skill/industry tags. But the 64 Airtable "consultant" records are teams (comma-separated names like "Own Gannon, Maggie Marinovich, Erin Quigley") — there are no individual consultant records to tag. Building the demand-driven matching UI in Track G requires: (a) parsing 64 team records into ~150–200 individual records, (b) getting each individual to self-tag their skills and industries, and (c) coordinators re-linking historical assignments. This is 3–4 weeks of non-engineering work — data collection and outreach — before a single matching algorithm can be tested.

**Why it happens:** The migration plan documents this issue, but the estimated effort to resolve it is understated. "Parse comma-separated Name fields into individual consultant records" (Step 9 in migration_plan.md) sounds like an ETL problem. In practice, the parsed records will have no verified email, no skills tags, and no availability data.

**Warning signs:**
- At the start of Track G, the `consultants` table has 64 rows (teams) but `consultant_skills` is empty
- The skill taxonomy has been designed but no consultants have been invited to create accounts
- G2 ("demand-driven request flow") is blocked on G1 ("skill taxonomy: tag each consultant")

**Prevention:**
1. Send coordinator outreach for consultant onboarding in **Track B** (weeks 4–6), not Track G (weeks 12–14). Consultants should create accounts and self-tag skills during Track B's parallel-run period when there's low pressure
2. Reduce the Track G scope: version 1 of mentor matching does not need algorithmic suggestions. A coordinator-assigns model (coordinator sees all consultants, manually picks based on need) is a working MVP that ships without skill data
3. Create a simple consultant onboarding form during Track B that collects: name, email, skill areas (checkbox list), industries served, and availability. This is 1 hour of work and unblocks Track G

---

### Pitfall H-3: Airtable Parallel Run Data Divergence — Two Sources of Truth After Cutover

**Severity:** High
**Track:** B (Coordinator Tools) / A cutover

**What goes wrong:** The plan specifies "run in parallel with Airtable for 2 weeks" during Track B. In practice, coordinators will continue entering data in Airtable by default (muscle memory, existing bookmarks) unless there is a clear primary/fallback designation. After 2 weeks, both systems have updates that aren't in the other. The migration plan's FDW comparison works for the initial load but doesn't provide continuous sync during the parallel run.

**Why it happens:** "Parallel run" is under-specified. Without explicit protocol, coordinators interpret it as "I'll use the new system when I feel like it" rather than "new system is primary, Airtable is read-only fallback." The data diverges within days.

**Consequences:** After cutover, participant records in Supabase are missing 2 weeks of updates. Re-migration to merge diverged data is expensive and error-prone. The trust relationship with coordinators — which the entire plan depends on — is damaged.

**Warning signs:**
- After 3 days of parallel run, Airtable record counts are still increasing
- Coordinators are still sharing Airtable grid view links in Slack/email
- The new coordinator dashboard has fewer logins per day than expected

**Prevention:**
1. Declare a formal parallel run protocol in writing before Track B goes live: "Supabase is primary from [date]. Airtable is read-only for reference. Any metric update goes into Supabase only."
2. Make the new coordinator screen faster to use for the core "log update during call" action than Airtable. If it's slower, coordinators will default to Airtable
3. Have the 2–3 pilot coordinators be explicit champions with other coordinators — peer pressure is more effective than top-down mandates in volunteer/nonprofit settings
4. Consider making the Airtable view read-only for the 2 pilot coordinators during the parallel run. It's a temporary inconvenience that forces the new system

---

### Pitfall H-4: Conversation Summary Drift — AI Memory Becomes Unreliable After ~8 Sessions

**Severity:** High
**Track:** E (Financial Guide)

**What goes wrong:** The architecture injects the last 3 conversation summaries into the system prompt. Each summary is AI-generated by Haiku 3.5. Each new session's summary is generated from the previous session's transcript, which itself was informed by a summary. After 6–10 sessions, the summaries can exhibit "telephone game" drift: small mischaracterizations compound. A detail like "Maria said she has 2–3 employees, still figuring out payroll" becomes "Maria has 2 employees, payroll not set up" becomes "Maria's payroll system is incomplete" — increasingly confident restatements of an uncertain fact.

**Why it happens:** Haiku's summarization can introduce small inaccuracies, especially on numbers. Each generation adds slightly more confidence framing to uncertain data. There's no correction mechanism when an entrepreneur's situation changes.

**Consequences:** The chatbot makes decisions (step recommendations, data extraction) based on stale or mischaracterized context. Entrepreneurs notice the chatbot "remembers things wrong." Extracted metrics are wrong because the AI uses the summarized memory rather than asking.

**Warning signs:**
- An entrepreneur corrects the chatbot about their own data ("I said 2 employees, not 3")
- The same metric appears with different values in `conversation_summaries` across sessions without a corresponding `participant_metrics` update
- Eval suite prompt "tell me what you know about this entrepreneur" diverges from the actual Supabase data

**Prevention:**
1. Include structured facts at the start of each summary: "Verified metrics (from Supabase): monthly_sales=$4200, employees=2, steps_completed=32. Unverified claims from conversation: [...]". This separates database-confirmed data from conversational mentions
2. Prepend actual Supabase data (fetched fresh each session via `get_participant_context`) to the system prompt separately from conversation summaries. The summaries provide qualitative context; Supabase provides ground truth numbers. Never use summarized numbers as a substitute for a DB query
3. Add an explicit instruction in the system prompt: "If the participant provides a number that contradicts their profile, ask which is correct before proceeding. Do not assume the summarized value is correct."
4. Cap summaries at 3 sessions back. Inject only the most recent summary if a session was within 14 days; inject 2 if within 60 days; inject none if older than 90 days (the context is likely stale)

---

### Pitfall H-5: Animated Forms Break on Cheap Android Devices — The Audience That Matters Most

**Severity:** High
**Track:** H (Public Site + Standalone Form Pages), J (Performance Audit)

**What goes wrong:** The `.planning/PROJECT.md` explicitly calls for "animated standalone form pages" with Framer Motion. The target audience includes entrepreneurs in Haiti, Uganda, South Africa, and India on low-end Android devices (Tecno, Infinix, Samsung A-series) running Android 10–12 with limited RAM. Framer Motion layout animations (especially `AnimatePresence` + `layout` prop on form steps) trigger Compositor-only animations which can still jank on devices with <2GB RAM and Mali GPU drivers. Multi-step animated forms with staggered elements can take 800ms+ to transition on a Tecno SPARK 7.

**Why it happens:** Framer Motion performance testing is typically done on developer machines (MacBook Pro, iPhone) or in Chrome DevTools with the default throttle, not on real sub-$100 Android devices. The PROJECT_PLAN.md performance audit is in Track J (weeks 18–20) — too late to fix an architectural animation choice.

**Warning signs:**
- `prefers-reduced-motion` media query is not respected in the animation implementation
- Animation testing is only done in Chrome DevTools "Slow 3G" with no CPU throttle
- The form passes Lighthouse but the animations are still defined with heavy `layout` or `layoutId` props

**Prevention:**
1. Test on real hardware during Track H, not Track J. Buy a Tecno SPARK 9 (~$80 USD) or use BrowserStack's Android test devices
2. Implement `prefers-reduced-motion` as a first-class concern: `const shouldReduceMotion = useReducedMotion(); const transition = shouldReduceMotion ? { duration: 0 } : { type: 'spring', ... }`
3. Prefer `opacity` + `transform: translateY()` animations over `layout` animations. Layout animations require Framer Motion to measure DOM elements on every frame, which is expensive on low-end GPUs
4. Set a performance budget: form page Time to Interactive < 2.5s on a throttled Moto G test profile in Chrome DevTools (simulates a $80 Android)

---

### Pitfall H-6: 301 Redirects Incomplete — WordPress URL Inventory Misses Dynamic and Anchor Routes

**Severity:** High
**Track:** H (Track H9, WordPress cutover)

**What goes wrong:** The `ignite_architecture.md` maps the static WordPress site structure. But WordPress + Elementor generates additional URL patterns not captured in a static crawl: URLs with query strings (Elementor preview links, form submission confirmations), attachment URLs (`igniteupbi.org/wp-content/uploads/...`), anchor links (`igniteupbi.org/about/#professor-bio`), pagination (`/page/2/`), and Yoast SEO-generated XML sitemap URLs. A 301 redirect map built from `ignite_architecture.md` alone will cover ~70% of URLs. The remaining 30% will 404.

**Why it happens:** Static crawlers follow `<a>` tags. They miss URLs that exist in the WordPress sitemap, in Google Search Console, in existing backlinks, and in coordinator bookmarks. Anchored links are especially likely to be missed since they're fragments, not paths.

**Consequences:** Broken links from external sites (program partners, cohort participant emails) reduce trust. SEO authority for pages that already ranked (the "80 Steps" content probably has some organic search presence) is lost if Google encounters 404s instead of 301s.

**Warning signs:**
- Google Search Console shows 404 errors spiking after cutover
- Incoming links from partner sites (`notredame.edu`, program city partner sites) point to URLs that now 404
- `ignite_architecture.md` shows fewer than 100 unique URL paths; the real sitemap has more

**Prevention:**
1. Before cutover: download the full sitemap from `igniteupbi.org/sitemap.xml` and compare against `ignite_architecture.md`. Add any missing paths to the redirect map
2. Pull the full list of indexed URLs from Google Search Console (Download > Pages report). Every indexed URL needs a redirect
3. For `/wp-content/uploads/` URLs, decide on strategy: either migrate media files to the new host at the same relative path, or issue 301s to the nearest equivalent content
4. After cutover: set up a weekly 404 monitor (Vercel Analytics or a simple Supabase log on `not_found` responses) and manually redirect any new discoveries for the first 3 months

---

### Pitfall H-7: Solo Developer Timeline Compression Creates Track E vs Track C Race Condition

**Severity:** High
**Track:** C, E (dependency chain)

**What goes wrong:** The plan correctly identifies Track C (content digitization) as a blocker for Track E (chatbot). But the 15-week compression (vs the original 18–20 week estimate) creates a practical problem: Track C requires the professor's time to review and validate the chunked/embedded content (Task C6: "a tool that lets the team verify retrieval quality"). If the professor is unavailable during weeks 4–8, Track C slips to weeks 6–10, which pushes Track E to weeks 10–14, which leaves only 1 week of stable pilot time before the end of summer. The eval suite (E8) requires real conversations with grounded content — it can't be built in parallel with content ingestion.

**Why it happens:** The content review step (C6) is person-dependent and can't be parallelized with content ingestion. There is no fallback for the professor's availability.

**Warning signs:**
- By week 4, the professor's workbook hasn't been converted to chunked form
- The professor's response time to content questions is >5 days
- Track C is still in progress at week 8 (the scheduled Track E start)

**Prevention:**
1. In the first stakeholder meeting, get a committed 4-hour slot from the professor in weeks 5–6 for content review. Put it in the calendar before starting Track C
2. Build the content review tool early (Track C6) — this is a simple admin page showing "query → retrieved chunks" with approve/flag buttons. Build it in week 4 as part of Track A's admin setup, not as an afterthought in Track C
3. If the professor's workbook is available, proceed with ingestion without his review on the timeline — flag all step chunks with `review_status: 'pending'` in metadata. The chatbot can use un-reviewed content in a development pilot with a disclaimer, while human review continues in parallel

---

## Moderate Pitfalls

---

### Pitfall M-1: pyairtable Treats Empty Cells as Missing Keys — "Unfilled" vs "Intentionally Blank" Are Indistinguishable

**Severity:** Medium
**Track:** A (ETL)

**What goes wrong:** Airtable's API omits fields with null/empty values entirely from the response JSON. The `pyairtable` export will produce records where a field simply doesn't appear rather than appearing as null. During the ETL transform, a missing key on a step field (e.g., "Register business (O)") could mean: (a) the step hasn't been started, (b) the coordinator cleared the field intentionally, or (c) the field was never shown to this participant because they're in an older cohort that predates the step. All three cases map to the same `None` in Python, but they have different semantic meanings for the `participant_deliverables` table.

**Why it happens:** This is a fundamental API design choice by Airtable. pyairtable has no way to distinguish between "null" and "field never existed on this record."

**Prevention:**
- For the migration, treat all missing step fields as "not yet started" (NULL in `participant_deliverables.status`). Document this assumption explicitly in the ETL script
- For numeric metric fields (sales, profit, employees), distinguish explicitly: a missing field at entry-time means "not yet collected," but a missing field at Y3 for a graduated participant probably means "no response received." Log the distinction in `migration_notes` on the `airtable_archive` row
- Flag pre-2022 cohort records as `airtable_source_table = 'legacy'` and add a note that step coverage may be incomplete

---

### Pitfall M-2: Delegates ↔ Deliverables Match Failures Will Include Duplicate Participants

**Severity:** Medium
**Track:** A (ETL Pass 2)

**What goes wrong:** The migration plan correctly flags that matching on `lower(trim(email))` is the primary strategy with `(first_name, last_name, program_class)` as fallback. But several failure modes produce silent duplicates rather than unmatched records: (a) an entrepreneur enrolled in two program classes at different cities (real scenario for a mobile vendor), creating 2 Delegate rows and 2 Deliverable rows that correctly don't match on program_class but should be merged; (b) an email address was entered with a typo in one table; (c) a name change (marriage). All three scenarios produce 2 separate `participants` rows for the same person, each with partial progress data.

**Prevention:**
- After Pass 2, run a deduplication query: `SELECT email, count(*) FROM participants GROUP BY email HAVING count(*) > 1`. Every result is a probable duplicate. Export for manual review
- For multi-class participants (enrolled in two cohorts), create separate participant rows but flag them with a shared `household_id` or note in the `notes` field
- After cutover, add a database-level uniqueness constraint: `UNIQUE (email)` with a null exception. Enforce it at application level too

---

### Pitfall M-3: The `airtable_archive` JSONB Table Will Grow to Hundreds of MB and Become Slow to Query

**Severity:** Medium
**Track:** A (schema)

**What goes wrong:** Every record from every Airtable table is dumped into `airtable_archive` as raw JSONB. The Macro Performance table alone has 1,642 records × 217 fields. The Deliverables table has 2,066 records × 151 fields. Total estimated raw JSON: ~50–100 MB compressed, ~200–400 MB uncompressed in JSONB. Over time, the archive is queried occasionally for audit/rollback. A `SELECT * FROM airtable_archive WHERE source_table = 'Deliverables' AND raw_data->>'Email' = 'x'` is a full-table scan — JSONB operator expressions are not covered by standard B-tree indexes.

**Prevention:**
- After migration validation is complete (Track A, week 4), add a GIN index on `airtable_archive(raw_data)` to support JSONB path queries
- Add an `email` extracted column: `ALTER TABLE airtable_archive ADD COLUMN extracted_email text GENERATED ALWAYS AS (raw_data->>'Email') STORED` with a standard B-tree index. This makes rollback queries fast
- Set a 90-day archival policy: move the airtable_archive to a separate database or S3 export after migration validation is complete. It shouldn't live in the production database forever

---

### Pitfall M-4: Framer Motion Animation Breaks `prefers-reduced-motion` Causing Accessibility Failure

**Severity:** Medium
**Track:** H (forms), J (accessibility audit)

**What goes wrong:** The standalone animated form pages use Framer Motion. If `useReducedMotion()` is not wired up on every animated component, users with vestibular disorders (triggered by motion on screen) will experience animated form transitions. WCAG 2.1 Success Criterion 2.3.3 (Level AAA) requires that motion can be disabled. PROJECT_PLAN.md's accessibility target is WCAG AA minimum with AAA on primary text — but motion WCAG criterion is AAA. Since the form animations are a stated design feature ("beautiful forms as a design moment"), there's a risk they're shipped without the motion bypass.

**Prevention:**
- Create a project-level `useMotion()` hook that wraps `useReducedMotion()` and returns a safe default: `const variants = useMotion() ? standardVariants : { initial: {}, animate: {}, exit: {} }`
- Enforce this hook in the component library review: any component that uses `motion.*` from Framer Motion must use `useMotion()` not the raw variant objects
- Add an accessibility test in CI using axe-core that includes a `prefers-reduced-motion: reduce` media query simulation

---

### Pitfall M-5: Tool-Use Loop Has No Iteration Ceiling — A Malformed Participant Record Can Cause Infinite API Calls

**Severity:** Medium
**Track:** E (Financial Guide)

**What goes wrong:** The chatbot architecture uses a `while (stop_reason !== 'end_turn')` loop to process tool use. If the `get_participant_context` tool encounters a database error (e.g., participant_id is null because the user_profiles linkage is broken), it returns an error. Claude re-calls the tool. The error persists. Claude tries again. Without a hard iteration ceiling, this loop runs until the API timeout or the Vercel function times out (300 seconds). At ~$0.015/1k input tokens on Sonnet 4.6, a 300-second runaway tool loop against a 2,000-token system prompt can cost $1–2 per occurrence.

**Prevention:**
- Add a hard iteration ceiling to the agent loop: `const MAX_TOOL_ITERATIONS = 10; if (iterations >= MAX_TOOL_ITERATIONS) { return "I hit a technical limit. Please try again or contact support." }`
- All tool handlers must return structured error responses (not throw exceptions) so Claude can report the error rather than retry silently
- Log every tool call with `conversation_id`, `tool_name`, `duration_ms`, and `success` to a `tool_call_audit` table. Alert if any conversation has >5 tool calls in a session (early warning for a runaway loop)

---

### Pitfall M-6: SMS Costs Are Not $0.01/Message for Haiti and Brazil

**Severity:** Medium
**Track:** I (SMS for International Cohorts)

**What goes wrong:** The PROJECT_PLAN.md cost estimate for Track I SMS states "~$0.01/message." Twilio's actual pricing for Brazil is $0.05/message (5x more). For Haiti, pricing is higher still and varies by carrier. With ~500 international participants receiving monthly outreach, the monthly SMS cost is ~$25–50 for Brazil alone (not $5 as estimated), and higher for Haitian carriers.

**Prevention:**
- Pull the exact Twilio pricing CSV from `twilio.com/content/dam/twilio-com/pricing-data/en/csv/SMSPricing.csv` and calculate actual costs before Track I
- Budget $50–100/month for SMS at 500 international participants, not $5–10
- For Haiti specifically, consider WhatsApp (via Twilio's WhatsApp channel) as an alternative — WhatsApp Business API messages are often cheaper and have higher deliverability in markets where SMS carrier costs are high

**Sources:** Twilio Brazil SMS Pricing: $0.05/message; Twilio Messaging Pricing documentation

---

### Pitfall M-7: White-Label Decision After Track A Means a Schema Retrofit

**Severity:** Medium
**Track:** A (schema design, now), J (if decided late)

**What goes wrong:** The open question "is this UPBI Ignite only or a template for other McKenna Center programs?" (.planning/PROJECT.md §Open Questions, question 11) is unresolved and explicitly deferred. If the answer becomes "yes, other programs too" after Track A, the schema lacks a `program_id` or `tenant_id` column on `participants`, `program_classes`, `cities`, and `deliverable_steps`. Adding multi-tenancy retroactively requires: adding a `tenant_id` column to 12+ tables, backfilling all existing rows with `tenant_id = 1` (UPBI Ignite), updating all RLS policies, updating all indexes, and regression-testing every query. Research suggests this retrofit costs 4–8 weeks of engineering time.

**Prevention:**
- This decision should be made before Track A is finalized. Add `tenant_id bigint references tenants(id) DEFAULT 1` to the schema as a no-op column if the answer is "maybe." It costs nothing now (one nullable column, one FK, one index) and removes the retrofit cost entirely
- Bring this question to the McKenna Center stakeholder meeting in week 1 as a schema-gating question, not a roadmap question

---

### Pitfall M-8: Cohort Median Visible on Dashboard Demotivates Lagging Participants

**Severity:** Medium
**Track:** D (Entrepreneur Dashboard), Track G (Cohort Layer)

**What goes wrong:** The `<CohortContext>` component shows "You've completed 32 steps. Median for the February 2025 South Bend cohort is 28." For participants who are above the median, this is reassuring. For the ~50% who are below the median (by definition), it is a persistent reminder that they're behind. Research on impostorism in first-generation entrepreneurs finds that 59% of entrepreneurs have considered leaving their work due to impostor syndrome. A visual that signals "you're below average" — even framed positively — can push already-fragile confidence further.

**Prevention:**
- Show cohort context only to participants above the median. For participants below the median, show a different framing: "You're in good company — this is where most people are at this stage"
- Add a toggle to hide the cohort comparison. Some participants will want it; others won't
- Never show percentile rank or ranking number. Median vs rank is a significant psychological distinction — median says "here's a reference point," rank says "you are number X of Y"
- Test this with 5 actual entrepreneurs in the pilot before deploying cohort context to the full cohort

---

## Minor Pitfalls

---

### Pitfall L-1: Coordinator "Log Update During Call" Screen Loses State on Browser Refresh

**Severity:** Low
**Track:** B (Coordinator Tools)

**What goes wrong:** Coordinators are updating metrics live during a phone call. If the browser tab is refreshed (accidental, or from a slow network connection that triggers a reload), form state is lost. The coordinator's call is still ongoing; they've already captured the information but it's gone.

**Prevention:**
- Implement autosave with `debounce(500)` on the coordinator log-update form. Every change is sent to a `coordinator_draft_sessions` table. Recovery happens automatically on re-open
- Show a visible "Saving..." / "Saved" indicator so coordinators know the data is being captured
- Add a confirmation modal before navigating away from the page if there are unsaved changes

---

### Pitfall L-2: AI-Generated Spanish/Swahili Translations Sound Unnatural to Native Speakers

**Severity:** Low
**Track:** H (Multilingual support)

**What goes wrong:** Sonnet 4.6 produces grammatically correct Spanish and Swahili translations. However, the professor's curriculum uses specific terminology for business concepts (e.g., "revenue drivers," "unique value proposition," "guerrilla marketing tactics") that have culturally specific best-practice translations in business Spanish. Machine-translated versions often use Anglicisms or overly formal Spanish that sounds like it was translated, not written for a Spanish-speaking entrepreneur.

**Prevention:**
- Use AI-translated drafts as a starting point, not a final product. Tag all AI-translated strings as `machine_translated: true` in the translation system
- Get native-speaker review from at least one coordinator fluent in Spanish before publishing. Even one review pass dramatically improves naturalness
- For Swahili (primarily Uganda and Tanzania cohorts), rely more heavily on in-country coordinator review — Swahili regional variation is significant

---

### Pitfall L-3: PostHog Analytics Captures Sensitive Form Fields by Default

**Severity:** Low (but FERPA-adjacent)
**Track:** H (Analytics setup), J (privacy audit)

**What goes wrong:** PostHog's default session recording and autocapture captures form input values. If any form field contains a participant's name, email, revenue data, or demographic information (which the standalone form pages definitely do), PostHog stores PII in session recordings without explicit masking configuration.

**Prevention:**
- Configure PostHog with `capture_pageview: false` and `capture_pageleave: false` for authenticated routes
- Enable field masking: `maskAllInputs: true` in PostHog recording configuration
- Add PostHog to the DPA inventory — it's a third-party processor that receives user behavior data and should be assessed alongside Anthropic, Twilio, and Resend

---

## Phase-Specific Warnings

| Phase / Track | Likely Pitfall | Mitigation |
|---------------|----------------|------------|
| Track A (weeks 1–4) | Wrong canonical Airtable base used for migration | Hard-code base ID, freeze Airtable before run, verify record counts manually |
| Track A — schema | White-label decision not made; tenant_id absent | Make decision before Track A schema is applied |
| Track A — RLS | Coordinator query performance degrades | Switch child-table policies to `= ANY(ARRAY(...))` pattern; run EXPLAIN ANALYZE |
| Track A — pgvector | IVFFlat index created before chunks exist | Defer index creation; switch to HNSW |
| Track B (weeks 4–6) | Parallel run data divergence | Protocol in writing, clear primary/fallback designation |
| Track B (weeks 4–6) | Consultant onboarding not started → Track G blocked | Start consultant outreach and skill tagging in Track B |
| Track C (weeks 4–8) | Professor unavailable for content review | Book 4-hour review slot in week 1 calendar |
| Track D (weeks 6–10) | Cohort median demotivates bottom 50% | Show only to above-median; add hide toggle; test first |
| Track E (weeks 8–12) | No DPA with Anthropic | Sign DPA before any PII enters the API payload |
| Track E (weeks 8–12) | Prompt cache TTL is 5 min, costs 3–5x estimate | Use Batch API for async; track cache hit rate per session |
| Track E (weeks 8–12) | Parametric override of professor's curriculum | Citation-required eval tests; block deploy if grounding < 80% |
| Track E (weeks 8–12) | Tool use loop has no ceiling | Hard iteration limit of 10; structured error returns from all tools |
| Track E (weeks 8–12) | Conversation summary drift after 8+ sessions | Inject Supabase ground truth separately from summaries |
| Track H (weeks 14–18) | Animated forms jank on cheap Android | Test on real device in Track H, not Track J |
| Track H (weeks 14–18) | 301 redirect map incomplete | Pull full sitemap + GSC indexed URL list before cutover |
| Track I (weeks 16–18) | SMS costs 5x higher than estimated for Brazil/Haiti | Get Twilio CSV pricing before budgeting |
| Track J (weeks 18–20) | PostHog captures PII in session recordings | `maskAllInputs: true`, authenticated route exclusions |
| All tracks | FERPA: no DPA with Anthropic, OpenAI, Twilio, Resend | DPA inventory before any production PII flows to any vendor |

---

## Sources

- Supabase RLS Performance Docs: https://supabase.com/docs/guides/troubleshooting/rls-performance-and-best-practices-Z5Jjwv
- Supabase Performance Advisor (lint 0003_auth_rls_initplan): https://supabase.com/docs/guides/database/database-advisors
- pgvector GitHub Issue #263 (IVFFlat empty index): https://github.com/pgvector/pgvector/issues/263
- DEV Community — Anthropic Prompt Cache TTL: https://dev.to/whoffagents/anthropic-silently-dropped-prompt-cache-ttl-from-1-hour-to-5-minutes-16ao
- Anthropic Prompt Caching Docs: https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- Anthropic API Data Retention: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- Anthropic Zero Data Retention FAQ: https://privacy.claude.com/en/articles/8956058-i-have-a-zero-data-retention-agreement-with-anthropic-what-products-does-it-apply-to
- bppe.consulting FERPA in the Age of AI: https://bppe.consulting/blog/ai-ready-university-6-ferpa-in-the-age-of-ai
- uConnect University Privacy FAQ (DPA subprocessor pattern): https://www.gouconnect.com/privacy/university-faq/
- Medium — Conversational RAG hallucination: https://medium.com/codetodeploy/conversational-rag-why-your-chatbot-sounds-smart-and-still-lies-3261b39e19ba
- k2view — RAG hallucination: https://www.k2view.com/blog/rag-hallucination/
- DEV Community HNSW vs IVFFlat: https://dev.to/philip_mcclarence_2ef9475/ivfflat-vs-hnsw-in-pgvector-which-index-should-you-use-305p
- Vercel Function Limits and Duration: https://vercel.com/docs/functions/limitations
- Twilio Brazil SMS Pricing: https://www.twilio.com/en-us/sms/pricing/br
- makerkit.dev Supabase RLS Best Practices: https://makerkit.dev/blog/tutorials/supabase-rls-best-practices
- DEV Community multi-tenant SaaS retrofit cost: https://dev.to/actinode/multi-tenant-saas-architecture-what-nobody-tells-you-before-you-build-a4h
- Kajabi Impostor Syndrome study: https://kajabi.com/blog/impostor-phenomenon-study
