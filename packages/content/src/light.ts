// The small part of the content package that list screens need: chapter and lesson titles, boss titles, the daily
// brief number. Imports nothing heavy, so client code can use it without bundling every lesson.
// Use '@shape/content' (the full package) only where a screen really needs lesson bodies.
import { BOSS_OUTLINE, OUTLINE } from './outline.data';
export { BOSS_OUTLINE, OUTLINE, type BossOutline, type LessonOutline } from './outline.data';

export const hasContent = (chapterId: string) => !!OUTLINE[chapterId]?.length;

/** Next step after lesson `n` of a chapter: the rest of the chapter, then its boss, then the next chapter with content. */
export function nextAfter(chapterId: string, n: number): { kind: 'lesson' | 'boss'; chapterId: string; n?: number } | undefined {
  if (OUTLINE[chapterId]?.[n]) return { kind: 'lesson', chapterId, n: n + 1 };
  if (BOSS_OUTLINE[chapterId]) return { kind: 'boss', chapterId };
  const ids = Object.keys(OUTLINE);
  const next = ids[ids.indexOf(chapterId) + 1];
  return next ? { kind: 'lesson', chapterId: next, n: 1 } : undefined;
}

/** Day the Daily Brief started; brief 1 was this day. */
export const DAILY_EPOCH = '2026-11-25';
const toTime = (day: string) => Date.parse(`${day}T00:00:00Z`);
/** Brief number for a local `YYYY-MM-DD` day (1 on launch day). */
export const dailyNumber = (day: string) => Math.round((toTime(day) - toTime(DAILY_EPOCH)) / 86_400_000) + 1;

/** "fd.1-3" → { chapterId: "fd.1", n: 3 } */
export const parseLessonId = (id: string) => { const i = id.lastIndexOf('-'); return { chapterId: id.slice(0, i), n: Number(id.slice(i + 1)) }; };
/** A lesson's id, title and minutes, without its body. */
export const lessonOutlineById = (id: string) => { const { chapterId, n } = parseLessonId(id); return OUTLINE[chapterId]?.[n - 1]; };
