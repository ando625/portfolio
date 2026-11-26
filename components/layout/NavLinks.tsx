'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// メニュー（docs/spec.md）。日本語を大きく、英語を小さく添える（2026-11-26 本人が決めた）。
// Contact（お問い合わせ）は Google フォームができてから足す（リンク切れや仮の URL を置かないため）。
const NAV = [
  { href: '/works/', en: 'WORKS', ja: '制作実績' },
  { href: '/services/', en: 'SERVICES', ja: 'できること' },
  { href: '/about/', en: 'ABOUT', ja: 'プロフィール' },
];

/** 今いるページのメニューは、下に光る線を引いて分かるようにする（読み上げソフトにも aria-current で伝える） */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex gap-3 whitespace-nowrap sm:gap-8">
      {NAV.map((item) => {
        const current = pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? 'page' : undefined}
              className={`group relative flex flex-col items-center py-2 transition-colors ${current ? 'text-ink' : 'text-mute hover:text-ink'}`}
            >
              <span className="text-ruri hidden text-[0.6rem] tracking-[0.28em] sm:block">{item.en}</span>
              <span className="text-xs tracking-[0.04em] sm:text-sm sm:tracking-[0.08em]">{item.ja}</span>
              <span
                aria-hidden="true"
                className={`via-ruri absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-gradient-to-r from-transparent to-transparent shadow-[0_0_8px_rgb(141_184_255/0.9)] transition-all duration-300 ${
                  current ? 'w-full' : 'w-0 group-hover:w-2/3'
                }`}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
