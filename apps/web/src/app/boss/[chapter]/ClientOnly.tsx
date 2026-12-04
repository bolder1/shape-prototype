'use client';
import dynamic from 'next/dynamic';
import type { BossBrief } from '@shape/content/boss';

// Drafts and results live in this browser, so the screen renders on the client only.
const BossScreen = dynamic(() => import('@/features/boss/BossScreen').then(m => m.BossScreen), {
  ssr: false,
  loading: () => <div className="min-h-dvh bg-secondary" aria-busy="true" />,
});

export function ClientOnly({ brief }: { brief: BossBrief }) {
  return <BossScreen brief={brief} />;
}
