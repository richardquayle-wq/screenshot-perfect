create type public.app_role as enum ('student','graduation_admin','academic_staff','supplier','scanner','supervisor','system_admin');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  email text not null,
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

create table public.faculties (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  is_demo boolean not null default true
);

create table public.schools (
  id uuid primary key default gen_random_uuid(),
  faculty_id uuid not null references public.faculties(id) on delete cascade,
  name text not null unique
);

create table public.academic_programmes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  name text not null,
  award text not null,
  level text not null default 'Undergraduate'
);

create table public.venues (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  city text not null,
  country text not null,
  time_zone text not null,
  address text,
  is_demo boolean not null default true
);

create table public.venue_entrances (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid not null references public.venues(id) on delete cascade,
  name text not null,
  is_accessible boolean not null default false,
  unique (venue_id, name)
);

create table public.seating_configurations (
  id uuid primary key default gen_random_uuid(),
  venue_id uuid not null references public.venues(id) on delete cascade,
  name text not null,
  mode text not null default 'general' check (mode in ('general','allocated'))
);

create table public.seating_zones (
  id uuid primary key default gen_random_uuid(),
  configuration_id uuid not null references public.seating_configurations(id) on delete cascade,
  name text not null,
  zone_type text not null default 'general' check (zone_type in ('general','reserved','accessible','vip')),
  capacity integer not null default 0 check (capacity >= 0)
);

create table public.seats (
  id uuid primary key default gen_random_uuid(),
  zone_id uuid not null references public.seating_zones(id) on delete cascade,
  section text not null,
  row_label text not null,
  seat_number integer not null,
  unique (zone_id, row_label, seat_number)
);

