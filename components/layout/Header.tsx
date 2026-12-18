import Link from 'next/link';
import { Logo } from '../brand/Logo';
import { NavLinks } from './NavLinks';

export function Header() {
  return (
    <header className="border-line/60 relative z-30 border-b">
      {/* 完成イメージに合わせ、ロゴとメニューは画面の端に寄せる（本文より広い） */}
      <div className="flex h-16 w-full items-center justify-between gap-3 px-4 sm:px-8 md:px-[6.6vw]">
        {/* 大きさと場所を変えたら、オープニングでロゴが着く場所（app/globals.css の .intro-stage）も変える */}
        <Link href="/" className="shrink-0" aria-label="ando-studio（トップへ）">
          <Logo id="logo-shade" subWidth={3.8} className="h-10 w-auto sm:h-12" />
        </Link>
        <nav aria-label="メインメニュー">
          <NavLinks />
        </nav>
      </div>
    </header>
  );
}
