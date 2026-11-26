import Image from 'next/image';
import Link from 'next/link';
import { NavLinks } from './NavLinks';

export function Header() {
  return (
    <header className="border-line/60 relative z-30 border-b">
      {/* 完成イメージに合わせ、ロゴとメニューは画面の端に寄せる（本文より広い） */}
      <div className="flex h-16 w-full items-center justify-between px-4 sm:px-8 md:px-[6.6vw]">
        {/* ロゴ: 見出しと同じ明朝体に、小さなガラス玉を添える（2026-11-26 本人が決めた） */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 whitespace-nowrap sm:gap-3"
          aria-label="ando-studio（トップへ）"
        >
          <Image
            src="/bubbles/glass-deco-06.webp"
            alt=""
            width={240}
            height={240}
            priority
            className="size-6 shrink-0 drop-shadow-[0_0_8px_rgb(141_184_255/0.5)] sm:size-7"
          />
          {/* 背景の組紐の上でも読めるよう、文字のまわりを紺でふんわり暗くする */}
          <span className="flex flex-col leading-none [text-shadow:0_0_6px_rgb(10_18_48),0_0_14px_rgb(10_18_48/0.9)]">
            <span className="font-serif text-[0.95rem] tracking-[0.04em] sm:text-lg sm:tracking-[0.12em]">
              ando-studio
            </span>
            <span className="text-mute mt-1 hidden text-[0.55rem] tracking-[0.3em] sm:block">CREATIVE DEVELOPMENT</span>
          </span>
        </Link>
        <nav aria-label="メインメニュー">
          <NavLinks />
        </nav>
      </div>
    </header>
  );
}
