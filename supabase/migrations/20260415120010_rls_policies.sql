-- Migration: 20260415120010_rls_policies
-- Purpose: Row-level security for all data tables.
-- Roles: admin (all), coordinator (their city), consultant (assigned participants), entrepreneur (own data)
-- Source: migration_plan.md §8 (extended for entrepreneur + consultant roles)
--
-- IMPORTANT: Entrepreneurs get SELECT on participants/metrics, but writes to those
-- tables go through application logic using the service role (so we control which
-- columns can be updated). Entrepreneurs DO get write access to their own deliverables
-- (so they can mark steps complete from the dashboard) and their own mentor_requests.
--
-- PERFORMANCE NOTE: All helper calls (my_role / my_city_id / my_participant_id /
-- my_consultant_id) inside USING/WITH CHECK predicates are wrapped as
-- (select public.<fn>()) to force Postgres InitPlan caching — evaluated once per
-- query, not once per row. Correlated subqueries use = ANY (ARRAY(SELECT ...))
-- for the same reason. See ADR-0003 for rationale and Supabase RLS performance guide.

-- ================================================================
-- ENABLE RLS ON ALL DATA TABLES
-- ================================================================

alter table participants                  enable row level security;
alter table participant_deliverables      enable row level security;
alter table participant_metrics           enable row level security;
alter table follow_up_surveys             enable row level security;
alter table participant_business_types    enable row level security;
alter table participant_premises          enable row level security;
alter table participant_help_areas        enable row level security;
alter table participant_attendance        enable row level security;
alter table participant_consultants       enable row level security;
alter table consultants                   enable row level security;
alter table consultant_skills             enable row level security;
alter table consultant_industries         enable row level security;
alter table consultant_teams              enable row level security;
alter table consultant_team_members       enable row level security;
alter table conversations                 enable row level security;
alter table conversation_messages         enable row level security;
alter table conversation_summaries        enable row level security;
alter table step_progress_events          enable row level security;
alter table workshops                     enable row level security;
alter table workshop_signups              enable row level security;
alter table mentor_requests               enable row level security;
alter table user_profiles                 enable row level security;
alter table airtable_archive              enable row level security;
alter table cities                        enable row level security;
alter table program_classes               enable row level security;
alter table deliverable_steps             enable row level security;
alter table business_types                enable row level security;
alter table industries                    enable row level security;
alter table genders                       enable row level security;
alter table ethnicities                   enable row level security;
alter table age_groups                    enable row level security;
alter table skill_sets                    enable row level security;
alter table sessions                      enable row level security;
alter table partners                      enable row level security;
alter table resources                     enable row level security;
alter table document_chunks               enable row level security;

-- ================================================================
-- PARTICIPANTS
-- ================================================================

create policy participants_admin on participants
  for all to authenticated
  using (public.my_role() = 'admin')
  with check (public.my_role() = 'admin');

create policy participants_coordinator on participants
  for all to authenticated
  using (public.my_role() = 'coordinator' and city_id = public.my_city_id())
  with check (public.my_role() = 'coordinator' and city_id = public.my_city_id());

create policy participants_entrepreneur_self on participants
  for select to authenticated
  using (public.my_role() = 'entrepreneur' and id = public.my_participant_id());

-- (select public.my_role()) and (select public.my_consultant_id()) force InitPlan caching;
-- = ANY (ARRAY(SELECT ...)) evaluates the subquery once per query, not once per row.
create policy participants_consultant_assigned on participants
  for select to authenticated
  using (
    (select public.my_role()) = 'consultant'
    and id = ANY (ARRAY(
      select participant_id from participant_consultants
      where consultant_id = (select public.my_consultant_id()) and ended_at is null
    ))
  );

-- ================================================================
-- PARTICIPANT-CHILD TABLES — access follows the parent participant
-- ================================================================

