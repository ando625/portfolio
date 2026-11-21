'use client';

import { useRouter } from 'next/navigation';
import { useLayoutEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from 'react';
import { initialLayout, step, type Pointer } from '../../lib/bubble-physics.ts';
import type { BubbleData } from '../../lib/bubbles.ts';
import { Bubble } from './Bubble';
import { DecorBubble, type DecorKind } from './DecorBubble';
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
const FIELD_HEIGHT = 600;
const POP_MS = 520;

type Decor = { r: number; left: string; top: string; kind?: DecorKind };

// 飾りの泡の大きさ（半径）と、動かないときの置き場所。先頭は花の模様の大きめの泡（ADR-0005）
const DECOR: Decor[] = [
  { r: 92, left: '64%', top: '2%', kind: 'flower' },
  { r: 40, left: '4%', top: '10%' },
  { r: 26, left: '86%', top: '58%' },
  { r: 34, left: '8%', top: '74%' },
  { r: 20, left: '70%', top: '86%' },
  { r: 28, left: '36%', top: '2%' },
];

// スマートフォンでは、大きなバブルに重ならないよう、端に小さく置く
const DECOR_NARROW: Decor[] = [
  { r: 44, left: '72%', top: '-4%', kind: 'flower' },
  { r: 16, left: '2%', top: '4%' },
  { r: 20, left: '84%', top: '86%' },
];

const mainRadius = (count: number) => (count === 1 ? 185 : count === 2 ? 150 : 130);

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

  const hint =
    mode === 'physics'
      ? 'バブルに触れてみてください（近づくと逃げて、ぶつかり合います）'
      : mode === 'float'
        ? 'バブルをタップすると、制作実績へ移ります'
        : 'バブルを押すと、制作実績へ移ります';

  return (
    <>
      <div
        ref={fieldRef}
        className={
          physics
            ? 'relative w-full'
            : 'relative flex flex-col items-center justify-center gap-10 py-10 md:min-h-[600px] md:flex-row'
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
            kind={d.kind}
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
      <p className="text-mute mt-2 flex items-center gap-3 text-sm">
        {mode === 'physics' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 36"
            className="h-7 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="2" y="2" width="20" height="32" rx="10" />
            <path d="M12 8v6" strokeLinecap="round" />
          </svg>
        )}
        {hint}
      </p>
    </>
  );
}
