-- Guards on the event log, since the browser writes it and the public Skill Passport is built from it.
-- Boss projects are already verified by a signed receipt (features/passport/load.ts). These rules make the rest
-- (lessons, active days, streaks) hard to fake in bulk:
--   1. An event's time can't be in the future or more than 3 days before it reached the server, so a streak
--      can't be backdated; it has to be played out over real days.
--   2. At most 30 lesson_done and 300 events in all per learner per server day (extra rows are skipped), so a
--      script can't mark the whole syllabus done in one sitting.
--   3. The passport's longest streak comes from those clamped lesson days, not from learner_state, which the
--      browser writes freely.

create function guard_event() returns trigger language plpgsql as $$
declare
  today_start timestamptz := date_trunc('day', now() at time zone 'utc') at time zone 'utc';
  n_all int;
  n_lessons int;
begin
  new.received_at := now();
  new.at := least(greatest(new.at, new.received_at - interval '3 days'), new.received_at);

  select count(*), count(*) filter (where kind = 'lesson_done')
    into n_all, n_lessons
    from events where user_id = new.user_id and received_at >= today_start;
  -- Over the limit: skip the row quietly (a before-trigger returning null), so one batch upload doesn't fail whole.
  if n_all >= 300 or (new.kind = 'lesson_done' and n_lessons >= 30) then
    return null;
  end if;
  return new;
end $$;

create trigger events_guard before insert on events for each row execute function guard_event();

-- Longest run of consecutive UTC days with at least one finished lesson.
create function longest_lesson_streak(p_user uuid) returns int
language sql stable security definer set search_path = public as $$
  with days as (
    select distinct (at at time zone 'utc')::date as d from events where user_id = p_user and kind = 'lesson_done'
  ), runs as (
    select d - (row_number() over (order by d))::int as grp from days
  )
  select coalesce(max(n), 0)::int from (select count(*) as n from runs group by grp) r
$$;
revoke all on function longest_lesson_streak(uuid) from public, anon, authenticated;

-- Same shape as before; only longestStreak changes source.
create or replace function public_passport(p_handle text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'userId',        p.user_id,
    'handle',        p.handle,
    'name',          coalesce(p.display_name, s.profile->'answers'->>'name', p.handle),
    'headline',      p.headline,
    'openToWork',    p.open_to_work,
    'since',         p.created_at,
    'longestStreak', longest_lesson_streak(p.user_id),
    'events', coalesce((
      select jsonb_agg(jsonb_build_object('kind', e.kind, 'ref', e.ref, 'at', e.at, 'data', e.data) order by e.at)
      from events e where e.user_id = p.user_id and e.kind <> 'signin'
    ), '[]'::jsonb)
  )
  from passports p left join learner_state s on s.user_id = p.user_id
  where p.handle = lower(p_handle) and p.is_public
$$;
revoke all on function public_passport(text) from public;
grant execute on function public_passport(text) to anon, authenticated;
