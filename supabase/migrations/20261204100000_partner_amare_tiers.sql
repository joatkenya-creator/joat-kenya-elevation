-- Amare's Big Planet commission ladder (owner decision of 2026-12-03):
--   8% Launch, 10% Orbit, 15% Galaxy, 20% Supernova.
-- Everyone starts at 8%. Staff move an ambassador between tiers based on
-- performance; the criteria aren't set yet. JOAT Global stays at 8% or 10%.
-- Rates stay frozen on each sale (20261124100000), so a tier change only
-- affects sales attributed after it. The portal's copy of these rates is
-- TIERS in src/portal/hub-content.ts (tests/partners-hub.test.mjs keeps them in step).

create or replace function public.set_commission_rate(
  p_profile uuid, p_program text, p_rate numeric, p_reason text)
  returns void language plpgsql security definer set search_path = '' as $$
declare v_old numeric;
begin
  if not private.has_staff_role(array['program_manager'], p_program) then
    raise exception 'not_authorised' using errcode = '42501';
  end if;
  if p_profile = auth.uid() then
    raise exception 'cannot_review_self' using errcode = '42501';
  end if;
  if not (p_rate in (0.08, 0.10) or (p_program = 'amare' and p_rate in (0.15, 0.20))) then
    raise exception 'invalid_rate' using errcode = '22023';
  end if;
  if nullif(btrim(coalesce(p_reason, '')), '') is null then
    raise exception 'reason_required' using errcode = '22023';
  end if;
  select commission_rate into v_old from public.affiliate_memberships
  where profile_id = p_profile and program_id = p_program and status in ('approved', 'suspended')
  for update;
  if v_old is null then
    raise exception 'membership_not_found' using errcode = 'P0002';
  end if;
  update public.affiliate_memberships set commission_rate = p_rate
  where profile_id = p_profile and program_id = p_program;
  insert into public.partner_audit_log (actor_id, action, subject_id, details)
  values (auth.uid(), 'membership.rate_changed', p_profile,
          jsonb_build_object('program', p_program, 'from', v_old, 'to', p_rate, 'reason', btrim(p_reason)));
end;
$$;

revoke all on function public.set_commission_rate(uuid, text, numeric, text) from public, anon;
grant execute on function public.set_commission_rate(uuid, text, numeric, text) to authenticated;
