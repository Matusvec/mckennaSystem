# ADR-0003: RLS `= ANY (ARRAY(SELECT ...))` Pattern with Initplan-Cached Helper Calls

**Status:** Accepted
**Date:** 2026-05-17
**Deciders:** Mason Vecera (IT, McKenna Center)
**Phase:** 0 (Pre-Track-A Gates)
**Closes:** GATE-04
**Related:** D-06 (in `.planning/phases/00-pre-track-a-gates/00-CONTEXT.md`)

## Context

`supabase/migrations/20260415120010_rls_policies.sql` defines 14 child-table RLS
policies that scope access by walking from the child table up to `participants.city_id`
(or `participant_consultants.consultant_id` in the consultant-assigned case) to compare
against the current user's coordinator city or consultant ID. The original implementation
used the SQL pattern:

```sql
participant_id in (select id from participants where city_id = public.my_city_id())
```

This pattern has two well-documented Postgres planner failure modes:

1. **Subquery re-evaluation per row.** When a correlated subquery appears inside an RLS
   predicate, the planner may re-execute the subquery for every row the policy is
   checked against. On a query like `select * from participant_metrics where ...`
   with N rows, that is N subquery executions instead of 1.

2. **Helper function re-evaluation per row.** `public.my_city_id()` is declared
   `STABLE SECURITY DEFINER`, but the planner still calls it once per row inside an
   RLS predicate unless the call is wrapped in a subselect `(select my_city_id())`
   which forces the planner to treat it as an InitPlan and cache the result.

Supabase's official RLS performance guide explicitly documents both fixes and reports
~99.99% improvement on a 100K-row reference benchmark. [CITED:
https://supabase.com/docs/guides/troubleshooting/rls-performance-and-best-practices-Z5Jjwv]

EXPLAIN ANALYZE verification on real data is deferred to Phase 1 with a 200-participant
test fixture (per D-06). This ADR documents the syntactic transformation; Phase 1 will
document the measured performance impact.

## Decision

Apply two transformations to every child-table RLS policy in migration 10:

1. **Correlated subqueries → `= ANY (ARRAY(SELECT ...))`** — wraps the subquery result in
   an array literal, evaluated once per query.
2. **`public.my_<fn>()` → `(select public.my_<fn>())`** — wraps helper calls in a
   subselect to force InitPlan caching.

Both transformations are required. The improvement from transformation 1 alone is
significant but does not capture the documented ~99.99% benchmark; the helper-call
InitPlan wrap is also required.

**Policies rewritten (14 policies, 17 subquery occurrences):**

| # | Policy | Table | Lines (approx) |
|---|--------|-------|----------------|
| 1 | participants_consultant_assigned | participants | 73-81 |
| 2 | deliverables_coordinator | participant_deliverables | 90-93 |
| 3 | metrics_coordinator | participant_metrics | 103-106 |
| 4 | surveys_coordinator | follow_up_surveys | 113-116 |
| 5 | participant_business_types_access | participant_business_types | 120-130 |
| 6 | participant_premises_access | participant_premises | 132-142 |
| 7 | participant_help_areas_access | participant_help_areas | 144-154 |
| 8 | participant_attendance_access | participant_attendance | 156-166 |
| 9 | participant_consultants_access | participant_consultants | 205-216 |
| 10 | conversations_access (USING) | conversations | 219-231 |
| 11 | conversations_access (WITH CHECK) | conversations | 219-231 |
| 12 | conversation_messages_access (nested — 2 subqueries) | conversation_messages | 234-246 |
| 13 | conversation_summaries_access | conversation_summaries | 248-255 |
| 14 | step_progress_events_access | step_progress_events | 257-264 |
| 15 | mentor_requests_access (USING + WITH CHECK) | mentor_requests | 302-318 |

The nested policy (#12, `conversation_messages_access`) has special handling: both the
outer and inner subqueries are wrapped in ARRAY, producing nested
`= ANY (ARRAY(... = ANY (ARRAY(...)) ...))`. The planner still benefits because the
inner ARRAY is part of the outer subquery's WHERE clause.

**Helper functions in migration 9 are NOT modified.** They are already
`STABLE SECURITY DEFINER`; the wrap pattern works at the call site.

## Consequences

**Positive:**
- Expected ~99% query performance improvement on coordinator queries that read child
  tables (measured in Phase 1 with a 200-participant fixture per DATA-02 / D-06).
- Aligns migration 10 with Supabase's `auth_rls_initplan` lint rule 0003 — Performance
  Advisor will report clean.
- No semantic change. The set of rows returned by any query is identical before and
  after this rewrite (verified by Mason's side-by-side review per Task 3 of
  00-03-PLAN).

**Negative:**
- The policy bodies are slightly less readable: `(select my_role())` vs.
  `my_role()`. Comments in the migration explain the wrapping; this ADR is the
  reference for future engineers wondering why.
- The nested policy (`conversation_messages_access`) is now visually denser.
  Mitigation: ADR explicitly calls out this policy as the most complex; a
  restructuring pass to use a CTE or VIEW could improve readability but is out of
  scope for Phase 0.

**Risk:**
- A syntactic-transformation rewrite of 14 policies introduces some risk of
  accidental semantic drift (dropping a clause, flipping a boolean). Mitigations:
  (a) Task 3 of 00-03-PLAN requires Mason's side-by-side semantic review; (b)
  Phase 1 EXPLAIN ANALYZE + integration tests will catch any policy that returns
  a different row set; (c) policy count must be unchanged (verified by `grep -c
  "create policy"` before/after).

**Reversal cost:**
- The rewrite is a single migration's diff. `git revert` undoes it instantly.
  Once Phase 1 applies migration 10, reverting requires a new migration that drops
  and re-creates the 14 policies with the original bodies.

## Alternatives Considered

1. **Use `EXISTS` subqueries instead of `= ANY (ARRAY(...))`.** EXISTS has similar
   planner behavior to the original correlated subquery and does not benefit from the ARRAY wrap.
   Supabase docs explicitly recommend ARRAY over EXISTS for this pattern.
2. **Use LEFT JOIN materialization.** Restructures the policy more invasively;
   loses readability of the "this policy is about a child table referencing the
   parent" intent. Same performance as ARRAY pattern. Rejected for being more
   invasive.
3. **Push the policy logic into a SECURITY DEFINER function returning a boolean.**
   Equivalent performance; loses RLS-as-declared-policy readability. Rejected.
4. **Defer the rewrite to Phase 1 and run with the slow original policies.**
   Rejected because performance regressions in production are hard to detect under
   light load (Ignite v1 starts with ~20 active entrepreneurs) but emerge sharply
   at scale; better to ship the right pattern from day one.

## References

- `.planning/phases/00-pre-track-a-gates/00-CONTEXT.md` §decisions D-06
- `.planning/phases/00-pre-track-a-gates/00-RESEARCH.md` §"GATE-04: RLS Subquery Rewrite"
- Supabase RLS Performance Guide:
  https://supabase.com/docs/guides/troubleshooting/rls-performance-and-best-practices-Z5Jjwv
- Supabase Database Advisor lint rule 0003 (`auth_rls_initplan`)
- DATA-02 (Phase 1): apply 11 migrations including this rewritten migration 10
- EXPLAIN ANALYZE deferred to Phase 1 per D-06
