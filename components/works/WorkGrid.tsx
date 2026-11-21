import { bentoSpans } from '../../lib/bento.ts';
import type { Work } from '../../types/work.ts';
import { type CardSize, WorkCard } from './WorkCard';

function sizeOf(span: string): CardSize {
  if (span.includes('row-span-2')) return 'large';
  if (span.includes('col-span-')) return 'wide';
  return 'normal';
}

export function WorkGrid({ works, layout = 'grid' }: { works: Work[]; layout?: 'grid' | 'bento' }) {
  if (works.length === 0) {
    return <p className="text-mute mt-10">公開中の作品は、まだありません。</p>;
  }
  const spans = layout === 'bento' ? bentoSpans(works.length) : [];
  return (
    <ul className="mt-10 grid gap-6 md:grid-cols-3">
      {works.map((w, i) => (
        <li key={w.slug} className={spans[i] ?? ''}>
          <WorkCard work={w} size={sizeOf(spans[i] ?? '')} />
        </li>
      ))}
    </ul>
  );
}
