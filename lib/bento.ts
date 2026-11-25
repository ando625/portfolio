// Bento Grid（大きさの違うカードを敷き詰める並べ方）。md 以上の6列のマス目が前提（AURORA GLASS のデザイン案）
export type BentoSize = 'feature' | 'compact';
export type BentoCell = { size: BentoSize; span: string };

/**
 * カードごとの大きさを決める。先頭の2件（新しい作品）を大きなカード（3列ずつ）にし、残りは3件ずつ（2列ずつ）並べる。
 * 最後の行が余るときは、残りのカードを広げて隙間をなくす。
 */
export function bentoLayout(count: number): BentoCell[] {
  if (count === 1) return [{ size: 'feature', span: 'md:col-span-6' }];
  const rest = count - 2;
  const lastRowStart = 2 + Math.floor((rest - 1) / 3) * 3;
  const inLastRow = count - lastRowStart;
  return Array.from({ length: count }, (_, i): BentoCell => {
    if (i < 2) return { size: 'feature', span: 'md:col-span-3' };
    if (i >= lastRowStart && inLastRow === 1) return { size: 'compact', span: 'md:col-span-6' };
    if (i >= lastRowStart && inLastRow === 2) return { size: 'compact', span: 'md:col-span-3' };
    return { size: 'compact', span: 'md:col-span-2' };
  });
}
