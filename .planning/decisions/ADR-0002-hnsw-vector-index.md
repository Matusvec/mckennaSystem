# ADR-0002: HNSW Vector Index on `document_chunks` (Replacing IVFFlat)

**Status:** Accepted
**Date:** 2026-05-17
**Deciders:** Mason Vecera (IT, McKenna Center)
**Phase:** 0 (Pre-Track-A Gates)
**Closes:** GATE-03
**Related:** D-05 (in `.planning/phases/00-pre-track-a-gates/00-CONTEXT.md`)

## Context

The Financial Guide AI (Track E / Phase 5) is grounded in the professor's 80-step
workbook and lecture transcripts via Retrieval-Augmented Generation (RAG). The
corpus is stored in the `document_chunks` table (defined in
`supabase/migrations/20260415120007_ai_layer.sql`) with 1536-dimensional
`text-embedding-3-small` embeddings.

The original migration uses an IVFFlat index:

```sql
create index idx_document_chunks_embedding
  on document_chunks using ivfflat (embedding vector_cosine_ops) with (lists = 100);
```

IVFFlat has a well-known foot-gun: it requires data to be present at index-build time
to compute its clustering. If you `CREATE INDEX` on an empty table, the index is
built with degenerate cluster centroids and returns zero results from vector queries
until rebuilt. (See pgvector GitHub issue #263.) Phase 0 → Phase 1 applies migrations
against an empty database; Phase 3 then populates `document_chunks`. With IVFFlat, the
Phase 3 plan would need a "rebuild the index" step that is easy to forget.

HNSW (Hierarchical Navigable Small World) does not have this constraint: it builds
incrementally as rows are inserted, returns correct results immediately, and offers
better recall than IVFFlat for corpora under ~1M rows. The pgvector documented
defaults are `m=16, ef_construction=64`. We expect a corpus of 400–1000 chunks (80
steps × multiple content types per step + lecture transcript chunks).

## Decision

Replace the IVFFlat index with an HNSW index in migration 7:

```sql
create index idx_document_chunks_embedding
  on document_chunks using hnsw (embedding vector_cosine_ops) with (m = 16, ef_construction = 200);
```

Parameter choices:

- **`m=16`** — pgvector default. Max edges per node in the HNSW graph. Increasing
  buys minor recall at the cost of memory and build time; 16 is the standard.
- **`ef_construction=200`** — pgvector default is 64. We choose 200 for higher recall
  on a small static corpus, where the one-time build-time cost (seconds) is
  negligible. `ef_construction` does NOT affect query time — only the `hnsw.ef_search`
  runtime knob does (defaults to 40, query-tunable in Phase 5 if needed).

Build the index at migration time (no post-population script needed). Phase 3
populates `document_chunks` after the index exists; HNSW handles incremental inserts
natively.

## Consequences

**Positive:**
- Phase 3 (Content Digitization) does not need a separate "rebuild the vector index"
  step that could be forgotten.
- Vector queries on `document_chunks` return correct results from the first row
  onward, including in dev / local environments populated by partial test data.
- Recall on the small static corpus is higher with ef_construction=200 than with
  the default 64; recall improvements are most pronounced for small-k queries
  (top-5 retrieval, which is the Phase 5 default).

**Negative:**
- Build time at migration apply is slightly higher with ef_construction=200 vs. 64.
  For a 400–1000 chunk corpus this is single-digit seconds; not a practical concern.
- HNSW uses more memory than IVFFlat (graph structure vs. cluster centroids). At our
  corpus size this is on the order of 10–50 MB, well within Supabase's standard
  resource allocation.

**Reversal cost:**
- Switching back to IVFFlat is a `DROP INDEX ... ; CREATE INDEX ... ;` migration.
  One file, one apply.
- Tuning `ef_construction` is similarly a drop-and-rebuild.

## Alternatives Considered

1. **Keep IVFFlat + add a post-population rebuild script.** Rejected because the
   extra step is forgettable; the foot-gun is the whole reason we moved.
2. **HNSW with pgvector default `ef_construction=64`.** Defensible. We chose 200 for
   the higher-recall safety margin given the corpus is small and rarely rebuilt.
3. **Voyage AI embeddings instead of OpenAI.** Out of scope for this ADR;
   REQUIREMENTS.md "Out of Scope" rejects Voyage for v1 (3x cost for marginal gain
   on a ~1K-chunk corpus).

## References

- `.planning/phases/00-pre-track-a-gates/00-CONTEXT.md` §decisions D-05
- `.planning/phases/00-pre-track-a-gates/00-RESEARCH.md` §"GATE-03: HNSW Index Replacement"
- pgvector README: https://github.com/pgvector/pgvector#hnsw
- pgvector GitHub issue #263 (empty-table IVFFlat behavior)
- Phase 3 (CONTENT-05): HNSW index built on `document_chunks.embedding` after population — superseded by this ADR; Phase 3 just inserts rows
- DATA-12 (Phase 1): pgvector version verified; HNSW parameters applied — references the migration this ADR governs
