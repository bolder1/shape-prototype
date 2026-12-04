'use client';
// Moves a signed-in learner's progress between this browser and Supabase (table `learner_state`, 0002_accounts.sql).
// On sign-in: pull the server copy, merge it with this browser's (nothing earned on either side is lost), write both.
// After that: every change to the stores is pushed, debounced. Signed out, nothing leaves the browser.
// Writes are conditional on the row's `version` (bumped by a trigger on every write): if another device or tab wrote
// since our last read, the write matches no row, so we pull, merge and try again instead of overwriting its progress.
import type { SupabaseClient } from '@supabase/supabase-js';
import { mergeProgress } from '@shape/engine';
import { useProgress } from '../progress/store';
import { useLeagueStore } from '../league/store';
import { useAccount } from './session';

const PROFILE_KEY = 'shape.profile.v1';
const PUSH_DELAY = 2_000;
const MAX_RETRIES = 3;

/** The row version this browser last read or wrote, per learner. null: no row on the server yet. */
let known: { userId: string; version: number | null } | null = null;

const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const isEmpty = (o: unknown) => !o || (typeof o === 'object' && Object.keys(o as object).length === 0);

/** The persisted part of each store, as plain JSON. */
function snapshot() {
  const { xp, ledger, streak, lessons, review, bosses, bossDrafts } = useProgress.getState();
  const { tier, week, history, seen } = useLeagueStore.getState();
  let profile: unknown = {};
  try { profile = JSON.parse(localStorage.getItem(PROFILE_KEY) ?? '{}'); } catch { /* storage blocked */ }
  return { progress: { xp, ledger, streak, lessons, review, bosses, bossDrafts }, league: { tier, week, history, seen }, profile };
}

type Remote = ReturnType<typeof snapshot>;

/** Pull, merge, write locally, push. Returns false if the server couldn't be reached. */
export async function syncNow(supabase: SupabaseClient, userId: string, retries = 0): Promise<boolean> {
  const account = useAccount.getState();
  account.set({ sync: 'syncing' });
  const { data, error } = await supabase.from('learner_state').select('progress, league, profile, version').eq('user_id', userId).maybeSingle<Remote & { version: number }>();
  if (error) { account.set({ sync: 'error' }); return false; }
  known = { userId, version: data?.version ?? null };

  const local = snapshot();
  if (data && !isEmpty(data.progress)) {
    const merged = mergeProgress(local.progress, data.progress as typeof local.progress, today());
    useProgress.setState(merged);
  }
  // League and profile: this browser's copy if it has one (it's the one being used), else the server's.
  if (data && !isEmpty(data.league) && local.progress.ledger.length === 0) useLeagueStore.setState(data.league as Partial<ReturnType<typeof useLeagueStore.getState>>);
  if (data && !isEmpty(data.profile) && isEmpty(local.profile)) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(data.profile)); } catch { /* storage blocked */ }
  }
  return push(supabase, userId, retries);
}

/** Writes this browser's state if the server row hasn't changed since we last saw it; otherwise pulls, merges and retries. */
async function push(supabase: SupabaseClient, userId: string, retries = 0): Promise<boolean> {
  if (!known || known.userId !== userId) return syncNow(supabase, userId, retries);
  const row = snapshot();
  const { data, error } = known.version === null
    // No row yet: insert. If another device inserted first, the unique key refuses it and we merge with theirs.
    ? await supabase.from('learner_state').insert({ user_id: userId, ...row }).select('version').maybeSingle<{ version: number }>()
    : await supabase.from('learner_state').update(row).eq('user_id', userId).eq('version', known.version).select('version').maybeSingle<{ version: number }>();
  const lostRace = (!error && !data) || error?.code === '23505';
  if (lostRace) {
    if (retries >= MAX_RETRIES) { useAccount.getState().set({ sync: 'error' }); return false; }
    return syncNow(supabase, userId, retries + 1);
  }
  if (error || !data) { useAccount.getState().set({ sync: 'error' }); return false; }
  known = { userId, version: data.version };
  useAccount.getState().set({ sync: 'synced', lastSyncedAt: new Date().toISOString() });
  return true;
}

/** Pushes after every store change (debounced) until the returned function is called. */
export function watchStores(supabase: SupabaseClient, userId: string) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const schedule = () => {
    clearTimeout(timer);
    useAccount.getState().set({ sync: 'idle' });
    timer = setTimeout(() => { timer = undefined; void push(supabase, userId); }, PUSH_DELAY);
  };
  const flush = () => { if (timer) { clearTimeout(timer); timer = undefined; void push(supabase, userId); } };
  // Coming back to this tab: pick up what other devices or tabs earned meanwhile.
  const refresh = () => { if (document.visibilityState === 'visible' && !timer) void syncNow(supabase, userId); };
  const off = [useProgress.subscribe(schedule), useLeagueStore.subscribe(schedule)];
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', refresh);
  return () => { off.forEach(f => f()); window.removeEventListener('pagehide', flush); document.removeEventListener('visibilitychange', refresh); clearTimeout(timer); };
}
