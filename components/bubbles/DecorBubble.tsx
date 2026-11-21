import type { CSSProperties, Ref } from 'react';

/** 飾りの泡。文字も作品も入れない。読み上げソフトに読ませず、Tab でも止まらない（ADR-0005） */
export function DecorBubble({
  ref,
  size,
  style,
  float = false,
}: {
  ref?: Ref<HTMLDivElement>;
  size: number;
  style?: CSSProperties;
  float?: boolean;
}) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`glass-bubble glass-bubble--small pointer-events-none ${float ? 'bubble-float' : ''}`}
      style={{ width: size, height: size, ...style }}
    >
      <span className="glass-shine absolute inset-0 rounded-full" />
    </div>
  );
}
