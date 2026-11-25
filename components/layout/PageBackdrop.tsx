import Image from 'next/image';
import type { CSSProperties } from 'react';

/**
 * トップ以外のページに敷く背景（AURORA GLASS。サイト全体の見た目をそろえる）。
 * 上にオーロラ、ページの端に小さなガラス玉をいくつか置き、ゆっくり漂わせる（動きを減らす設定では止まる）。
 * 玉は本文と重ならないよう、画面の左右の端に寄せる。読み上げソフトには読ませず、押せない。
 */
type Orb = { src: string; size: number; top: string; left?: string; right?: string; delay: number; wide?: boolean };

const ORBS: Orb[] = [
  { src: '/bubbles/glass-deco-12.webp', size: 140, top: '96px', right: '7%', delay: 0 },
  { src: '/bubbles/glass-deco-04.webp', size: 44, top: '300px', right: '20%', delay: 2.2, wide: true },
  { src: '/bubbles/glass-deco-03.webp', size: 54, top: '18%', left: '1.6%', delay: 1.1, wide: true },
  { src: '/bubbles/glass-deco-09.webp', size: 62, top: '34%', right: '1.4%', delay: 3.4, wide: true },
  { src: '/bubbles/glass-deco-06.webp', size: 40, top: '52%', left: '2.4%', delay: 0.6, wide: true },
  { src: '/bubbles/glass-deco-08.webp', size: 48, top: '68%', right: '2.6%', delay: 2.8, wide: true },
  { src: '/bubbles/glass-deco-10.webp', size: 56, top: '84%', left: '1.4%', delay: 1.7, wide: true },
];

export function PageBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[440px] [mask-image:linear-gradient(to_bottom,#000_55%,transparent)] md:h-[34vw] md:max-h-[560px]">
        <Image src="/bubbles/aurora.webp" alt="" fill sizes="100vw" className="object-cover object-top opacity-80" />
      </div>
      {ORBS.map((o) => (
        <Image
          key={o.src}
          src={o.src}
          alt=""
          width={240}
          height={240}
          style={
            {
              top: o.top,
              left: o.left,
              right: o.right,
              width: `min(${o.size}px, ${(o.size / 14).toFixed(1)}vw)`,
              animationDelay: `${o.delay}s`,
            } as CSSProperties
          }
          className={`bubble-float absolute h-auto opacity-85 ${o.wide ? 'hidden md:block' : 'opacity-70 md:opacity-90'}`}
        />
      ))}
    </div>
  );
}
