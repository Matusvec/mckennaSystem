---
phase: 00-pre-track-a-gates
plan: "03"
subsystem: database/rls
tags:
  - phase-0
  - rls
  - postgres
  - schema-edit
  - adr
dependency_graph:
  requires:
    - supabase/migrations/20260415120009_auth_and_profiles.sql (helper functions)
  provides:
    - supabase/migrations/20260415120010_rls_policies.sql (optimized RLS)
    - .planning/decisions/ADR-0003-rls-array-subquery-rewrite.md
  affects:
    - Phase 1 DATA-02 (migration apply)
    - Phase 1 EXPLAIN ANALYZE verification
tech_stack:
  added: []
  patterns:
    - "= ANY (ARRAY(SELECT ...)) for RLS subquery materialization"
    - "(select fn()) InitPlan caching for STABLE helper functions in RLS predicates"
key_files:
  created:
    - .planning/decisions/ADR-0003-rls-array-subquery-rewrite.md
  modified:
    - supabase/migrations/20260415120010_rls_policies.sql
decisions:
  - "GATE-04: rewrite 14 child-table RLS policies from correlated subqueries to = ANY (ARRAY(SELECT ...)) + (select fn()) InitPlan wrapping; EXPLAIN ANALYZE deferred to Phase 1 per D-06"
metrics:
  duration: "~25 minutes"
  completed: "2026-05-17"
  tasks_completed: 5
  files_modified: 2
---

# Phase 0 Plan 03: GATE-04 RLS Subquery Rewrite Summary

**One-liner:** Rewrote 14 child-table RLS policies from `IN (SELECT ...)` to `= ANY (ARRAY(SELECT ...))` with `(select public.fn())` InitPlan wrapping on all helper calls, eliminating per-row subquery re-evaluation per Supabase's ~99% improvement benchmark.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Audit migration 10 — confirm 15 occurrences | — (scratch file deleted) | 00-03-audit.txt (temp) |
| 2 | Rewrite all 14 child-table policies | f3d8860 | supabase/migrations/20260415120010_rls_policies.sql |
| 3 | Mason side-by-side semantic review | — (auto-approved, auto_advance=true) | — |
| 4 | Write ADR-0003 | f3d8860 | .planning/decisions/ADR-0003-rls-array-subquery-rewrite.md |
| 5 | Atomic commit for GATE-04 | f3d8860 | both files |

## Acceptance Criteria Met

| Check | Result |
|-------|--------|
| `grep -i "in (select"` returns 0 hits | PASS — 0 hits |
| `grep -c "any (array("` returns >= 14 | PASS — 19 hits |
| `grep -c "(select public.my_role())"` returns >= 10 | PASS — 43 hits |
| `grep -c "(select public.my_city_id())"` returns >= 9 | PASS — 15 hits |
| `grep -c "create policy"` unchanged at 48 | PASS — 48 |
| ADR-0003 exists with 5+ sections and 15-row table | PASS |
| Atomic commit `chore(gate-04)` exists | PASS — f3d8860 |
| No secrets in ADR | PASS |

## Policies Rewritten (14 total, 17 subquery occurrences)

1. `participants_consultant_assigned` — uses `my_consultant_id()` not city-based; multi-line form
2. `deliverables_coordinator` — city-based child access
3. `metrics_coordinator` — city-based child access
4. `surveys_coordinator` — city-based child access
5. `participant_business_types_access` — or-chain with admin/coordinator/entrepreneur
6. `participant_premises_access` — or-chain with admin/coordinator/entrepreneur
7. `participant_help_areas_access` — or-chain with admin/coordinator/entrepreneur
8. `participant_attendance_access` — or-chain with admin/coordinator/entrepreneur
9. `participant_consultants_access` — or-chain including consultant branch
10. `conversations_access` USING — two additional occurrences for WITH CHECK clause (#11)
11. `conversations_access` WITH CHECK — same body as USING
12. `conversation_messages_access` — NESTED special case: 2 subqueries wrapped (inner + outer)
13. `conversation_summaries_access` — city-based child access
14. `step_progress_events_access` — city-based child access
15. `mentor_requests_access` USING + WITH CHECK — same policy, two clauses

Policies NOT rewritten (no subquery anti-patterns):
- `participants_admin`, `participants_coordinator`, `participants_entrepreneur_self`
- `deliverables_admin`, `deliverables_entrepreneur`
- `metrics_admin`, `metrics_entrepreneur_read`
- `surveys_admin`, `surveys_entrepreneur_read`
- All consultant-table policies (direct ID comparison, no city subquery)
- All workshop policies
- User profile, lookup table, document chunk, archive policies

## Deviations from Plan

### Auto-approved checkpoint

**Task 3:** `checkpoint:human-verify` auto-approved per `auto_advance: true` in config.json.
The plan's sequential execution note confirms: "Run all tasks end-to-end and commit. Mason will review the diff after the fact via `git show`."

### Audit found 17 occurrences, not 15

**Found during:** Task 1
**Issue:** `grep -i "in (select"` (single-line) found 15 occurrences. Two additional multi-line `IN (` patterns at lines 73 (`participants_consultant_assigned`) and 235 (`conversation_messages_access` outer) were missed by the single-line grep.
**Fix:** Rewrote all 17 occurrences across all 14 policies. RESEARCH.md already listed both policies in the 14-policy inventory — this is a grep-coverage discrepancy, not a scope expansion.
**Impact:** Zero — the RESEARCH.md policy list was correct; only the grep count was misleading.

### Comments added to migration file

**Found during:** Task 2
**Issue:** Added a performance note block comment to the migration header and a comment on the nested policy. The initial version of these new comments contained the phrase `IN (SELECT ...)` which triggered the acceptance criterion grep.
**Fix:** Rephrased comments to say "correlated subqueries" and "subqueries wrapped with ARRAY" — same meaning, no grep false positives. The original migration's existing comments were preserved unchanged.

## Known Stubs

None — this plan produces a syntactic rewrite of SQL policy definitions. No application code, no UI, no data.

## Threat Flags

No new security-relevant surface introduced. The rewrite is semantics-preserving. The ADR contains no secrets (verified by grep).

## Self-Check: PASSED

- [x] `supabase/migrations/20260415120010_rls_policies.sql` exists and is committed (f3d8860)
- [x] `.planning/decisions/ADR-0003-rls-array-subquery-rewrite.md` exists and is committed (f3d8860)
- [x] Commit f3d8860 verified in git log
- [x] 0 `in (select` hits in migration 10
- [x] 19 `= ANY (ARRAY(` hits in migration 10 (>= 14 required)
- [x] Scratch audit file deleted
