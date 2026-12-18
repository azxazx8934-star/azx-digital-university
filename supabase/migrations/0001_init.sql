-- AZX DIGITAL UNIVERSITY — schéma de synchronisation (à appliquer quand le projet Supabase existe).
-- Principe : l'appli garde tout en local et envoie un journal d'événements. Chaque événement a un UUID
-- généré côté appareil : un même événement envoyé deux fois n'est enregistré qu'une fois.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  locale text not null default 'fr',
  theme text not null default 'system',
  timezone text not null default 'Africa/Niamey',
  created_at timestamptz not null default now()
);

create table if not exists public.activity_events (
  id uuid primary key,                       -- UUID généré par l'appareil
  user_id uuid not null references auth.users (id) on delete cascade,
  type text not null,
  ref text,
  data jsonb,
  occurred_at timestamptz not null,
  received_at timestamptz not null default now()
);
create index if not exists activity_events_user_time on public.activity_events (user_id, occurred_at desc);

-- État courant, recalculé à partir des événements (dernier état gagne pour la progression).
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id text not null,
  state text not null check (state in ('consulte', 'compris', 'valide')),
  updated_at timestamptz not null,
  primary key (user_id, lesson_id)
);

create table if not exists public.notes (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id text not null,
  body text not null,
  updated_at timestamptz not null,
  primary key (user_id, lesson_id)
);

create table if not exists public.journal_entries (
  id uuid primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  entry_date date not null,
  lesson_id text,
  understood text,
  difficult text,
  result text,
  created_at timestamptz not null
);

create table if not exists public.quiz_attempts (
  id uuid primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  quiz_id text not null,
  score int not null,
  total int not null,
  wrong text[] not null default '{}',
  attempted_at timestamptz not null
);

-- Sécurité : chaque utilisateur ne voit et ne modifie que ses propres lignes.
alter table public.profiles enable row level security;
alter table public.activity_events enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.notes enable row level security;
alter table public.journal_entries enable row level security;
alter table public.quiz_attempts enable row level security;

create policy "own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "own events" on public.activity_events for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own progress" on public.lesson_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own notes" on public.notes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own journal" on public.journal_entries for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own quiz" on public.quiz_attempts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
