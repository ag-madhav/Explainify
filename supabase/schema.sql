-- Run this in Supabase Dashboard → SQL Editor
-- Starter schema: user profiles linked to auth.users

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Users can read their own profile
create policy "Users can view own profile"
  on public.profiles
  for select
  using (auth.uid() = id);

-- Users can update their own profile
create policy "Users can update own profile"
  on public.profiles
  for update
  using (auth.uid() = id);

-- Users can insert their own profile on sign-up
create policy "Users can insert own profile"
  on public.profiles
  for insert
  with check (auth.uid() = id);

-- Auto-create a profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Explanation history (one row per generated explanation)
-- ---------------------------------------------------------------------------

create table if not exists public.explanation_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  question text not null,
  response text not null,
  mode text not null check (
    mode in (
      'explain-like-im-15',
      'beginner',
      'technical',
      'bullet-summary'
    )
  ),
  created_at timestamptz not null default now()
);

comment on table public.explanation_history is 'Saved AI explanations per user';
comment on column public.explanation_history.question is 'User input / question sent to the AI';
comment on column public.explanation_history.response is 'AI-generated explanation';
comment on column public.explanation_history.mode is 'Explanation mode used for this response';

create index if not exists explanation_history_user_id_idx
  on public.explanation_history (user_id);

create index if not exists explanation_history_user_created_idx
  on public.explanation_history (user_id, created_at desc);

alter table public.explanation_history enable row level security;

-- Logged-in users can read only their own history
create policy "Users can view own explanation history"
  on public.explanation_history
  for select
  using (auth.uid() = user_id);

-- Logged-in users can save history only for themselves
create policy "Users can insert own explanation history"
  on public.explanation_history
  for insert
  with check (auth.uid() = user_id);

-- Optional: allow users to delete their own history entries
create policy "Users can delete own explanation history"
  on public.explanation_history
  for delete
  using (auth.uid() = user_id);