create table public.graduation_events (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  location text not null,
  time_zone text not null,
  registration_opens_at timestamptz not null,
  registration_closes_at timestamptz not null,
  admission_notes text,
  communications_notes text,
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.ceremonies (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.graduation_events(id) on delete cascade,
  venue_id uuid not null references public.venues(id),
  seating_configuration_id uuid references public.seating_configurations(id),
  code text not null unique,
  name text not null,
  starts_at timestamptz not null,
  doors_open_at timestamptz not null,
  ends_at timestamptz not null,
  total_guest_capacity integer not null check (total_guest_capacity >= 0),
  graduand_capacity integer not null check (graduand_capacity >= 0),
  standard_entitlement integer not null default 2 check (standard_entitlement >= 0),
  max_additional_tickets integer not null default 0 check (max_additional_tickets >= 0),
  reserved_allocation integer not null default 0 check (reserved_allocation >= 0),
  accessible_capacity integer not null default 0 check (accessible_capacity >= 0),
  vip_allocation integer not null default 0 check (vip_allocation >= 0),
  staff_allocation integer not null default 0 check (staff_allocation >= 0),
  ticket_request_deadline timestamptz,
  ticket_issue_at timestamptz,
  additional_allocation_method text not null default 'waiting_list' check (additional_allocation_method in ('first_come','manual','waiting_list','ballot')),
  release_tickets_on_decline boolean not null default true,
  status text not null default 'planned' check (status in ('planned','open','closed','completed','cancelled')),
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.students (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique,
  student_number text not null unique,
  first_name text not null,
  last_name text not null,
  email text not null,
  programme_id uuid not null references public.academic_programmes(id),
  eligibility_status text not null default 'eligible' check (eligibility_status in ('eligible','pending','not_eligible')),
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.academic_staff (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique,
  staff_number text not null unique,
  title text not null default 'Dr',
  first_name text not null,
  last_name text not null,
  email text not null,
  school_id uuid not null references public.schools(id),
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.suppliers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique,
  name text not null unique,
  service_type text not null check (service_type in ('academic_dress','photography','venue','event_production','other')),
  contact_email text not null,
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.supplier_assignments (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers(id) on delete cascade,
  ceremony_id uuid not null references public.ceremonies(id) on delete cascade,
  service_description text not null,
  unique (supplier_id, ceremony_id)
);

create table public.supplier_exports (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers(id) on delete cascade,
  ceremony_id uuid references public.ceremonies(id) on delete set null,
  export_type text not null,
  row_count integer not null default 0,
  created_by uuid,
  created_at timestamptz not null default now()
);

create table public.registrations (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  ceremony_id uuid not null references public.ceremonies(id),
  registration_code text not null unique default ('GR-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 20))),
  status text not null default 'invited' check (status in ('invited','confirmed','declined','deferral_requested','deferred','cancelled')),
  guest_tickets_required integer check (guest_tickets_required >= 0),
  confirmed_at timestamptz,
  declined_at timestamptz,
  exception_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (student_id, ceremony_id)
);

create table public.accessibility_requests (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid not null references public.registrations(id) on delete cascade,
  requirement_type text not null,
  details text,
  status text not null default 'submitted' check (status in ('submitted','approved','declined')),
  created_at timestamptz not null default now()
);

create table public.staff_participations (
  id uuid primary key default gen_random_uuid(),
  staff_id uuid not null references public.academic_staff(id) on delete cascade,
  ceremony_id uuid not null references public.ceremonies(id) on delete cascade,
  role_in_ceremony text not null default 'Procession',
  status text not null default 'invited' check (status in ('invited','confirmed','declined')),
  responded_at timestamptz,
  unique (staff_id, ceremony_id)
);

create table public.academic_dress_orders (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid references public.registrations(id) on delete cascade,
  staff_participation_id uuid references public.staff_participations(id) on delete cascade,
  supplier_id uuid references public.suppliers(id) on delete set null,
  gown_size text not null,
  cap_size text,
  hood text,
  status text not null default 'ordered' check (status in ('ordered','confirmed','collected','returned','cancelled')),
  created_at timestamptz not null default now()
);

create table public.ticket_categories (
  id uuid primary key default gen_random_uuid(),
  ceremony_id uuid not null references public.ceremonies(id) on delete cascade,
  code text not null check (code in ('graduand','standard_guest','additional_guest','accessible','vip','staff','complimentary')),
  name text not null,
  capacity integer check (capacity >= 0),
  admission_instructions text,
  is_active boolean not null default true,
  unique (ceremony_id, code)
);

create table public.ticket_entitlements (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid not null unique references public.registrations(id) on delete cascade,
  standard_entitled integer not null default 0 check (standard_entitled >= 0),
  additional_entitled integer not null default 0 check (additional_entitled >= 0),
  created_at timestamptz not null default now()
);

create table public.ticket_requests (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid not null references public.registrations(id) on delete cascade,
  quantity_requested integer not null check (quantity_requested > 0),
  quantity_allocated integer not null default 0 check (quantity_allocated >= 0),
  status text not null default 'pending' check (status in ('pending','waiting_list','approved','allocated','rejected','cancelled')),
  price_pence integer,
  decided_by uuid,
  decided_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.ticket_allocations (
  id uuid primary key default gen_random_uuid(),
  ceremony_id uuid not null references public.ceremonies(id) on delete cascade,
  category_id uuid not null references public.ticket_categories(id),
  registration_id uuid references public.registrations(id) on delete cascade,
  request_id uuid references public.ticket_requests(id) on delete set null,
  quantity integer not null check (quantity > 0),
  allocated_by uuid,
  note text,
  created_at timestamptz not null default now()
);

create table public.tickets (
  id uuid primary key default gen_random_uuid(),
  ticket_code text not null unique default ('MG-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 20))),
  ceremony_id uuid not null references public.ceremonies(id),
  category_id uuid not null references public.ticket_categories(id),
  registration_id uuid references public.registrations(id) on delete set null,
  allocation_id uuid references public.ticket_allocations(id) on delete set null,
  seat_id uuid references public.seats(id) on delete set null,
  status text not null default 'reserved' check (status in ('reserved','issued','cancelled','revoked','used','expired')),
  issued_at timestamptz,
  used_at timestamptz,
  cancelled_at timestamptz,
  replaced_by_ticket_id uuid references public.tickets(id) on delete set null,
  is_demo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index tickets_one_valid_ticket_per_seat on public.tickets (ceremony_id, seat_id)
  where seat_id is not null and status in ('reserved','issued','used');
create index tickets_ceremony_status_idx on public.tickets (ceremony_id, status);

create table public.scanner_devices (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  entrance_id uuid not null references public.venue_entrances(id) on delete cascade,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.ticket_scan_events (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid references public.tickets(id) on delete set null,
  scanned_code text not null,
  ceremony_id uuid not null references public.ceremonies(id),
  device_id uuid references public.scanner_devices(id) on delete set null,
  entrance_id uuid references public.venue_entrances(id) on delete set null,
  result text not null check (result in ('admitted','already_used','invalid','wrong_ceremony','not_valid','outside_period','override_admitted')),
  scanned_by uuid,
  scanned_at timestamptz not null default now()
);

create table public.graduand_checkins (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid not null unique references public.registrations(id) on delete cascade,
  ceremony_id uuid not null references public.ceremonies(id),
  device_id uuid references public.scanner_devices(id) on delete set null,
  checked_in_by uuid,
  exception_note text,
  checked_in_at timestamptz not null default now()
);

create table public.supervisor_overrides (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid references public.tickets(id) on delete set null,
  registration_id uuid references public.registrations(id) on delete set null,
  ceremony_id uuid not null references public.ceremonies(id),
  action text not null,
  reason text not null check (length(trim(reason)) > 0),
  performed_by uuid not null,
  created_at timestamptz not null default now()
);

create table public.honorary_graduates (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  honorary_award text not null,
  proposed_ceremony_id uuid references public.ceremonies(id) on delete set null,
  availability_status text not null default 'awaiting' check (availability_status in ('awaiting','confirmed','unavailable')),
  liaison_name text,
  dress_notes text,
  certificate_status text not null default 'not_started' check (certificate_status in ('not_started','in_progress','ready')),
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.operational_tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  ceremony_id uuid references public.ceremonies(id) on delete set null,
  honorary_graduate_id uuid references public.honorary_graduates(id) on delete cascade,
  owner_team text not null check (owner_team in ('graduation_team','eret','cme')),
  owner_name text,
  due_date date,
  status text not null default 'open' check (status in ('open','in_progress','done')),
  created_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_user_id uuid,
  recipient_label text not null,
  channel text not null default 'email',
  subject text not null,
  body text not null,
  status text not null default 'simulated',
  created_at timestamptz not null default now()
);

create table public.audit_records (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index audit_records_entity_idx on public.audit_records (entity_type, entity_id);
create index audit_records_created_at_idx on public.audit_records (created_at desc);

create table public.system_settings (
  key text primary key,
  value jsonb not null,
  description text
);

-- Helper functions (run with owner rights so access checks never recurse)
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create or replace function public.is_any_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid() and role in ('graduation_admin','system_admin'))
$$;

create or replace function public.is_graduation_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'graduation_admin')
$$;

create or replace function public.is_system_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'system_admin')
$$;

create or replace function public.is_ceremony_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid() and role in ('scanner','supervisor'))
$$;

create or replace function public.is_supervisor()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'supervisor')
$$;

create or replace function public.current_student_id()
returns uuid language sql stable security definer set search_path = public as $$
  select id from public.students where user_id = auth.uid()
$$;

create or replace function public.current_staff_id()
returns uuid language sql stable security definer set search_path = public as $$
  select id from public.academic_staff where user_id = auth.uid()
$$;

create or replace function public.current_supplier_id()
returns uuid language sql stable security definer set search_path = public as $$
  select id from public.suppliers where user_id = auth.uid()
$$;

create or replace function public.current_registration_ids()
returns setof uuid language sql stable security definer set search_path = public as $$
  select r.id from public.registrations r join public.students s on s.id = r.student_id where s.user_id = auth.uid()
$$;

create or replace function public.current_staff_participation_ids()
returns setof uuid language sql stable security definer set search_path = public as $$
  select p.id from public.staff_participations p join public.academic_staff a on a.id = p.staff_id where a.user_id = auth.uid()
$$;

revoke execute on function public.has_role(uuid, public.app_role), public.is_any_admin(), public.is_graduation_admin(), public.is_system_admin(), public.is_ceremony_staff(), public.is_supervisor(), public.current_student_id(), public.current_staff_id(), public.current_supplier_id(), public.current_registration_ids(), public.current_staff_participation_ids() from public, anon;
grant execute on function public.has_role(uuid, public.app_role), public.is_any_admin(), public.is_graduation_admin(), public.is_system_admin(), public.is_ceremony_staff(), public.is_supervisor(), public.current_student_id(), public.current_staff_id(), public.current_supplier_id(), public.current_registration_ids(), public.current_staff_participation_ids() to authenticated, service_role;

-- Grants, row-level security and write rules
do $$
declare t text;
begin
  foreach t in array array['profiles','user_roles','faculties','schools','academic_programmes','venues','venue_entrances','seating_configurations','seating_zones','seats','graduation_events','ceremonies','students','academic_staff','suppliers','supplier_assignments','supplier_exports','registrations','accessibility_requests','staff_participations','academic_dress_orders','ticket_categories','ticket_entitlements','ticket_requests','ticket_allocations','tickets','scanner_devices','ticket_scan_events','graduand_checkins','supervisor_overrides','honorary_graduates','operational_tasks','notifications','audit_records','system_settings'] loop
    execute format('grant select on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
    execute format('alter table public.%I enable row level security', t);
  end loop;

  -- configuration: graduation and system administrators
  foreach t in array array['faculties','schools','academic_programmes','venues','venue_entrances','seating_configurations','seating_zones','seats','graduation_events','ceremonies','ticket_categories','scanner_devices'] loop
    execute format('grant insert, update, delete on public.%I to authenticated', t);
    execute format('create policy "Administrators can add" on public.%I for insert to authenticated with check ((select public.is_any_admin()))', t);
    execute format('create policy "Administrators can change" on public.%I for update to authenticated using ((select public.is_any_admin())) with check ((select public.is_any_admin()))', t);
    execute format('create policy "Administrators can remove" on public.%I for delete to authenticated using ((select public.is_any_admin()))', t);
  end loop;

  -- operational records: graduation administrators
  foreach t in array array['students','academic_staff','suppliers','supplier_assignments','registrations','accessibility_requests','staff_participations','academic_dress_orders','ticket_entitlements','ticket_requests','ticket_allocations','tickets','honorary_graduates','operational_tasks'] loop
    execute format('grant insert, update, delete on public.%I to authenticated', t);
    execute format('create policy "Graduation administrators can add" on public.%I for insert to authenticated with check ((select public.is_graduation_admin()))', t);
    execute format('create policy "Graduation administrators can change" on public.%I for update to authenticated using ((select public.is_graduation_admin())) with check ((select public.is_graduation_admin()))', t);
    execute format('create policy "Graduation administrators can remove" on public.%I for delete to authenticated using ((select public.is_graduation_admin()))', t);
  end loop;

  -- access and settings: system administrators
  foreach t in array array['profiles','user_roles','system_settings'] loop
    execute format('grant insert, update, delete on public.%I to authenticated', t);
    execute format('create policy "System administrators can add" on public.%I for insert to authenticated with check ((select public.is_system_admin()))', t);
    execute format('create policy "System administrators can change" on public.%I for update to authenticated using ((select public.is_system_admin())) with check ((select public.is_system_admin()))', t);
    execute format('create policy "System administrators can remove" on public.%I for delete to authenticated using ((select public.is_system_admin()))', t);
  end loop;

  -- reference information: any signed-in user
  foreach t in array array['faculties','schools','academic_programmes','venues','venue_entrances','seating_configurations','seating_zones','seats','graduation_events','ceremonies','ticket_categories','system_settings'] loop
    execute format('create policy "Signed-in users can view" on public.%I for select to authenticated using (true)', t);
  end loop;

  -- administrators only
  foreach t in array array['ticket_allocations','honorary_graduates','operational_tasks','audit_records'] loop
    execute format('create policy "Administrators can view" on public.%I for select to authenticated using ((select public.is_any_admin()))', t);
  end loop;

  -- administrators and supervisors
  foreach t in array array['ticket_scan_events','graduand_checkins','supervisor_overrides'] loop
    execute format('create policy "Administrators and supervisors can view" on public.%I for select to authenticated using ((select public.is_any_admin()) or (select public.is_supervisor()))', t);
  end loop;

  -- owner (linked sign-in) or administrators
  foreach t in array array['students','academic_staff','suppliers'] loop
    execute format('create policy "Owner or administrators can view" on public.%I for select to authenticated using (user_id = (select auth.uid()) or (select public.is_any_admin()))', t);
  end loop;

  -- the student's own registration records, or administrators
  foreach t in array array['accessibility_requests','ticket_entitlements','ticket_requests','tickets'] loop
    execute format('create policy "Own registration or administrators can view" on public.%I for select to authenticated using (registration_id in (select public.current_registration_ids()) or (select public.is_any_admin()))', t);
  end loop;
end $$;

create policy "Own profile or administrators can view" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_any_admin()));
create policy "Own roles or administrators can view" on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_any_admin()));
create policy "Own registration or administrators can view" on public.registrations for select to authenticated
  using (student_id = (select public.current_student_id()) or (select public.is_any_admin()));
create policy "Own participation or administrators can view" on public.staff_participations for select to authenticated
  using (staff_id = (select public.current_staff_id()) or (select public.is_any_admin()));
create policy "Own assignments or administrators can view" on public.supplier_assignments for select to authenticated
  using (supplier_id = (select public.current_supplier_id()) or (select public.is_any_admin()));
create policy "Own exports or administrators can view" on public.supplier_exports for select to authenticated
  using (supplier_id = (select public.current_supplier_id()) or (select public.is_any_admin()));
create policy "Own orders, assigned supplier or administrators can view" on public.academic_dress_orders for select to authenticated
  using (
    registration_id in (select public.current_registration_ids())
    or staff_participation_id in (select public.current_staff_participation_ids())
    or supplier_id = (select public.current_supplier_id())
    or (select public.is_any_admin())
  );
create policy "Ceremony staff or administrators can view" on public.scanner_devices for select to authenticated
  using ((select public.is_any_admin()) or (select public.is_ceremony_staff()));
create policy "Recipient or administrators can view" on public.notifications for select to authenticated
  using (recipient_user_id = (select auth.uid()) or (select public.is_any_admin()));

-- Per-ceremony totals; respects the viewer's own access rules
create view public.ceremony_summaries with (security_invoker = on) as
select
  c.id as ceremony_id,
  c.code,
  c.name,
  c.starts_at,
  c.status,
  c.total_guest_capacity,
  c.graduand_capacity,
  c.standard_entitlement,
  e.name as event_name,
  e.location,
  v.name as venue_name,
  v.city,
  v.time_zone,
  coalesce(r.students_allocated, 0) as students_allocated,
  coalesce(r.confirmed, 0) as confirmed,
  coalesce(r.declined, 0) as declined,
  coalesce(r.awaiting, 0) as awaiting,
  coalesce(t.tickets_allocated, 0) as tickets_allocated,
  coalesce(t.tickets_issued, 0) as tickets_issued,
  coalesce(t.tickets_cancelled, 0) as tickets_cancelled,
  coalesce(t.tickets_used, 0) as tickets_used
from public.ceremonies c
join public.graduation_events e on e.id = c.event_id
join public.venues v on v.id = c.venue_id
left join lateral (
  select count(*)::int as students_allocated,
         (count(*) filter (where status = 'confirmed'))::int as confirmed,
         (count(*) filter (where status in ('declined','cancelled')))::int as declined,
         (count(*) filter (where status = 'invited'))::int as awaiting
  from public.registrations where ceremony_id = c.id
) r on true
left join lateral (
  select (count(*) filter (where status in ('reserved','issued','used')))::int as tickets_allocated,
         (count(*) filter (where status in ('issued','used')))::int as tickets_issued,
         (count(*) filter (where status in ('cancelled','revoked')))::int as tickets_cancelled,
         (count(*) filter (where status = 'used'))::int as tickets_used
  from public.tickets where ceremony_id = c.id
) t on true;
grant select on public.ceremony_summaries to authenticated;
grant select on public.ceremony_summaries to service_role;

-- Index every single-column foreign key
do $$
declare r record;
begin
  for r in
    select cl.relname as tbl, a.attname as col
    from pg_constraint c
    join pg_class cl on cl.oid = c.conrelid
    join pg_namespace n on n.oid = cl.relnamespace
    join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
    where c.contype = 'f' and n.nspname = 'public' and array_length(c.conkey, 1) = 1
  loop
    execute format('create index if not exists %I on public.%I (%I)', r.tbl || '_' || r.col || '_idx', r.tbl, r.col);
  end loop;
end $$;