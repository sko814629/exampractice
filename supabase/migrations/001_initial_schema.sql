-- ============================================================================
-- RailPrep Pro / RRB Practice Set - Supabase PostgreSQL Schema
-- UUID PKs, foreign keys, constraints, indexes, updated_at triggers & RLS
-- ============================================================================

create extension if not exists "pgcrypto";

-- Shared updated_at trigger function
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  preferred_language text not null default 'bi' check (preferred_language in ('en', 'hi', 'bi')),
  target_exam_slug text,
  study_streak_days integer not null default 0 check (study_streak_days >= 0),
  last_practice_date date,
  dark_mode boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Admin Roles (never writable from client)
create table if not exists public.admin_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  role text not null check (role in ('admin', 'editor')),
  granted_by uuid references auth.users(id),
  granted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.is_admin(check_uid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_roles
    where user_id = check_uid and role in ('admin', 'editor')
  );
$$;

-- 3. Exams / Categories
create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_hi text not null default '',
  category text not null default 'Railway',
  description text not null default '',
  default_duration_min integer not null default 90 check (default_duration_min > 0),
  total_questions integer not null default 100 check (total_questions > 0),
  positive_marks numeric(6,2) not null default 1.00,
  negative_marks numeric(6,4) not null default 0.3333,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Subjects
create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_hi text not null default '',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Topics
create table if not exists public.topics (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  slug text not null unique,
  name_en text not null,
  name_hi text not null default '',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Questions
create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  legacy_id text unique,
  exam_id uuid references public.exams(id) on delete set null,
  subject_id uuid not null references public.subjects(id) on delete restrict,
  topic_id uuid references public.topics(id) on delete set null,
  difficulty text not null default 'medium' check (difficulty in ('easy', 'medium', 'hard')),
  question_en text not null default '',
  question_hi text not null default '',
  image_url text,
  source_type text not null default 'practice' check (source_type in ('practice', 'pyq', 'ai_draft', 'unverified')),
  source_verified boolean not null default false,
  source_notes text not null default '',
  pyq_year integer check (pyq_year is null or (pyq_year >= 1990 and pyq_year <= 2100)),
  pyq_shift text,
  is_published boolean not null default true,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. Options (4 options per question)
create table if not exists public.options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  option_index smallint not null check (option_index between 0 and 3),
  option_en text not null default '',
  option_hi text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (question_id, option_index)
);

-- 8. Question Answers (PRIVATE: zero public/student SELECT access)
create table if not exists public.question_answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null unique references public.questions(id) on delete cascade,
  correct_option_id uuid references public.options(id) on delete set null,
  correct_index smallint not null check (correct_index between 0 and 3),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 9. Question Explanations
