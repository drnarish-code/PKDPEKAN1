-- ============================================================
-- PKD Pekan App — Supabase backend schema
-- Run this in Supabase Dashboard > SQL Editor
-- ============================================================

-- 1. PROFILES (extends built-in auth.users with a role)
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  role text not null default 'app_user' check (role in ('app_user','technician','hod','admin')),
  created_at timestamptz default now()
);

-- Auto-create a profile row whenever a new user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, new.raw_user_meta_data->>'full_name', 'app_user');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. ADUAN KEROSAKAN (damage reports)
create table if not exists aduan_kerosakan (
  id uuid primary key default gen_random_uuid(),
  kategori text not null check (kategori in ('pembangunan','ict','aset')),
  telefon text not null,
  facility text not null,
  lokasi text not null,
  maklumat text not null,
  gambar_url text,
  status text not null default 'penilaian' check (status in ('penilaian','tengah','selesai')),
  hod_approval text check (hod_approval in ('approved','rejected')),
  submitted_by uuid references profiles(id) not null,
  assigned_technician uuid references profiles(id),
  created_at timestamptz default now()
);

-- 3. PENGUATKUASAAN (enforcement) — table ready for when form fields are finalized
create table if not exists penguatkuasaan (
  id uuid primary key default gen_random_uuid(),
  akta text not null check (akta in ('akta_852','akta_154','akta_281')),
  details jsonb,
  pdf_url text,
  submitted_by uuid references profiles(id) not null,
  created_at timestamptz default now()
);

-- 4. LAPORAN KENDERAAN (vehicle reporting)
create table if not exists laporan_kenderaan (
  id uuid primary key default gen_random_uuid(),
  jenis text not null check (jenis in ('log_bulanan','pembaikan_penyelenggaraan','isian_bahan_api')),
  details jsonb,
  submitted_by uuid references profiles(id) not null,
  created_at timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table profiles enable row level security;
alter table aduan_kerosakan enable row level security;
alter table penguatkuasaan enable row level security;
alter table laporan_kenderaan enable row level security;

-- Profiles: users can read their own profile; admins can read all
create policy "read own profile" on profiles
  for select using (auth.uid() = id);

create policy "admin read all profiles" on profiles
  for select using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- Aduan Kerosakan: any logged-in user can insert; users see their own,
-- technician/hod/admin see everything
create policy "insert own aduan" on aduan_kerosakan
  for insert with check (auth.uid() = submitted_by);

create policy "read own aduan" on aduan_kerosakan
  for select using (auth.uid() = submitted_by);

create policy "staff read all aduan" on aduan_kerosakan
  for select using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role in ('technician','hod','admin'))
  );

create policy "staff update aduan" on aduan_kerosakan
  for update using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role in ('technician','hod','admin'))
  );

-- Same pattern for the other two modules
create policy "insert own penguatkuasaan" on penguatkuasaan
  for insert with check (auth.uid() = submitted_by);
create policy "read own penguatkuasaan" on penguatkuasaan
  for select using (auth.uid() = submitted_by);
create policy "staff read all penguatkuasaan" on penguatkuasaan
  for select using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role in ('technician','hod','admin'))
  );

create policy "insert own kenderaan" on laporan_kenderaan
  for insert with check (auth.uid() = submitted_by);
create policy "read own kenderaan" on laporan_kenderaan
  for select using (auth.uid() = submitted_by);
create policy "staff read all kenderaan" on laporan_kenderaan
  for select using (
    exists (select 1 from profiles p where p.id = auth.uid() and p.role in ('technician','hod','admin'))
  );

-- ============================================================
-- STORAGE (run in Dashboard > Storage, or via SQL below)
-- ============================================================
insert into storage.buckets (id, name, public)
values ('aduan-gambar', 'aduan-gambar', true)
on conflict (id) do nothing;

create policy "authenticated upload aduan-gambar" on storage.objects
  for insert with check (bucket_id = 'aduan-gambar' and auth.role() = 'authenticated');

create policy "public read aduan-gambar" on storage.objects
  for select using (bucket_id = 'aduan-gambar');

-- ============================================================
-- OPTIONAL: manually promote a user to technician/hod/admin
-- ============================================================
-- update profiles set role = 'technician' where id = 'USER-UUID-HERE';
-- update profiles set role = 'hod' where id = 'USER-UUID-HERE';
-- update profiles set role = 'admin' where id = 'USER-UUID-HERE';