-- Participant deliverables: entrepreneurs CAN write their own (log step completion from dashboard)
create policy deliverables_admin on participant_deliverables
  for all to authenticated using (public.my_role() = 'admin');

create policy deliverables_coordinator on participant_deliverables
  for all to authenticated
  using ((select public.my_role()) = 'coordinator'
         and participant_id = ANY (ARRAY(
           select id from participants where city_id = (select public.my_city_id())
         )));

create policy deliverables_entrepreneur on participant_deliverables
  for all to authenticated
  using (public.my_role() = 'entrepreneur' and participant_id = public.my_participant_id())
  with check (public.my_role() = 'entrepreneur' and participant_id = public.my_participant_id());

-- Participant metrics: entrepreneurs SELECT only (writes via service role)
create policy metrics_admin on participant_metrics
  for all to authenticated using (public.my_role() = 'admin');
create policy metrics_coordinator on participant_metrics
  for all to authenticated
  using ((select public.my_role()) = 'coordinator'
         and participant_id = ANY (ARRAY(
           select id from participants where city_id = (select public.my_city_id())
         )));
create policy metrics_entrepreneur_read on participant_metrics
  for select to authenticated
  using (public.my_role() = 'entrepreneur' and participant_id = public.my_participant_id());

create policy surveys_admin on follow_up_surveys
  for all to authenticated using (public.my_role() = 'admin');
create policy surveys_coordinator on follow_up_surveys
  for all to authenticated
  using ((select public.my_role()) = 'coordinator'
         and participant_id = ANY (ARRAY(
           select id from participants where city_id = (select public.my_city_id())
         )));
create policy surveys_entrepreneur_read on follow_up_surveys
  for select to authenticated
  using (public.my_role() = 'entrepreneur' and participant_id = public.my_participant_id());

-- Junction tables follow the same access pattern
create policy participant_business_types_access on participant_business_types
  for all to authenticated
  using (
    (select public.my_role()) = 'admin'
    or ((select public.my_role()) = 'coordinator'
        and participant_id = ANY (ARRAY(
          select id from participants where city_id = (select public.my_city_id())
        )))
    or ((select public.my_role()) = 'entrepreneur' and participant_id = (select public.my_participant_id()))
  );

create policy participant_premises_access on participant_premises
  for all to authenticated
  using (
    (select public.my_role()) = 'admin'
    or ((select public.my_role()) = 'coordinator'
        and participant_id = ANY (ARRAY(
          select id from participants where city_id = (select public.my_city_id())
        )))
    or ((select public.my_role()) = 'entrepreneur' and participant_id = (select public.my_participant_id()))
  );

create policy participant_help_areas_access on participant_help_areas
  for all to authenticated
  using (
    (select public.my_role()) = 'admin'
    or ((select public.my_role()) = 'coordinator'
        and participant_id = ANY (ARRAY(
          select id from participants where city_id = (select public.my_city_id())
        )))
    or ((select public.my_role()) = 'entrepreneur' and participant_id = (select public.my_participant_id()))
  );

create policy participant_attendance_access on participant_attendance
  for all to authenticated
  using (
    (select public.my_role()) = 'admin'
    or ((select public.my_role()) = 'coordinator'
        and participant_id = ANY (ARRAY(
          select id from participants where city_id = (select public.my_city_id())
        )))
    or ((select public.my_role()) = 'entrepreneur' and participant_id = (select public.my_participant_id()))
  );

-- ================================================================
-- CONSULTANTS
-- ================================================================

create policy consultants_read on consultants
  for select to authenticated
  using (
    public.my_role() = 'admin'
    or (public.my_role() = 'coordinator' and city_id = public.my_city_id())
    or (public.my_role() = 'consultant' and id = public.my_consultant_id())
    or (public.my_role() = 'entrepreneur' and is_active = true)
  );

create policy consultants_admin_write on consultants
  for all to authenticated
  using (public.my_role() = 'admin')
  with check (public.my_role() = 'admin');

