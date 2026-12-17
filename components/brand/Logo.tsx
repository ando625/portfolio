import type { CSSProperties } from 'react';

/**
 * ando-studio のロゴ（2026-12-17 本人が12案から「看板の大文字」を選んだ）。
 * ANDO を大きく、STUDIO を下に幅をそろえて置く。線だけで描いた SVG で、フォントも画像も使わない。
 * LETTERS は左から1文字ずつ。main は白い線、shade は下へ消えていく線、sub は下の段の細い線。
 */
const LETTERS: { main?: string; shade?: string; sub?: string }[] = [
  { main: 'M4 100L46 3', shade: 'M46 3L88 100' },
  { main: 'M116 100V0M186 100V0', shade: 'M116 4L186 96' },
  { main: 'M214 100V0', shade: 'M214 4H238a46 46 0 0 1 0 92H214' },
  { main: 'M362 4a46 46 0 0 1 0 92', shade: 'M362 96a46 46 0 0 1 0 -92' },
  { sub: 'M0 132H36' },
  { sub: 'M75 122H65a4 4 0 0 0 -4 4V128a4 4 0 0 0 4 4H71a4 4 0 0 1 4 4V138a4 4 0 0 1 -4 4H61' },
  { sub: 'M128.8 122H144.8M136.8 122V142' },
  { sub: 'M198.6 122V134.5a7.5 7.5 0 0 0 15 0V122' },
  { sub: 'M267.4 122H272.4a10 10 0 0 1 0 20H267.4z' },
  { sub: 'M336.7 122V142' },
  { sub: 'M401 122a10 10 0 1 0 0.01 0z' },
];

// オープニングで、ネオンが灯る順番（左から順だと看板らしくないので、ばらばらにする）
const LIGHT_ORDER = [3, 0, 6, 2, 8, 5, 10, 1, 7, 4, 9];

type Props = {
  /** 線の濃淡の id。同じページに2つ以上置くときは、別の名前にする */
  id: string;
  className?: string;
  /** 下の段（STUDIO）の線の太さ。小さく置くときは太くして、つぶれないようにする */
  subWidth?: number;
};

/** 意味は、置く側の文字（aria-label など）で伝える */
export function Logo({ id, className, subWidth = 2.6 }: Props) {
  return (
    <svg aria-hidden="true" viewBox="-4 -4 420 152" fill="none" className={className}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
          <stop stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#7d9dff" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      {LETTERS.map((l, i) => (
        <g key={i} className="logo-letter" style={{ '--i': i, '--light': LIGHT_ORDER[i] } as CSSProperties}>
          {l.shade && <path d={l.shade} stroke={`url(#${id})`} strokeWidth="8" />}
          {l.main && <path d={l.main} stroke="#fff" strokeWidth="8" />}
          {l.sub && <path d={l.sub} stroke="#fff" strokeWidth={subWidth} />}
        </g>
      ))}
    </svg>
  );
}
