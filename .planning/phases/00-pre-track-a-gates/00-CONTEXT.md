# Phase 0: Pre-Track-A Gates - Context

**Gathered:** 2026-05-17
**Status:** Ready for planning

<domain>
## Phase Boundary

Close 8 named gates (GATE-01 through GATE-08) before Phase 1 (Data Foundation) runs `supabase db push` against any environment. Three gates are pure code/doc edits (GATE-03 HNSW, GATE-04 RLS audit, GATE-05 Haiku model rename). Five gates are stakeholder-dependent (GATE-01 Anthropic DPA, GATE-02 white-label decision, GATE-06 professor's review slot, GATE-07 5-vendor DPA inventory, GATE-08 video hosting).

This phase produces **no application code** — only migration edits, doc edits, ADRs, a compliance inventory, a closure rollup, and a verification script. Phase 0 ends when `verify.sh` returns 0 and `00-CLOSURE.md` shows every gate closed.

**In scope:** all 8 GATE-XX requirements from REQUIREMENTS.md.
**Out of scope:** applying migrations, building app surfaces, running ETL — those belong to Phase 1.

</domain>

<decisions>
## Implementation Decisions

### White-label strategy (GATE-02)
- **D-01:** Add `tenant_id bigint DEFAULT 1` to the schema now. Decline is rejected; block-until-stakeholder-meeting is rejected. UPBI Ignite v1 is single-tenant in behavior; the column is a no-op reserve against the 4–8-week retrofit cost if McKenna ever templates Ignite for sibling programs.
- **D-02:** Minimal scope: column added only to the 4 root tables (`participants`, `program_classes`, `cities`, `deliverable_steps`). No `tenants` lookup table, no RLS predicates referencing it, no `current_tenant_id()` helper. Future multi-tenancy is a separate migration when/if needed.
- **D-03:** Edit migration 3 (`supabase/migrations/20260415120003_lookup_tables.sql`) and migration 4 (`supabase/migrations/20260415120004_participants_and_progress.sql`) **in place**. Migrations have not been applied anywhere — in-place edits are safe and produce a clean baseline.
- **D-04:** Evidence: write `.planning/decisions/ADR-0001-white-label-tenant-id.md` capturing the decision, rationale, reversal cost, and the four affected tables. No external sign-off needed.

### Code-edit gates (GATE-03/04/05)
- **D-05:** GATE-03 — inline the HNSW index in migration 7 (`supabase/migrations/20260415120007_ai_layer.sql` line 34). Replace IVFFlat with `CREATE INDEX ON document_chunks USING hnsw (embedding vector_cosine_ops) WITH (m=16, ef_construction=200);`. HNSW handles empty tables natively, so no post-population script is required.
- **D-06:** GATE-04 — perform a full read of migration 10 (`supabase/migrations/20260415120010_rls_policies.sql`) during planning. The initial grep returned zero `IN (SELECT` hits, but verify directly: if any correlated subquery exists in another form (JOIN, IN-list with subquery, EXISTS), rewrite to `= ANY(ARRAY(SELECT ...))`. Document the finding in the gate closure note. Performance regression check (EXPLAIN ANALYZE on representative coordinator queries) is **deferred to Phase 1** with a 200-participant test fixture.
- **D-07:** GATE-05 — mechanical find-and-replace across `PROJECT_PLAN.md`, all `supabase/migrations/*.sql` comments, and any other doc that mentions Haiku. Replace `Haiku 3.5` → `Haiku 4.5` and `claude-haiku-3-5` → `claude-haiku-4-5`. No model-pinning ADR — keep change surface small.
- **D-08:** Each code-edit gate ships as its own atomic commit. Three commits: `fix(gate-03): replace IVFFlat with HNSW in document_chunks index`, `chore(gate-04): audit RLS policies in migration 10`, `chore(gate-05): replace Haiku 3.5 references with Haiku 4.5`. No bundled commit, no separate ADR commit.

### Stakeholder outreach plan (GATE-01/06/07/08)
- **D-09:** Mason drives all four stakeholder gates. McKenna director is **not** in the loop for routine asks — Mason has IT authority for these decisions. Director is escalation path only.
- **D-10:** GATE-01 (Anthropic DPA) closes at "email sent + confirmation reply received" — not "DPA fully executed." Confirmation must be a human reply ("got it, routing to legal"), not an autoresponder. Full signed DPA is a Phase 10 launch-readiness item (LAUNCH-08). Phase 1 work uses opaque `participant_id` bigints in all prompt payloads regardless of DPA status (per COMP-07).
- **D-11:** GATE-06 (professor review slot) closes when calendar invite is sent and accepted for a 4-hour block in weeks 5–6 (timeline target: 2026-06-15 through 2026-06-28). Email reference + screenshot of the calendar event in the gate closure note.
- **D-12:** GATE-07 (5-vendor DPA inventory) produces one artifact: `.planning/compliance/DPA-INVENTORY.md`. Per-vendor rows (Anthropic, OpenAI, Twilio, Resend, PostHog): legal name, data-flow description, DPA status (initiated / acknowledged / executed / N/A), sub-processor list link, ND review status. Updated as each DPA progresses.
- **D-13:** GATE-08 (video hosting) — Mason asks professor where lecture videos live today (during GATE-06 outreach if convenient, otherwise as a standalone ask). Two outcomes: (a) already on a hosted platform → wrap with `react-player`; (b) loose files → default to YouTube unlisted for v1. Decision documented in `.planning/decisions/ADR-0004-video-hosting.md`. Mux is the explicit future-upgrade path if YouTube proves limiting.

### Definition of "closed" + evidence format
- **D-14:** Phase 0 produces a single rollup: `.planning/phases/00-pre-track-a-gates/00-CLOSURE.md`. Per-gate rows: gate ID, requirement reference, closure date, evidence link (ADR path / commit hash / DPA-INVENTORY entry / email reference), status. Written incrementally as gates close, finalized at Phase 0 → Phase 1 transition.
- **D-15:** Phase 0 → Phase 1 is a **hard block**: all 8 gates must show "closed" in CLOSURE.md before `/gsd-plan-phase 1` runs. No partial-progress carve-outs. GATE-01 uses the email-sent + confirmation bar (per D-10), which is achievable in days, not weeks.
- **D-16:** Phase 0 ships a `verify.sh` at `.planning/phases/00-pre-track-a-gates/verify.sh`. Machine-checkable assertions: migration 7 contains `hnsw`, migration 7 does NOT contain `ivfflat`, migration 10 contains no `IN (SELECT`, PROJECT_PLAN.md contains no `haiku-3-5`, ADR-0001 exists, DPA-INVENTORY.md exists, all 8 GATE-XX rows in REQUIREMENTS.md are checked. GATE-01/06/08 closure is asserted by presence of evidence files referenced from CLOSURE.md (not by external-system polling). Script exits 0 when all assertions pass.
- **D-17:** No CI hook for Phase 1 enforcement — verify.sh is run manually before `/gsd-plan-phase 1`. Trust-but-verify rather than gate-by-CI.
- **D-18:** Update `REQUIREMENTS.md` (check the GATE-XX box) and `STATE.md` (move the item from Blockers/Concerns to Accumulated Context > Decisions, with "Resolved 2026-MM-DD" timestamp) **in the same commit** that closes each gate. `PROJECT.md` Key Decisions table is updated at Phase 0 → Phase 1 transition only.

### Claude's Discretion
- Within GATE-04 audit: if the read of migration 10 surfaces multiple anti-patterns or zero anti-patterns, Claude's call on whether to expand the audit (e.g., to migrations 4/8/11 if they contain RLS) or to declare clean.
- ADR file numbering (ADR-0001 white-label is fixed; ADR-0002, 0003, 0004 numbers assigned by Claude based on what other ADRs Phase 0 ends up producing).
- Exact wording of the Anthropic enterprise outreach email — Claude drafts; Mason reviews/sends.
- Exact wording of the professor outreach for GATE-06/08 — Claude drafts; Mason reviews/sends.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Master spec / strategy
- `PROJECT_PLAN.md` — Authoritative project plan. §7 Tracks, §8 Design System, §10 Risks, §12 Open Questions. Phase 0 closes blockers from this plan.
- `.planning/PROJECT.md` — Project synopsis, constraints (stack, FERPA, budget), Key Decisions table. Phase 0 updates Key Decisions at transition.
- `.planning/REQUIREMENTS.md` §"Pre-Track-A Blockers" — GATE-01 through GATE-08 verbatim. Phase 0 checks each box and updates the Traceability table.
- `.planning/ROADMAP.md` Phase 0 entry — Success criteria (5 listed). All 5 must be true for Phase 0 to close.
- `.planning/STATE.md` — Decisions, Open Questions, Blockers/Concerns. Phase 0 resolves 8 items here.
- `.planning/research/SUMMARY.md` §"Load-Bearing Findings" — The 7 findings that produced the 8 gates. Required reading for the planner to understand WHY each gate exists.

### Files Phase 0 must edit
- `supabase/migrations/20260415120003_lookup_tables.sql` — add `tenant_id bigint DEFAULT 1` to participants-parent root tables (D-02).
- `supabase/migrations/20260415120004_participants_and_progress.sql` — add `tenant_id bigint DEFAULT 1` to participants and deliverable_steps (D-02).
- `supabase/migrations/20260415120007_ai_layer.sql` line 34 — replace IVFFlat CREATE INDEX with HNSW (D-05).
- `supabase/migrations/20260415120010_rls_policies.sql` — full audit for correlated subqueries; rewrite to ARRAY pattern if found (D-06).
- `PROJECT_PLAN.md` — replace all `Haiku 3.5` / `claude-haiku-3-5` references with `Haiku 4.5` / `claude-haiku-4-5` (D-07).

### Files Phase 0 must create
- `.planning/decisions/ADR-0001-white-label-tenant-id.md` (D-04)
- `.planning/decisions/ADR-0004-video-hosting.md` (D-13) — number assignable
- `.planning/compliance/DPA-INVENTORY.md` (D-12)
- `.planning/phases/00-pre-track-a-gates/00-CLOSURE.md` (D-14)
- `.planning/phases/00-pre-track-a-gates/verify.sh` (D-16)

### External references (no live URLs needed for planning — included for awareness)
- Anthropic enterprise sales / DPA + Zero Data Retention (GATE-01) — contact via enterprise sales page
- pgvector HNSW docs — for confirming `m=16, ef_construction=200` parameters
- Supabase Performance Advisor lint `auth_rls_initplan` rule 0003 — the RLS anti-pattern source
- Anthropic model retirement notice for Haiku 3.5 (retired 2026-02-19) — context for GATE-05

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- **11 Supabase migration files** in `supabase/migrations/` (~1625 lines) — authoritative schema design, not yet applied anywhere. Phase 0 edits migrations 3, 4, 7, 10 in place.
- **Migration 7 line 76** already references `claude-haiku-4-5` correctly in a comment — confirms the correction is partially anticipated; just doc/PROJECT_PLAN.md still drifting.
- **`.planning/codebase/ARCHITECTURE.md` and `STRUCTURE.md`** — current workspace state. Workspace is a notebook (no app code yet); Phase 0 doesn't touch app surfaces.

### Established Patterns
- **In-place migration editing is acceptable** while migrations haven't been applied (per CLAUDE.md working style — "this is a working notebook, not a shipped product"). Once any environment runs `supabase db push`, this freedom ends.
- **Generated artifacts accumulate timestamped** (security audits, scrapes). Phase 0 evidence files follow this discipline: write once, don't overwrite history.
- **No test framework, no linter, no build system** — verification is shell scripts + grep + manual SQL review. `verify.sh` (D-16) follows this norm.

### Integration Points
- **REQUIREMENTS.md Traceability table** is updated per-gate (D-18) — pattern established by the roadmapper. Each row's Status column flips from "Pending" to "Closed YYYY-MM-DD".
- **STATE.md Blockers/Concerns** — items get moved to Decisions section with resolution date. Pattern set by initialization.

</code_context>

<specifics>
## Specific Ideas

- **Email-sent + confirmation-reply** as GATE-01's bar comes from Mason's read of how Anthropic enterprise actually operates — full DPA execution takes weeks; the confirmation reply happens in days. The bar is calibrated to "we have proof the request is in their system" without blocking Phase 1.
- **Three atomic commits** for code-edit gates (D-08) — explicit preference for clean revert/bisect, even at the cost of two extra commits.
- **YouTube unlisted as v1 default** (D-13) — chosen because `react-player` wraps it identically to Mux; switching later is a one-line change. Don't over-engineer video hosting before the corpus exists.
- **No CI hook on verify.sh** (D-17) — trust the workflow (Mason runs verify.sh before `/gsd-plan-phase 1`). Adding GSD CI integration is yak-shaving for a single-developer phase.
- **verify.sh handling of stakeholder gates** (D-16) — script asserts the evidence file exists and CLOSURE.md has the row, not that the external-world state is true. The closure document is the source of truth for non-machine-checkable gates.

</specifics>

<deferred>
## Deferred Ideas

- **Full Anthropic DPA execution** — bar for LAUNCH-08 (Phase 10), not for Phase 0. Initiated in Phase 0, closed in Phase 10.
- **EXPLAIN ANALYZE on RLS policies** — deferred to Phase 1 with a 200-participant test fixture (D-06). Performance verification happens once data exists.
- **Real `tenants` lookup table + multi-tenancy RLS** — explicitly deferred to a future migration if/when McKenna says "yes, template Ignite for other programs." Not in v1.
- **Mux video hosting** — explicit upgrade path from YouTube unlisted if YouTube proves limiting (private playlists, branding, controls). Not v1 default.
- **Model-pinning section in PROJECT.md** — rejected in favor of keeping the GATE-05 change minimal. Could add later if model-version drift becomes a recurring pain.
- **GSD CI integration for verify.sh** — rejected for Phase 0 (D-17). Reconsider if the GSD workflow gains a pre-plan hook.

</deferred>

---

*Phase: 0-Pre-Track-A Gates*
*Context gathered: 2026-05-17*
