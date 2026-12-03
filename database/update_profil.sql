-- Jalankan SEKALI di Supabase (SQL Editor), SETELAH schema.sql. Aman dijalankan ulang.
-- Menambah kolom profil baru dan tempat penyimpanan foto profil.

alter table public.profiles
  add column if not exists username text,
  add column if not exists school text,
  add column if not exists grade text,
  add column if not exists avatar_url text,
  add column if not exists banner int;

-- Username tidak boleh kembar (huruf besar dan kecil dianggap sama)
create unique index if not exists profiles_username_key on public.profiles (lower(username));

-- Bucket publik untuk foto profil
insert into storage.buckets (id, name, public) values ('avatars', 'avatars', true)
on conflict (id) do nothing;

-- Semua orang boleh melihat foto, tiap pengguna hanya boleh mengubah foto di folder miliknya (nama folder = id pengguna)
drop policy if exists "foto profil dapat dibaca" on storage.objects;
drop policy if exists "unggah foto sendiri" on storage.objects;
drop policy if exists "ubah foto sendiri" on storage.objects;
create policy "foto profil dapat dibaca" on storage.objects for select using (bucket_id = 'avatars');
create policy "unggah foto sendiri" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "ubah foto sendiri" on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
