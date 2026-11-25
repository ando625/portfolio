import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, MouseEventHandler, Ref } from 'react';
import type { BubbleData, BubbleKind } from '../../lib/bubbles.ts';
import { placeVars, SLOT } from './scene';

type Props = {
  data: BubbleData;
  ref?: Ref<HTMLAnchorElement>;
  popping?: boolean;
  float?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

// バブルの種類ごとのガラスの素材（AI で作った透明な WebP。docs/design-assets.md）。
const GLASS: Record<BubbleKind, string> = {
  'web-app': '/bubbles/glass-main-blue.webp',
  design: '/bubbles/glass-main-purple.webp',
  'ai-motion': '/bubbles/glass-main-green.webp',
};

function KindIcon({ kind }: { kind: BubbleKind }) {
  if (kind !== 'web-app') return null;
  // 重なった画面（WEB / APP）
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" strokeLinejoin="round" />
      <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" strokeLinejoin="round" />
    </svg>
  );
}

/** 作品のガラスのバブル1つ。ふつうのリンクなので、動きが無くても押せば移る */
export function Bubble({ data, ref, popping = false, float = false, onClick }: Props) {
  const glass = GLASS[data.kind];
  // スマートフォンでは縦に並べ、広い画面では完成イメージの場所に置く（scene.ts）
  const style = placeVars(SLOT[data.kind]) as CSSProperties;
  return (
    <Link
      ref={ref}
      href={data.href}
      onClick={onClick}
      style={style}
      aria-label={`${data.label}（${data.sub}）の制作実績 ${data.count}件`}
      className={`group relative z-10 block size-[min(84vw,360px)] shrink-0 rounded-full md:absolute md:top-[var(--t)] md:left-[var(--l)] md:size-[var(--d)] ${float ? 'bubble-float' : ''}`}
    >
      <span
        className={`relative block size-full transition-[transform,opacity] duration-300 ease-out ${
          popping ? 'scale-125 opacity-0' : 'group-hover:scale-[1.03] group-focus-visible:scale-[1.03]'
        }`}
      >
        {/* ガラスの玉（画像は玉が枠の 92% ほどなので、少し大きく描いて枠いっぱいにする） */}
        <Image
          src={glass}
          alt=""
          fill
          sizes="(min-width: 768px) 35vw, 84vw"
          className="scale-[1.08] object-contain drop-shadow-[0_24px_40px_rgb(4_8_26/0.6)]"
        />
        {/* ガラスの中に浮かぶ作品の画面 */}
        {data.image && (
          <span className="absolute top-[24%] left-1/2 w-[58%] -translate-x-1/2 -rotate-3 overflow-hidden rounded-lg shadow-[0_12px_30px_rgb(4_8_26/0.55)] ring-1 ring-white/40">
            <Image
              src={data.image.src}
              alt=""
              width={data.image.width}
              height={data.image.height}
              sizes="220px"
              className="block w-full"
            />
          </span>
        )}
        {/* 画面の上にもガラスの映り込みを重ねて、中に入っているように見せる */}
        <span aria-hidden="true" className="glass-shine absolute inset-[6%] rounded-full" />
        <span className="bg-night/55 absolute bottom-[15%] left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full py-2 pr-2 pl-5 whitespace-nowrap shadow-lg ring-1 ring-white/15">
          <span className="text-ink">
            <KindIcon kind={data.kind} />
          </span>
          <span className="text-left">
            <span className="block font-serif text-base tracking-[0.16em]">{data.label}</span>
            <span className="text-mute block text-xs">
              {data.sub}・{data.count}件
            </span>
          </span>
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-full ring-1 ring-white/50 transition-colors group-hover:bg-white/15"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M5 12h14m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
      </span>
    </Link>
  );
}
