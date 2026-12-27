-- Sanara Home Care dedicated backend: public care inquiries.
-- Run this in the Sanara Supabase project's SQL editor if it has not been applied.

create table if not exists public.care_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  services text[] not null default '{}',
  preferred_schedule text,
  message text,
  created_at timestamptz not null default now()
);

comment on table public.care_inquiries is
  'Public Custom Care Plan / consultation intake for Sanara Home Care.';

alter table public.care_inquiries enable row level security;

drop policy if exists "Public insert care inquiries" on public.care_inquiries;
create policy "Public insert care inquiries"
  on public.care_inquiries
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Authenticated select care inquiries" on public.care_inquiries;
create policy "Authenticated select care inquiries"
  on public.care_inquiries
  for select
  to authenticated
  using (true);

revoke all on table public.care_inquiries from public, anon, authenticated;
grant insert on table public.care_inquiries to anon, authenticated;
grant select on table public.care_inquiries to authenticated;
grant all on table public.care_inquiries to service_role;
