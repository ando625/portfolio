import type { ReactNode } from 'react';

/** 英語の小見出し＋日本語の見出し（例: WORKS ／ 制作実績） */
export function SectionHeading({ en, ja, as: Tag = 'h2' }: { en: string; ja: string; as?: 'h1' | 'h2' }) {
  return (
    <div>
      <p className="text-ruri text-xs font-semibold tracking-[0.3em]">{en}</p>
      <Tag className="mt-2 text-2xl font-bold sm:text-3xl">{ja}</Tag>
    </div>
  );
}

export function Section({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`mt-14 ${className}`}>{children}</section>;
}
