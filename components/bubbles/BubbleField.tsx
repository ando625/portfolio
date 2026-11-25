'use client';

import { useRouter } from 'next/navigation';
import { useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type MouseEvent } from 'react';
import { step, type Body, type Pointer } from '../../lib/bubble-physics.ts';
import type { BubbleData } from '../../lib/bubbles.ts';
import { Bubble, type BubbleLook } from './Bubble';
import { DecorBubble } from './DecorBubble';
import { PopTransition } from './PopTransition';
import { decorFor, LEFT_WALL, SLOT, TOP_WALL_PX, type Place } from './scene';

/**
 * トップのバブルの動き（ADR-0005・docs/spec.md「トップのバブル」）。
 * 置き場所は CSS だけで決まる（scene.ts）。動きが無くても、完成イメージと同じ構図になる。
 * - static: 動きを減らす設定のとき。止まったバブル。押すと弾けずにそのまま移る
 * - float: スマートフォン（幅が狭いとき）。縦に並べてゆっくり漂うだけ。タップで弾ける
 * - physics: それ以外。元の位置のまわりを漂い、マウスで押すと逃げ、ぶつかって跳ね返る。押すと弾ける
 */
type Mode = 'static' | 'float' | 'physics';

const REDUCE = '(prefers-reduced-motion: reduce)';
const NARROW = '(max-width: 767px)';
const POP_MS = 520;
// ぶつかる大きさは、見た目より少し小さくする（玉の縁は透けているので、少し重なって見えても自然）
const HIT = 0.85;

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
  // 見比べ用のデザイン案（決まったら消す）
  const [look, setLook] = useState<BubbleLook>('a');
  const decor = useMemo(() => decorFor(bubbles.map((b) => b.kind)), [bubbles]);
  const places: Place[] = useMemo(() => [...bubbles.map((b) => SLOT[b.kind]), ...decor], [bubbles, decor]);

  useLayoutEffect(() => {
    const field = fieldRef.current;
    if (mode !== 'physics' || !field) return;
    let width = 0;
    let height = 0;
    let bodies: Body[] = [];
    let pointer: Pointer = null;
    let raf = 0;
    let last = 0;
    let onScreen = true;

    const draw = () =>
      bodies.forEach((b, i) => {
        const el = els.current[i];
        const r = b.r / HIT;
        if (el) el.style.transform = `translate3d(${b.x - r}px, ${b.y - r}px, 0)`;
      });
    // 1画面目の大きさから、元の位置と大きさを px にする（大きさが変わったら作り直す）
    const setup = () => {
      width = field.clientWidth;
      height = field.clientHeight;
      bodies = places.map((p, i) => {
        const r = (p.d * width) / 2;
        const el = els.current[i];
        if (el) {
          el.style.left = '0px';
          el.style.top = '0px';
          el.style.width = el.style.height = `${r * 2}px`;
        }
        const hx = p.cx * width;
        const hy = p.cy * width;
        return { x: hx, y: hy, vx: 0, vy: 0, r: r * HIT, hx, hy, phase: i * 1.7 };
      });
      draw();
    };
    const tick = (now: number) => {
      step(
        bodies,
        { left: width * LEFT_WALL, top: TOP_WALL_PX, right: width, bottom: height },
        (now - last) / 1000,
        pointer,
      );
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
      if (field.clientWidth !== width) setup();
    });

    const elements = els.current;
    setup();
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
      // 動きをやめたら、CSS の置き場所に戻す
      elements.forEach((el) => {
        if (!el) return;
        el.style.left = el.style.top = el.style.width = el.style.height = el.style.transform = '';
      });
    };
  }, [mode, places]);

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
    <div
      ref={fieldRef}
      className="relative flex flex-col items-center gap-10 pt-10 pb-6 md:absolute md:inset-0 md:block md:p-0"
    >
      {bubbles.map((b, i) => (
        <Bubble
          key={b.kind}
          data={b}
          ref={(el) => {
            els.current[i] = el;
          }}
          look={look}
          popping={pop?.index === i}
          float={mode === 'float'}
          onClick={(e) => onBubbleClick(e, i, b.href)}
        />
      ))}
      {decor.map((d, k) => (
        <DecorBubble
          key={`${d.kind}-${k}`}
          item={d}
          ref={(el) => {
            els.current[bubbles.length + k] = el;
          }}
          float={mode === 'float'}
        />
      ))}
      <p className="text-mute z-20 flex items-center gap-3 text-sm md:absolute md:top-[33cqw] md:left-[9.3cqw] md:text-[max(0.75rem,0.95cqw)] md:leading-7">
        {mode === 'physics' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 36"
            className="h-8 w-5 shrink-0"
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
      <PopTransition at={pop} />
      {/* 見比べ用の切り替え（本人がデザインを決めたら消す） */}
      <div className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-[#060a1f]/90 p-1.5 pl-4 text-sm shadow-xl ring-1 ring-white/25">
        <span className="text-mute">デザイン案</span>
        {(
          [
            ['a', 'A 濃い額'],
            ['b', 'B ガラスに沈める'],
            ['c', 'C 端末風'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={look === key}
            onClick={() => setLook(key)}
            className={`rounded-full px-3 py-1.5 ${look === key ? 'bg-ruri text-night font-bold' : 'text-ink hover:bg-white/10'}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
