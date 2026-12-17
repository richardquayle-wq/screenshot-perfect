alter table public.registrations
  add column deferral_reason text,
  add column deferral_requested_at timestamptz,
  add column deferral_decided_at timestamptz,
  add column deferral_decided_by uuid,
  add column deferral_decision_note text,
  add column status_before_deferral text;

-- Internal helpers: never callable directly by signed-in users
create or replace function public.write_audit(p_action text, p_entity_type text, p_entity_id uuid, p_details jsonb)
returns void language sql security definer set search_path = public as $$
  insert into public.audit_records (actor_user_id, action, entity_type, entity_id, details)
  values (auth.uid(), p_action, p_entity_type, p_entity_id, coalesce(p_details, '{}'::jsonb))
$$;

create or replace function public.simulate_message(p_user_id uuid, p_label text, p_subject text, p_body text)
returns void language sql security definer set search_path = public as $$
  insert into public.notifications (recipient_user_id, recipient_label, subject, body)
  values (p_user_id, p_label, p_subject, p_body)
$$;

create or replace function public.release_registration_tickets(p_registration_id uuid)
returns integer language plpgsql security definer set search_path = public as $$
declare v_count integer;
begin
  with released as (
    update public.tickets set status = 'cancelled', cancelled_at = now(), updated_at = now()
    where registration_id = p_registration_id and status in ('reserved','issued')
    returning 1
  ) select count(*) into v_count from released;
  update public.ticket_requests set status = 'cancelled', decided_at = now()
  where registration_id = p_registration_id and status in ('pending','waiting_list','approved');
  return v_count;
end $$;

revoke execute on function public.write_audit(text, text, uuid, jsonb), public.simulate_message(uuid, text, text, text), public.release_registration_tickets(uuid) from public, anon, authenticated;

-- Guest places still free for students at a ceremony
create or replace function public.guest_places_available(p_ceremony_id uuid)
returns integer language sql stable security definer set search_path = public as $$
  select greatest(
    c.total_guest_capacity - c.reserved_allocation - c.accessible_capacity - c.vip_allocation - c.staff_allocation
    - (select count(*) from public.tickets t join public.ticket_categories tc on tc.id = t.category_id
       where t.ceremony_id = c.id and tc.code in ('standard_guest','additional_guest') and t.status in ('reserved','issued','used'))::int,
    0)
  from public.ceremonies c where c.id = p_ceremony_id
$$;

