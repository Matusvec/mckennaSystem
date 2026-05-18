/**
 * @file lib/supabase/types.ts
 *
 * TypeScript Database type skeleton for the UPBI Ignite Supabase schema.
 *
 * TODO: replace with generated types from `supabase gen types typescript`
 *   Run: pnpm db:types
 *
 * Column names are sourced directly from the SQL migration files in
 * supabase/migrations/. Only the most important columns are listed here;
 * use `Insert` / `Update` with `Partial<Row>` where you need flexibility
 * until generated types are in place.
 */

// ---------------------------------------------------------------------------
// Shared primitives
// ---------------------------------------------------------------------------

/** ISO 8601 timestamp string returned by Supabase */
type Timestamp = string

/** bigint comes back from Supabase as number in JS */
type BigIntId = number

// ---------------------------------------------------------------------------
// Enum mirrors (from 20260415120002_enums.sql)
// ---------------------------------------------------------------------------

export type ParticipantStatus = 'active' | 'graduated' | 'dropped_out' | 'inactive'
export type BusinessStage = 'idea' | 'startup' | 'early_growth' | 'growth' | 'mature'
export type ProgramStage = 'planning' | 'launch' | 'stabilization'
export type DeliverableStatus = 'before' | 'during' | 'after'
export type MetricPeriod = 'entry' | '6mo' | 'y1' | 'y2' | 'y3'
export type UserRole = 'admin' | 'coordinator' | 'consultant' | 'entrepreneur'
export type ConsultantTier = 'undergrad' | 'grad' | 'professional'
export type HelpArea =
  | 'marketing'
  | 'finance'
  | 'legal'
  | 'operations'
  | 'technology'
  | 'sales'
  | 'other'

// ---------------------------------------------------------------------------
// Table shapes
// ---------------------------------------------------------------------------

/** participants — single source of truth for every entrepreneur */
export interface ParticipantRow {
  id: BigIntId
  first_name: string
  last_name: string
  email: string | null
  phone: string | null
  address_line1: string | null
  address_line2: string | null
  zip_code: string | null
  city_id: BigIntId | null
  age_group_id: BigIntId | null
  gender_id: BigIntId | null
  ethnicity_id: BigIntId | null
  program_class_id: BigIntId | null
  status: ParticipantStatus
  dropped_out_at: Timestamp | null
  drop_out_reason: string | null
  business_name: string | null
  business_idea: string | null
  business_stage: BusinessStage | null
  has_registration: boolean
  has_ein: boolean
  has_bank_account: boolean
  auth_user_id: string | null
  tenant_id: BigIntId
  notes: string | null
  airtable_delegate_id: string | null
  airtable_deliverable_id: string | null
  created_at: Timestamp
  updated_at: Timestamp
}

export type ParticipantInsert = Omit<ParticipantRow, 'id' | 'created_at' | 'updated_at'>
export type ParticipantUpdate = Partial<ParticipantInsert>

// ---------------------------------------------------------------------------

/** program_classes — cohorts (normalizes "Feb 2024" labels) */
export interface ProgramClassRow {
  id: BigIntId
  label: string
  start_date: string | null
  city_id: BigIntId | null
  tenant_id: BigIntId
  created_at: Timestamp
}

export type ProgramClassInsert = Omit<ProgramClassRow, 'id' | 'created_at'>
export type ProgramClassUpdate = Partial<ProgramClassInsert>

// ---------------------------------------------------------------------------

/** deliverable_steps — the 80 Steps curriculum (one row per step) */
export interface DeliverableStepRow {
  id: BigIntId
  step_number: number
  code: string
  title: string
  category: string
  stage: ProgramStage
  page_ref: number | null
  sort_order: number
  tenant_id: BigIntId
  created_at: Timestamp
}

export type DeliverableStepInsert = Omit<DeliverableStepRow, 'id' | 'created_at'>
export type DeliverableStepUpdate = Partial<DeliverableStepInsert>

// ---------------------------------------------------------------------------

/** participant_deliverables — a participant's progress on each of the 80 steps */
export interface ParticipantProgressRow {
  id: BigIntId
  participant_id: BigIntId
  step_id: BigIntId
  status: DeliverableStatus | null
  completed_at: Timestamp | null
  notes: string | null
  created_at: Timestamp
  updated_at: Timestamp
}

export type ParticipantProgressInsert = Omit<ParticipantProgressRow, 'id' | 'created_at' | 'updated_at'>
export type ParticipantProgressUpdate = Partial<ParticipantProgressInsert>

// ---------------------------------------------------------------------------

/** cities — 73 cities globally */
export interface CityRow {
  id: BigIntId
  name: string
  state: string | null
  country: string
  tenant_id: BigIntId
  created_at: Timestamp
}

export type CityInsert = Omit<CityRow, 'id' | 'created_at'>
export type CityUpdate = Partial<CityInsert>

// ---------------------------------------------------------------------------

/** consultants — individual mentors (not comma-separated team strings) */
export interface ConsultantRow {
  id: BigIntId
  first_name: string
  last_name: string
  email: string | null
  phone: string | null
  tier: ConsultantTier | null
  availability: string | null
  bio: string | null
  city_id: BigIntId | null
  auth_user_id: string | null
  is_active: boolean
  created_at: Timestamp
  updated_at: Timestamp
}

export type ConsultantInsert = Omit<ConsultantRow, 'id' | 'created_at' | 'updated_at'>
export type ConsultantUpdate = Partial<ConsultantInsert>

// ---------------------------------------------------------------------------

/** document_chunks — pgvector RAG corpus */
export interface DocumentChunkRow {
  id: BigIntId
  content: string
  embedding: number[] | null
  source_type: string
  source_url: string | null
  source_title: string | null
  step_id: BigIntId | null
  category: string | null
  stage: ProgramStage | null
  topic_tags: string[]
  language: string
  metadata: Record<string, unknown>
  token_count: number | null
  embedding_model: string
  created_at: Timestamp
}

