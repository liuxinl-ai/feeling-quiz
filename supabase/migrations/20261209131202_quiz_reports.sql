-- No questionnaire answers, emails, names or phone numbers are stored here.
create table public.quiz_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  quiz_version integer not null check (quiz_version = 2),
  primary_type text not null check (primary_type in ('gravity','buoyancy','signal','ocean','moon','landmine','utsu','tsunkure','clear','guard','depend','flirt')),
  scores jsonb not null check (jsonb_typeof(scores) = 'object'),
  percentages jsonb not null check (jsonb_typeof(percentages) = 'object'),
  decision_bonus_used boolean not null,
  fingerprint text not null check (fingerprint ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default now(),
  unique (user_id, fingerprint)
);
create index quiz_reports_owner_time on public.quiz_reports (user_id, created_at desc);
alter table public.quiz_reports enable row level security;
revoke all on public.quiz_reports from anon, authenticated;
grant select, delete on public.quiz_reports to authenticated;
grant all on public.quiz_reports to service_role;
create policy own_report_read on public.quiz_reports for select to authenticated using ((select auth.uid()) = user_id);
create policy own_report_delete on public.quiz_reports for delete to authenticated using ((select auth.uid()) = user_id);

-- Edge Function alone can insert summaries. Lock per identity to make the rate cap atomic.
create function public.save_quiz_report(
  p_user_id uuid, p_quiz_version integer, p_primary_type text,
  p_scores jsonb, p_percentages jsonb, p_decision_bonus_used boolean, p_fingerprint text
) returns setof public.quiz_reports
language plpgsql security invoker set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text, 0));
  if exists (select 1 from public.quiz_reports where user_id = p_user_id and fingerprint = p_fingerprint) then
    return query select * from public.quiz_reports where user_id = p_user_id and fingerprint = p_fingerprint;
    return;
  end if;
  if (select count(*) from public.quiz_reports where user_id = p_user_id and created_at > now() - interval '1 hour') >= 10 then
    raise exception 'report_rate_limit';
  end if;
  return query insert into public.quiz_reports (user_id, quiz_version, primary_type, scores, percentages, decision_bonus_used, fingerprint)
    values (p_user_id, p_quiz_version, p_primary_type, p_scores, p_percentages, p_decision_bonus_used, p_fingerprint)
    returning *;
end;
$$;
revoke all on function public.save_quiz_report(uuid,integer,text,jsonb,jsonb,boolean,text) from public, anon, authenticated;
grant execute on function public.save_quiz_report(uuid,integer,text,jsonb,jsonb,boolean,text) to service_role;
