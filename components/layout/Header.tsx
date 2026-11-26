import Image from 'next/image';
import Link from 'next/link';
import { NavLinks } from './NavLinks';

export function Header() {
  return (
    <header className="border-line/60 relative z-30 border-b bg-gradient-to-b from-[#070b24] to-[#0a1230]/95 shadow-[0_8px_24px_rgb(2_4_20/0.45)]">
      {/* ヘッダーは紺の地にして、うしろの背景（組紐やとんぼ玉）がロゴと重ならないようにする。ロゴとメニューは画面の端に寄せる */}
      <div className="flex h-16 w-full items-center justify-between gap-3 px-4 sm:px-8 md:px-[6.6vw]">
        {/* ロゴ（2026-11-26 本人が用意した画像。白い地を透かし、文字を明るい色にした。docs/design-assets.md） */}
        <Link href="/" className="shrink-0" aria-label="ando-studio（トップへ）">
          <Image
            src="/brand/logo.webp"
            alt="ando-studio CREATIVE DEVELOPMENT"
            width={634}
            height={132}
            priority
            className="h-6 w-auto sm:h-9 md:h-10"
          />
        </Link>
        <nav aria-label="メインメニュー">
          <NavLinks />
        </nav>
      </div>
    </header>
  );
}
