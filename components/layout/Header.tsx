import Link from 'next/link';

// メニューは Works / Services / About / Contact（docs/spec.md）。
// Contact は Google フォームができてから足す（リンク切れや仮の URL を置かないため）。
const NAV = [
  { href: '/works/', label: 'Works' },
  { href: '/services/', label: 'Services' },
  { href: '/about/', label: 'About' },
];

export function Header() {
  return (
    <header className="border-line/60 relative z-30 border-b">
      {/* 完成イメージに合わせ、ロゴとメニューは画面の端に寄せる（本文より広い） */}
      <div className="flex h-16 w-full items-center justify-between px-5 sm:px-8 md:px-[6.6vw]">
        <Link href="/" className="text-lg font-semibold tracking-wide">
          ando-studio
        </Link>
        <nav aria-label="メインメニュー">
          <ul className="flex gap-6 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-mute hover:text-ink transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
