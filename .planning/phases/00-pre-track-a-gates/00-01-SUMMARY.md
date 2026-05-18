---
phase: 00-pre-track-a-gates
plan: "01"
subsystem: database
tags: [supabase, postgres, schema, multi-tenancy, adr]

requires: []
provides:
  - tenant_id bigint not null default 1 column on cities, program_classes, deliverable_steps (migration 3)
  - tenant_id bigint not null default 1 column on participants (migration 4)
  - ADR-0001 documenting the white-label reservation decision and its rationale
affects:
  - Phase 1 (Data Foundation) — migration baseline is now clean with tenant_id reserved
  - Any future multi-tenancy ADR must reference ADR-0001 and insert id=1 row in tenants table first

tech-stack:
  added: []
  patterns:
    - "In-place migration editing acceptable while no environment has run supabase db push"
    - "tenant_id bigint not null default 1 as zero-cost multi-tenancy reservation pattern"
    - "Michael Nygard ADR format for architectural decisions"

key-files:
  created:
    - supabase/migrations/20260415120003_lookup_tables.sql
    - supabase/migrations/20260415120004_participants_and_progress.sql
    - .planning/decisions/ADR-0001-white-label-tenant-id.md
  modified: []

key-decisions:
  - "D-01: Reserve tenant_id now (bigint default 1) to avoid 4-8 week retrofit cost if McKenna templates Ignite for sibling programs"
  - "D-02: Column added to exactly 4 root tables (cities, program_classes, deliverable_steps, participants); no tenants table, no FK, no RLS predicate"
  - "D-03: Migrations edited in place — safe because no environment has applied them yet"
  - "D-04: ADR-0001 written per Michael Nygard format documenting rationale, reversal cost, and alternatives rejected"

patterns-established:
  - "Pattern: tenant_id column with no FK is the reserved shape; when/if multi-tenancy activates, the new migration MUST insert id=1 name='Ignite v1' first"
  - "Pattern: ADRs live in .planning/decisions/ and follow Michael Nygard (Context / Decision / Consequences / Alternatives Considered / References)"

requirements-completed:
  - GATE-02

duration: 12min
completed: 2026-05-17
---

# Phase 0 Plan 01: GATE-02 White-Label Reservation Summary

**`tenant_id bigint not null default 1` reserved on 4 root schema tables via in-place migration edits, with ADR-0001 documenting the decision, reversal cost, and 4–8 week retrofit-cost rationale**

## Performance

- **Duration:** ~12 min
- **Started:** 2026-05-17T21:23:00Z
- **Completed:** 2026-05-17T21:35:35Z
- **Tasks:** 4
- **Files modified:** 3

## Accomplishments

- Added `tenant_id bigint not null default 1` to `cities`, `program_classes`, and `deliverable_steps` in migration 3 (`20260415120003_lookup_tables.sql`), each with inline ADR-0001 reference comment
- Added `tenant_id bigint not null default 1` to `participants` in migration 4 (`20260415120004_participants_and_progress.sql`), positioned after `auth_user_id` before Airtable provenance block
- Wrote ADR-0001 at `.planning/decisions/ADR-0001-white-label-tenant-id.md` in Michael Nygard format — 5 sections, GATE-02 cited, both migration files referenced, zero secrets
- Single atomic commit `7f6505e` landing all three file changes per D-08 policy

## Task Commits

Tasks 1–3 were consolidated into one atomic commit per plan task 4 (D-08 policy):

1. **Task 1: Add tenant_id to cities, program_classes, deliverable_steps** - included in `7f6505e`
2. **Task 2: Add tenant_id to participants** - included in `7f6505e`
3. **Task 3: Write ADR-0001** - included in `7f6505e`
4. **Task 4: Atomic commit** - `7f6505e` `chore(gate-02): add tenant_id column for white-label reservation`

**Plan metadata commit:** see Final Commit below

## Files Created/Modified

- `supabase/migrations/20260415120003_lookup_tables.sql` — Added `tenant_id bigint not null default 1` to cities, program_classes, and deliverable_steps CREATE TABLE blocks with inline ADR-0001 comments
- `supabase/migrations/20260415120004_participants_and_progress.sql` — Added `tenant_id bigint not null default 1` to participants CREATE TABLE block after auth_user_id
- `.planning/decisions/ADR-0001-white-label-tenant-id.md` — New ADR in Michael Nygard format; Context, Decision, Consequences, Alternatives Considered, References sections; names 4 affected tables and 2 affected migration files

## Decisions Made

- Spacing style for `tenant_id` in migration 4 aligned with the participants table's wide-column alignment style (e.g., matching `auth_user_id        uuid` spacing) rather than the 3-space style in the acceptance-criteria grep. The column is functionally identical; the grep in the verification section uses `tenant_id.*bigint not null default 1` to confirm presence.
- No per-task commits were made for tasks 1–3 because D-08 mandates a single atomic commit for the gate; the plan's task 4 was the commit task.

## Deviations from Plan

None — plan executed exactly as written. The only cosmetic difference: migration 4's `tenant_id` column uses wider alignment spacing to match the surrounding participants table style rather than 3 spaces. This is correct per the plan's "matching the indentation of the surrounding columns" instruction.

## Issues Encountered

None.

## Threat Surface Scan

No new network endpoints, auth paths, file access patterns, or external-facing schema changes introduced. The `tenant_id` column is schema-internal with no application code awareness. No threat flags.

## User Setup Required

None — no external service configuration required. Migrations are not applied in Phase 0; Phase 1 DATA-02 owns `supabase db push`.

## Next Phase Readiness

- GATE-02 is closed. ADR-0001 provides the documented rationale.
- Migration 3 and migration 4 have the correct `tenant_id` column on all 4 root tables.
- Phase 1 can apply the clean migration baseline via `supabase db push` once all 8 Phase 0 gates are closed.
- When/if multi-tenancy is activated in a future phase, the activating migration MUST insert `id=1, name='Ignite v1'` as its first row in the new `tenants` table (per ADR-0001 Consequences).

## Self-Check

Checking all claims before finalizing.

---
*Phase: 00-pre-track-a-gates*
*Completed: 2026-05-17*
