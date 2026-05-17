# Phase 0: Pre-Track-A Gates - Research

**Researched:** 2026-05-17
**Domain:** Schema/migration edits, compliance outreach, ADR authorship, shell verification — non-feature phase
**Confidence:** HIGH on code-edit gates (verified against source); HIGH on Anthropic process (Anthropic Privacy Center direct); MEDIUM on FERPA/IRB review specifics (no ND-internal source)

## Summary

This is a non-feature phase. No application code is produced. The phase consists of: four migration-file edits (in place), four documentation/inventory artifacts, two ADRs, four stakeholder outreach actions, one verification shell script, and one closure rollup. The planner should treat tasks as a mix of three primitives: **edit-file** (mechanical), **write-file** (compose-from-spec), and **send-email** (Mason executes manually; Claude drafts text).

**Primary recommendation:** The planner should split this phase into **6 plans grouped by gate cluster**, because the gates have independent file footprints and most can run in parallel. Code-edit gates (GATE-02, 03, 04, 05) modify migration files and have no logical dependency on stakeholder gates (GATE-01, 06, 07, 08), so the planner can put all four code-edit gates in Wave 1 and all four stakeholder gates in Wave 1 too (different `files_modified` arrays = no conflict). The closure script + CLOSURE.md is a Wave 2 dependent on all 8 gates.

Five corrections to CONTEXT.md are surfaced in `## Corrections to Locked Decisions` below — read those first. The most important one: CONTEXT.md D-06 says "the initial grep returned zero `IN (SELECT` hits" but the actual grep returns **15 hits** in migration 10. The GATE-04 audit is not a "verify clean" task — it's a "rewrite 14 policies" task. This materially changes the plan footprint.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

**White-label strategy (GATE-02)**
- **D-01:** Add `tenant_id bigint DEFAULT 1` to the schema now. Decline is rejected; block-until-stakeholder-meeting is rejected. UPBI Ignite v1 is single-tenant in behavior; the column is a no-op reserve against the 4–8-week retrofit cost if McKenna ever templates Ignite for sibling programs.
- **D-02:** Minimal scope: column added only to the 4 root tables (`participants`, `program_classes`, `cities`, `deliverable_steps`). No `tenants` lookup table, no RLS predicates referencing it, no `current_tenant_id()` helper. Future multi-tenancy is a separate migration when/if needed.
- **D-03:** Edit migration 3 (`supabase/migrations/20260415120003_lookup_tables.sql`) and migration 4 (`supabase/migrations/20260415120004_participants_and_progress.sql`) **in place**. Migrations have not been applied anywhere — in-place edits are safe and produce a clean baseline.
- **D-04:** Evidence: write `.planning/decisions/ADR-0001-white-label-tenant-id.md` capturing the decision, rationale, reversal cost, and the four affected tables. No external sign-off needed.

**Code-edit gates (GATE-03/04/05)**
- **D-05:** GATE-03 — inline the HNSW index in migration 7 line 34. Replace IVFFlat with `CREATE INDEX ON document_chunks USING hnsw (embedding vector_cosine_ops) WITH (m=16, ef_construction=200);`. HNSW handles empty tables natively, so no post-population script is required.
- **D-06:** GATE-04 — perform a full read of migration 10 during planning. The initial grep returned zero `IN (SELECT` hits, but verify directly: if any correlated subquery exists in another form (JOIN, IN-list with subquery, EXISTS), rewrite to `= ANY(ARRAY(SELECT ...))`. Document the finding in the gate closure note. Performance regression check (EXPLAIN ANALYZE on representative coordinator queries) is **deferred to Phase 1** with a 200-participant test fixture.
- **D-07:** GATE-05 — mechanical find-and-replace across `PROJECT_PLAN.md`, all `supabase/migrations/*.sql` comments, and any other doc that mentions Haiku. Replace `Haiku 3.5` → `Haiku 4.5` and `claude-haiku-3-5` → `claude-haiku-4-5`. No model-pinning ADR — keep change surface small.
- **D-08:** Each code-edit gate ships as its own atomic commit. Three commits: `fix(gate-03): replace IVFFlat with HNSW in document_chunks index`, `chore(gate-04): audit RLS policies in migration 10`, `chore(gate-05): replace Haiku 3.5 references with Haiku 4.5`. No bundled commit, no separate ADR commit.

**Stakeholder outreach plan (GATE-01/06/07/08)**
- **D-09:** Mason drives all four stakeholder gates. McKenna director is **not** in the loop for routine asks. Director is escalation path only.
- **D-10:** GATE-01 (Anthropic DPA) closes at "email sent + confirmation reply received" — not "DPA fully executed." Confirmation must be a human reply, not an autoresponder. Full signed DPA is a Phase 10 launch-readiness item (LAUNCH-08). Phase 1 work uses opaque `participant_id` bigints in all prompt payloads regardless of DPA status (per COMP-07).
- **D-11:** GATE-06 (professor review slot) closes when calendar invite is sent and accepted for a 4-hour block in weeks 5–6 (timeline target: 2026-06-15 through 2026-06-28). Email reference + screenshot of the calendar event in the gate closure note.
- **D-12:** GATE-07 (5-vendor DPA inventory) produces one artifact: `.planning/compliance/DPA-INVENTORY.md`. Per-vendor rows (Anthropic, OpenAI, Twilio, Resend, PostHog): legal name, data-flow description, DPA status (initiated / acknowledged / executed / N/A), sub-processor list link, ND review status. Updated as each DPA progresses.
- **D-13:** GATE-08 (video hosting) — Mason asks professor where lecture videos live today. Two outcomes: (a) already on a hosted platform → wrap with `react-player`; (b) loose files → default to YouTube unlisted for v1. Decision documented in `.planning/decisions/ADR-0004-video-hosting.md`. Mux is the explicit future-upgrade path if YouTube proves limiting.

**Definition of "closed" + evidence format**
- **D-14:** Phase 0 produces a single rollup: `.planning/phases/00-pre-track-a-gates/00-CLOSURE.md`. Per-gate rows: gate ID, requirement reference, closure date, evidence link, status. Written incrementally as gates close, finalized at Phase 0 → Phase 1 transition.
- **D-15:** Phase 0 → Phase 1 is a **hard block**: all 8 gates must show "closed" in CLOSURE.md before `/gsd-plan-phase 1` runs. No partial-progress carve-outs.
- **D-16:** Phase 0 ships a `verify.sh` at `.planning/phases/00-pre-track-a-gates/verify.sh`. Machine-checkable assertions. Script exits 0 when all assertions pass.
- **D-17:** No CI hook for Phase 1 enforcement — verify.sh is run manually before `/gsd-plan-phase 1`.
- **D-18:** Update `REQUIREMENTS.md` (check the GATE-XX box) and `STATE.md` (move the item from Blockers/Concerns to Decisions, with "Resolved 2026-MM-DD" timestamp) **in the same commit** that closes each gate. `PROJECT.md` Key Decisions table is updated at Phase 0 → Phase 1 transition only.

### Claude's Discretion
- GATE-04 audit scope expansion (if migrations 4/8/11 contain RLS, Claude calls whether to audit them too)
- ADR file numbering (ADR-0001 fixed; ADR-0002/0003/0004 numbers assignable based on what Phase 0 ends up producing)
- Exact wording of the Anthropic enterprise outreach email — Claude drafts; Mason reviews/sends
- Exact wording of the professor outreach for GATE-06/08 — Claude drafts; Mason reviews/sends

### Deferred Ideas (OUT OF SCOPE)
- **Full Anthropic DPA execution** — bar for LAUNCH-08 (Phase 10), not for Phase 0. Initiated in Phase 0, closed in Phase 10.
- **EXPLAIN ANALYZE on RLS policies** — deferred to Phase 1 with a 200-participant test fixture.
- **Real `tenants` lookup table + multi-tenancy RLS** — explicitly deferred to a future migration if/when McKenna says "yes."
- **Mux video hosting** — explicit upgrade path from YouTube unlisted.
- **Model-pinning section in PROJECT.md** — rejected in favor of keeping the GATE-05 change minimal.
- **GSD CI integration for verify.sh** — rejected for Phase 0.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| GATE-01 | Anthropic DPA + Zero Data Retention initiated with enterprise sales (Week 1) | DPA is auto-incorporated in Commercial Terms (no signing); ZDR requires Sales contact. See `## DPA / ZDR Process` |
| GATE-02 | White-label / multi-tenancy decision; `tenant_id` added now if "possibly" | Schema edit pattern + ADR-0001 template. See `## GATE-02: tenant_id Implementation` |
| GATE-03 | Migration 7 IVFFlat → HNSW | Exact replacement SQL + parameter justification. See `## GATE-03: HNSW Index Replacement` |
| GATE-04 | Migration 10 child-table RLS rewrite from `IN (SELECT ...)` to `= ANY(ARRAY(...))` | **15 instances found; CONTEXT.md "zero hits" claim is wrong.** Rewrite pattern + initplan wrapping. See `## GATE-04: RLS Subquery Rewrite` |
| GATE-05 | Haiku 3.5 → 4.5 across docs and code comments | **6 files affected, not 2.** See `## GATE-05: Haiku Model Rename Scope` |
| GATE-06 | Professor's 4-hour content review booked for weeks 5–6 | Outreach email template; calendar evidence pattern. See `## GATE-06/08: Professor Outreach` |
| GATE-07 | DPA inventory for Anthropic, OpenAI, Twilio, Resend, PostHog | Vendor-by-vendor URLs and DPA status definitions. See `## GATE-07: 5-Vendor DPA Inventory` |
| GATE-08 | Video hosting decision (YouTube unlisted vs Mux) — `.planning/decisions/ADR-0004-video-hosting.md` | ADR template; piggybacks on GATE-06 outreach. See `## GATE-06/08: Professor Outreach` |
</phase_requirements>

