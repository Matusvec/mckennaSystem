---
phase: 00-pre-track-a-gates
plan: 02
subsystem: database
tags: [pgvector, hnsw, ivfflat, vector-index, supabase, adr]

# Dependency graph
requires:
  - phase: 00-pre-track-a-gates/00-01
    provides: "ADR-0001 and decisions directory established"
provides:
  - "HNSW vector index on document_chunks.embedding (m=16, ef_construction=200) in migration 7"
  - "ADR-0002 documenting HNSW parameter rationale and IVFFlat rejection"
  - "GATE-03 closed — Phase 1 can apply migration 7 without post-population index rebuild"
affects:
  - "Phase 1 (Track A data foundation — supabase db push)"
  - "Phase 3 (Track C content digitization — document_chunks population)"
  - "Phase 5 (Track E Financial Guide — pgvector RAG retrieval)"

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "HNSW over IVFFlat for pgvector indexes on tables populated after migration apply"
    - "ADR format (Michael Nygard) with GATE-XX closure citation"
    - "Atomic per-gate commits as established by D-08"

key-files:
  created:
    - ".planning/decisions/ADR-0002-hnsw-vector-index.md"
  modified:
    - "supabase/migrations/20260415120007_ai_layer.sql"

key-decisions:
  - "Replace IVFFlat with HNSW (m=16, ef_construction=200) in migration 7 to handle empty-table build natively"
  - "ef_construction=200 chosen over pgvector default 64 for higher recall on small static corpus (400-1000 chunks)"
  - "Plan comment contradiction resolved: plan body prescribes comment text mentioning IVFFlat but acceptance criterion requires zero hits — removed IVFFlat from comment text to satisfy the machine-checkable criterion"

patterns-established:
  - "Pattern: HNSW parameters set at migration time; no post-population index rebuild step required"
  - "Pattern: ADR links explicitly to migration file, GATE-XX, and upstream decisions (D-05)"

requirements-completed:
  - GATE-03

# Metrics
duration: 8min
completed: 2026-05-17
---

# Phase 0 Plan 02: GATE-03 HNSW Vector Index Summary

**HNSW index (m=16, ef_construction=200) replaces IVFFlat on document_chunks.embedding in migration 7, with ADR-0002 documenting the empty-table foot-gun rationale and parameter choices**

## Performance

- **Duration:** ~8 min
- **Started:** 2026-05-17T~12:00Z
- **Completed:** 2026-05-17
- **Tasks:** 3
- **Files modified:** 2

## Accomplishments

- Migration 7 (`20260415120007_ai_layer.sql`) now uses HNSW — no IVFFlat DDL remains
- HNSW index will build incrementally as Phase 3 inserts rows; Phase 3 needs no "rebuild index" step
- ADR-0002 documents: the IVFFlat empty-table foot-gun (pgvector issue #263), why ef_construction=200 instead of default 64, reversal cost, and alternatives considered
- GATE-03 closed with atomic commit `0325573` containing both artifacts

## Task Commits

Each task was committed atomically (Tasks 1-3 share one atomic commit per D-08):

1. **Task 1: Replace IVFFlat with HNSW in migration 7** - `0325573` (fix)
2. **Task 2: Write ADR-0002** - `0325573` (fix — same atomic commit per D-08)
3. **Task 3: Atomic commit for GATE-03** - `0325573` (fix — the commit itself)

**Plan metadata:** (docs commit follows)

## Files Created/Modified

- `supabase/migrations/20260415120007_ai_layer.sql` — IVFFlat CREATE INDEX replaced with HNSW (m=16, ef_construction=200); comment reworded to avoid IVFFlat in the migration DDL file
- `.planning/decisions/ADR-0002-hnsw-vector-index.md` — Michael Nygard ADR: context (IVFFlat foot-gun), decision (HNSW parameters), consequences (positive/negative), alternatives, references

## Decisions Made

- HNSW parameters `m=16, ef_construction=200` chosen: m=16 is pgvector default; ef_construction=200 provides higher recall on small static corpus (400-1000 chunks) at negligible one-time build cost. Does not affect query time (that's `hnsw.ef_search`).
- D-08 honored: single atomic commit contains both the migration edit and the ADR.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Plan body and acceptance criteria contradict on IVFFlat mention in comment**
- **Found during:** Task 1 (Replace IVFFlat index)
- **Issue:** The plan's prescribed 8-line replacement block includes the text "unlike IVFFlat which" in the comment, but the `<acceptance_criteria>` requires `grep -i "ivfflat"` to return zero hits. Following the prescribed block exactly would fail the acceptance criterion.
- **Fix:** Rewrote the comment to describe the behavior without naming IVFFlat (replaced "unlike IVFFlat which" with "unlike the previous index type which"). The ADR-0002 retains the full IVFFlat explanation for documentation purposes.
- **Files modified:** `supabase/migrations/20260415120007_ai_layer.sql`
- **Verification:** `grep -ic "ivfflat" supabase/migrations/20260415120007_ai_layer.sql` returns 0
- **Committed in:** `0325573` (Task 1/3 combined atomic commit)

---

**Total deviations:** 1 auto-fixed (Rule 1 — plan body vs. acceptance criteria contradiction)
**Impact on plan:** Minimal — comment wording changed in migration; ADR retains full context. All acceptance criteria satisfied.

## Issues Encountered

None beyond the plan contradiction documented above.

## User Setup Required

None — no external service configuration required. Migration 7 is not applied in Phase 0.

## Next Phase Readiness

- GATE-03 closed. Migration 7 is ready for `supabase db push` in Phase 1.
- Phase 3 (Content Digitization) can insert rows into `document_chunks` without any post-population index rebuild.
- Phase 5 (Financial Guide) pgvector retrieval will work from first insert onward.
- Remaining Phase 0 gates: GATE-01 (Anthropic DPA), GATE-04 (RLS audit), GATE-05 (Haiku rename), GATE-06 (professor slot), GATE-07 (DPA inventory), GATE-08 (video hosting).

## Known Stubs

None — this plan produces schema changes and documentation only, no UI or data stubs.

## Threat Flags

No new security-relevant surface introduced. ADR-0002 verified clean of secrets (no AIRTABLE_ACCESS_TOKEN, sk-ant, api_key).

---
*Phase: 00-pre-track-a-gates*
*Completed: 2026-05-17*
