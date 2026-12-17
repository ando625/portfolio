import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, MouseEventHandler, Ref } from 'react';
import type { BubbleData, BubbleKind } from '../../lib/bubbles.ts';
import { placeVars, SLOT } from './scene';

// バブルの中の作品の画面は、ノートパソコン風の枠に入れ、押しボタンは濃い瑠璃色にする（2026-11-25 本人が3案から「端末風」を選んだ）
const PREVIEW =
  'top-[22%] w-[60%] rounded-t-lg bg-[#05081a] px-[2.5%] pt-[2.5%] pb-[3%] shadow-[0_18px_40px_rgb(2_4_20/0.85)] ring-1 ring-white/25';
const PILL = 'bg-[#1b3a9e] ring-1 ring-white/45 shadow-[0_8px_24px_rgb(2_4_20/0.6)]';

type Props = {
  data: BubbleData;
  ref?: Ref<HTMLAnchorElement>;
  popping?: boolean;
  float?: boolean;
  /** オープニングで出る順番（0 から） */
  turn: number;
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
export function Bubble({ data, ref, popping = false, float = false, turn, onClick }: Props) {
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
        style={{ '--turn': turn } as CSSProperties}
        className={`intro-ball relative block size-full transition-[transform,opacity] duration-300 ease-out ${
          popping ? 'scale-125 opacity-0' : 'group-hover:scale-[1.03] group-focus-visible:scale-[1.03]'
        }`}
      >
        {/* ガラスの玉（画像は玉が枠の 92% ほどなので、少し大きく描いて枠いっぱいにする） */}
        {/* 影は外側の箱に付ける（透かしの mask と同じ箱に付けると、影が四角く切れて枠のように見えるため） */}
        <span className="absolute inset-0 drop-shadow-[0_24px_40px_rgb(4_8_26/0.6)]">
          <Image
            src={glass}
            alt=""
            fill
            sizes="(min-width: 768px) 35vw, 84vw"
            className="work-glass scale-[1.08] object-contain"
          />
        </span>
        {/* ガラスの中に浮かぶ作品の画面 */}
        {data.image && (
          <span className={`absolute left-1/2 -translate-x-1/2 -rotate-3 ${PREVIEW}`}>
            <span className="relative block overflow-hidden rounded-md">
              <Image
                src={data.image.src}
                alt=""
                width={data.image.width}
                height={data.image.height}
                sizes="220px"
                className="block w-full"
              />
            </span>
            {/* ノートパソコンの台 */}
            <span className="absolute top-full left-1/2 block h-[7%] w-[116%] -translate-x-1/2 rounded-b-lg bg-gradient-to-b from-[#c9cfe6] to-[#7c84a6] shadow-[0_8px_18px_rgb(2_4_20/0.7)]" />
          </span>
        )}
        {/* 画面の上にもガラスの映り込みを重ねて、中に入っているように見せる */}
        <span aria-hidden="true" className="glass-shine absolute inset-[6%] rounded-full" />
        <span
          className={`absolute bottom-[15%] left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full py-2 pr-2 pl-5 whitespace-nowrap ${PILL}`}
        >
          <span className="text-ink">
            <KindIcon kind={data.kind} />
          </span>
          <span className="text-left">
            <span className="block font-serif text-base tracking-[0.16em]">{data.label}</span>
            <span className="text-ink/85 block text-xs">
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