create policy consultants_self_update on consultants
  for update to authenticated
  using (public.my_role() = 'consultant' and id = public.my_consultant_id())
  with check (public.my_role() = 'consultant' and id = public.my_consultant_id());

create policy consultant_skills_read on consultant_skills
  for select to authenticated using (true);
create policy consultant_skills_write on consultant_skills
  for all to authenticated
  using (public.my_role() = 'admin') with check (public.my_role() = 'admin');

create policy consultant_industries_read on consultant_industries
  for select to authenticated using (true);
create policy consultant_industries_write on consultant_industries
  for all to authenticated
  using (public.my_role() = 'admin') with check (public.my_role() = 'admin');

create policy consultant_teams_read on consultant_teams
  for select to authenticated using (true);
create policy consultant_teams_write on consultant_teams
  for all to authenticated
  using (public.my_role() = 'admin') with check (public.my_role() = 'admin');

create policy consultant_team_members_read on consultant_team_members
  for select to authenticated using (true);
create policy consultant_team_members_write on consultant_team_members
  for all to authenticated
  using (public.my_role() = 'admin') with check (public.my_role() = 'admin');

-- Participant-consultant assignments
create policy participant_consultants_access on participant_consultants
  for all to authenticated
  using (
    (select public.my_role()) = 'admin'
    or ((select public.my_role()) = 'coordinator'
        and participant_id = ANY (ARRAY(
          select id from participants where city_id = (select public.my_city_id())
        )))
    or ((select public.my_role()) = 'consultant' and consultant_id = (select public.my_consultant_id()))
    or ((select public.my_role()) = 'entrepreneur' and participant_id = (select public.my_participant_id()))
  );

-- ================================================================
-- CHATBOT — conversations + messages + summaries + progress events
-- ================================================================

create policy conversations_access on conversations
  for all to authenticated
  using (
    (select public.my_role()) = 'admin'
    or ((select public.my_role()) = 'coordinator'
        and participant_id = ANY (ARRAY(
          select id from participants where city_id = (select public.my_city_id())
        )))
    or ((select public.my_role()) = 'entrepreneur' and participant_id = (select public.my_participant_id()))
  )
  with check (
    (select public.my_role()) = 'admin'
    or ((select public.my_role()) = 'coordinator'
        and participant_id = ANY (ARRAY(
          select id from participants where city_id = (select public.my_city_id())
        )))
    or ((select public.my_role()) = 'entrepreneur' and participant_id = (select public.my_participant_id()))
  );

-- NESTED: both outer and inner subqueries wrapped with ARRAY (ADR-0003 §special case)
create policy conversation_messages_access on conversation_messages
  for all to authenticated
  using (
    conversation_id = ANY (ARRAY(
      select id from conversations
      where (select public.my_role()) = 'admin'
         or ((select public.my_role()) = 'coordinator'
             and participant_id = ANY (ARRAY(
               select id from participants where city_id = (select public.my_city_id())
             )))
         or ((select public.my_role()) = 'entrepreneur'
             and participant_id = (select public.my_participant_id()))
    ))
  );

create policy conversation_summaries_access on conversation_summaries
  for all to authenticated
  using (
    (select public.my_role()) = 'admin'
    or ((select public.my_role()) = 'coordinator'
        and participant_id = ANY (ARRAY(
          select id from participants where city_id = (select public.my_city_id())
        )))
    or ((select public.my_role()) = 'entrepreneur' and participant_id = (select public.my_participant_id()))
  );

create policy step_progress_events_access on step_progress_events
  for all to authenticated
  using (
    (select public.my_role()) = 'admin'
    or ((select public.my_role()) = 'coordinator'
        and participant_id = ANY (ARRAY(
          select id from participants where city_id = (select public.my_city_id())
        )))
    or ((select public.my_role()) = 'entrepreneur' and participant_id = (select public.my_participant_id()))
  );