create or replace function public.student_confirm_attendance(p_registration_id uuid, p_guest_tickets integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_reg public.registrations%rowtype;
  v_student public.students%rowtype;
  v_cer public.ceremonies%rowtype;
  v_event public.graduation_events%rowtype;
  v_cat uuid;
  v_current integer;
  v_need integer;
  v_free integer;
  v_alloc uuid;
begin
  if v_uid is null then raise exception 'Please sign in.'; end if;
  select r.* into v_reg from public.registrations r join public.students s on s.id = r.student_id
    where r.id = p_registration_id and s.user_id = v_uid for update of r;
  if not found then raise exception 'This registration was not found.'; end if;
  select * into v_student from public.students where id = v_reg.student_id;
  if v_student.eligibility_status <> 'eligible' then raise exception 'You are not yet confirmed as eligible to graduate.'; end if;
  select * into v_cer from public.ceremonies where id = v_reg.ceremony_id for update;
  select * into v_event from public.graduation_events where id = v_cer.event_id;
  if now() < v_event.registration_opens_at or now() > v_event.registration_closes_at or v_cer.status in ('closed','completed','cancelled') then
    raise exception 'Registration is not open for this ceremony.';
  end if;
  if v_reg.status not in ('invited','confirmed','declined') then
    raise exception 'Your reply cannot be changed at the moment. Please contact the Graduation Team.';
  end if;
  if p_guest_tickets is null or p_guest_tickets < 0 or p_guest_tickets > v_cer.standard_entitlement then
    raise exception 'You can have between 0 and % guest tickets.', v_cer.standard_entitlement;
  end if;

  select id into v_cat from public.ticket_categories where ceremony_id = v_cer.id and code = 'standard_guest';
  if v_cat is null then raise exception 'Guest tickets are not set up for this ceremony.'; end if;
  select count(*) into v_current from public.tickets
    where registration_id = v_reg.id and category_id = v_cat and status in ('reserved','issued');

  if p_guest_tickets > v_current then
    v_need := p_guest_tickets - v_current;
    v_free := public.guest_places_available(v_cer.id);
    if v_need > v_free then
      raise exception 'Only % guest places are left at this ceremony.', v_free;
    end if;
    insert into public.ticket_allocations (ceremony_id, category_id, registration_id, quantity, allocated_by, note)
      values (v_cer.id, v_cat, v_reg.id, v_need, v_uid, 'Chosen by the student') returning id into v_alloc;
    insert into public.tickets (ceremony_id, category_id, registration_id, allocation_id, status)
      select v_cer.id, v_cat, v_reg.id, v_alloc, 'reserved' from generate_series(1, v_need);
  elsif p_guest_tickets < v_current then
    update public.tickets set status = 'cancelled', cancelled_at = now(), updated_at = now()
    where id in (
      select id from public.tickets
      where registration_id = v_reg.id and category_id = v_cat and status in ('reserved','issued')
      order by (status = 'reserved') desc, created_at desc, id
      limit (v_current - p_guest_tickets)
    );
  end if;

  insert into public.ticket_entitlements (registration_id, standard_entitled)
    values (v_reg.id, v_cer.standard_entitlement)
    on conflict (registration_id) do update set standard_entitled = excluded.standard_entitled;

  update public.registrations set
    status = 'confirmed',
    guest_tickets_required = p_guest_tickets,
    confirmed_at = case when v_reg.status = 'confirmed' then confirmed_at else now() end,
    declined_at = null,
    updated_at = now()
  where id = v_reg.id;

  if v_reg.status = 'confirmed' then
    perform public.write_audit('registration.guest_tickets_changed', 'registration', v_reg.id,
      jsonb_build_object('from', v_current, 'to', p_guest_tickets));
    perform public.simulate_message(v_uid, v_student.email, 'Your guest tickets have changed',
      format('You now have %s guest ticket(s) set aside for %s.', p_guest_tickets, v_cer.name));
  else
    perform public.write_audit('registration.confirmed', 'registration', v_reg.id,
      jsonb_build_object('previous_status', v_reg.status, 'guest_tickets', p_guest_tickets));
    perform public.simulate_message(v_uid, v_student.email, 'Your attendance is confirmed',
      format('You are attending %s with %s guest ticket(s) set aside.', v_cer.name, p_guest_tickets));
  end if;
  return jsonb_build_object('status', 'confirmed', 'guest_tickets', p_guest_tickets);
end $$;

create or replace function public.student_decline_attendance(p_registration_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_reg public.registrations%rowtype;
  v_student public.students%rowtype;
  v_cer public.ceremonies%rowtype;
  v_event public.graduation_events%rowtype;
  v_released integer := 0;
begin
  if v_uid is null then raise exception 'Please sign in.'; end if;
  select r.* into v_reg from public.registrations r join public.students s on s.id = r.student_id
    where r.id = p_registration_id and s.user_id = v_uid for update of r;
  if not found then raise exception 'This registration was not found.'; end if;
  select * into v_student from public.students where id = v_reg.student_id;
  select * into v_cer from public.ceremonies where id = v_reg.ceremony_id for update;
  select * into v_event from public.graduation_events where id = v_cer.event_id;
  if now() < v_event.registration_opens_at or now() > v_event.registration_closes_at then
    raise exception 'Registration is not open for this ceremony.';
  end if;
  if v_reg.status not in ('invited','confirmed','deferral_requested') then
    raise exception 'Your reply cannot be changed at the moment. Please contact the Graduation Team.';
  end if;
  if v_cer.release_tickets_on_decline then
    v_released := public.release_registration_tickets(v_reg.id);
  end if;
  update public.registrations set status = 'declined', declined_at = now(), guest_tickets_required = null, updated_at = now()
    where id = v_reg.id;
  perform public.write_audit('registration.declined', 'registration', v_reg.id,
    jsonb_build_object('previous_status', v_reg.status, 'tickets_cancelled', v_released));
  perform public.simulate_message(v_uid, v_student.email, 'You have told us you are not attending',
    format('You are no longer attending %s. %s guest ticket(s) were cancelled.', v_cer.name, v_released));
  return jsonb_build_object('status', 'declined', 'tickets_cancelled', v_released);
end $$;

create or replace function public.student_request_deferral(p_registration_id uuid, p_reason text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_reg public.registrations%rowtype;
  v_student public.students%rowtype;
  v_cer public.ceremonies%rowtype;
  v_event public.graduation_events%rowtype;
  v_reason text := trim(coalesce(p_reason, ''));
begin
  if v_uid is null then raise exception 'Please sign in.'; end if;
  select r.* into v_reg from public.registrations r join public.students s on s.id = r.student_id
    where r.id = p_registration_id and s.user_id = v_uid for update of r;
  if not found then raise exception 'This registration was not found.'; end if;
  select * into v_student from public.students where id = v_reg.student_id;
  select * into v_cer from public.ceremonies where id = v_reg.ceremony_id;
  select * into v_event from public.graduation_events where id = v_cer.event_id;
  if now() < v_event.registration_opens_at or now() > v_event.registration_closes_at then
    raise exception 'Deferral can only be requested while registration is open.';
  end if;
  if v_reg.status not in ('invited','confirmed') then
    raise exception 'A deferral cannot be requested at the moment.';
  end if;
  if length(v_reason) < 1 or length(v_reason) > 500 then
    raise exception 'Please give a reason of up to 500 characters.';
  end if;
  update public.registrations set status = 'deferral_requested', status_before_deferral = v_reg.status,
    deferral_reason = v_reason, deferral_requested_at = now(), deferral_decided_at = null, deferral_decided_by = null,
    deferral_decision_note = null, updated_at = now()
  where id = v_reg.id;
  perform public.write_audit('registration.deferral_requested', 'registration', v_reg.id,
    jsonb_build_object('previous_status', v_reg.status));
  perform public.simulate_message(v_uid, v_student.email, 'We have received your deferral request',
    format('Your request to defer from %s is waiting for a decision from the Graduation Team.', v_cer.name));
  return jsonb_build_object('status', 'deferral_requested');
end $$;

create or replace function public.admin_decide_deferral(p_registration_id uuid, p_approve boolean, p_note text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_reg public.registrations%rowtype;
  v_student public.students%rowtype;
  v_cer public.ceremonies%rowtype;
  v_released integer := 0;
  v_new text;
begin
  if not public.is_graduation_admin() then raise exception 'Only graduation administrators can decide deferral requests.'; end if;
  select * into v_reg from public.registrations where id = p_registration_id for update;
  if not found then raise exception 'This registration was not found.'; end if;
  if v_reg.status <> 'deferral_requested' then raise exception 'This deferral request has already been decided.'; end if;
  select * into v_student from public.students where id = v_reg.student_id;
  select * into v_cer from public.ceremonies where id = v_reg.ceremony_id for update;
  if p_approve then
    v_new := 'deferred';
    v_released := public.release_registration_tickets(v_reg.id);
  else
    v_new := coalesce(v_reg.status_before_deferral, 'invited');
  end if;
  update public.registrations set status = v_new,
    guest_tickets_required = case when p_approve then null else guest_tickets_required end,
    deferral_decided_at = now(), deferral_decided_by = auth.uid(),
    deferral_decision_note = nullif(trim(coalesce(p_note, '')), ''), updated_at = now()
  where id = v_reg.id;
  perform public.write_audit(case when p_approve then 'registration.deferral_approved' else 'registration.deferral_declined' end,
    'registration', v_reg.id, jsonb_build_object('tickets_cancelled', v_released, 'new_status', v_new));
  perform public.simulate_message(v_student.user_id, v_student.email,
    case when p_approve then 'Your deferral has been approved' else 'Your deferral request was not approved' end,
    case when p_approve then format('You have been deferred from %s. %s guest ticket(s) were cancelled.', v_cer.name, v_released)
         else format('You remain registered for %s.', v_cer.name) end);
  return jsonb_build_object('status', v_new, 'tickets_cancelled', v_released);
end $$;

create or replace function public.student_request_additional_tickets(p_registration_id uuid, p_quantity integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_reg public.registrations%rowtype;
  v_cer public.ceremonies%rowtype;
  v_held integer;
  v_open integer;
  v_status text;
  v_id uuid;
begin
  if v_uid is null then raise exception 'Please sign in.'; end if;
  select r.* into v_reg from public.registrations r join public.students s on s.id = r.student_id
    where r.id = p_registration_id and s.user_id = v_uid for update of r;
  if not found then raise exception 'This registration was not found.'; end if;
  if v_reg.status <> 'confirmed' then raise exception 'Confirm your attendance before asking for extra tickets.'; end if;
  select * into v_cer from public.ceremonies where id = v_reg.ceremony_id;
  if v_cer.ticket_request_deadline is not null and now() > v_cer.ticket_request_deadline then
    raise exception 'The deadline for extra ticket requests has passed.';
  end if;
  if p_quantity is null or p_quantity < 1 then raise exception 'Ask for at least one extra ticket.'; end if;
  select count(*) into v_held from public.tickets t join public.ticket_categories tc on tc.id = t.category_id
    where t.registration_id = v_reg.id and tc.code = 'additional_guest' and t.status in ('reserved','issued','used');
  select coalesce(sum(quantity_requested), 0) into v_open from public.ticket_requests
    where registration_id = v_reg.id and status in ('pending','waiting_list','approved');
  if v_held + v_open + p_quantity > v_cer.max_additional_tickets then
    raise exception 'You can have at most % extra tickets for this ceremony, including any already requested.', v_cer.max_additional_tickets;
  end if;
  v_status := case when v_cer.additional_allocation_method = 'waiting_list' then 'waiting_list' else 'pending' end;
  insert into public.ticket_requests (registration_id, quantity_requested, status)
    values (v_reg.id, p_quantity, v_status) returning id into v_id;
  perform public.write_audit('ticket_request.created', 'ticket_request', v_id,
    jsonb_build_object('registration_id', v_reg.id, 'quantity', p_quantity, 'status', v_status));
  return jsonb_build_object('request_id', v_id, 'status', v_status);
end $$;

create or replace function public.student_cancel_ticket_request(p_request_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_req public.ticket_requests%rowtype;
begin
  if v_uid is null then raise exception 'Please sign in.'; end if;
  select q.* into v_req from public.ticket_requests q
    join public.registrations r on r.id = q.registration_id
    join public.students s on s.id = r.student_id
    where q.id = p_request_id and s.user_id = v_uid for update of q;
  if not found then raise exception 'This request was not found.'; end if;
  if v_req.status not in ('pending','waiting_list') then raise exception 'This request can no longer be withdrawn.'; end if;
  update public.ticket_requests set status = 'cancelled', decided_at = now() where id = v_req.id;
  perform public.write_audit('ticket_request.withdrawn', 'ticket_request', v_req.id,
    jsonb_build_object('registration_id', v_req.registration_id));
  return jsonb_build_object('status', 'cancelled');
end $$;

revoke execute on function public.guest_places_available(uuid), public.student_confirm_attendance(uuid, integer), public.student_decline_attendance(uuid), public.student_request_deferral(uuid, text), public.admin_decide_deferral(uuid, boolean, text), public.student_request_additional_tickets(uuid, integer), public.student_cancel_ticket_request(uuid) from public, anon;
grant execute on function public.guest_places_available(uuid), public.student_confirm_attendance(uuid, integer), public.student_decline_attendance(uuid), public.student_request_deferral(uuid, text), public.admin_decide_deferral(uuid, boolean, text), public.student_request_additional_tickets(uuid, integer), public.student_cancel_ticket_request(uuid) to authenticated, service_role;

-- One row per registration for lists; respects the viewer's own access rules
create view public.registration_overview with (security_invoker = on) as
select
  r.id as registration_id,
  r.status,
  r.guest_tickets_required,
  r.confirmed_at,
  r.declined_at,
  r.deferral_reason,
  r.deferral_requested_at,
  r.deferral_decided_at,
  r.deferral_decision_note,
  r.updated_at,
  s.student_number,
  s.first_name,
  s.last_name,
  (s.last_name || ' ' || s.first_name || ' ' || s.student_number) as search_text,
  p.award,
  p.name as programme_name,
  c.id as ceremony_id,
  c.code as ceremony_code,
  c.name as ceremony_name,
  (select count(*) from public.tickets t where t.registration_id = r.id and t.status in ('reserved','issued','used'))::int as tickets_held
from public.registrations r
join public.students s on s.id = r.student_id
join public.academic_programmes p on p.id = s.programme_id
join public.ceremonies c on c.id = r.ceremony_id;
grant select on public.registration_overview to authenticated, service_role;