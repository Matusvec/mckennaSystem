# Phase 0: Pre-Track-A Gates - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-05-17
**Phase:** 0-Pre-Track-A Gates
**Areas discussed:** White-label strategy (GATE-02), Code-edit gates (GATE-03/04/05), Stakeholder outreach plan (GATE-01/06/07/08), Definition of "closed" + evidence format

---

## White-label strategy (GATE-02)

### Q1: What's the white-label intent for UPBI Ignite v1, and how should the schema reflect it?

| Option | Description | Selected |
|--------|-------------|----------|
| Add tenant_id now (Recommended) | Add `tenant_id bigint DEFAULT 1` to participants, program_classes, cities, deliverable_steps. RLS ignores it in v1. ~1hr cost; saves 4–8 weeks if McKenna later wants to template Ignite. | ✓ |
| Decline tenant_id permanently | Explicit single-tenant-forever decision. Document in ADR. | |
| Block until stakeholder meeting | Don't decide unilaterally — book meeting with McKenna leadership. Adds calendar risk. | |

### Q2: Where should the tenant_id column be added, and how thorough should the wiring be in v1?

| Option | Description | Selected |
|--------|-------------|----------|
| Minimal: 4 root tables only (Recommended) | Column on 4 root tables, no `tenants` lookup, no RLS predicates. Defers real multi-tenancy. | ✓ |
| Full: every domain table + tenants lookup | Tenant_id everywhere + `tenants` table with FKs. 30–60 min more work. | |
| Minimal + RLS hook stub | 4 tables + no-op `current_tenant_id()` helper for future cutover. | |

### Q3: How should this change land in the migration files?

| Option | Description | Selected |
|--------|-------------|----------|
| Edit migration 3 in place (Recommended) | Edit migrations 3 and 4 directly; safe because migrations haven't been applied. Clean baseline. | ✓ |
| New migration 12 (additive) | Leave existing 11 untouched; add `20260518000000_tenant_id.sql`. Cleaner audit trail. | |
| You decide | Claude picks during planning. | |

### Q4: What evidence closes GATE-02 — and who needs to see it?

| Option | Description | Selected |
|--------|-------------|----------|
| ADR in .planning/decisions/ (Recommended) | Write `ADR-0001-white-label-tenant-id.md` documenting decision + rationale + reversal cost. Self-contained audit trail. | ✓ |
| ADR + McKenna director email confirmation | Same ADR + one-paragraph FYI email + reply stashed. | |
| ADR + STATE.md note only | ADR + STATE.md log; no external comms. | |

---

## Code-edit gates (GATE-03/04/05)

### Q1: How should the IVFFlat → HNSW fix be structured in migration 7?

| Option | Description | Selected |
|--------|-------------|----------|
| Inline HNSW in migration 7 (Recommended) | Edit line 34 to use HNSW with m=16, ef_construction=200. HNSW handles empty tables. | ✓ |
| Remove index, add post-population script | Delete CREATE INDEX from migration 7; add `supabase/scripts/build_hnsw_index.sql` for Phase 3. | |
| Inline HNSW + Phase 3 REINDEX | Belt-and-suspenders. Marginal benefit for ~400 chunks. | |

### Q2: GATE-04 (RLS rewrite to `= ANY(ARRAY(...))`) — grep found zero `IN (SELECT` patterns. How do we close this gate?

| Option | Description | Selected |
|--------|-------------|----------|
| Audit migration 10 fully + document (Recommended) | Read migration 10 end-to-end during planning. Verify directly. Defer EXPLAIN ANALYZE to Phase 1. | ✓ |
| Trust the grep, close as "no fix needed" | Mark closed with grep output as proof. Risk: other anti-patterns might exist in different form. | |
| Defer verification to Phase 1 EXPLAIN ANALYZE | Close at code level; verify performance in Phase 1 with test fixture. | |

### Q3: GATE-05 (Haiku 3.5 → Haiku 4.5) — what's the scope of the find-and-replace?

| Option | Description | Selected |
|--------|-------------|----------|
| Everywhere, mechanical (Recommended) | Replace across PROJECT_PLAN.md, all migration SQL comments, any other doc. | ✓ |
| PROJECT_PLAN.md only | Smallest surface. Migration 7 comment at line 76 is already correct. | |
| Also add model-pinning note to PROJECT.md | Mechanical + a new "AI model pinning" section in PROJECT.md. Prevents future drift. | |

### Q4: Should the 3 code-edit gates ship as one commit or three?

| Option | Description | Selected |
|--------|-------------|----------|
| Three atomic commits (Recommended) | One commit per gate. Easier to revert/bisect. | ✓ |
| One bundled commit | Single `chore(phase-0): close code-edit gates 03/04/05` commit. Faster. | |
| Three commits + one ADR commit | Three fix commits + summary ADR. Best audit trail; extra file. | |

---

## Stakeholder outreach plan (GATE-01/06/07/08)

### Q1: Who drives the four stakeholder gates — Mason solo, split, or fully delegated?

| Option | Description | Selected |
|--------|-------------|----------|
| Mason drives all four (Recommended) | Mason owns Anthropic outreach, director communications, professor scheduling, DPA paperwork. Fastest. | ✓ |
| Split: Mason owns vendor work, director owns professor | Mason: GATE-01/07/08. Director: GATE-06. Better political fit. | |
| Fire all four Day 1, escalate weekly | Send all four asks Week 1; Friday-of-Week-2 escalation. Treat as process. | |

