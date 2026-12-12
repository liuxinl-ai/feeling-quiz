-- Preserve v2 reports and the original RPC for clients with an in-progress quiz.
alter table public.quiz_reports drop constraint quiz_reports_quiz_version_check;
alter table public.quiz_reports add constraint quiz_reports_quiz_version_check check (quiz_version in (2, 3));
alter table public.quiz_reports drop constraint quiz_reports_primary_type_check;
alter table public.quiz_reports add constraint quiz_reports_primary_type_check check (
  primary_type in ('gravity','buoyancy','signal','ocean','moon','landmine','utsu','tsunkure','clear','guard','depend','flirt')
  or (quiz_version = 3 and primary_type in ('yandere','control','regret','quiet','contrast','tsundere','natural','explosive'))
);
alter table public.quiz_reports add column secondary_type text;
alter table public.quiz_reports add constraint quiz_reports_secondary_type_check check (
  (quiz_version = 2 and secondary_type is null) or
  (quiz_version = 3 and secondary_type is not null and secondary_type <> primary_type and secondary_type in (
    'gravity','buoyancy','signal','ocean','moon','landmine','utsu','tsunkure','clear','guard','depend','flirt',
    'yandere','control','regret','quiet','contrast','tsundere','natural','explosive'
  ))
);

-- Same owner lock and hourly cap across both versions; never grant browser writes.
create function public.save_quiz_report_v3(
  p_user_id uuid, p_quiz_version integer, p_primary_type text, p_secondary_type text,
  p_scores jsonb, p_percentages jsonb, p_decision_bonus_used boolean, p_fingerprint text
) returns setof public.quiz_reports
language plpgsql security invoker set search_path = '' as $$
begin
  if p_quiz_version is distinct from 3 then
    raise exception 'invalid_quiz_version';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text, 0));
  if exists (select 1 from public.quiz_reports where user_id = p_user_id and fingerprint = p_fingerprint) then
    return query select * from public.quiz_reports where user_id = p_user_id and fingerprint = p_fingerprint;
    return;
  end if;
  if (select count(*) from public.quiz_reports where user_id = p_user_id and created_at > now() - interval '1 hour') >= 10 then
    raise exception 'report_rate_limit';
  end if;
  return query insert into public.quiz_reports (user_id, quiz_version, primary_type, secondary_type, scores, percentages, decision_bonus_used, fingerprint)
    values (p_user_id, p_quiz_version, p_primary_type, p_secondary_type, p_scores, p_percentages, p_decision_bonus_used, p_fingerprint)
    returning *;
end;
$$;
revoke all on function public.save_quiz_report_v3(uuid,integer,text,text,jsonb,jsonb,boolean,text) from public, anon, authenticated;
grant execute on function public.save_quiz_report_v3(uuid,integer,text,text,jsonb,jsonb,boolean,text) to service_role;
