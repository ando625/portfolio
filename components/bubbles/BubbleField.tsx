'use client';

import { useRouter } from 'next/navigation';
import { useLayoutEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from 'react';
import { initialLayout, step, type Pointer } from '../../lib/bubble-physics.ts';
import type { BubbleData } from '../../lib/bubbles.ts';
import { Bubble } from './Bubble';
import { DecorBubble } from './DecorBubble';
import { PopTransition } from './PopTransition';

/**
 * トップのバブルの動き（ADR-0005・docs/spec.md「トップのバブル」）。
 * - static: 動きを減らす設定のとき。止まったバブル。押すと弾けずにそのまま移る
 * - float: スマートフォン（幅が狭いとき）。縦に並べてゆっくり漂うだけ。タップで弾ける
 * - physics: それ以外。漂う・マウスで押すと逃げる・ぶつかって跳ね返る。押すと弾ける
 * サーバーで作る最初の HTML は static の形（ふつうのリンク）。ブラウザで動きを足す。
 */
type Mode = 'static' | 'float' | 'physics';

const REDUCE = '(prefers-reduced-motion: reduce)';
const NARROW = '(max-width: 767px)';
const FIELD_HEIGHT = 560;
const POP_MS = 520;

// 飾りの泡の大きさ（半径）と、動かないときの置き場所
const DECOR = [
  { r: 44, left: '6%', top: '12%' },
  { r: 26, left: '82%', top: '8%' },
  { r: 34, left: '88%', top: '62%' },
  { r: 18, left: '14%', top: '72%' },
  { r: 22, left: '70%', top: '84%' },
  { r: 30, left: '30%', top: '4%' },
];

// スマートフォンでは、大きなバブルに重ならないよう、小さい泡を端に3つだけ置く
const DECOR_NARROW = [
  { r: 16, left: '2%', top: '2%' },
  { r: 12, left: '90%', top: '8%' },
  { r: 20, left: '86%', top: '84%' },
];

const mainRadius = (count: number) => (count === 1 ? 165 : count === 2 ? 145 : 128);

function subscribe(onChange: () => void) {
  const lists = [REDUCE, NARROW].map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener('change', onChange));
  return () => lists.forEach((l) => l.removeEventListener('change', onChange));
}
function currentMode(): Mode {
  if (window.matchMedia(REDUCE).matches) return 'static';
  return window.matchMedia(NARROW).matches ? 'float' : 'physics';
}

export function BubbleField({ bubbles }: { bubbles: BubbleData[] }) {
  const router = useRouter();
  const mode = useSyncExternalStore(subscribe, currentMode, (): Mode => 'static');
  const fieldRef = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLElement | null)[]>([]);
  const [pop, setPop] = useState<{ x: number; y: number; index: number } | null>(null);
  const physics = mode === 'physics';
  const r = mainRadius(bubbles.length);

  useLayoutEffect(() => {
    const field = fieldRef.current;
    if (!physics || !field) return;
    let width = field.clientWidth;
    const bodies = initialLayout([...bubbles.map(() => r), ...DECOR.map((d) => d.r)], width, FIELD_HEIGHT);
    let pointer: Pointer = null;
    let raf = 0;
    let last = 0;
    let onScreen = true;

    const draw = () =>
      bodies.forEach((b, i) => {
        const el = els.current[i];
        if (el) el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`;
      });
    const tick = (now: number) => {
      step(bodies, width, FIELD_HEIGHT, (now - last) / 1000, pointer);
      last = now;
      draw();
      raf = requestAnimationFrame(tick);
    };
    // タブが隠れたときと、バブルが画面の外にあるときは止める
    const start = () => {
      if (raf || !onScreen || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      const rect = field.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => {
      pointer = null;
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const io = new IntersectionObserver(([entry]) => {
      onScreen = Boolean(entry?.isIntersecting);
      if (onScreen) start();
      else stop();
    });
    const ro = new ResizeObserver(() => {
      width = field.clientWidth;
    });

    draw();
    start();
    field.addEventListener('pointermove', onMove);
    field.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    io.observe(field);
    ro.observe(field);
    return () => {
      stop();
      field.removeEventListener('pointermove', onMove);
      field.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      io.disconnect();
      ro.disconnect();
    };
  }, [physics, bubbles, r]);

  const onBubbleClick = (e: MouseEvent<HTMLAnchorElement>, index: number, href: string) => {
    // 動きを減らす設定のときと、新しいタブで開く操作のときは、ふつうのリンクのまま
    if (mode === 'static' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (pop) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setPop({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, index });
    window.setTimeout(() => router.push(href), POP_MS);
  };

  return (
    <div
      ref={fieldRef}
      className={
        physics
          ? 'relative w-full'
          : 'relative flex flex-col items-center justify-center gap-10 py-10 md:min-h-[560px] md:flex-row'
      }
      style={physics ? { height: FIELD_HEIGHT } : undefined}
    >
      {bubbles.map((b, i) => (
        <Bubble
          key={b.kind}
          data={b}
          ref={(el) => {
            els.current[i] = el;
          }}
          popping={pop?.index === i}
          float={mode === 'float'}
          style={physics ? { position: 'absolute', left: 0, top: 0, width: r * 2, height: r * 2 } : undefined}
          onClick={(e) => onBubbleClick(e, i, b.href)}
        />
      ))}
      {(mode === 'float' ? DECOR_NARROW : DECOR).map((d, k) => (
        <DecorBubble
          key={k}
          ref={(el) => {
            els.current[bubbles.length + k] = el;
          }}
          size={d.r * 2}
          float={mode === 'float'}
          style={
            physics
              ? { position: 'absolute', left: 0, top: 0 }
              : { position: 'absolute', left: d.left, top: d.top, animationDelay: `${-k * 1.3}s` }
          }
        />
      ))}
      <PopTransition at={pop} />
    </div>
  );
}
