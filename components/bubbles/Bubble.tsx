import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, MouseEventHandler, Ref } from 'react';
import type { BubbleData, BubbleKind } from '../../lib/bubbles.ts';
import { placeVars, SLOT } from './scene';

/**
 * バブルの中の作品の画面と、押しボタンの見せ方の案（2026-11-25 本人に見比べてもらう。決まったら1つに絞る）。
 * - a: 濃い額 … 画面を暗い額に入れ、ボタンを濃い紺にする
 * - b: ガラスに沈める … 画面に青い色と縁のぼかしをかけて玉になじませ、ボタンを藍と紫のグラデーションにする
 * - c: 端末風 … 画面をノートパソコン風の枠に入れ、ボタンを濃い瑠璃色にする
 */
export type BubbleLook = 'a' | 'b' | 'c';

const PREVIEW: Record<BubbleLook, string> = {
  a: 'top-[23%] w-[60%] rounded-xl bg-[#060a1f] p-[2.5%] shadow-[0_16px_40px_rgb(2_4_20/0.85)] ring-1 ring-[#a8b4ff]/55',
  b: 'top-[24%] w-[58%] rounded-lg shadow-[0_10px_30px_rgb(4_8_26/0.5)] ring-1 ring-white/25',
  c: 'top-[22%] w-[60%] rounded-t-lg bg-[#05081a] px-[2.5%] pt-[2.5%] pb-[3%] shadow-[0_18px_40px_rgb(2_4_20/0.85)] ring-1 ring-white/25',
};
const PILL: Record<BubbleLook, string> = {
  a: 'bg-[#080c28]/92 ring-1 ring-[#aab4ff]/55 shadow-[0_8px_24px_rgb(2_4_20/0.7)]',
  b: 'bg-gradient-to-r from-[#1f2c86] to-[#3b2190] ring-1 ring-white/35 shadow-[0_0_22px_rgb(110_120_255/0.55)]',
  c: 'bg-[#1b3a9e] ring-1 ring-white/45 shadow-[0_8px_24px_rgb(2_4_20/0.6)]',
};

type Props = {
  look?: BubbleLook;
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
export function Bubble({ data, ref, popping = false, float = false, onClick, look = 'a' }: Props) {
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
          <span className={`absolute left-1/2 -translate-x-1/2 -rotate-3 ${PREVIEW[look]}`}>
            <span
              className={`relative block overflow-hidden ${look === 'b' ? 'rounded-lg [mask-image:radial-gradient(120%_120%_at_50%_45%,#000_55%,transparent_100%)]' : 'rounded-md'}`}
            >
              <Image
                src={data.image.src}
                alt=""
                width={data.image.width}
                height={data.image.height}
                sizes="220px"
                className="block w-full"
              />
              {look === 'b' && (
                <span className="absolute inset-0 bg-gradient-to-b from-[#3a4fd6]/25 via-transparent to-[#0a1230]/45" />
              )}
            </span>
            {/* 端末風: ノートパソコンの台 */}
            {look === 'c' && (
              <span className="absolute top-full left-1/2 block h-[7%] w-[116%] -translate-x-1/2 rounded-b-lg bg-gradient-to-b from-[#c9cfe6] to-[#7c84a6] shadow-[0_8px_18px_rgb(2_4_20/0.7)]" />
            )}
          </span>
        )}
        {/* 画面の上にもガラスの映り込みを重ねて、中に入っているように見せる */}
        <span aria-hidden="true" className="glass-shine absolute inset-[6%] rounded-full" />
        <span
          className={`absolute bottom-[15%] left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full py-2 pr-2 pl-5 whitespace-nowrap ${PILL[look]}`}
        >
          <span className="text-ink">
            <KindIcon kind={data.kind} />
          </span>
          <span className="text-left">
            <span className="block font-serif text-base tracking-[0.16em]">{data.label}</span>
            <span className={`block text-xs ${look === 'a' ? 'text-mute' : 'text-ink/85'}`}>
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