create table if not exists public.question_explanations (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null unique references public.questions(id) on delete cascade,
  explanation_en text not null default '',
  explanation_hi text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 10. Question Sets / Mock Tests / PYQ Papers
create table if not exists public.question_sets (
  id uuid primary key default gen_random_uuid(),
  legacy_set_number integer unique,
  exam_id uuid references public.exams(id) on delete set null,
  set_type text not null default 'practice' check (set_type in ('practice', 'full_mock', 'pyq', 'daily_quiz')),
  title_en text not null,
  title_hi text not null default '',
  subtitle text not null default '',
  duration_minutes integer not null default 30 check (duration_minutes > 0),
  positive_marks numeric(6,2) not null default 1.00,
  negative_marks numeric(6,4) not null default 0.3333,
  pyq_year integer,
  pyq_shift text,
  paper_pdf_path text,
  source_verified boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 11. Question Set Items
create table if not exists public.question_set_items (
  id uuid primary key default gen_random_uuid(),
  question_set_id uuid not null references public.question_sets(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (question_set_id, question_id)
);

-- 12. Attempts
create table if not exists public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  guest_token_hash text,
  question_set_id uuid references public.question_sets(id) on delete set null,
  mode text not null default 'mock' check (mode in ('set', 'mock', 'practice', 'subject', 'topic', 'random', 'pyq', 'daily', 'retry_wrong', 'revision')),
  filter_meta jsonb not null default '{}'::jsonb,
  question_order jsonb not null default '[]'::jsonb,
  status text not null default 'in_progress' check (status in ('in_progress', 'submitted', 'expired')),
  started_at timestamptz not null default now(),
  expires_at timestamptz,
  submitted_at timestamptz,
  duration_seconds integer not null default 0,
  time_taken_sec integer not null default 0,
  correct_count integer not null default 0,
  wrong_count integer not null default 0,
  skipped_count integer not null default 0,
  score numeric(8,2) not null default 0,
  max_score numeric(8,2) not null default 0,
  accuracy_pct numeric(5,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 13. Student Answers
create table if not exists public.student_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.attempts(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  selected_option_index smallint check (selected_option_index is null or (selected_option_index between 0 and 3)),
  is_marked_for_review boolean not null default false,
  is_visited boolean not null default false,
  is_correct boolean,
  time_spent_sec integer not null default 0,
  answered_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (attempt_id, question_id)
);

-- 14. Bookmarks & Smart Revision Collections
create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  tag text not null default 'bookmark' check (tag in ('bookmark', 'difficult', 'favorite', 'collection')),
  collection_name text not null default 'General',
  last_revised_at timestamptz,
  revision_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, question_id, tag)
);

-- 15. Question Reports
create table if not exists public.question_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  question_id uuid not null references public.questions(id) on delete cascade,
  reason text not null,
  details text not null default '',
  status text not null default 'open' check (status in ('open', 'reviewed', 'resolved')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 16. Announcements
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  exam_id uuid references public.exams(id) on delete set null,
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  is_active boolean not null default true,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Useful Indexes
create index if not exists idx_topics_subject on public.topics(subject_id);
create index if not exists idx_questions_subject_topic on public.questions(subject_id, topic_id);
create index if not exists idx_questions_exam_pub on public.questions(exam_id, is_published);
create index if not exists idx_questions_pyq on public.questions(source_type, pyq_year) where source_type = 'pyq';
create index if not exists idx_options_question on public.options(question_id);
create index if not exists idx_set_items_set on public.question_set_items(question_set_id, display_order);
create index if not exists idx_attempts_user on public.attempts(user_id, created_at desc);
create index if not exists idx_student_answers_attempt on public.student_answers(attempt_id);
create index if not exists idx_bookmarks_user on public.bookmarks(user_id, tag);

-- Updated_at Triggers
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'profiles', 'admin_roles', 'exams', 'subjects', 'topics',
    'questions', 'options', 'question_answers', 'question_explanations',
    'question_sets', 'question_set_items', 'attempts', 'student_answers',
    'bookmarks', 'question_reports', 'announcements'
  ] loop
    execute format('drop trigger if exists trg_%I_updated_at on public.%I;', tbl, tbl);
    execute format('create trigger trg_%I_updated_at before update on public.%I for each row execute function public.set_updated_at();', tbl, tbl);
  end loop;
end $$;

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.admin_roles enable row level security;
alter table public.exams enable row level security;
alter table public.subjects enable row level security;
alter table public.topics enable row level security;
alter table public.questions enable row level security;
alter table public.options enable row level security;
alter table public.question_answers enable row level security;
alter table public.question_explanations enable row level security;
alter table public.question_sets enable row level security;
alter table public.question_set_items enable row level security;
alter table public.attempts enable row level security;
alter table public.student_answers enable row level security;
alter table public.bookmarks enable row level security;
alter table public.question_reports enable row level security;
alter table public.announcements enable row level security;

-- Public read for active catalog & published questions (NO answers!)
create policy "Public read active exams" on public.exams for select using (is_active = true or public.is_admin(auth.uid()));
create policy "Public read active subjects" on public.subjects for select using (is_active = true or public.is_admin(auth.uid()));
create policy "Public read active topics" on public.topics for select using (is_active = true or public.is_admin(auth.uid()));
create policy "Public read published questions" on public.questions for select using (is_published = true or public.is_admin(auth.uid()));
create policy "Public read options of published questions" on public.options for select using (
  exists (select 1 from public.questions q where q.id = options.question_id and (q.is_published = true or public.is_admin(auth.uid())))
);
create policy "Public read active sets" on public.question_sets for select using (is_active = true or public.is_admin(auth.uid()));
create policy "Public read set items" on public.question_set_items for select using (
  exists (select 1 from public.question_sets s where s.id = question_set_items.question_set_id and (s.is_active = true or public.is_admin(auth.uid())))
);
create policy "Public read active announcements" on public.announcements for select using (is_active = true or public.is_admin(auth.uid()));

-- Answers: STRICTLY ADMIN / SERVICE ROLE ONLY (never publicly accessible)
create policy "Admin read answers" on public.question_answers for select using (public.is_admin(auth.uid()));
create policy "Admin write answers" on public.question_answers for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

-- Explanations: Admin OR user who submitted an attempt containing the question
create policy "Read explanations after submission or admin" on public.question_explanations for select using (
  public.is_admin(auth.uid())
  or exists (
    select 1 from public.student_answers sa
    join public.attempts a on a.id = sa.attempt_id
    where sa.question_id = question_explanations.question_id
      and a.user_id = auth.uid()
      and a.status = 'submitted'
  )
);

-- Student Private Records
create policy "Users manage own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "Admin read all profiles" on public.profiles for select using (public.is_admin(auth.uid()));

create policy "Users read own attempts" on public.attempts for select using (auth.uid() = user_id or public.is_admin(auth.uid()));
create policy "Users insert own attempts" on public.attempts for insert with check (auth.uid() = user_id);
create policy "Users update own active attempts" on public.attempts for update using (auth.uid() = user_id and status = 'in_progress') with check (auth.uid() = user_id);

create policy "Users manage own student_answers" on public.student_answers for all using (
  exists (select 1 from public.attempts a where a.id = student_answers.attempt_id and (a.user_id = auth.uid() or public.is_admin(auth.uid())))
) with check (
  exists (select 1 from public.attempts a where a.id = student_answers.attempt_id and a.user_id = auth.uid() and a.status = 'in_progress')
);

create policy "Users manage own bookmarks" on public.bookmarks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users create reports" on public.question_reports for insert with check (auth.uid() = user_id or user_id is null);
create policy "Admins manage reports" on public.question_reports for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

-- Admin write policies for catalog & content
create policy "Admin manage exams" on public.exams for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "Admin manage subjects" on public.subjects for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "Admin manage topics" on public.topics for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "Admin manage questions" on public.questions for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "Admin manage options" on public.options for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "Admin manage explanations" on public.question_explanations for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "Admin manage sets" on public.question_sets for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "Admin manage set items" on public.question_set_items for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "Admin manage announcements" on public.announcements for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "Users check own admin role" on public.admin_roles for select using (auth.uid() = user_id);
