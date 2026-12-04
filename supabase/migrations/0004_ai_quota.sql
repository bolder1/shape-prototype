-- Daily AI allowances per signed-in learner (boss reviews and the Ask Nib coach), shared by every server instance.
-- The routes call consume_ai_quota(); nobody reads or writes ai_usage directly.

create table ai_usage (
  user_id  uuid not null references auth.users(id) on delete cascade,
  kind     text not null check (kind in ('boss_review', 'coach')),
  day      date not null,
  count    int  not null default 0,
  primary key (user_id, kind, day)
);

-- Row-level security on with no policies: only the security-definer function below can touch the table.
alter table ai_usage enable row level security;

-- Takes one use of `p_kind` for the calling learner today (UTC). True if it was within `p_limit`, false once spent.
-- Answers false for a caller who isn't signed in.
create or replace function consume_ai_quota(p_kind text, p_limit int)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  used int;
begin
  if uid is null then return false; end if;
  insert into ai_usage as u (user_id, kind, day, count)
    values (uid, p_kind, (now() at time zone 'utc')::date, 1)
    on conflict (user_id, kind, day) do update set count = u.count + 1
    where u.count < p_limit
    returning u.count into used;
  return used is not null;
end;
$$;

revoke all on function consume_ai_quota(text, int) from public, anon;
grant execute on function consume_ai_quota(text, int) to authenticated;