### Q2: GATE-01 (Anthropic DPA) — what's the closure bar that lets Phase 1 start?

| Option | Description | Selected |
|--------|-------------|----------|
| Email sent + confirmation reply (Recommended) | Phase 0 closes once Anthropic enterprise sales replies acknowledging receipt. Full DPA execution deferred to Phase 10. | ✓ |
| DPA fully executed | Hold Phase 0 open until signed contract in hand. ~2–4 weeks added. | |
| Email sent only | Close on send; no confirmation. Riskiest audit trail. | |

### Q3: GATE-08 (video hosting) — what closes the gate when current video state is unknown?

| Option | Description | Selected |
|--------|-------------|----------|
| Inventory + default-to-YouTube-unlisted (Recommended) | Ask professor where videos are; wrap with react-player if hosted; YouTube unlisted if loose. ADR documents the decision. | ✓ |
| Decide-without-asking: YouTube unlisted | Default regardless of current state. Don't waste a round-trip. | |
| Block on professor conversation (combine with GATE-06) | Roll GATE-08 into GATE-06 outreach. Inherits calendar latency. | |

### Q4: GATE-07 (5-vendor DPA inventory) — what's the artifact?

| Option | Description | Selected |
|--------|-------------|----------|
| Single DPA-INVENTORY.md doc (Recommended) | One file: `.planning/compliance/DPA-INVENTORY.md`. Per-vendor rows. Updated as DPAs sign. | ✓ |
| Five separate files, one per vendor | Per-vendor files. Easier to maintain async; more files to navigate. | |
| Single doc + sub-processor ADR | Same doc + ADR-0003 explaining the 5-sub-processor strategy. Useful when ND legal asks. | |

---

## Definition of "closed" + evidence format

### Q1: How should Phase 0 produce a single rollup evidence artifact for the compliance audit?

| Option | Description | Selected |
|--------|-------------|----------|
| PHASE-0-CLOSURE.md (Recommended) | One file: `.planning/phases/00-pre-track-a-gates/00-CLOSURE.md`. Per-gate rows with evidence links. | ✓ |
| Inline closure status in REQUIREMENTS.md | Update GATE rows directly with closure date + link. No new file. Muddies REQUIREMENTS.md role. | |
| Closure file + git tag | Same + `phase-0-closed` git tag at closure commit. Useful for compliance pointer. | |

### Q2: What's the gating rule for Phase 0 → Phase 1 transition?

| Option | Description | Selected |
|--------|-------------|----------|
| Hard block: all 8 closed before Phase 1 (Recommended) | All 8 gates must show "closed" in CLOSURE.md (GATE-01 at email-sent + confirmation bar). | ✓ |
| Soft block: 7 of 8 + GATE-01 in flight | All except GATE-01 fully closed; GATE-01 at "email sent + acknowledged." | |
| Two-tier: code-edits block Phase 1, stakeholder gates run in parallel | Only GATE-02/03/04/05 must close; rest parallel with Phase 1. Maximum parallelism. | |

### Q3: Should Phase 0 produce a verification mechanism that future-Mason can re-run?

| Option | Description | Selected |
|--------|-------------|----------|
| verify_phase_0.sh script (Recommended) | Shell script with grep/ls assertions: HNSW in migration 7, no IN (SELECT in migration 10, no haiku-3-5 in PROJECT_PLAN.md, ADR-0001 + DPA-INVENTORY.md exist. | ✓ |
| Checklist in CLOSURE.md only | No script; trust the reader. | |
| Script + CI hook for Phase 1 start | Same script + GSD enforces it before /gsd-plan-phase 1. | |

### Q4: Should Phase 0 update PROJECT.md / REQUIREMENTS.md / STATE.md as gates close, or batch at transition?

| Option | Description | Selected |
|--------|-------------|----------|
| Update as each gate closes (Recommended) | Per-gate commit also updates REQUIREMENTS.md checkbox + STATE.md status. Coherent throughout. | ✓ |
| Batch at phase transition | Single transition commit updates everything. Docs drift during Phase 0. | |
| Hybrid: REQUIREMENTS.md + STATE.md per gate; PROJECT.md at transition | Lower-churn for higher-level doc. | |

---

## Claude's Discretion

- Within GATE-04 audit: how far to expand if migration 10 has zero or many anti-patterns.
- ADR numbering for files not pre-assigned (ADR-0001 is fixed; subsequent numbers assigned during planning).
- Exact wording of the Anthropic enterprise outreach email — Claude drafts, Mason reviews/sends.
- Exact wording of the professor outreach for GATE-06/08 — Claude drafts, Mason reviews/sends.

## Deferred Ideas

- Full Anthropic DPA execution (LAUNCH-08, Phase 10) — not in Phase 0 scope.
- EXPLAIN ANALYZE for RLS policies (Phase 1, with 200-participant fixture).
- Real `tenants` table + multi-tenancy RLS (future migration if McKenna pursues white-labeling).
- Mux video hosting (post-launch upgrade path from YouTube unlisted).
- AI model pinning section in PROJECT.md (consider later if drift becomes recurring pain).
- GSD CI integration for verify.sh (reconsider if GSD adds a pre-plan hook).
