'use client';
import { useMemo } from 'react';
import type { LessonContent } from '@shape/content/schema';
import type { Episode } from '@shape/content/episode';
import { OUTLINE, nextAfter } from '@shape/content/light';
import { EpisodePlayer } from '../episode/EpisodePlayer';
import { readProfile } from '../onboarding/storage';
import { chapterById } from '@shape/engine';
import { exerciseKey, useProgress } from '../progress/store';
import { LessonPlayer } from './LessonPlayer';

/** Next lesson: the rest of this chapter, then its project, then the next chapter that has content. */
function nextLessonOf(chapterId: string, n: number) {
  const next = nextAfter(chapterId, n);
  if (!next) return undefined;
  if (next.kind === 'boss') return { href: `/boss/${chapterId}`, label: 'Take on the chapter project' };
  if (next.chapterId === chapterId) return { href: `/learn/${chapterId}/${next.n}`, label: 'Next lesson' };
  return { href: `/learn/${next.chapterId}/1`, label: `Start: ${chapterById[next.chapterId].title}` };
}

/** `lesson` and `episode` come from the server page, so this client screen doesn't bundle every lesson. */
export function LessonScreen({ chapterId, n, lesson, episode }: { chapterId: string; n: number; lesson: LessonContent; episode?: Episode }) {
  const completeLesson = useProgress(s => s.completeLesson);
  const steps = useMemo(() => lesson.steps.map(ex => ({ key: exerciseKey(lesson.id, ex.id), exercise: ex })), [lesson]);
  const eyebrow = `${chapterById[chapterId].title} · Lesson ${n} of ${OUTLINE[chapterId].length}`;
  // Lessons with an episode play the rich format; the rest stay classic until their episode is written.
  if (episode) {
    return <EpisodePlayer key={lesson.id} episode={episode} title={lesson.title} eyebrow={eyebrow} name={readProfile()?.answers.name || 'You'}
      exitHref="/play" next={nextLessonOf(chapterId, n)} onComplete={(results, xp) => completeLesson(lesson.id, results, xp)} />;
  }
  return (
    <LessonPlayer
      key={lesson.id}
      eyebrow={`${chapterById[chapterId].title} · Lesson ${n} of ${OUTLINE[chapterId].length}`}
      steps={steps}
      exitHref="/play"
      next={nextLessonOf(chapterId, n)}
      onComplete={results => completeLesson(lesson.id, results)}
    />
  );
}
