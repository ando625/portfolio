import Image from 'next/image';
import Link from 'next/link';
import { NavLinks } from './NavLinks';

export function Header() {
  return (
    <header className="border-line/60 relative z-30 border-b">
      {/* 完成イメージに合わせ、ロゴとメニューは画面の端に寄せる（本文より広い） */}
      <div className="flex h-16 w-full items-center justify-between gap-3 px-4 sm:px-8 md:px-[6.6vw]">
        {/* ロゴ（2026-11-26 本人が用意した画像。透明な地のまま置き、うしろの背景が見えるようにする。紺の文字だけ明るい色にした。docs/design-assets.md） */}
        <Link href="/" className="shrink-0" aria-label="ando-studio（トップへ）">
          <Image
            src="/brand/logo.webp"
            alt="ando-studio CREATIVE DEVELOPMENT"
            width={714}
            height={168}
            priority
            className="h-8 w-auto sm:h-10 md:h-12"
          />
        </Link>
        <nav aria-label="メインメニュー">
          <NavLinks />
        </nav>
      </div>
    </header>
  );
}
