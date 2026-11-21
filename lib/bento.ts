// Bento Grid のカードの大きさ（Tailwind の class）を決める。md 以上の3列が前提
/**
 * Bento Grid（大きさの違うカードを敷き詰める並べ方）の、カードごとの大きさを決める。
 * 先頭（いちばん新しい作品）を2×2の大きなカードにし、最後の行が余るときは最後のカードを広げて隙間をなくす。
 */
export function bentoSpans(count: number): string[] {
  return Array.from({ length: count }, (_, i) => {
    if (i === 0 && count === 2) return 'md:col-span-2';
    if (i === 0 && count > 2) return 'md:col-span-2 md:row-span-2';
    if (count > 3 && i === count - 1) {
      const rest = (count - 3) % 3;
      if (rest === 1) return 'md:col-span-3';
      if (rest === 2) return 'md:col-span-2';
    }
    return '';
  });
}
