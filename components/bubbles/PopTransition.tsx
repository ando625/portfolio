'use client';

import { useEffect, useState } from 'react';

/** 弾けたバブルの位置から、円が広がって画面を覆う（clip-path）。覆い終わるころにページを移る */
export function PopTransition({ at }: { at: { x: number; y: number } | null }) {
  const [grown, setGrown] = useState(false);
  useEffect(() => {
    if (!at) return;
    // 一度小さい円で描いてから広げる（そうしないと動きが見えない）
    const id = requestAnimationFrame(() => setGrown(true));
    return () => cancelAnimationFrame(id);
  }, [at]);
  if (!at) return null;
  return (
    <div
      aria-hidden="true"
      className="bg-night pointer-events-none fixed inset-0 z-50 transition-[clip-path] duration-500 ease-in"
      style={{ clipPath: `circle(${grown ? '150vmax' : '0px'} at ${at.x}px ${at.y}px)` }}
    />
  );
}
