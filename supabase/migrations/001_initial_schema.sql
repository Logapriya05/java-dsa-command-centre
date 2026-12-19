-- Java + DSA 54-Day Command Centre — Supabase Postgres Schema & RLS Policies
-- Run this migration in your Supabase SQL Editor or via `supabase db push`.

create table if not exists public.roadmap_metadata (
  roadmap_version text primary key,
  title text not null,
  schedule text not null,
  total_days integer not null,
  total_assignments integer not null,
  created_at timestamptz not null default now()
);

insert into public.roadmap_metadata (roadmap_version, title, schedule, total_days, total_assignments)
values (
  'v2-walmart-54d-650',
  '54-Day Java Core + DSA Command Centre',
  '19 December 2026 – 10 February 2027 (54 calendar days)',
  54,
  650
)
on conflict (roadmap_version) do nothing;

create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  theme text not null default 'light' check (theme in ('light', 'dark')),
  roadmap_version text not null default 'v2-walmart-54d-650',
  updated_at timestamptz not null default now()
);

create table if not exists public.day_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  prep_day integer not null check (prep_day >= 1 and prep_day <= 54),
  items jsonb not null default '{}'::jsonb,
  core_java_subtopic_statuses jsonb not null default '{}'::jsonb,
  study_checklist jsonb not null default '{}'::jsonb,
  concept_notes text not null default '',
  daily_notes text not null default '',
  assessment_notes text not null default '',
  reflection text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, prep_day)
);

create table if not exists public.assignment_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  assignment_id text not null,
  assignment_number integer not null,
  status text not null default 'Not started',
  approach_understood boolean not null default false,
  code_implemented boolean not null default false,
  needs_revision boolean not null default false,
  attempt_type text not null default 'none',
  mastery_score integer not null default 0,
  attempt_notes text not null default '',
  brute_force_approach text not null default '',
  optimised_approach text not null default '',
  java_code_notes text not null default '',
  time_complexity text not null default '',
  space_complexity text not null default '',
  edge_cases_reviewed boolean not null default false,
  revisit_date text not null default '',
  revision_count integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, assignment_id)
);

create table if not exists public.notes (
  user_id uuid not null references auth.users(id) on delete cascade,
  id text not null,
  title text not null,
  category text not null,
  prep_day integer,
  assignment_id text,
  content text not null,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- Enable Row Level Security on all user-owned tables
alter table public.user_preferences enable row level security;
alter table public.day_progress enable row level security;
alter table public.assignment_progress enable row level security;
alter table public.notes enable row level security;

-- User-scoped CRUD policies
create policy "Users manage own preferences"
  on public.user_preferences for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage own day progress"
  on public.day_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage own assignment progress"
  on public.assignment_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage own notes"
  on public.notes for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