export type DocumentChunkInsert = Omit<DocumentChunkRow, 'id' | 'created_at'>
export type DocumentChunkUpdate = Partial<DocumentChunkInsert>

// ---------------------------------------------------------------------------

/** conversation_summaries — 200-word rolling summaries per participant session */
export interface ConversationSummaryRow {
  id: BigIntId
  participant_id: BigIntId
  conversation_id: BigIntId | null
  summary: string
  topics_covered: string[]
  steps_discussed: number[]
  steps_updated: number[]
  metrics_updated: Record<string, unknown>
  created_at: Timestamp
}

export type ConversationSummaryInsert = Omit<ConversationSummaryRow, 'id' | 'created_at'>
export type ConversationSummaryUpdate = Partial<ConversationSummaryInsert>

// ---------------------------------------------------------------------------

/** step_progress_events — append-only audit log of every step status change */
export interface StepProgressEventRow {
  id: BigIntId
  participant_id: BigIntId
  step_id: BigIntId
  old_status: DeliverableStatus | null
  new_status: DeliverableStatus | null
  changed_by: string | null
  source: string
  notes: string | null
  created_at: Timestamp
}

export type StepProgressEventInsert = Omit<StepProgressEventRow, 'id' | 'created_at'>
export type StepProgressEventUpdate = never // append-only

// ---------------------------------------------------------------------------

/** workshop_signups — public registration funnel */
export interface WorkshopSignupRow {
  id: BigIntId
  workshop_id: BigIntId
  participant_id: BigIntId | null
  first_name: string
  last_name: string
  email: string
  phone: string | null
  business_name: string | null
  business_idea: string | null
  source: string | null
  attended: boolean | null
  created_at: Timestamp
}

export type WorkshopSignupInsert = Omit<WorkshopSignupRow, 'id' | 'created_at'>
export type WorkshopSignupUpdate = Partial<WorkshopSignupInsert>

// ---------------------------------------------------------------------------

/** mentor_requests — demand-driven consulting flow */
export interface MentorRequestRow {
  id: BigIntId
  participant_id: BigIntId
  topic: HelpArea
  description: string
  urgency: 'low' | 'normal' | 'high' | 'crisis'
  status: 'open' | 'triaged' | 'assigned' | 'in_progress' | 'resolved' | 'closed'
  assigned_consultant_id: BigIntId | null
  assigned_at: Timestamp | null
  resolved_at: Timestamp | null
  resolution_notes: string | null
  created_by: string | null
  created_at: Timestamp
  updated_at: Timestamp
}

export type MentorRequestInsert = Omit<MentorRequestRow, 'id' | 'created_at' | 'updated_at'>
export type MentorRequestUpdate = Partial<MentorRequestInsert>

// ---------------------------------------------------------------------------

/** user_profiles — extends auth.users with role/city scoping */
export interface UserProfileRow {
  id: string
  email: string
  full_name: string | null
  role: UserRole
  city_id: BigIntId | null
  participant_id: BigIntId | null
  consultant_id: BigIntId | null
  created_at: Timestamp
  updated_at: Timestamp
}

export type UserProfileInsert = Omit<UserProfileRow, 'created_at' | 'updated_at'>
export type UserProfileUpdate = Partial<UserProfileInsert>

// ---------------------------------------------------------------------------
// Database shape — used to type the Supabase clients
// ---------------------------------------------------------------------------

/**
 * Database type skeleton used to type createClient / createServerClient.
 * TODO: Replace with the output of `pnpm db:types` once a Supabase project
 * is linked (`supabase login && supabase link`).
 */
export interface Database {
  public: {
    Tables: {
      participants: {
        Row: ParticipantRow
        Insert: ParticipantInsert
        Update: ParticipantUpdate
      }
      program_classes: {
        Row: ProgramClassRow
        Insert: ProgramClassInsert
        Update: ProgramClassUpdate
      }
      deliverable_steps: {
        Row: DeliverableStepRow
        Insert: DeliverableStepInsert
        Update: DeliverableStepUpdate
      }
      participant_deliverables: {
        Row: ParticipantProgressRow
        Insert: ParticipantProgressInsert
        Update: ParticipantProgressUpdate
      }
      cities: {
        Row: CityRow
        Insert: CityInsert
        Update: CityUpdate
      }
      consultants: {
        Row: ConsultantRow
        Insert: ConsultantInsert
        Update: ConsultantUpdate
      }
      document_chunks: {
        Row: DocumentChunkRow
        Insert: DocumentChunkInsert
        Update: DocumentChunkUpdate
      }
      conversation_summaries: {
        Row: ConversationSummaryRow
        Insert: ConversationSummaryInsert
        Update: ConversationSummaryUpdate
      }
      step_progress_events: {
        Row: StepProgressEventRow
        Insert: StepProgressEventInsert
        Update: StepProgressEventUpdate
      }
      workshop_signups: {
        Row: WorkshopSignupRow
        Insert: WorkshopSignupInsert
        Update: WorkshopSignupUpdate
      }
      mentor_requests: {
        Row: MentorRequestRow
        Insert: MentorRequestInsert
        Update: MentorRequestUpdate
      }
      user_profiles: {
        Row: UserProfileRow
        Insert: UserProfileInsert
        Update: UserProfileUpdate
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: {
      participant_status: ParticipantStatus
      business_stage: BusinessStage
      program_stage: ProgramStage
      deliverable_status: DeliverableStatus
      metric_period: MetricPeriod
      user_role: UserRole
      consultant_tier: ConsultantTier
      help_area: HelpArea
    }
  }
}
