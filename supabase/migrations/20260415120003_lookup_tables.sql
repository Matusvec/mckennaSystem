-- Migration: 20260415120003_lookup_tables
-- Purpose: Reference data tables that other tables FK into.
-- Source: migration_plan.md §3 + PROJECT_PLAN.md (industries added for mentor matching)

-- ================================================================
-- GEOGRAPHY
-- ================================================================

-- 73 cities globally (US + South Africa, Uganda, India, Ecuador,
-- Brazil, Haiti, Canada, Puerto Rico, Antigua)
create table cities (
  id          bigint generated always as identity primary key,
  name        text not null unique,
  state       text,
  country     text not null default 'US',
  -- white-label reservation per ADR-0001 (no FK; literal 1 is the reserved default tenant)
  tenant_id   bigint not null default 1,
  created_at  timestamptz not null default now()
);

-- Program cohorts (normalizes "Feb 2024" vs "February 2026")
create table program_classes (
  id          bigint generated always as identity primary key,
  label       text not null unique,
  start_date  date,
  city_id     bigint references cities(id),
  -- white-label reservation per ADR-0001
  tenant_id   bigint not null default 1,
  created_at  timestamptz not null default now()
);

create index idx_program_classes_city on program_classes(city_id);

-- ================================================================
-- THE 80 STEPS CURRICULUM (one row per step, not 80 columns)
-- Seeded from supabase/seed.sql using eightySteps.md
-- ================================================================

create table deliverable_steps (
  id          bigint generated always as identity primary key,
  step_number int not null unique,                  -- 1..80
  code        text not null unique,                 -- 'D001'..'D080'
  title       text not null,                        -- full step description
  category    text not null,                        -- S/P/M/F/O/A/M&O
  stage       program_stage not null,               -- planning/launch/stabilization
  page_ref    int,                                  -- page number in the workbook PDF
  sort_order  int not null default 0,
  -- white-label reservation per ADR-0001
  tenant_id   bigint not null default 1,
  created_at  timestamptz not null default now()
);

create index idx_deliverable_steps_category on deliverable_steps(category);
create index idx_deliverable_steps_stage on deliverable_steps(stage);

-- ================================================================
-- BUSINESS / DEMOGRAPHIC LOOKUPS
-- ================================================================

-- Business types (parsed from the comma-separated singleSelect in Airtable)
create table business_types (
  id    bigint generated always as identity primary key,
  name  text not null unique
);

-- Industries for consultant matching.
-- Endeavor Insight finding: same-industry mentors outperform generic mentors 2-3x.
create table industries (
  id    bigint generated always as identity primary key,
  name  text not null unique
);

-- Demographics (deduplicated from the messy Airtable enums)
create table genders (
  id    bigint generated always as identity primary key,
  label text not null unique
);

create table ethnicities (
  id    bigint generated always as identity primary key,
  label text not null unique
);

create table age_groups (
  id       bigint generated always as identity primary key,
  label    text not null unique,
  min_age  int,
  max_age  int
);

-- Skill sets for consultants
create table skill_sets (
  id    bigint generated always as identity primary key,
  name  text not null unique
);
