import Image from 'next/image';
import type { CSSProperties, Ref } from 'react';

// 飾りの泡の素材（AI で作った透明な WebP。docs/design-assets.md）
const SRC = {
  small: '/bubbles/bubble-small.webp',
  flower: '/bubbles/bubble-flower.webp',
} as const;

export type DecorKind = keyof typeof SRC;

/** 飾りの泡。作品も文字も入れない。読み上げソフトに読ませず、Tab でも止まらない（ADR-0005） */
export function DecorBubble({
  ref,
  size,
  kind = 'small',
  style,
  float = false,
}: {
  ref?: Ref<HTMLDivElement>;
  size: number;
  kind?: DecorKind;
  style?: CSSProperties;
  float?: boolean;
}) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none ${float ? 'bubble-float' : ''}`}
      style={{ width: size, height: size, ...style }}
    >
      <Image
        src={SRC[kind]}
        alt=""
        width={size}
        height={size}
        sizes={`${size}px`}
        className={`size-full scale-[1.08] object-contain ${kind === 'small' ? 'opacity-80' : ''}`}
      />
    </div>
  );
}
