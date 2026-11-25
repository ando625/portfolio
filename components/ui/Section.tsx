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

/** ページのいちばん上の見出し（AURORA GLASS のデザイン案）。左に縦の光る線を置き、見出しは明朝体にする */
export function PageHeading({ en, ja, lead }: { en: string; ja: string; lead?: string }) {
  return (
    <div className="relative pl-6">
      <span
        aria-hidden="true"
        className="from-fuji to-ruri absolute top-1 bottom-1 left-0 w-0.5 rounded-full bg-gradient-to-b shadow-[0_0_12px_rgb(160_140_255/0.7)]"
      />
      <p className="text-ruri text-xs font-semibold tracking-[0.3em]">{en}</p>
      <h1 className="mt-2 font-serif text-4xl tracking-[0.06em] sm:text-5xl">{ja}</h1>
      {lead && <p className="text-ink/85 mt-4 text-sm leading-7 sm:text-base">{lead}</p>}
    </div>
  );
}

export function Section({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`mt-14 ${className}`}>{children}</section>;
}
