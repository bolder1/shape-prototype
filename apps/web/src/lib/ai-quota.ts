import 'server-only';
import { getServerSupabase } from '@/lib/supabase/server';

/** Daily uses per learner. Signed-in learners are counted in Supabase (every server shares it); everyone else per IP. */
export const AI_LIMITS = {
  boss_review: { user: 10, guest: 2 },   // Opus at medium effort: the expensive one
  coach:       { user: 60, guest: 15 },
} as const;
export type AiKind = keyof typeof AI_LIMITS;

// Guests: in memory, per server instance. Rough on serverless (each instance counts on its own) but it caps a single
// abuser hitting one warm instance; signed-in use is the durable path.
const guestUsage = new Map<string, { day: string; count: number }>();
function takeGuest(key: string, limit: number) {
  const day = new Date().toISOString().slice(0, 10);
  if (guestUsage.size > 10_000) guestUsage.clear();   // don't grow without bound
  const u = guestUsage.get(key);
  if (!u || u.day !== day) { guestUsage.set(key, { day, count: 1 }); return true; }
  if (u.count >= limit) return false;
  u.count++;
  return true;
}

function clientIp(request: Request) {
  return request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
}

/**
 * Takes one use of `kind` for whoever is calling. Returns false once today's allowance is spent.
 * If the Supabase check itself fails (for example the migration isn't applied yet), falls back to the guest limit.
 */
export async function takeAiQuota(request: Request, kind: AiKind): Promise<boolean> {
  const limits = AI_LIMITS[kind];
  const supabase = await getServerSupabase();
  const user = supabase ? (await supabase.auth.getUser()).data.user : null;
  if (supabase && user) {
    const { data, error } = await supabase.rpc('consume_ai_quota', { p_kind: kind, p_limit: limits.user });
    if (!error) return data === true;
    console.error('consume_ai_quota failed, using the guest limit', error.message);
    return takeGuest(`${kind}:user:${user.id}`, limits.guest);
  }
  return takeGuest(`${kind}:ip:${clientIp(request)}`, limits.guest);
}
