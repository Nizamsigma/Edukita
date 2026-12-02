-- Skema database EduKita (Supabase). Jalankan sekali di menu SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  bio text,
  avatar text,
  color text,
  title text,
  xp int not null default 0,
  best int not null default 0,
  n int not null default 0,
  updated_at timestamptz default now()
);

-- Row Level Security: wajib aktif supaya publishable key aman dipakai di browser
alter table public.profiles enable row level security;

create policy "baca semua" on public.profiles for select using (true);
create policy "tambah milik sendiri" on public.profiles for insert with check (auth.uid() = id);
create policy "ubah milik sendiri" on public.profiles for update using (auth.uid() = id);

-- Contoh mengatur level lewat admin (level 25 = 24 * (30 + 3 * 25) XP):
-- update public.profiles set xp = (25 - 1) * (30 + 3 * 25) where name = 'Nama Pelajar';
