'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { workPath } from '../../lib/categories.ts';
import type { ImageMedia } from '../../types/work.ts';
import { Container } from '../layout/Container';

export type ScrollerItem = {
  slug: string;
  title: string;
  summary: string;
  label: string;
  cover: ImageMedia;
};

/**
 * トップの「作品をめぐる」（2026-12-02 本人が選んだ「2」。2026-12-06 見出しを「作品の世界」から変えた。世界中の作品と読まれないように）。
 * スクロールしている間、ガラス玉を画面に留め、玉の中の絵を作品ごとの絵（cover）に入れ替える。
 * - 作品の名前は、どれも常にリンクとして並べる（動きが無くても、全部の作品へ移れる）
 * - OS の「動きを減らす」設定のときは、入れ替えのときのフェードを止める
 */
export function WorkScroller({ items }: { items: ScrollerItem[] }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    // この区画の中で、どこまでスクロールしたか（0〜1）から、出す作品を決める
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      setActive(Math.min(items.length - 1, Math.floor(progress * items.length)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items.length]);

  const current = items[active];
  if (!current) return null;

  return (
    <section
      ref={ref}
      aria-labelledby="worlds-heading"
      className="relative"
      // 作品1つにつき、画面の6割ほどスクロールすると次へ移る
      style={{ height: `${items.length * 60 + 40}svh` }}
    >
      <div className="sticky top-0 flex h-[100svh] items-center pt-16">
        <Container className="grid w-full items-center gap-6 md:grid-cols-[1fr_1.1fr] md:gap-12">
          <div>
            <p className="text-ruri text-xs font-semibold tracking-[0.3em]">WORKS TOUR</p>
            <h2 id="worlds-heading" className="mt-2 text-2xl font-bold sm:text-3xl">
              作品をめぐる
            </h2>
            <ol className="mt-5 md:mt-8">
              {items.map((w, i) => (
                <li key={w.slug}>
                  <Link
                    href={workPath(w.slug)}
                    aria-current={i === active ? 'true' : undefined}
                    className={`flex items-baseline gap-4 py-1.5 transition-colors duration-500 motion-reduce:transition-none md:py-2 ${
                      i === active ? 'text-ink' : 'text-mute/60 hover:text-ink/80'
                    }`}
                  >
                    <span className="font-serif text-xs tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-base font-bold sm:text-xl">{w.title}</span>
                  </Link>
                </li>
              ))}
            </ol>
            {/* 出ている作品の説明。key を変えて、入れ替わるたびにふわっと出す */}
            <p key={current.slug} className="worlds-caption text-mute mt-4 min-h-[3.5rem] text-sm leading-7 md:mt-6">
              <span className="text-ink/80 mr-2 text-xs tracking-[0.2em]">{current.label}</span>
              {current.summary}
            </p>
          </div>

          <div className="relative mx-auto aspect-square w-[min(64vw,300px)] md:w-[min(42vw,540px)]">
            <span className="absolute inset-0 drop-shadow-[0_24px_40px_rgb(4_8_26/0.6)]">
              <Image
                src="/bubbles/glass-main-blue.webp"
                alt=""
                fill
                sizes="(min-width: 768px) 42vw, 64vw"
                className="work-glass scale-[1.08] object-contain"
              />
            </span>
            <span className="absolute inset-[12%] overflow-hidden rounded-full [mask-image:radial-gradient(circle,#000_60%,transparent_71%)]">
              {items.map((w, i) => (
                <Image
                  key={w.slug}
                  src={w.cover.src}
                  alt={i === active ? w.cover.alt : ''}
                  aria-hidden={i === active ? undefined : true}
                  fill
                  sizes="(min-width: 768px) 32vw, 50vw"
                  className={`object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                    i === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
                  }`}
                />
              ))}
            </span>
            <span aria-hidden="true" className="glass-shine absolute inset-[6%] rounded-full" />
          </div>
        </Container>
      </div>
    </section>
  );
}
