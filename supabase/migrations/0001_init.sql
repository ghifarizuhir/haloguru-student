-- haloguru-student: student-only schema. No kelas/guru/subscription tables.

create table public.materi (
  id uuid primary key default gen_random_uuid(),
  mapel text not null,
  fase text not null,
  bab text not null,
  urutan int not null default 0,
  isi text not null,
  slug text not null unique,
  created_at timestamptz not null default now(),
  unique (mapel, fase, bab)
);

create table public.bahan_ajar (
  id uuid primary key default gen_random_uuid(),
  materi_id uuid not null references public.materi(id) on delete cascade,
  judul text not null,
  urutan int not null default 0,
  isi text not null,
  mapel text not null,
  fase text not null,
  created_at timestamptz not null default now()
);

alter table public.bahan_ajar
  add constraint bahan_ajar_materi_urutan_key unique (materi_id, urutan);

-- soal JSON contains correct_answer/correct_answers — server-only read
-- (service-role). NO RLS select policy on this table; students never read it.
create table public.bank_soal (
  id uuid primary key default gen_random_uuid(),
  materi_id uuid not null references public.materi(id) on delete cascade,
  topik text not null,
  soal jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.bank_soal
  add constraint bank_soal_materi_key unique (materi_id);

create table public.asesmen_taken (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  materi_id uuid not null references public.materi(id) on delete cascade,
  skor int not null,
  max_skor int not null,
  jawaban jsonb not null default '{}'::jsonb,
  dikerjakan_at timestamptz not null default now(),
  unique (user_id, materi_id)
);

create index asesmen_taken_user_idx on public.asesmen_taken (user_id, dikerjakan_at desc);

create table public.mastery_snapshot (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  materi_id uuid not null references public.materi(id) on delete cascade,
  persen_benar numeric not null check (persen_benar >= 0 and persen_benar <= 100),
  band text not null check (band in ('kuat', 'cukup', 'perlu_didalami')),
  dibuat_at timestamptz not null default now()
);

create index mastery_snapshot_user_idx on public.mastery_snapshot (user_id, materi_id, dibuat_at desc);

create table public.coach_riwayat (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  materi_id uuid references public.materi(id) on delete set null,
  bahan_ajar_id uuid references public.bahan_ajar(id) on delete set null,
  pesan jsonb not null default '[]'::jsonb,
  token_terpakai int not null default 0,
  dibuat_at timestamptz not null default now()
);

create index coach_riwayat_user_idx on public.coach_riwayat (user_id, dibuat_at desc);

-- RLS: content readable by any authenticated user
alter table public.materi enable row level security;
alter table public.bahan_ajar enable row level security;
alter table public.bank_soal enable row level security;
alter table public.asesmen_taken enable row level security;
alter table public.mastery_snapshot enable row level security;
alter table public.coach_riwayat enable row level security;

create policy "materi readable by authed users"
  on public.materi for select to authenticated using (true);

create policy "bahan ajar readable by authed users"
  on public.bahan_ajar for select to authenticated using (true);

-- bank_soal intentionally has NO select policy — server-only (service-role bypasses RLS).
create policy "asesmen_taken owner select"
  on public.asesmen_taken for select to authenticated using (auth.uid() = user_id);

create policy "mastery owner select"
  on public.mastery_snapshot for select to authenticated using (auth.uid() = user_id);

create policy "coach owner select"
  on public.coach_riwayat for select to authenticated using (auth.uid() = user_id);

create policy "coach owner insert"
  on public.coach_riwayat for insert to authenticated with check (auth.uid() = user_id);
