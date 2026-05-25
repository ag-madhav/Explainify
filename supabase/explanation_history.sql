-- Run this in Supabase Dashboard → SQL Editor
-- (Use this file if you already ran schema.sql and only need the history table.)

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

create policy "Users can view own explanation history"
  on public.explanation_history
  for select
  using (auth.uid() = user_id);

create policy "Users can insert own explanation history"
  on public.explanation_history
  for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own explanation history"
  on public.explanation_history
  for delete
  using (auth.uid() = user_id);
