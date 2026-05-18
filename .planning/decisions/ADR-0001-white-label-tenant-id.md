# ADR-0001: White-Label Reservation via `tenant_id` Column

**Status:** Accepted
**Date:** 2026-05-17
**Deciders:** Mason Vecera (IT, McKenna Center)
**Phase:** 0 (Pre-Track-A Gates)
**Closes:** GATE-02
**Related:** D-01, D-02, D-03, D-04 (in `.planning/phases/00-pre-track-a-gates/00-CONTEXT.md`)

## Context

UPBI Ignite v1 is a single-tenant application: one program (Ignite at the McKenna
Center), one set of entrepreneur participants, one set of coordinators. There is no
immediate need for multi-tenancy.

However, the McKenna Center has discussed (informally) the possibility of templating
Ignite for sibling Notre Dame programs in the future. The community consensus on
retrofitting multi-tenancy into a single-tenant schema once it has production data is
that it costs 4–8 engineering weeks (data backfill, RLS predicate rewrites, application
code audit, integration test rework).

The cost of reserving the column shape now is approximately zero: one column on four
tables, no behavior change, no FK, no helper, no RLS predicate. Phase 1 has not yet
applied any migrations, so in-place edits to the migration files are safe and produce
a clean schema baseline.

## Decision

Add `tenant_id bigint not null default 1` to the four root tables that own the
participant graph:

1. `cities` (in `supabase/migrations/20260415120003_lookup_tables.sql`)
2. `program_classes` (in `supabase/migrations/20260415120003_lookup_tables.sql`)
3. `deliverable_steps` (in `supabase/migrations/20260415120003_lookup_tables.sql`)
4. `participants` (in `supabase/migrations/20260415120004_participants_and_progress.sql`)

The literal value `1` is the reserved ID for the default tenant ("Ignite v1").

**Out of scope for this ADR (deliberately deferred):**

- No `tenants` lookup table — when/if multi-tenancy is activated, the new migration
  MUST insert `id=1, name='Ignite v1'` as its first row to preserve referential
  integrity for existing rows.
- No FK constraint (`references tenants(id)`) on any of the four columns — adding one
  without a `tenants` table would cause migration 3 / migration 4 to fail at
  `db push` time.
- No `current_tenant_id()` helper function.
- No RLS predicate referencing `tenant_id`.
- No application-code awareness of tenants.

Child tables (`participant_metrics`, `participant_deliverables`, `follow_up_surveys`,
etc.) do NOT receive a `tenant_id` column directly. They inherit tenant scope through
their `participant_id` FK; any future multi-tenant migration can either add the column
to child tables (denormalized, faster) or rely on the FK chain (normalized, slower
but simpler).

## Consequences

**Positive:**
- Zero-cost future-proofing. The 4–8 week retrofit cost is avoided if multi-tenancy
  is ever activated.
- Migration footprint stays minimal: 4 columns total, no new tables, no FKs.
- Single-tenant behavior is unchanged: every existing INSERT works without touching
  `tenant_id` (it defaults to 1).

**Negative:**
- Adds 8 bytes per row on four tables. Negligible at the scale of ~2,200 lifetime
  participants and ~73 cities.
- Future engineers may see the column and wonder why it has no FK. Mitigated by
  this ADR and the inline comment on each column.
- If multi-tenancy is activated AND the team forgets to insert `id=1, name='Ignite v1'`
  as the first row of the new `tenants` table, FK violations will occur on existing
  data. Mitigated by including this check in the future multi-tenant ADR.

**Reversal cost:**
- To remove the column: one migration that drops `tenant_id` from each of the four
  tables. Trivial.
- To activate multi-tenancy: one migration creating the `tenants` table, inserting the
  default row, optionally adding FK constraints, optionally adding `tenant_id` to
  child tables, and updating RLS policies. Estimated 1–2 weeks if done before
  production data accumulates.

## Alternatives Considered

1. **Decline the column (v1 single-tenant only).** Rejected because the 4–8 week
   retrofit cost is asymmetric to the ~5-minute cost of reserving the column.
2. **Add a real `tenants` lookup table now.** Rejected because there is no second
   tenant to motivate the table; YAGNI plus the FK constraint complicates testing
   in single-tenant scenarios.
3. **Block on a stakeholder meeting before deciding.** Rejected because the cost of
   deciding wrong (reserve and never use) is negligible, while the cost of waiting
   (Phase 1 can't start) is days of schedule slip.

## References

- `.planning/phases/00-pre-track-a-gates/00-CONTEXT.md` §decisions D-01 through D-04
- `.planning/research/SUMMARY.md` (white-label retrofit cost discussion)
- `supabase/migrations/20260415120003_lookup_tables.sql` (cities, program_classes, deliverable_steps)
- `supabase/migrations/20260415120004_participants_and_progress.sql` (participants)
