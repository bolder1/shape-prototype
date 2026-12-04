'use client';
// Takeaways: the lesson in three cards that flip over on their own, one after another, so nothing waits on a tap.
import { useEffect } from 'react';
import { motion } from 'motion/react';
import { springs } from '@shape/ui';
import { Button } from '@/components/base/buttons/button';
import { FAMILY, NibSays, StageTitle } from '../kit';
import { play } from '@/lib/sound';

export function Takeaways({ items, onDone }: { items: { title: string; body: string }[]; onDone: () => void }) {
  // One soft flip sound per card as it turns.
  useEffect(() => {
    const timers = items.map((_, i) => setTimeout(() => play('flip'), 150 + i * 250));
    return () => timers.forEach(clearTimeout);
  }, [items]);
  return (
    <div className="flex flex-col gap-6">
      <StageTitle eyebrow="Takeaways" title={`${items.length} things to keep`} />
      <div className="grid gap-4 sm:grid-cols-3" style={{ perspective: 900 }}>
        {items.map((it, i) => (
          <motion.div key={it.title}
            initial={{ rotateY: 180 }} animate={{ rotateY: 0 }} transition={{ ...springs.gentle, delay: 0.15 + i * 0.25 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-48 text-left">
            {/* front */}
            <span className="absolute inset-0 flex flex-col gap-2 overflow-hidden rounded-2xl bg-primary p-5 shadow-md ring-1 ring-secondary ring-inset" style={{ backfaceVisibility: 'hidden' }}>
              <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: FAMILY[i % 4] }} />
              <span className="text-display-xs font-bold tabular-nums" style={{ color: FAMILY[i % 4] }}>{i + 1}</span>
              <span className="text-lg font-semibold text-primary">{it.title}</span>
              <span className="text-sm text-tertiary">{it.body}</span>
            </span>
            {/* back */}
            <span aria-hidden className="absolute inset-0 grid place-items-center rounded-2xl bg-brand-solid text-display-sm font-bold text-white/30" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>?</span>
          </motion.div>
        ))}
      </div>
      <NibSays mood="cheer">That’s the whole lesson. Time to prove it, fast.</NibSays>
      <div className="flex justify-end">
        <Button size="xl" onPress={onDone}>Start the rapid quiz</Button>
      </div>
    </div>
  );
}
