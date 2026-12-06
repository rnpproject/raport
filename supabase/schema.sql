-- ============================================================================
-- Skema Database Supabase untuk Aplikasi Raport PAUD (Next.js + Vercel)
-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

create extension if not exists pgcrypto;

create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  npsn text not null unique,
  pin_hash text not null,
  nama_sekolah text not null default '',
  state_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_schools_npsn on public.schools (npsn);

-- Trigger otomatis untuk memperbarui kolom updated_at setiap kali data berubah
create or replace function public.set_schools_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_schools_updated_at on public.schools;
create trigger trg_schools_updated_at
before update on public.schools
for each row
execute function public.set_schools_updated_at();

-- Aktifkan Row Level Security (RLS)
-- Karena tidak ada policy untuk role anon/authenticated,
-- tabel ini hanya bisa diakses lewat server-side Next.js API (SUPABASE_SERVICE_ROLE_KEY).
alter table public.schools enable row level security;

-- Pastikan role service_role memiliki izin penuh ke tabel schools
grant usage on schema public to service_role;
grant all on table public.schools to service_role;

-- Muat ulang schema cache PostgREST agar tabel langsung terbaca oleh API
notify pgrst, 'reload schema';
