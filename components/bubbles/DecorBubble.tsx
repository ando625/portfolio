import Image from 'next/image';
import type { CSSProperties, Ref } from 'react';
import type { DecorItem, DecorKind } from './scene';
import { placeVars } from './scene';

// 飾りの泡の素材（AI で作った透明な WebP。docs/design-assets.md）
const SRC: Record<DecorKind, string> = {
  small: '/bubbles/bubble-small.webp',
  flower: '/bubbles/glass-main-flower.webp',
  purple: '/bubbles/glass-main-purple.webp',
  green: '/bubbles/glass-main-green.webp',
  glass: '',
};

/** 飾りの泡。作品も文字も入れない。読み上げソフトに読ませず、Tab でも止まらない（ADR-0005） */
export function DecorBubble({
  ref,
  item,
  float = false,
  turn,
}: {
  ref?: Ref<HTMLDivElement>;
  item: DecorItem;
  float?: boolean;
  /** オープニングで出る順番（0 から） */
  turn: number;
}) {
  const narrow = item.narrow;
  const style = {
    ...placeVars(item),
    '--nl': narrow?.left ?? '0',
    '--nt': narrow?.top ?? '0',
    '--nd': narrow?.size ?? '0',
  } as CSSProperties;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={style}
      className={`pointer-events-none absolute top-[var(--nt)] left-[var(--nl)] size-[var(--nd)] md:top-[var(--t)] md:left-[var(--l)] md:block md:size-[var(--d)] ${narrow ? '' : 'hidden'} ${float ? 'bubble-float' : ''}`}
    >
      <Image
        src={item.src ?? SRC[item.kind]}
        alt=""
        width={400}
        height={400}
        sizes="(min-width: 768px) 28vw, 30vw"
        loading="eager"
        style={{ '--turn': turn } as CSSProperties}
        className={`intro-ball size-full scale-[1.08] object-contain ${item.kind === 'small' ? 'opacity-80' : ''}`}
      />
    </div>
  );
}
