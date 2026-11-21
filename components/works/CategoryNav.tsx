import Link from 'next/link';
import { CATEGORY_LABELS, categoryPath } from '../../lib/categories.ts';
import type { WorkCategory } from '../../types/work.ts';

/** カテゴリの絞り込み。作品のあるカテゴリだけを、カテゴリ別のページへのリンクで出す */
export function CategoryNav({ categories, current }: { categories: WorkCategory[]; current?: WorkCategory }) {
  if (categories.length === 0) return null;
  const items = [
    { href: '/works/', label: 'すべて', active: current === undefined },
    ...categories.map((c) => ({ href: categoryPath(c), label: CATEGORY_LABELS[c], active: c === current })),
  ];
  return (
    <nav aria-label="カテゴリ" className="mt-8">
      <ul className="flex flex-wrap gap-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              className={`inline-block rounded-full border px-4 py-1.5 text-sm transition-colors ${
                item.active
                  ? 'border-ruri bg-ruri/15 text-ink'
                  : 'border-line text-mute hover:border-ruri/60 hover:text-ink'
              }`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