## Project Constraints (from CLAUDE.md)

- This is a working notebook, not a shipped product — no test framework, no linter, no build system. **Verification = shell scripts + grep + manual review.** `verify.sh` follows this norm; do not introduce npm/jest/pytest for this phase.
- Generated artifacts accumulate timestamped (security audits, scrapes). Phase 0 evidence files should follow this discipline: write once, don't overwrite history.
- `AIRTABLE_ACCESS_TOKEN` in `.env` is high-privilege; never echo into reports or commits. Phase 0 does not touch Airtable but the discipline applies to any file Phase 0 writes that could contain secrets.
- Linux + Arch defaults: bash 5.x, GNU coreutils, ripgrep installed. Don't write scripts that assume macOS BSD utilities.
- Conventional commits required: `feat:`, `fix:`, `chore:`, `docs:`. CONTEXT.md D-08 commit messages already follow this convention.
- **CLAUDE.md has two stale references:** "Next.js 15" (line 36) and "Haiku 3.5" (lines 19, 36). GATE-05 scope (D-07) does not currently include CLAUDE.md updates — see `## Corrections to Locked Decisions` below.

## Architectural Responsibility Map

This is a non-application phase; the "tiers" are documentation and tooling layers.

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Schema migration edits (GATE-02, 03, 04, 05) | Database (`supabase/migrations/`) | — | Source of truth for schema is the migration files; they have not been applied anywhere |
| Vendor compliance inventory (GATE-07) | Compliance docs (`.planning/compliance/`) | — | New directory; FERPA-relevant artifact for ND review |
| Architectural decisions (GATE-02, 08) | Decisions (`.planning/decisions/`) | — | New directory; ADR pattern for irreversible-ish choices |
| Phase closure rollup (D-14) | Phase artifacts (`.planning/phases/00-.../`) | — | GSD-standard location |
| Verification script (D-16) | Phase artifacts (`.planning/phases/00-.../verify.sh`) | Shell tooling | Re-runnable proof; portable bash + grep + test |
| Stakeholder outreach (GATE-01, 06, 08) | External (Mason's email client + calendar) | Phase docs (drafts) | Claude drafts; Mason sends; evidence stored in phase dir |
| Project doc updates (GATE-05 spillover) | Project docs (`PROJECT_PLAN.md`, `.planning/PROJECT.md`, `CLAUDE.md`) | — | Mechanical find-replace |

## Standard Stack

This phase has no runtime stack. The "stack" is the set of tools used to make and verify edits.

### Core Tools

| Tool | Version (verified) | Purpose | Why Standard |
|------|---------|---------|--------------|
| bash | 5.3.9 [VERIFIED: `bash --version`] | `verify.sh` shell | Universal; CLAUDE.md confirms bash/zsh on Arch |
| ripgrep (rg) | 15.1.0 [VERIFIED: `rg --version`] | Grep assertions in `verify.sh` | Faster than grep; respects gitignore; CLAUDE.md lists it |
| GNU grep | bundled | Fallback in `verify.sh` for portability | Available everywhere; use BRE syntax only in script (no PCRE) |
| jq | 1.8.1 [VERIFIED: `jq --version`] | Not needed for Phase 0 (no JSON assertions) | Available if needed later |
| git | 2.54.0 [VERIFIED: `git --version`] | Atomic commits per D-08 | CLAUDE.md: conventional commits |
| supabase CLI | installed at `~/.local/bin/supabase` [VERIFIED: `command -v`] | Not invoked in Phase 0 (no `db push`) | Available for Phase 1 |

**No packages to install.** Phase 0 uses pre-existing system tools.

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| bash `verify.sh` | Node script | Bash is zero-dep on Arch; Node script would add `package.json` to a notebook |
| ripgrep | GNU grep | Both available; rg is faster but BSD grep on macOS differs in flags — use POSIX grep flags in `verify.sh` so the script is portable |
| `IN (SELECT)` rewrite using `= ANY(ARRAY(...))` | EXISTS subquery; LEFT JOIN materialization | `= ANY(ARRAY(...))` is the Supabase-documented best practice; see `## GATE-04` |

## Architecture Patterns

### Phase Execution Flow

```
┌────────────────────────────────────────────────────────────────┐
│  Phase 0: Pre-Track-A Gates                                    │
│                                                                │
│  Wave 1 (parallel — independent file footprints):              │
│  ┌─────────────────┐  ┌─────────────────┐  ┌────────────────┐ │
│  │ GATE-02         │  │ GATE-03         │  │ GATE-04        │ │
│  │ Edit mig 3, 4   │  │ Edit mig 7 L34  │  │ Edit mig 10    │ │
│  │ Write ADR-0001  │  │                 │  │ (15 rewrites)  │ │
│  └─────────────────┘  └─────────────────┘  └────────────────┘ │
│  ┌─────────────────┐  ┌─────────────────┐  ┌────────────────┐ │
│  │ GATE-05         │  │ GATE-01 + 07    │  │ GATE-06 + 08   │ │
│  │ Find/replace    │  │ Anthropic email │  │ Professor      │ │
│  │ Haiku 3.5 → 4.5 │  │ + DPA inventory │  │ outreach +     │ │
│  │ (6 files)       │  │                 │  │ ADR-0004 stub  │ │
│  └─────────────────┘  └─────────────────┘  └────────────────┘ │
│                              │                                 │
│  Wave 2 (depends on all 8):  ▼                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Write verify.sh + CLOSURE.md rollup                      │  │
│  │ Run verify.sh — must exit 0                              │  │
│  │ Update REQUIREMENTS.md (8 checkboxes) + STATE.md         │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                │
│  Manual gate (not in plan): Mason runs verify.sh before        │
│  /gsd-plan-phase 1. No CI enforcement (per D-17).              │
└────────────────────────────────────────────────────────────────┘
```

### Recommended Plan Structure

```
.planning/phases/00-pre-track-a-gates/
├── 00-CONTEXT.md             # already exists
├── 00-DISCUSSION-LOG.md      # already exists
├── 00-RESEARCH.md            # this file
├── 00-PLAN.md                # planner output (or split into 00-01 .. 00-06)
├── 00-CLOSURE.md             # written in Wave 2
├── verify.sh                 # written in Wave 2
└── evidence/                 # OPTIONAL — see "specifics" below
    ├── anthropic-zdr-email-sent.eml           # GATE-01 evidence (Mason exports from mail client)
    ├── anthropic-zdr-confirmation-reply.eml   # GATE-01 evidence
    └── professor-calendar-screenshot.png      # GATE-06 evidence
```

### New Directories This Phase Creates

```
.planning/decisions/                                 # NEW
├── ADR-0001-white-label-tenant-id.md
├── ADR-0002-hnsw-vector-index.md                    # OPTIONAL — recommend writing
├── ADR-0003-rls-array-subquery-rewrite.md           # OPTIONAL — recommend writing
└── ADR-0004-video-hosting.md
.planning/compliance/                                # NEW
└── DPA-INVENTORY.md
```

**Why ADRs for GATE-03 and GATE-04 too:** ND compliance review (per `STATE.md` Open Question 7) will ask "why was X chosen?" The HNSW vs IVFFlat choice and the RLS rewrite both have a technical reason that's not obvious from reading the migration diff alone. A 1-page ADR per decision costs ~5 minutes to write and is the right artifact when a future reviewer asks "why?". CONTEXT.md D-04 only mandates ADR-0001; D-08 explicitly rejects an ADR for GATE-05 ("No model-pinning ADR"). For GATE-03 and GATE-04 the call is in Claude's discretion per `<decisions>` section last paragraph ("ADR file numbering — assigned by Claude based on what other ADRs Phase 0 ends up producing"). **Recommendation: write ADR-0002 and ADR-0003. Cost is low; ND review value is high.**

### Pattern 1: In-Place Migration Edit (GATE-02/03/04/05)
**What:** Use `Edit` tool on existing migration SQL files. No new migration files. No `supabase db push`.
**When to use:** All migration changes in Phase 0. Migrations have not been applied anywhere (verified — no Supabase project provisioned yet per STATE.md Phase 1 dependencies).
**Caveat:** Once Phase 1 runs `supabase db push` against any environment, this pattern ends and all future schema changes must be additive migrations. Phase 0 is the last time in-place edits are safe.

### Pattern 2: Stakeholder Outreach Task (GATE-01/06/08)
**What:** Claude composes the email body in a draft file (e.g., `evidence/anthropic-zdr-email-draft.md`); Mason copy-pastes into his mail client, sends, and pastes the confirmation reply (or a screenshot/email export) back as evidence.
**Task type:** `checkpoint:human-action` is the closest GSD primitive for this. The task pauses, returns to the orchestrator with the draft, the user sends the email externally, then types "sent" or pastes the confirmation, and the agent resumes.
**Evidence format:** Email export (`.eml` from a mail client, or copy of the plain-text body with from/to/date headers) committed under `evidence/` in the phase dir, OR a quoted excerpt embedded in CLOSURE.md. Mason's call.

### Pattern 3: Verification Script (`verify.sh`)
**What:** Bash script with assertion-style checks. Each assertion prints a `[PASS]` or `[FAIL]` line and increments a counter. Script exits 0 if all pass, 1 if any fail.
**Why portable bash, not Node/jq:** Per CLAUDE.md "no build system, no linter" working style. Bash + grep + test is zero-dep.

```bash
#!/usr/bin/env bash
# Source: written for Phase 0 per CONTEXT.md D-16
set -u  # NOT set -e — we want to report all failures, not stop at first
PASS=0
FAIL=0

assert() {
  local name="$1"; shift
  if "$@"; then
    printf '[PASS] %s\n' "$name"; PASS=$((PASS+1))
  else
    printf '[FAIL] %s\n' "$name"; FAIL=$((FAIL+1))
  fi
}

# Example assertion pattern
assert "GATE-03: migration 7 contains 'hnsw'" \
  grep -q -i 'using hnsw' supabase/migrations/20260415120007_ai_layer.sql

assert "GATE-03: migration 7 does NOT contain 'ivfflat'" \
  bash -c '! grep -q -i "ivfflat" supabase/migrations/20260415120007_ai_layer.sql'

# ...

printf '\n%d passed, %d failed\n' "$PASS" "$FAIL"
[ "$FAIL" -eq 0 ]
```

See `## Verification Script Specification` below for the full assertion list.

### Anti-Patterns to Avoid
- **Don't use `set -e`** in `verify.sh` — it would stop at the first failure, hiding subsequent ones. Use the manual `assert` pattern above so the user sees every failure in one run.
- **Don't add migration 12** for GATE-02 `tenant_id` — D-03 mandates in-place edits to migrations 3 and 4. A new migration is the right pattern AFTER `supabase db push` has run; before that, additive migrations just create more diff to read.
- **Don't create a `tenants` table** — D-02 is explicit: column only, no lookup table, no helper, no RLS predicate. A `tenants` table is a Phase-X-future migration if McKenna ever says "yes."
- **Don't write to PROJECT.md Key Decisions table per gate** — D-18 batches that update to the Phase 0 → Phase 1 transition. Per-gate updates go to REQUIREMENTS.md (checkbox) and STATE.md (Blockers → Decisions move).
- **Don't replace `claude-haiku-4-5` with `claude-haiku-4-5-20251001`** anywhere in Phase 0. The unpinned alias is intentional per `.planning/research/STACK.md` — pinning happens in Phase 5 when AI code is written.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| ADR template | Custom format | **Michael Nygard format** (Title / Status / Context / Decision / Consequences) | De facto standard; ND reviewer will recognize; ~1 page; no tooling needed |
| Vendor compliance schema | Custom inventory format | **Sub-processor list pattern** (legal name, role, data categories, residency, sub-processor URL, DPA status) | Same shape every vendor publishes; aligns with what ND review will ask |
| RLS subquery rewrite | Custom CTE or LEFT JOIN | `= ANY(ARRAY(SELECT ...))` + `(select my_city_id())` wrapping | Supabase-documented; explicitly addresses Postgres planner initplan caching |
| Shell test assertions | bats / shunit2 | Hand-rolled `assert` function (5 lines) | Zero install footprint per CLAUDE.md working style |
| Verification script JSON output | jq / custom JSON writer | Plain text `[PASS]/[FAIL]` lines + exit code | Human-readable; one-shot consumption (Mason eyeballs it); no parser needed |

**Key insight:** This phase is small enough that introducing any new tool (bats, jq, a YAML config format) is over-engineering. Stick to bash + grep + Markdown.

## Runtime State Inventory

**Skip notice:** This phase introduces no runtime state. Migrations are edited but NOT applied. No data is migrated, no records are inserted, no caches are populated, no OS-registered services exist.

However, GATE-05 (Haiku 3.5 → 4.5) is a rename/refactor in spirit. Inventory:

| Category | Items Found | Action Required |
|----------|-------------|------------------|
| **Stored data** | None — no database exists yet | None |
| **Live service config** | None — no services deployed | None |
| **OS-registered state** | None — no daemons, no scheduled tasks | None |
| **Secrets/env vars** | `.env` has `AIRTABLE_ACCESS_TOKEN`; no Anthropic key yet. The string `haiku-3-5` does NOT appear in any env-var name | None |
| **Build artifacts** | None — no `node_modules`, no compiled outputs, no Docker images for this project | None |

**The canonical question — after every file is updated, what runtime systems still have `haiku-3-5` cached?** Answer: **nothing**. This is a pure documentation/comment rename in a pre-deployment workspace.

## Common Pitfalls

### Pitfall 1: Treating GATE-04 as a "verify clean" task
**What goes wrong:** Planner reads CONTEXT.md D-06 ("the initial grep returned zero `IN (SELECT` hits") and writes a single 5-minute task: "read migration 10, confirm clean, document finding." Then on execution, the audit finds 15 instances and the task balloons into a 14-policy rewrite that the planner didn't budget for.
**Why it happens:** The grep run that produced "zero hits" used a case-sensitive or whitespace-sensitive pattern. Actual `rg -i "in \(select" supabase/migrations/20260415120010_rls_policies.sql` returns 15 hits in this codebase as of 2026-05-17. The CONTEXT.md claim is verifiably wrong.
**How to avoid:** Plan GATE-04 as a "rewrite 14 child-table policies" task from the start. See `## Corrections to Locked Decisions` and `## GATE-04: RLS Subquery Rewrite` for the actual scope.
**Warning signs:** A GATE-04 task description that uses words like "audit clean" or "verify no anti-patterns" without listing the 14 policies by name.

### Pitfall 2: Forgetting CLAUDE.md and `.planning/codebase/` in GATE-05 scope
**What goes wrong:** D-07 names "`PROJECT_PLAN.md`, all `supabase/migrations/*.sql` comments, and any other doc that mentions Haiku." Planner reads literally and only touches the two named files. But `.planning/PROJECT.md`, `.planning/codebase/ARCHITECTURE.md`, and `CLAUDE.md` all contain stale `Haiku 3.5` references. The verify.sh `grep -r "haiku-3-5" .` assertion then fails.
**Why it happens:** "Any other doc that mentions Haiku" is a catch-all the planner can under-scope.
**How to avoid:** See `## GATE-05: Haiku Model Rename Scope` for the verified file list.
**Warning signs:** GATE-05 task `<files>` field lists fewer than 6 files.

### Pitfall 3: `verify.sh` asserts on external-world state
**What goes wrong:** Planner writes `verify.sh` to check "Anthropic confirmation reply received" via an Anthropic API call or by parsing Mason's inbox. Script becomes flaky or unrunnable in CI.
**Why it happens:** Misreading D-16's intent. D-16 says: "GATE-01/06/08 closure is asserted by **presence of evidence files referenced from CLOSURE.md** (not by external-system polling)."
**How to avoid:** For stakeholder gates, `verify.sh` only asserts file existence and that CLOSURE.md row says "closed." It does not try to verify the external truth.
**Warning signs:** Any `curl`, `mail`, or API call in `verify.sh`.

### Pitfall 4: Migration ordering bug after `tenant_id` add (GATE-02)
**What goes wrong:** Adding `tenant_id bigint DEFAULT 1` to `participants` and `deliverable_steps` in migration 4. But migration 4's `participants` table currently has no FK references to `tenants` (correct — D-02 says no `tenants` table). If the planner adds an FK reference by accident (`references tenants(id)`), migration 4 fails because no `tenants` table exists.
**Why it happens:** Defensive instinct to add the FK.
**How to avoid:** Use the exact column DDL in `## GATE-02: tenant_id Implementation` below. **No `references` clause.** Just `tenant_id bigint not null default 1`.
**Warning signs:** Task action text contains "references tenants" or "foreign key."

### Pitfall 5: `set -e` masking failures in `verify.sh`
**What goes wrong:** Script exits at first failed assertion. Mason sees one failure, fixes it, reruns, finds another, etc. — N runs for N failures.
**How to avoid:** Use `set -u` (catch uninitialized variables) but NOT `set -e`. Use the manual `assert` function pattern shown above.

### Pitfall 6: Trying to sign Anthropic's DPA as a separate step
**What goes wrong:** Mason emails Anthropic enterprise asking for a DPA to sign. Receives a polite reply: "Our DPA is auto-incorporated into the Commercial Terms — you already accepted it when you created your API account."
**Why it happens:** CONTEXT.md and STATE.md both call GATE-01 "Anthropic DPA + Zero Data Retention," conflating two things. The DPA is auto-accepted; only ZDR requires sales contact.
**How to avoid:** Frame the Week 1 ask as a **Zero Data Retention** request, not a DPA request. See `## DPA / ZDR Process`.

## Code Examples

### GATE-02: `tenant_id` Column Addition

**Migration 3 edits** (`supabase/migrations/20260415120003_lookup_tables.sql`):

Add to `cities` table (after line 16, before `created_at`):
```sql
-- Source: PROJECT_PLAN.md §7 Track H + ADR-0001 (white-label reservation)
tenant_id   bigint not null default 1,
```

Add to `program_classes` table (after line 24, before `created_at`):
```sql
tenant_id   bigint not null default 1,
```

Add to `deliverable_steps` table (after line 43, before `created_at`):
```sql
tenant_id   bigint not null default 1,
```

**Migration 4 edits** (`supabase/migrations/20260415120004_participants_and_progress.sql`):

Add to `participants` table (after the `auth_user_id` block around line 71, before the Airtable provenance block — or anywhere before `created_at`):
```sql
tenant_id   bigint not null default 1,
```

**Rationale for `not null default 1`:** `default 1` makes the column safe for any future INSERT that doesn't specify it; `not null` prevents accidental nulls. No FK to a `tenants` table per D-02. The literal `1` is the conventional reserved ID for the default/sole tenant; documented in ADR-0001.

### GATE-03: HNSW Index Replacement

**File:** `supabase/migrations/20260415120007_ai_layer.sql`
**Current (lines 31-34):**
```sql
-- ivfflat index for cosine similarity. lists=100 is a sane default for <1M rows.
-- Tune lists ~ sqrt(rowcount) once populated.
create index idx_document_chunks_embedding
  on document_chunks using ivfflat (embedding vector_cosine_ops) with (lists = 100);
```

**Replacement:**
```sql
-- HNSW index for cosine similarity. Handles empty tables natively (unlike IVFFlat which
-- requires data at index-build time and produces a vestigial empty index that returns zero
-- results from vector queries — pgvector GitHub issue #263).
--
-- Parameters: m=16 (default; max edges per node) + ef_construction=200 (higher than the
-- default 64 for better recall on small corpora; one-time build-time cost is seconds for
-- a ~400-1000 chunk corpus). See ADR-0002.
create index idx_document_chunks_embedding
  on document_chunks using hnsw (embedding vector_cosine_ops) with (m = 16, ef_construction = 200);
```

**Source:** pgvector official docs via Context7 [VERIFIED: ctx7 query 2026-05-17]; `m=16, ef_construction=64` is the documented default. `ef_construction=200` is a conservative quality choice for a small corpus where build time is negligible. [CITED: https://github.com/pgvector/pgvector#hnsw]

### GATE-04: RLS Subquery Rewrite (the 14 policies)

**File:** `supabase/migrations/20260415120010_rls_policies.sql`

**The 15 occurrences of `in (select` (all 15 follow the same shape):**

| Line | Policy / Table | Current snippet |
|------|----------------|-----------------|
| 73-77 | `participants_consultant_assigned` | `id in (select participant_id from participant_consultants where consultant_id = public.my_consultant_id() and ended_at is null)` |
| 90 | `deliverables_coordinator` (participant_deliverables) | `participant_id in (select id from participants where city_id = public.my_city_id())` |
| 103 | `metrics_coordinator` (participant_metrics) | same shape |
| 113 | `surveys_coordinator` (follow_up_surveys) | same shape |
| 124 | `participant_business_types_access` | same shape (inline in `or` clause) |
| 133 | `participant_premises_access` | same shape |
| 142 | `participant_help_areas_access` | same shape |
| 151 | `participant_attendance_access` | same shape |
| 208 | `participant_consultants_access` | same shape |
| 222 | `conversations_access` (USING) | same shape |
| 228 | `conversations_access` (WITH CHECK) | same shape |
| 236-241 | `conversation_messages_access` | nested — `conversation_id in (select id from conversations where ... participant_id in (select id from participants where city_id = public.my_city_id()) ...)` |
| 249 | `conversation_summaries_access` | same shape as line 90 |
| 258 | `step_progress_events_access` | same shape |
| 306, 313 | `mentor_requests_access` (USING + WITH CHECK) | same shape |

**The rewrite pattern:**

Before (line 90):
```sql
create policy deliverables_coordinator on participant_deliverables
  for all to authenticated
  using (public.my_role() = 'coordinator'
         and participant_id in (select id from participants where city_id = public.my_city_id()));
```

After:
```sql
create policy deliverables_coordinator on participant_deliverables
  for all to authenticated
  using ((select public.my_role()) = 'coordinator'
         and participant_id = ANY (ARRAY(
           select id from participants where city_id = (select public.my_city_id())
         )));
```

**Three changes in each rewrite:**
1. **`IN (SELECT ...)` → `= ANY (ARRAY(SELECT ...))`** — wraps the subquery result in an array literal, which the Postgres planner treats as a constant and evaluates once per query (initplan caching) instead of once per row.
2. **`public.my_role()` → `(select public.my_role())`** — wraps the STABLE function call so the planner caches the result via initplan. Without this wrapping the function is called once per row.
3. **`public.my_city_id()` → `(select public.my_city_id())`** — same wrapping, same reason.

**Why this is the right pattern (vs. EXISTS or LEFT JOIN):** Supabase's official RLS performance guide explicitly recommends `= ANY (ARRAY(SELECT ...))` for child-table policies that reference parent-table IDs. [CITED: https://supabase.com/docs/guides/troubleshooting/rls-performance-and-best-practices-Z5Jjwv] Benchmark shows ~99.99% improvement on the 100K-row reference query. EXISTS and LEFT JOIN are alternatives but require restructuring the policy more invasively. The ARRAY pattern is a localized 3-character change per occurrence.

**Caveat for the nested policy at lines 236-241** (`conversation_messages_access`): the inner `IN (SELECT ...)` is correlated against the outer `conversation_id` column from `conversation_messages`. This needs special care:

Before:
```sql
using (
  conversation_id in (
    select id from conversations
    where public.my_role() = 'admin'
       or (public.my_role() = 'coordinator'
           and participant_id in (select id from participants where city_id = public.my_city_id()))
       or (public.my_role() = 'entrepreneur' and participant_id = public.my_participant_id())
  )
);
```

After:
```sql
using (
  conversation_id = ANY (ARRAY(
    select id from conversations
    where (select public.my_role()) = 'admin'
       or ((select public.my_role()) = 'coordinator'
           and participant_id = ANY (ARRAY(
             select id from participants where city_id = (select public.my_city_id())
           )))
       or ((select public.my_role()) = 'entrepreneur' and participant_id = (select public.my_participant_id()))
  ))
);
```

Both `IN (SELECT)` get the ARRAY wrap. The inner `participant_id = ANY(ARRAY(...))` is correct because it's part of a `WHERE` clause inside an outer subquery — the planner still benefits from materializing the inner ARRAY.

**Where rewrites are NOT needed:**

- Lines 73-77 (`participants_consultant_assigned`) — same pattern, rewrite applies. (Recount: this is one of the 14, target column is `id` not `participant_id`.)
- The helper functions in migration 9 (`my_role()`, `my_city_id()`, etc.) are already `STABLE security definer` — the wrap pattern (`(select my_role())`) works for them.
- Lines 119-153 contain the `participant_*_access` family which uses `or` with a subquery — same rewrite applies; the `or` branches stay as boolean clauses with `= ANY (ARRAY(...))` substituted for each `IN (SELECT)`.

**Verification (in `verify.sh`):**
```bash
# After rewrite, migration 10 should contain zero lowercase "in (select" occurrences
assert "GATE-04: migration 10 contains no 'in (select' (case-insensitive)" \
  bash -c '! grep -q -i "in (select" supabase/migrations/20260415120010_rls_policies.sql'

# And should contain "any (array(" occurrences (one per rewrite)
assert "GATE-04: migration 10 contains '= ANY (ARRAY(' rewrites" \
  bash -c '[ "$(grep -i -c "any (array(" supabase/migrations/20260415120010_rls_policies.sql)" -ge 14 ]'
```

### GATE-05: Haiku Model Rename Scope

**Confirmed scope (6 files contain stale references as of 2026-05-17):**

| File | Stale lines (line:string) | Replacement |
|------|--------------------------|-------------|
| `PROJECT_PLAN.md` | 151, 152, 157, 160, 161, 182, 209 — "Haiku 3.5" | "Haiku 4.5" |
| `.planning/PROJECT.md` | 72 — "Haiku 3.5", 175 — "Haiku 3.5" | "Haiku 4.5" |
| `.planning/codebase/ARCHITECTURE.md` | 154, 207, 216 — "Haiku 3.5" | "Haiku 4.5" |
| `.planning/research/ARCHITECTURE.md` | 316 — `model: 'claude-haiku-3-5'` | `model: 'claude-haiku-4-5'` |
| `CLAUDE.md` | 19, 36 — "Haiku 3.5" | "Haiku 4.5" |
| `supabase/migrations/20260415120007_ai_layer.sql` | line 76 already says `'claude-haiku-4-5'` — **no action needed for this file** | — |

**Detection command (used during planning to verify scope):**
```bash
grep -rln -E "Haiku ?3\.5|claude-haiku-3-5" \
  PROJECT_PLAN.md CLAUDE.md .planning/ supabase/
```

**Verification (in `verify.sh`):**
```bash
assert "GATE-05: PROJECT_PLAN.md contains no 'haiku-3-5' or 'Haiku 3.5'" \
  bash -c '! grep -i -E "haiku ?3\.5|claude-haiku-3-5" PROJECT_PLAN.md > /dev/null'

assert "GATE-05: planning docs contain no 'haiku-3-5' or 'Haiku 3.5'" \
  bash -c '! grep -r -i -E "haiku ?3\.5|claude-haiku-3-5" .planning/ > /dev/null'

assert "GATE-05: CLAUDE.md contains no 'haiku-3-5' or 'Haiku 3.5'" \
  bash -c '! grep -i -E "haiku ?3\.5|claude-haiku-3-5" CLAUDE.md > /dev/null'
```

**Note on `.planning/research/SUMMARY.md`:** This file contains "Haiku 3.5" in **historical context** ("Haiku 3.5 is RETIRED as of 2026-02-19") — those mentions are correct and should NOT be replaced. The verify.sh assertion above will report a false positive on SUMMARY.md and PITFALLS.md and STACK.md if it scans those. Recommendation: scope the grep to files that should not contain the string at all (PROJECT_PLAN.md, CLAUDE.md, PROJECT.md, codebase/ARCHITECTURE.md, research/ARCHITECTURE.md) — exclude research/SUMMARY.md, research/PITFALLS.md, research/STACK.md where retirement context is expected.

A more surgical assertion:
```bash
# Files where Haiku 3.5 should NOT appear at all (post-rename)
for f in PROJECT_PLAN.md CLAUDE.md .planning/PROJECT.md \
         .planning/codebase/ARCHITECTURE.md .planning/research/ARCHITECTURE.md; do
  assert "GATE-05: $f contains no 'Haiku 3.5'" \
    bash -c "! grep -i -E 'haiku ?3\\.5|claude-haiku-3-5' '$f' > /dev/null"
done
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `claude-haiku-3-5-*` | `claude-haiku-4-5` (alias) or `claude-haiku-4-5-20251001` (pinned) | 2026-02-19 (retirement) | GATE-05 |
| IVFFlat for vector search on small corpora | HNSW (handles empty tables, better recall on <5M vectors, no rebuild needed) | pgvector 0.5+ (2024); reaffirmed in 2026 community guidance | GATE-03 |
| `IN (SELECT ...)` correlated subqueries in RLS | `= ANY (ARRAY(SELECT ...))` + `(select func())` initplan wrapping | Supabase lint `auth_rls_initplan` rule 0003 introduced ~2024; now standard recommendation | GATE-04 |
| DPA-as-separate-signing-process for Anthropic | DPA auto-incorporated in Commercial Terms; ZDR is the separate request | Always true; commonly misunderstood | GATE-01 framing |

**Deprecated/outdated:**
- `claude-haiku-3-5-*` model family — retired
- pgvector IVFFlat for projects under ~1M vectors with write traffic — superseded by HNSW
- RLS `IN (SELECT ...)` for child-table policies — superseded by ARRAY pattern

## DPA / ZDR Process (GATE-01)

This deserves its own section because CONTEXT.md / STATE.md / REQUIREMENTS.md all use the phrase "Anthropic DPA + Zero Data Retention" interchangeably. The two are different and the difference matters for the email Mason sends.

### What's automatic (no action required)
- **Anthropic's DPA** is auto-incorporated into the Commercial Terms of Service. When the Notre Dame Anthropic account was created and an API key issued, the DPA was already in effect. There is no document to sign. [CITED: https://privacy.claude.com/en/articles/7996862-how-do-i-view-and-sign-your-data-processing-addendum-dpa]
- The DPA includes Standard Contractual Clauses (SCCs) for EU/UK data transfer and is reviewable at https://www.anthropic.com/legal/data-processing-addendum.

### What requires action (the Week 1 ask)
- **Zero Data Retention (ZDR)** is a separate arrangement available to enterprise API customers. Under ZDR, Anthropic does not store inputs/outputs after the API response, except User Safety classifier results retained to enforce the Usage Policy. [CITED: https://privacy.claude.com/en/articles/8956058-i-have-a-zero-data-retention-agreement-with-anthropic-what-products-does-it-apply-to]
- ZDR is requested via the enterprise sales team: **https://www.anthropic.com/contact-sales** [VERIFIED: Anthropic Privacy Center]
- The form requires: company name, email, country, expected use case + scale. Mason should fill it as Notre Dame / McKenna Center; describe the use case as "FERPA-regulated educational program AI assistant for ~2200 entrepreneur participants; need ZDR for compliance review."

### Outreach email/form content template (Mason fills https://www.anthropic.com/contact-sales)

```
Subject: Zero Data Retention request — University of Notre Dame, McKenna Center

We are an educational program at the University of Notre Dame (the Urban Partnership for
Business Innovation / Ignite program) building an AI assistant for entrepreneur participants
in our 80-step curriculum. Audience: ~2,200 entrepreneurs across 73 cities globally over the
program's lifetime, with ~300-500 active in any 6-month window.

We need:
1. Zero Data Retention agreement covering claude-sonnet-4-6 and claude-haiku-4-5 (Messages API
   + tool use) for our production deployment.
2. Confirmation of the standard DPA (we understand the DPA is auto-incorporated in the
   Commercial Terms; we're flagging this for our Notre Dame compliance review which will ask).
3. Pointer to the current sub-processor list for our DPA inventory.

Notre Dame compliance is FERPA-bound; we use opaque participant_id (bigint) in all prompt
payloads (no names or emails), but FERPA-regulated education records may still appear in
free-text conversation content, which is why we need ZDR.

Timeline: we'd like the ZDR arrangement in place before our pilot cohort goes live in approx.
2026-08. Please route this to the appropriate enterprise sales contact and let me know who
will be working with us.

Thanks,
Mason Vecera
IT, McKenna Center for Human Development and Global Business
University of Notre Dame
mvecera@nd.edu
```

**Closure bar** (per D-10): a human reply from an Anthropic representative ("got it, routing to legal" or similar). Autoresponder does NOT count. Capture as `.eml` export OR copy-paste body into `evidence/anthropic-zdr-confirmation-reply.md`.

## GATE-06/08: Professor Outreach

**The two-fer:** D-13 explicitly allows GATE-08 (video hosting) to piggyback on GATE-06 (calendar booking) if convenient. Recommend doing this in one email.

### Email template (Mason sends from his @nd.edu account)

```
Subject: 4-hour content review for the Ignite curriculum + a video hosting question

Hi [Professor],

I'm rebuilding the Ignite operating system (the new site that will replace igniteupbi.org)
and I want to make sure your curriculum content lives in a place we can keep using and
extending — especially as we wire up the AI Financial Guide that will be grounded in your
workbook and lectures.

Two asks:

1. **4-hour content review block, weeks of June 15-22 or June 22-29.**
   I'd like a single 4-hour session (with reasonable breaks) where we walk through the
   80-step content, you flag anything you'd like to refine before it goes into the RAG
   corpus for the chatbot, and we identify what's missing from the existing workbook. This
   is the most important gate for the AI work — without your review, the chatbot will be
   shallow.

   Please pick a time that works in this window: [calendar link or 2-3 proposed times].

2. **Where do your lecture videos live today?**
   For the new site, the entrepreneur dashboard will embed a video on each step's detail
   page. I need to know where the master copies are:
     (a) On a hosted platform already (YouTube, Vimeo, Notre Dame's own video service,
         Panopto, etc.) — please send the channel/account URL.
     (b) As loose files on a drive/Dropbox/Box — please tell me and we'll move them to
         YouTube unlisted as a starting point (private, only accessible from our site, easy
         to swap out later for a paid service if we want better analytics).

Thanks — happy to do a quick 15-minute call first if it's easier to talk through.

— Mason
```

**Closure bar for GATE-06** (per D-11): calendar invite sent and accepted for a 4-hour block in the 2026-06-15 to 2026-06-28 window. Evidence: screenshot of the accepted calendar event, OR the iCal/Google Calendar invite `.ics` file. Save as `evidence/professor-calendar-event.png` or similar.

**Closure bar for GATE-08** (per D-13): video hosting location documented in `.planning/decisions/ADR-0004-video-hosting.md`. ADR-0004 has two possible Decision sections:

- **Outcome (a) — videos already hosted:** "Use existing hosting at [platform/URL]. Embed via `react-player`. No re-upload."
- **Outcome (b) — loose files:** "Default to YouTube Unlisted for v1. Mason uploads to a new Notre Dame / McKenna Center YouTube channel as unlisted (link-only) videos. Mux is the explicit upgrade path if we need private playlists, branded player, or detailed analytics. `react-player` wraps both YouTube and Mux identically — switching is a one-line URL change."

Mason can stub ADR-0004 with the question and finalize after the professor replies. The gate closes when ADR-0004 has a Decision section filled in (either outcome).

## GATE-07: 5-Vendor DPA Inventory

**File:** `.planning/compliance/DPA-INVENTORY.md` (new file in new directory)

**Recommended schema (one row per vendor):**

```markdown
| Vendor | Legal Entity | Purpose / Data Flow | DPA URL | Sub-Processor List | DPA Status | ND Review |
|--------|--------------|---------------------|---------|--------------------|------------|-----------|
```

**Pre-populated rows (data verified 2026-05-17):**

| Vendor | Legal Entity | Purpose / Data Flow | DPA URL | Sub-Processor List | DPA Status | ND Review |
|--------|--------------|---------------------|---------|--------------------|------------|-----------|
| Anthropic | Anthropic, PBC | LLM inference for Financial Guide chatbot. Prompts contain free-text from conversations + opaque participant_id (bigint). NO name/email per COMP-07. | https://www.anthropic.com/legal/data-processing-addendum | https://trust.anthropic.com (in Trust Center) | Auto-incorporated in Commercial Terms; ZDR requested via Sales [GATE-01] | Pending |
| OpenAI | OpenAI, L.L.C. | Embeddings (`text-embedding-3-small`) for RAG; Whisper for lecture transcription. Embedded text = professor's curriculum content (no PII). | https://openai.com/policies/data-processing-addendum/ | Linked from DPA page | Standard DPA; sign by checkbox in OpenAI dashboard | Pending |
| Twilio | Twilio Inc. | SMS for international cohorts (Phase 9 / Track I). Data flow = participant phone numbers + outbound message text + inbound replies. | https://www.twilio.com/en-us/legal/data-protection-addendum | https://www.twilio.com/en-us/legal/sub-processors | Standard DPA; auto-applies on account | Pending |
| Resend | Plus Five Five, Inc. | Transactional email (magic links, milestone celebrations, DSAR delivery, follow-up nudges). Data flow = participant email + message body. | https://resend.com/legal/dpa | Linked from DPA | Auto-applies on Terms acceptance; EU-US DPF certified | Pending |
| PostHog | PostHog Inc. | Product analytics + session recording. Configured with `maskAllInputs: true` + PII selector blocklist (per COMP-08). | https://posthog.com/dpa | https://posthog.com/subprocessors | Standard DPA; auto-applies on account | Pending |

**DPA Status definitions** (so this column is unambiguous downstream):
- **Auto-applied** — DPA is part of the vendor's standard terms; we accepted by using the service.
- **Initiated** — outreach sent; awaiting reply.
- **Acknowledged** — vendor confirmed receipt of our request.
- **Executed** — DPA signed (or ZDR agreement signed); copy stored in ND legal repository.
- **N/A** — vendor has no DPA process (rare; flag for ND review).

**ND Review column values:** `Pending` / `In Review` / `Approved` / `Blocked: <reason>`.

**Closure bar** (per D-12): file exists with all 5 vendors populated. The DPA-INVENTORY.md does not need every status to be "Executed" — it just needs to exist and be accurate for the current state. The file is updated continuously as DPAs progress (Phase 0, then again in Phase 10 for LAUNCH-08).

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | None — bash + grep + git only. Per CLAUDE.md: "no tests, no build system, no linter, no package manifest. Don't add scaffolding that isn't already here." |
| Config file | None |
| Quick run command | `bash .planning/phases/00-pre-track-a-gates/verify.sh` |
| Full suite command | Same as quick run (`verify.sh` is the whole suite for Phase 0) |

### Phase Requirements → Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| GATE-01 | Anthropic ZDR outreach sent + confirmation received | manual + evidence-file | `verify.sh` checks `evidence/anthropic-zdr-*.{eml,md}` and `00-CLOSURE.md` row | ❌ Wave 1 produces evidence file |
| GATE-02 | `tenant_id bigint not null default 1` in migrations 3 and 4 | grep | `grep -c "tenant_id" supabase/migrations/20260415120003_lookup_tables.sql` ≥ 3 | ❌ Wave 1 edits files |
| GATE-02 | ADR-0001 exists | file-exists | `test -f .planning/decisions/ADR-0001-white-label-tenant-id.md` | ❌ Wave 1 writes ADR |
| GATE-03 | Migration 7 contains `using hnsw` | grep | `grep -q -i "using hnsw" supabase/migrations/20260415120007_ai_layer.sql` | ❌ Wave 1 edits file |
| GATE-03 | Migration 7 does NOT contain `ivfflat` | grep negation | `! grep -q -i "ivfflat" supabase/migrations/20260415120007_ai_layer.sql` | ❌ Wave 1 edits file |
| GATE-04 | Migration 10 contains zero `in (select` | grep negation | `! grep -q -i "in (select" supabase/migrations/20260415120010_rls_policies.sql` | ❌ Wave 1 edits file |
| GATE-04 | Migration 10 contains ≥14 `any (array(` | grep | `[ "$(grep -c -i "any (array(" supabase/migrations/20260415120010_rls_policies.sql)" -ge 14 ]` | ❌ Wave 1 edits file |
| GATE-05 | PROJECT_PLAN.md contains no `haiku-3-5` or `Haiku 3.5` | grep negation | `! grep -i -E "haiku ?3\.5\|claude-haiku-3-5" PROJECT_PLAN.md` | ❌ Wave 1 edits file |
| GATE-05 | Same assertion for `.planning/PROJECT.md`, `.planning/codebase/ARCHITECTURE.md`, `.planning/research/ARCHITECTURE.md`, `CLAUDE.md` | grep negation × 4 | (one assertion per file) | ❌ Wave 1 edits files |
| GATE-06 | Professor calendar event exists | file-exists | `test -f evidence/professor-calendar-event.{png,ics}` OR row in CLOSURE.md | ❌ Wave 1 produces evidence |
| GATE-07 | DPA-INVENTORY.md exists with 5 vendors | grep + file-exists | `grep -c "Anthropic\|OpenAI\|Twilio\|Resend\|PostHog" .planning/compliance/DPA-INVENTORY.md` ≥ 5 | ❌ Wave 1 writes file |
| GATE-08 | ADR-0004 exists with a Decision section filled in | grep + file-exists | `grep -q "^## Decision" .planning/decisions/ADR-0004-video-hosting.md` (and not just the placeholder) | ❌ Wave 1 produces evidence |
| All 8 | CLOSURE.md has 8 closed rows | grep | `[ "$(grep -c "^| GATE-" .planning/phases/00-pre-track-a-gates/00-CLOSURE.md)" -ge 8 ]` AND `! grep -q "Pending\|Open" .planning/phases/.../00-CLOSURE.md` | ❌ Wave 2 writes file |

### Sampling Rate
- **Per task commit:** No per-task validation — bash + grep is fast enough that running the full `verify.sh` after each gate-closing commit is the right cadence.
- **Per wave merge:** `verify.sh` once Wave 1 finishes (all 8 gates done).
- **Phase gate:** `verify.sh` exits 0 + Mason eyeballs CLOSURE.md before running `/gsd-plan-phase 1`.

### Wave 0 Gaps

None — `verify.sh` is itself created by Wave 1 (alongside CLOSURE.md). No pre-existing test infrastructure is needed.

If the planner wants extra rigor, an optional Wave 0 task could write a `verify.sh` skeleton that initially fails every assertion, then Wave 1 makes each assertion pass as it closes the gate. This is TDD-flavored and the planner can choose; CONTEXT.md does not require it.

## Security Domain

`security_enforcement` is not explicitly set in `.planning/config.json`. Per agent contract, treat as enabled.

### Applicable ASVS Categories for Phase 0

Phase 0 produces no application code, no auth surfaces, no input handlers, no cryptographic operations. Most ASVS categories are not applicable. Documented for completeness:

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | No auth surfaces in Phase 0; Phase 1 handles this |
| V3 Session Management | no | Same — Phase 1 |
| V4 Access Control | partial (informs Phase 1) | GATE-04 rewrites RLS policies; the rewrites are performance fixes, not access-control changes — same policies just faster |
| V5 Input Validation | no | No user input in Phase 0 |
| V6 Cryptography | no | No crypto in Phase 0 |
| V8 Data Protection (PII) | yes | GATE-01 (ZDR) + GATE-07 (DPA inventory) are direct PII protection controls; COMP-07 (opaque participant_id in prompts) is the standard mitigation |
| V14 Configuration | yes | GATE-02 + GATE-03 + GATE-04 are configuration changes to the schema |

### Known Threat Patterns for this phase's stack

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Secrets leaked into committed evidence files (Anthropic API key, email-thread API key etc.) | Information Disclosure | When Mason exports email evidence, manually redact any API keys / signed URLs. Phase 0 `verify.sh` does NOT need to scan for this, but mention in `00-CLOSURE.md` writeup as a manual check. |
| Schema regression: GATE-02 `tenant_id default 1` collides with future `tenants` table id 1 | Tampering (schema) | D-02 explicitly scopes tenant_id as a no-op reserve. ADR-0001 documents that the literal `1` is the reserved default-tenant ID; any future `tenants` table must include row `id=1, name='Ignite v1'`. |
| Stale Haiku 3.5 references left after GATE-05 → Phase 5 code references deprecated model → runtime 404 | Denial of Service | GATE-05 + `verify.sh` assertions cover the docs. Phase 5 code reviews will catch any new occurrences. |
| RLS rewrite introduces a security hole (e.g., dropping a clause) | Elevation of Privilege | The ARRAY rewrite is a syntactic transformation; semantics are identical. Recommend a manual review pass after Wave 1 GATE-04 task: read each rewritten policy side-by-side with original. EXPLAIN ANALYZE deferred to Phase 1 per D-06. |

## Corrections to Locked Decisions

These are issues with CONTEXT.md decisions that the planner should resolve before execution begins. None are "the decision is wrong, change it" — they are "the decision is right but the supporting fact is wrong, so the task footprint differs from what CONTEXT.md implies."

### Correction 1: GATE-04 has 15 hits, not 0 (D-06)

CONTEXT.md D-06 says: *"The initial grep returned zero `IN (SELECT` hits, but verify directly: if any correlated subquery exists in another form (JOIN, IN-list with subquery, EXISTS), rewrite to `= ANY(ARRAY(SELECT ...))`."*

**Actual state (verified 2026-05-17):** `rg -i "in \(select" supabase/migrations/20260415120010_rls_policies.sql` returns **15 hits across 14 distinct policies** (line 236-241 contains a nested form that grep counts as 2 but is one logical policy with two `IN (SELECT)` to rewrite).

**Impact on plan:** GATE-04 task scope changes from "audit (5 min)" to "rewrite 14 policies + manual review (30-45 min)". The decision (rewrite to ARRAY pattern) is unchanged; the planner just needs the right task budget.

**Recommended planner action:** Use `## GATE-04: RLS Subquery Rewrite` above as the task spec. Include the full 15-line table in the task `<action>` field so the executor knows the scope.

### Correction 2: GATE-05 scope is 6 files, not 2 (D-07)

CONTEXT.md D-07 names "`PROJECT_PLAN.md`, all `supabase/migrations/*.sql` comments, and any other doc that mentions Haiku."

**Actual state (verified 2026-05-17):**
- `PROJECT_PLAN.md`: 7 stale references → needs edit
- `supabase/migrations/*.sql`: 1 reference total, already correct (line 76 of migration 7 says `claude-haiku-4-5`) → **no edit needed**
- `.planning/PROJECT.md`: 2 stale references → needs edit
- `.planning/codebase/ARCHITECTURE.md`: 3 stale references → needs edit
- `.planning/research/ARCHITECTURE.md`: 1 stale reference (code snippet) → needs edit
- `CLAUDE.md`: 2 stale references → needs edit
- `.planning/research/SUMMARY.md`, `STACK.md`, `PITFALLS.md`: contain "Haiku 3.5" in retirement-context — **do NOT edit**

**Impact on plan:** GATE-05 task `<files>` field should list 5 files (PROJECT_PLAN.md, .planning/PROJECT.md, .planning/codebase/ARCHITECTURE.md, .planning/research/ARCHITECTURE.md, CLAUDE.md). The CLAUDE.md edit is in scope because it's "any other doc that mentions Haiku" per D-07's catch-all. The research/*.md retirement-context files are deliberately excluded.

### Correction 3: GATE-01 framing — DPA is auto, ZDR is the actual ask (D-10)

CONTEXT.md / STATE.md / REQUIREMENTS.md all phrase GATE-01 as "Anthropic DPA + Zero Data Retention." This conflates two different things:
- **DPA** is auto-incorporated in Commercial Terms — no action needed, nothing to sign.
- **ZDR** is a separate enterprise request — this is the actual Week 1 ask.

**Impact on plan:** The outreach email should ask for ZDR specifically (with a parenthetical "we understand the DPA is auto-incorporated; flagging for ND review"). If Mason sends an email asking "please send me your DPA to sign," Anthropic will reply with a polite "we don't do that — it's already in your Terms" and Mason will need to send a second email. One round trip wasted.

**Recommended planner action:** Use the email template in `## DPA / ZDR Process` above. The decision (close at "email sent + confirmation reply") is unchanged.

### Correction 4: GATE-03 `ef_construction=200` is conservative-quality, not the documented default

CONTEXT.md D-05 specifies `m=16, ef_construction=200`. The pgvector documented default is `m=16, ef_construction=64`. [VERIFIED via Context7]

**Impact on plan:** None — `ef_construction=200` is a valid, defensible choice (higher recall, negligible build-time cost for a 400-1000 chunk corpus). The decision stands. Recommend ADR-0002 captures the rationale ("200 chosen for higher recall on a small static corpus where one-time build time is seconds; pgvector default is 64; community guidance for ~1K corpus suggests 100-200 range is fine").

### Correction 5: ADR file numbering — recommend writing ADR-0002 and ADR-0003 too

CONTEXT.md `<decisions>` last paragraph: *"ADR file numbering (ADR-0001 white-label is fixed; ADR-0002, 0003, 0004 numbers assigned by Claude based on what other ADRs Phase 0 ends up producing)."*

**Recommendation:** Write 4 ADRs in Phase 0:
- ADR-0001: White-label tenant_id (mandated by D-04)
- ADR-0002: HNSW vector index (justifies the parameter choice for future ND review)
- ADR-0003: RLS subquery rewrite to ARRAY pattern (documents the 14-policy mechanical rewrite + why ARRAY vs EXISTS)
- ADR-0004: Video hosting (mandated by D-13)

The cost per ADR is ~5 minutes; the value when ND compliance reviewer asks "why was the index built this way?" is high. CONTEXT.md does not forbid ADR-0002/0003 — explicitly leaves the call to Claude.

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Notre Dame already has an Anthropic API account (so the DPA is already auto-accepted) | DPA / ZDR Process | If no account, Mason needs to provision one first; adds days to GATE-01 latency. Low risk — Mason works in IT and PROJECT_PLAN.md mentions Anthropic in stack assuming access |
| A2 | The professor is reachable in the June 15-28 window and has 4 contiguous hours | GATE-06 outreach | If the professor is on sabbatical/travel in that window, GATE-06 may slip into July. Phase 0 → Phase 1 hard block per D-15 means a 2-week slip in GATE-06 = 2-week slip in Phase 1 start. Mitigation: send the email Day 1 of Phase 0 to give maximum response window |
| A3 | ZDR confirmation reply arrives within days, not weeks | D-10 closure bar | If Anthropic enterprise sales is unresponsive, GATE-01 could become the limiting reactant on Phase 1 start. Mitigation: D-10's bar is "confirmation reply" not "executed agreement" — a sales rep saying "received, routing to legal" closes the gate |
| A4 | Notre Dame's email account is the right "From" address for ZDR (vs. a generic info@ shared inbox) | DPA / ZDR Process | If Anthropic responds to `mvecera@nd.edu` but ND legal needs the contract in a different inbox, downstream paperwork goes wrong. Out of scope for Phase 0 (closes at confirmation reply); LAUNCH-08 will handle |
| A5 | The 5 vendors in GATE-07 inventory are exhaustive for v1 — no other sub-processor introduced before launch | GATE-07 | If Phase 8 adds Vercel as a hosting sub-processor (likely!) or Sentry / Datadog for monitoring (possible), DPA-INVENTORY.md needs updating in Phase 10. The file is designed to be edited continuously, so this is low-risk |
| A6 | `ef_construction=200` (vs. default 64) does not measurably slow index queries — only build time | GATE-03 | pgvector docs are explicit that ef_construction affects build, not query; `hnsw.ef_search` is the query-time knob (defaults to 40). [CITED: pgvector README] Confidence HIGH |
| A7 | All 11 migration files are still un-applied (no Supabase project provisioned anywhere) | D-03 | If a dev Supabase project exists and has any of these migrations applied, in-place edits create drift. CONTEXT.md asserts "Migrations have not been applied anywhere" — treating as given. Mitigation: verify with Mason before executing GATE-02/03/04/05 |

## Open Questions

1. **Should `verify.sh` be granted execute permission via `chmod +x` in a task, or is `bash verify.sh` the invocation contract?**
   - What we know: D-16 says "Phase 0 ships a verify.sh"; D-17 says "verify.sh is run manually."
   - What's unclear: Whether the file is shebang-driven (`./verify.sh`) or invoked through `bash verify.sh`.
   - Recommendation: Ship both — `#!/usr/bin/env bash` shebang at top + `chmod +x` via a task. Users can run either way.

2. **Should the planner produce a single PLAN or split into multiple plans?**
   - What we know: GSD guidance is "2-3 tasks per plan." Phase 0 has 8 gates + Wave 2 closure → likely 12-15 tasks total.
   - What's unclear: Whether grouping by gate cluster (6 plans) vs by wave (2 plans) is preferred.
   - Recommendation: 6 plans grouped by gate cluster:
     - `00-01-PLAN`: GATE-02 + ADR-0001 (migrations 3, 4)
     - `00-02-PLAN`: GATE-03 + ADR-0002 (migration 7)
     - `00-03-PLAN`: GATE-04 + ADR-0003 (migration 10) — biggest plan, 14 rewrites
     - `00-04-PLAN`: GATE-05 (5-file mechanical replace)
     - `00-05-PLAN`: GATE-01 + GATE-07 (Anthropic outreach + DPA inventory)
     - `00-06-PLAN`: GATE-06 + GATE-08 + ADR-0004 (professor outreach + video hosting decision)
     - Closure: verify.sh + CLOSURE.md + STATE.md/REQUIREMENTS.md updates folded into the LAST plan or split into a `00-07-PLAN` Wave 2 plan.
   - All Wave 1 plans have non-overlapping `files_modified` so they run in parallel.

3. **GATE-04 manual review timing.**
   - What we know: D-06 says "EXPLAIN ANALYZE deferred to Phase 1."
   - What's unclear: Whether a human side-by-side semantic review of the 14 rewrites should happen in Phase 0 (recommended for security) or be left implicit.
   - Recommendation: Add a `checkpoint:human-verify` task at the end of the GATE-04 plan: "Read the 14 rewritten policies and confirm semantics unchanged from originals." 10-15 minute review; catches accidental clause drops.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| bash | `verify.sh` | ✓ | 5.3.9 | — |
| GNU grep | `verify.sh` assertions | ✓ | (bundled with coreutils) | — |
| ripgrep | optional, faster grep in scripts | ✓ | 15.1.0 | GNU grep |
| git | atomic commits per D-08 | ✓ | 2.54.0 | — |
| jq | not required for Phase 0 | ✓ | 1.8.1 | — |
| Node.js | not required for Phase 0 | ✓ | 25.9.0 | — |
| Mason's email client | GATE-01/06 outreach | manual | — | — |
| Calendar app (Google/Outlook) | GATE-06 evidence | manual | — | — |
| Anthropic API account | GATE-01 (account must exist for DPA to be auto-accepted) | assumed (see Assumption A1) | — | Provision account first; adds 1-2 days |

**Missing dependencies with no fallback:** None — all required tooling is present.

**Missing dependencies with fallback:** None.

## Sources

### Primary (HIGH confidence)
- **pgvector official docs** via Context7 [VERIFIED 2026-05-17] — HNSW index parameters, empty-table behavior, cosine_ops syntax. Library ID: `/pgvector/pgvector`.
- **Supabase RLS Performance** — Database Advisor lint `0003_auth_rls_initplan` documentation [CITED: https://supabase.com/docs/guides/troubleshooting/rls-performance-and-best-practices-Z5Jjwv]
- **Anthropic Privacy Center** [CITED: https://privacy.claude.com/en/articles/8956058-i-have-a-zero-data-retention-agreement-with-anthropic-what-products-does-it-apply-to and https://privacy.claude.com/en/articles/7996862-how-do-i-view-and-sign-your-data-processing-addendum-dpa] — DPA auto-incorporation; ZDR request process via https://www.anthropic.com/contact-sales
- **Existing migration files** in `supabase/migrations/` (verified via direct file reads, especially migration 10 line-by-line)
- **`.planning/research/SUMMARY.md` §Load-Bearing Findings** — the 7 findings that produced the 8 gates
- **`.planning/research/STACK.md`** — verified Anthropic model IDs (Haiku 4.5 alias / pinned ID; Haiku 3.5 retirement date 2026-02-19)

### Secondary (MEDIUM confidence)
- **Joel Parker Henderson ADR repository** [CITED: https://github.com/joelparkerhenderson/architecture-decision-record] — Michael Nygard ADR template canonical source
- **Resend DPA / sub-processors** [CITED: https://resend.com/legal/dpa, https://resend.com/security/gdpr]
- **PostHog DPA / sub-processors** [CITED: https://posthog.com/dpa, https://posthog.com/subprocessors]
- **Twilio DPA / sub-processors** [CITED: https://www.twilio.com/en-us/legal/data-protection-addendum, https://www.twilio.com/en-us/legal/sub-processors]
- **OpenAI DPA** [CITED: https://openai.com/policies/data-processing-addendum/]

### Tertiary (LOW confidence, flagged for validation)
- pgvector `ef_construction=200` as "best practice for 400-1000 chunks with 1536d OpenAI embeddings" — supported by community guidance but no single authoritative source; pgvector's documented default is 64. The choice is defensible (higher recall, negligible cost) but the specific value of 200 is the locked CONTEXT.md decision, not a hard pgvector recommendation.
- 4-8 week white-label retrofit cost estimate (used in ADR-0001 rationale) — community consensus, not empirically measured. Carry-over from `.planning/research/SUMMARY.md`.
- Anthropic ZDR confirmation reply latency ("days, not weeks") — Mason's read of how Anthropic enterprise typically operates; no public SLA documented.

## Metadata

**Confidence breakdown:**
- Code-edit gates (GATE-02/03/04/05): **HIGH** — all backed by direct file reads, Context7-verified library docs, and Supabase official RLS performance guide
- Stakeholder gates (GATE-01/06/07/08): **HIGH** for Anthropic process (Privacy Center direct), **MEDIUM** for outreach email tone and professor calendar feasibility (depends on a human Mason hasn't met for this purpose yet)
- Verification script: **HIGH** — assertions are concrete grep patterns against the post-edit files
- ADR format: **HIGH** — Michael Nygard format is the de facto standard
- DPA inventory: **HIGH** — all 5 vendor DPA URLs verified live in 2026-05-17

**Research date:** 2026-05-17
**Valid until:** 30 days (this is a stable domain — schema editing, ADR formats, vendor DPA URLs don't churn). If Phase 0 hasn't started by 2026-06-17, re-verify Anthropic ZDR contact URL and Haiku model IDs only.
