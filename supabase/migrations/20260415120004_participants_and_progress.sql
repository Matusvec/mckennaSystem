-- Migration: 20260415120004_participants_and_progress
-- Purpose: Single source of truth for entrepreneurs (participants) + their journey through the 80 Steps.
-- Replaces: Airtable Delegates (1,515) + Deliverables (2,066) + Drop Outs (116) + Baltimore (454)
-- Source: migration_plan.md §3

-- ================================================================
-- PARTICIPANTS — single source of truth for every entrepreneur
-- Merges: Delegates, Drop Outs, Baltimore, Deliverables person data
-- ================================================================

create table participants (
  id                  bigint generated always as identity primary key,

  -- Identity
  first_name          text not null,
  last_name           text not null,
  email               citext,
  phone               text,
  address_line1       text,
  address_line2       text,
  zip_code            text,

  -- FKs to lookups
  city_id             bigint references cities(id),
  age_group_id        bigint references age_groups(id),
  gender_id           bigint references genders(id),
  ethnicity_id        bigint references ethnicities(id),
  program_class_id    bigint references program_classes(id),

  -- Program status
  status              participant_status not null default 'active',
  dropped_out_at      timestamptz,
  drop_out_reason     text,

  -- Business info
  business_name       text,
  business_idea       text,
  business_stage      business_stage,
  products_services   text,
  venture_start       date,
  has_registration    boolean default false,
  has_ein             boolean default false,
  has_bank_account    boolean default false,
  has_partners        boolean default false,
  partner_names       text,
  is_full_time        boolean,
  has_side_work       boolean default false,
  side_work_type      text,

  -- Web/social presence
  has_social_media    boolean default false,
  social_media_url    text,
  has_website         boolean default false,
  website_url         text,
  has_bookkeeping     boolean default false,
  certified_wmbe      boolean default false,

  -- Scholarship & program participation
  scholarship_needed  boolean default false,
  scholarship_awarded boolean default false,
  participated_sbeap  boolean default false,

  -- Mentor / qualitative notes
  assigned_mentor     text,                           -- legacy free-text; mentor_requests is the new flow
  three_year_ambition text,
  strengths           text,
  notes               text,
  equipment_owned     text,

  -- Auth link (filled when an entrepreneur claims their account)
  auth_user_id        uuid references auth.users(id) on delete set null,

  -- white-label reservation per ADR-0001 (no FK; literal 1 is the reserved default tenant)
  tenant_id           bigint not null default 1,

  -- Airtable provenance for migration audit trail
  airtable_delegate_id    text,
  airtable_deliverable_id text,
  airtable_source_table   text,

  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index idx_participants_email on participants(email);
create index idx_participants_city on participants(city_id);
create index idx_participants_program_class on participants(program_class_id);
create index idx_participants_status on participants(status);
create index idx_participants_city_status on participants(city_id, status);
create index idx_participants_auth_user on participants(auth_user_id);

create unique index idx_participants_airtable_delegate
  on participants(airtable_delegate_id) where airtable_delegate_id is not null;

-- Covering index for RLS subquery performance
create index idx_participants_city_id_covering
  on participants(city_id) include (id);

create trigger trg_participants_updated_at
  before update on participants
  for each row execute function public.update_updated_at();

-- ================================================================
-- PARTICIPANT DELIVERABLES — 80 steps as rows, not columns
-- ================================================================

create table participant_deliverables (
  id              bigint generated always as identity primary key,
  participant_id  bigint not null references participants(id) on delete cascade,
  step_id         bigint not null references deliverable_steps(id) on delete cascade,
  status          deliverable_status,                   -- before/during/after; null = not started
  completed_at    timestamptz,
  notes           text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  unique (participant_id, step_id)
);

create index idx_part_deliv_participant on participant_deliverables(participant_id);
create index idx_part_deliv_step on participant_deliverables(step_id);
create index idx_part_deliv_status on participant_deliverables(status);

create trigger trg_part_deliv_updated_at
  before update on participant_deliverables
  for each row execute function public.update_updated_at();

-- ================================================================
-- PARTICIPANT METRICS — time-series business metrics as rows
-- ================================================================

create table participant_metrics (
  id              bigint generated always as identity primary key,
  participant_id  bigint not null references participants(id) on delete cascade,
  period          metric_period not null,               -- entry/6mo/y1/y2/y3
  monthly_sales   numeric(12,2),
  monthly_profit  numeric(12,2),
  employee_count  int,
  recorded_at     timestamptz,
  recorded_by     uuid references auth.users(id),       -- coordinator who entered the data
  source          text,                                  -- 'self_report' / 'coordinator_call' / 'chatbot' / 'sms' / 'airtable_import'
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  unique (participant_id, period)
);

create index idx_part_metrics_participant on participant_metrics(participant_id);

create trigger trg_part_metrics_updated_at
  before update on participant_metrics
  for each row execute function public.update_updated_at();

-- ================================================================
-- FOLLOW-UP SURVEYS — 6mo / y1 / y2 / y3 check-ins
-- ================================================================

create table follow_up_surveys (
  id              bigint generated always as identity primary key,
  participant_id  bigint not null references participants(id) on delete cascade,
  period          metric_period not null,               -- 6mo, y1, y2, y3
  email_sent      boolean not null default false,
  email_sent_at   timestamptz,
  form_submitted  boolean not null default false,
  submitted_at    timestamptz,
  business_change text,                                  -- 'doing_another' / 'changed_idea' / 'continuing_original'
  responses       jsonb not null default '{}',
  airtable_record_id text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  unique (participant_id, period)
);

create index idx_follow_up_participant on follow_up_surveys(participant_id);

create trigger trg_follow_up_updated_at
  before update on follow_up_surveys
  for each row execute function public.update_updated_at();

-- ================================================================
-- JUNCTION TABLES (many-to-many)
-- ================================================================

create table participant_business_types (
  participant_id    bigint not null references participants(id) on delete cascade,
  business_type_id  bigint not null references business_types(id) on delete cascade,
  primary key (participant_id, business_type_id)
);

create table participant_premises (
  participant_id  bigint not null references participants(id) on delete cascade,
  premises        premises_type not null,
  primary key (participant_id, premises)
);

create table participant_help_areas (
  participant_id   bigint not null references participants(id) on delete cascade,
  area             help_area not null,
  assessment_point text default 'beginning',             -- beginning, end_bootcamp, 11_months
  notes            text,
  primary key (participant_id, area, assessment_point)
);

-- Bootcamp / workshop attendance tracking.
-- Replaces "Attended X" booleans scattered across Delegates.
create table sessions (
  id         bigint generated always as identity primary key,
  name       text not null unique,
  sort_order int not null default 0
);

create table participant_attendance (
  participant_id bigint not null references participants(id) on delete cascade,
  session_id     bigint not null references sessions(id) on delete cascade,
  attended       boolean not null default false,
  primary key (participant_id, session_id)
);
