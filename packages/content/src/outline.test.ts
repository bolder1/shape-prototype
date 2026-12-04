import { describe, expect, it } from 'vitest';
import { BOSSES, CONTENT, EPISODES, EPISODE_MINUTES, dailyBrief } from './index';
import { BOSS_OUTLINE, OUTLINE, dailyNumber, nextAfter } from './light';

describe('outline (the light index)', () => {
  it('matches CONTENT and BOSSES; if not, run: npm run outline -w @shape/content', () => {
    expect(OUTLINE).toEqual(Object.fromEntries(Object.entries(CONTENT).map(([c, ls]) => [c, ls.map(l => ({ id: l.id, title: l.title, minutes: EPISODES[l.id] ? EPISODE_MINUTES : l.minutes }))])));
    expect(BOSS_OUTLINE).toEqual(Object.fromEntries(Object.entries(BOSSES).map(([c, b]) => [c, { title: b.title, minutes: b.minutes }])));
  });

  it('keeps chapter order, so "next chapter" stays the same', () => {
    expect(Object.keys(OUTLINE)).toEqual(Object.keys(CONTENT));
  });

  it('walks lesson → boss → next chapter', () => {
    const [first, second] = Object.keys(OUTLINE);
    expect(nextAfter(first, 1)).toEqual({ kind: 'lesson', chapterId: first, n: 2 });
    expect(nextAfter(first, OUTLINE[first].length)).toEqual({ kind: 'boss', chapterId: first });
    expect(nextAfter(second, 1)?.chapterId).toBe(second);
  });

  it('numbers the daily brief the same way as the full package', () => {
    expect(dailyNumber('2026-11-25')).toBe(1);
    expect(dailyBrief('2026-12-04').number).toBe(dailyNumber('2026-12-04'));
  });
});
