-- AEIS 2027: registration categories update
-- Run once in the Supabase SQL editor (or with `supabase db push`) BEFORE deploying
-- the new /register page. It only adds/relaxes things: no rows are deleted.

begin;

-- 1. New columns
alter table public.aeis_registrations
  add column if not exists status text,
  add column if not exists details jsonb not null default '{}'::jsonb;

-- Registrations made before this change keep their data and are marked "legacy"
-- so they don't count towards the 20-school hackathon limit or block re-registration.
update public.aeis_registrations set status = 'legacy' where status is null;

alter table public.aeis_registrations
  alter column status set default 'pending',
  alter column status set not null;

-- 2. Email is optional now (students may use a parent's/teacher's phone only),
--    and role is derived from the category.
alter table public.aeis_registrations alter column email drop not null;
alter table public.aeis_registrations alter column role drop not null;

-- 3. Drop old CHECK constraints on registration_type / role (they listed the
--    old categories) and any UNIQUE constraint involving email (a parent or
--    teacher may register several students with the same contact).
do $$
declare
  c record;
begin
  for c in
    select con.conname
    from pg_constraint con
    where con.conrelid = 'public.aeis_registrations'::regclass
      and (
        (con.contype = 'c' and (
           pg_get_constraintdef(con.oid) ilike '%registration_type%'
           or pg_get_constraintdef(con.oid) ilike '%role%'))
        or
        (con.contype = 'u' and pg_get_constraintdef(con.oid) ilike '%email%')
      )
  loop
    execute format('alter table public.aeis_registrations drop constraint %I', c.conname);
  end loop;
end $$;

-- Unique indexes on email created outside a constraint
do $$
declare
  i record;
begin
  for i in
    select indexname
    from pg_indexes
    where schemaname = 'public'
      and tablename = 'aeis_registrations'
      and indexdef ilike '%unique%'
      and indexdef ilike '%email%'
  loop
    execute format('drop index if exists public.%I', i.indexname);
  end loop;
end $$;

-- 4. Status values
alter table public.aeis_registrations
  drop constraint if exists aeis_registrations_status_check;
alter table public.aeis_registrations
  add constraint aeis_registrations_status_check
  check (status in ('legacy', 'registered', 'pending', 'confirmed', 'declined', 'waitlisted'));

-- 5. Reference codes stay unique; helpful indexes for duplicate/capacity checks
create unique index if not exists aeis_registrations_reference_code_key
  on public.aeis_registrations (reference_code);
create index if not exists aeis_registrations_type_status_idx
  on public.aeis_registrations (registration_type, status);
create index if not exists aeis_registrations_type_email_idx
  on public.aeis_registrations (registration_type, lower(email));

commit;
