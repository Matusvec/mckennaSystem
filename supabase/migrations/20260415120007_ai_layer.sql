-- Migration: 20260415120007_ai_layer
-- Purpose: Tables that power the Financial Guide chatbot — RAG corpus, conversations, audit log.
-- Source: PROJECT_PLAN.md §3 (Pillar 2) + §4 (AI throughout)

-- ================================================================
-- DOCUMENT CHUNKS — pgvector RAG corpus
-- ================================================================

-- Embedded content from: the professor's workbook, lecture transcripts,
-- workshop materials, FAQs, and any PDF/slide deck on igniteupbi.org.
-- vector(1536) matches OpenAI text-embedding-3-small. To switch to
-- text-embedding-3-large later, change to vector(3072) and re-embed.
create table document_chunks (
  id              bigint generated always as identity primary key,
  content         text not null,
  embedding       vector(1536),
  source_type     text not null,                        -- 'step' | 'lecture' | 'workshop' | 'pdf' | 'slide_deck' | 'faq' | 'page'
  source_url      text,                                  -- original URL on igniteupbi.org or upload reference
  source_title    text,
  step_id         bigint references deliverable_steps(id),
  category        text,                                  -- S/P/M/F/O/A — for filtered retrieval
  stage           program_stage,                         -- planning/launch/stabilization
  topic_tags      text[] not null default '{}',
  language        text not null default 'en',           -- en/es/sw
  metadata        jsonb not null default '{}',
  token_count     int,
  embedding_model text not null default 'text-embedding-3-small',
  created_at      timestamptz not null default now()
);

-- HNSW index for cosine similarity. Handles empty tables natively; the previous index type
-- required data at index-build time and produced a vestigial empty index that returned zero
-- results from vector queries on empty tables (pgvector GitHub issue #263).
--
-- Parameters: m=16 (pgvector default; max edges per node) + ef_construction=200 (higher
-- than the default 64 for better recall on small corpora; one-time build-time cost is
-- seconds for a ~400-1000 chunk corpus). See ADR-0002 for the full rationale.
create index idx_document_chunks_embedding
  on document_chunks using hnsw (embedding vector_cosine_ops) with (m = 16, ef_construction = 200);

create index idx_document_chunks_step on document_chunks(step_id);
create index idx_document_chunks_category on document_chunks(category);
create index idx_document_chunks_stage on document_chunks(stage);
create index idx_document_chunks_source_type on document_chunks(source_type);
create index idx_document_chunks_language on document_chunks(language);

-- ================================================================
-- CONVERSATIONS — chatbot session metadata
-- ================================================================

create table conversations (
  id                  bigint generated always as identity primary key,
  participant_id      bigint not null references participants(id) on delete cascade,
  title               text,                              -- AI-generated short title
  started_at          timestamptz not null default now(),
  ended_at            timestamptz,
  message_count       int not null default 0,
  total_input_tokens  int not null default 0,
  total_output_tokens int not null default 0,
  total_cost_cents    int not null default 0,           -- denormalized for budget alerts
  created_at          timestamptz not null default now()
);

create index idx_conversations_participant on conversations(participant_id);
create index idx_conversations_started on conversations(started_at desc);

-- ================================================================
-- CONVERSATION MESSAGES — full chat history
-- ================================================================

create table conversation_messages (
  id              bigint generated always as identity primary key,
  conversation_id bigint not null references conversations(id) on delete cascade,
  role            text not null check (role in ('user', 'assistant', 'tool', 'system')),
  content         text,                                  -- nullable for tool-only messages
  tool_name       text,                                  -- if tool message, which tool was called
  tool_input      jsonb,
  tool_output     jsonb,
  input_tokens    int,
  output_tokens   int,
  model           text,                                  -- 'claude-sonnet-4-6' / 'claude-haiku-4-5' etc
  created_at      timestamptz not null default now()
);

create index idx_messages_conversation on conversation_messages(conversation_id);
create index idx_messages_created on conversation_messages(created_at);

-- ================================================================
-- CONVERSATION SUMMARIES — 200-word rolling summaries injected into next session
-- ================================================================

create table conversation_summaries (
  id              bigint generated always as identity primary key,
  participant_id  bigint not null references participants(id) on delete cascade,
  conversation_id bigint references conversations(id) on delete set null,
  summary         text not null,                        -- 200-word AI-generated session summary
  topics_covered  text[] not null default '{}',         -- e.g. {'pricing','competitor_research'}
  steps_discussed bigint[] not null default '{}',       -- step IDs referenced in conversation
  steps_updated   bigint[] not null default '{}',       -- step IDs whose status changed
  metrics_updated jsonb not null default '{}',          -- which metrics were updated this session
  created_at      timestamptz not null default now()
);

create index idx_summaries_participant on conversation_summaries(participant_id);
create index idx_summaries_created on conversation_summaries(created_at desc);

-- ================================================================
-- STEP PROGRESS EVENTS — append-only audit log of every step status change
-- Powers the "what did Maria do this week?" feed and longitudinal narrative reconstruction.
-- ================================================================

create table step_progress_events (
  id              bigint generated always as identity primary key,
  participant_id  bigint not null references participants(id) on delete cascade,
  step_id         bigint not null references deliverable_steps(id),
  old_status      deliverable_status,
  new_status      deliverable_status,
  changed_by      uuid references auth.users(id),
  source          text not null,                        -- 'self' / 'coordinator' / 'chatbot' / 'import'
  notes           text,
  created_at      timestamptz not null default now()
);

create index idx_progress_events_participant on step_progress_events(participant_id);
create index idx_progress_events_step on step_progress_events(step_id);
create index idx_progress_events_created on step_progress_events(created_at desc);
