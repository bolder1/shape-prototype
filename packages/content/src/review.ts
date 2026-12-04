// Turns an episode's questions and mini-game cards into review-deck exercises. No lesson data imported, so the
// episode player can use it without bundling every lesson.
import type { Episode } from './episode';
import type { Exercise } from './schema';

/** How each tile-building game words a round when it comes back in the review deck. */
const ROUND_REVIEW: Record<string, { prompt: (p: string) => string; why: (strong: string) => string }> = {
  'question-forge': { prompt: p => p.replace(/^Turn (.+) into a research question\.$/, 'Which is the strongest research question to replace $1?'), why: s => `“${s}” is open and about real behaviour.` },
  'button-forge': { prompt: p => `${p}: which label is best?`, why: s => `“${s}” names the action, so it makes sense without rereading the question.` },
  'voice-fit': { prompt: () => 'Which positioning statement is strongest?', why: s => `“${s}” names the audience, the need, the benefit and the alternative it beats.` },
  'proto-scope': { prompt: () => 'Which question can a prototype answer best?', why: s => `“${s}” names who, the task and how you’d know it worked.` },
  'job-forge': { prompt: p => `${p}: which job story is strongest?`, why: s => `“${s}” names the situation and the progress wanted, not a feature.` },
};

/**
 * Finds any reviewable exercise by id: a classic lesson step, or an episode question / mini-game card
 * (ids like "quiz.q1", "game.g3"), turned into a pick so the review deck can replay it.
 */
/** An episode question or mini-game card (ids like "quiz.q1", "game.g3") as a pick, so the review deck can replay it. */
export function episodeExercise(ep: Episode, exerciseId: string): Exercise | undefined {
  const [stage, id] = exerciseId.split('.');
  if (stage === 'game') {
    // A tile-building round comes back as "pick the strongest version" (a research question, or a button label).
    const round = ep.game.rounds?.find(r => r.id === id);
    if (round) {
      const strong = round.answer.join(' ');
      const opts = [strong, ...round.weak].map((label, i) => ({ id: `o${i}`, label }));
      const order = [1, 0, 2, 3].filter(i => i < opts.length).map(i => opts[i]);   // the right answer isn't always first
      const words = ROUND_REVIEW[ep.game.id] ?? ROUND_REVIEW['question-forge'];
      return { type: 'pick', id: exerciseId, prompt: words.prompt(round.prompt), options: order, correct: 'o0', explanation: words.why(strong) };
    }
    const card = ep.game.cards.find(c => c.id === id);
    if (!card) return undefined;
    const lane = ep.game.lanes.find(l => l.id === card.lane)!;
    return { type: 'pick', id: exerciseId, prompt: `“${card.label}”: which is it?`, options: ep.game.lanes.map(l => ({ id: l.id, label: l.label })),
      correct: card.lane, explanation: `${lane.label}: ${lane.hint.toLowerCase()}.${card.note ? ` ${card.note}` : ''}` };
  }
  const pool = { check: ep.check, gap: [ep.gap], quiz: ep.quiz.questions, ladder: ep.ladder }[stage];
  const q = pool?.find(x => x.id === id);
  return q && { type: 'pick', id: exerciseId, prompt: q.prompt, options: q.options, correct: q.correct, explanation: q.explanation };
}
