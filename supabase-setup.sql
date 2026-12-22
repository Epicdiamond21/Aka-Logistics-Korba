-- AKA Logistics, Korba: secure records table
create table if not exists public.aka_records (
  id uuid primary key default gen_random_uuid(),
  section text not null check (section in ('AMM Reports','Source Data','Daily Work','Follow-up','Notices','Backlog','Billing')),
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.aka_records enable row level security;

drop policy if exists "Authenticated users can read AKA records" on public.aka_records;
drop policy if exists "Authenticated users can add AKA records" on public.aka_records;
drop policy if exists "Authenticated users can update AKA records" on public.aka_records;
drop policy if exists "Authenticated users can delete AKA records" on public.aka_records;

create policy "Authenticated users can read AKA records"
on public.aka_records for select to authenticated using (true);

create policy "Authenticated users can add AKA records"
on public.aka_records for insert to authenticated with check (true);

create policy "Authenticated users can update AKA records"
on public.aka_records for update to authenticated using (true) with check (true);

create policy "Authenticated users can delete AKA records"
on public.aka_records for delete to authenticated using (true);

grant select, insert, update, delete on public.aka_records to authenticated;
