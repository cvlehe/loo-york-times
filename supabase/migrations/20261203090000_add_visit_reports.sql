-- Dated reader observations are separate from durable star reviews and source facts.
create table public.visit_reports (
  id uuid primary key default gen_random_uuid(),
  restroom_id uuid not null references public.restrooms (id) on delete restrict,
  contributor_id uuid not null references auth.users (id) on delete cascade,
  open_status text not null default 'unknown' check (open_status in ('yes', 'no', 'unknown')),
  usable_status text not null default 'unknown' check (usable_status in ('yes', 'no', 'unknown')),
  accessibility_status text not null default 'unknown' check (accessibility_status in ('accessible', 'partly', 'not_accessible', 'unknown')),
  changing_table_status text not null default 'unknown' check (changing_table_status in ('yes', 'no', 'unknown')),
  observed_at timestamptz not null default statement_timestamp(),
  observed_on date not null default (now() at time zone 'America/New_York')::date,
  unique (contributor_id, restroom_id, observed_on),
  constraint visit_reports_has_observation check (
    open_status <> 'unknown' or usable_status <> 'unknown' or
    accessibility_status <> 'unknown' or changing_table_status <> 'unknown'
  )
);

create index visit_reports_restroom_observed_idx on public.visit_reports (restroom_id, observed_at desc);
alter table public.visit_reports enable row level security;

create policy visit_reports_public_select_published
on public.visit_reports for select to anon, authenticated
using (exists (
  select 1 from public.restrooms
  where restrooms.id = visit_reports.restroom_id and restrooms.publication_status = 'published'
));

create policy visit_reports_insert_own_published
on public.visit_reports for insert to authenticated
with check (contributor_id = auth.uid() and exists (
  select 1 from public.restrooms
  where restrooms.id = visit_reports.restroom_id and restrooms.publication_status = 'published'
) and observed_on = (now() at time zone 'America/New_York')::date
  and observed_at between now() - interval '5 minutes' and now() + interval '5 minutes');

create policy visit_reports_admin_delete
on public.visit_reports for delete to authenticated
using (public.is_admin());

grant select (id, restroom_id, open_status, usable_status, accessibility_status, changing_table_status, observed_at)
on public.visit_reports to anon, authenticated;
grant insert (restroom_id, contributor_id, open_status, usable_status, accessibility_status, changing_table_status)
on public.visit_reports to authenticated;
grant delete on public.visit_reports to authenticated;