-- ================================================================
-- WORKSHOPS — public read for scheduled, admin/coordinator write
-- ================================================================

create policy workshops_public_read on workshops
  for select to anon, authenticated
  using (status in ('scheduled', 'completed'));

create policy workshops_staff_write on workshops
  for all to authenticated
  using (public.my_role() in ('admin', 'coordinator'))
  with check (public.my_role() in ('admin', 'coordinator'));

create policy workshop_signups_access on workshop_signups
  for select to authenticated
  using (
    public.my_role() in ('admin', 'coordinator')
    or (public.my_role() = 'entrepreneur' and participant_id = public.my_participant_id())
  );

-- Anonymous users can INSERT workshop signups (public registration funnel)
create policy workshop_signups_public_insert on workshop_signups
  for insert to anon, authenticated
  with check (true);

-- Staff can update / delete signups
create policy workshop_signups_staff_modify on workshop_signups
  for update to authenticated
  using (public.my_role() in ('admin', 'coordinator'))
  with check (public.my_role() in ('admin', 'coordinator'));

create policy workshop_signups_staff_delete on workshop_signups
  for delete to authenticated
  using (public.my_role() in ('admin', 'coordinator'));

-- ================================================================
-- MENTOR REQUESTS
-- ================================================================

create policy mentor_requests_access on mentor_requests
  for all to authenticated
  using (
    (select public.my_role()) = 'admin'
    or ((select public.my_role()) = 'coordinator'
        and participant_id = ANY (ARRAY(
          select id from participants where city_id = (select public.my_city_id())
        )))
    or ((select public.my_role()) = 'consultant' and assigned_consultant_id = (select public.my_consultant_id()))
    or ((select public.my_role()) = 'entrepreneur' and participant_id = (select public.my_participant_id()))
  )
  with check (
    (select public.my_role()) = 'admin'
    or ((select public.my_role()) = 'coordinator'
        and participant_id = ANY (ARRAY(
          select id from participants where city_id = (select public.my_city_id())
        )))
    or ((select public.my_role()) = 'entrepreneur' and participant_id = (select public.my_participant_id()))
  );

-- ================================================================
-- USER PROFILES
-- ================================================================

create policy user_profiles_self on user_profiles
  for all to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

create policy user_profiles_admin on user_profiles
  for all to authenticated
  using (public.my_role() = 'admin')
  with check (public.my_role() = 'admin');

create policy user_profiles_coordinator_read on user_profiles
  for select to authenticated
  using (public.my_role() = 'coordinator' and city_id = public.my_city_id());

-- ================================================================
-- LOOKUP TABLES — read for everyone (anon + authenticated), write admin only
-- Public read is needed so the marketing site can render curriculum + workshops
-- without forcing login.
-- ================================================================

do $$
declare
  t text;
begin
  for t in
    select unnest(array[
      'cities','program_classes','deliverable_steps','business_types','industries',
      'genders','ethnicities','age_groups','skill_sets','sessions','partners','resources'
    ])
  loop
    execute format(
      'create policy %I on %I for select to anon, authenticated using (true)',
      t || '_pub_read', t
    );
    execute format(
      'create policy %I on %I for all to authenticated using (public.my_role() = ''admin'') with check (public.my_role() = ''admin'')',
      t || '_admin_write', t
    );
  end loop;
end$$;

-- ================================================================
-- DOCUMENT CHUNKS — read for authenticated (chatbot needs it), write admin
-- ================================================================

create policy document_chunks_read on document_chunks
  for select to authenticated using (true);

create policy document_chunks_write on document_chunks
  for all to authenticated
  using (public.my_role() = 'admin')
  with check (public.my_role() = 'admin');

-- ================================================================
-- AIRTABLE ARCHIVE — admin only (PII rollback safety net)
-- ================================================================

create policy archive_admin_only on airtable_archive
  for all to authenticated
  using (public.my_role() = 'admin')
  with check (public.my_role() = 'admin');
