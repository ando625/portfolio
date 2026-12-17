import type { CSSProperties } from 'react';
import { bentoLayout } from '../../lib/bento.ts';
import type { Work } from '../../types/work.ts';
import { ShowcaseCard } from './ShowcaseCard';

// トップで使う、出てくる動きの順番（globals.css の [data-reveal='…']）。大きい2枚は左右から、残りは奥・下・右から
const MOTIONS = ['left', 'right', 'zoom', 'up', 'right'] as const;

/**
 * 制作実績の一覧。Bento Grid で、先頭の2件を大きく、残りを3件ずつ並べる（AURORA GLASS のデザイン案）
 * - varied: カードごとに違う方向から出す（トップだけ。2026-12-17 本人の依頼）。ふだんは全部下から出す
 */
export function WorkGrid({ works, varied = false }: { works: Work[]; varied?: boolean }) {
  if (works.length === 0) {
    return <p className="text-mute mt-10">公開中の作品は、まだありません。</p>;
  }
  const cells = bentoLayout(works.length);
  return (
    <ul className="mt-10 grid gap-6 md:grid-cols-6">
      {works.map((w, i) => (
        <li
          key={w.slug}
          className={cells[i]!.span}
          data-reveal={varied ? MOTIONS[i % MOTIONS.length] : 'up'}
          // 同じ行のカードは、少しずつずらして出す
          style={{ '--reveal-delay': `${(i < 2 ? i : (i - 2) % 3) * 90}ms` } as CSSProperties}
        >
          <ShowcaseCard work={w} size={cells[i]!.size} />
        </li>
      ))}
    </ul>
  );
}
