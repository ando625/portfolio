// トップのバブルと、作品のカテゴリの対応表（ADR-0005）。対応はここ1か所にだけ書く。
import type { ImageMedia, Work, WorkCategory } from '../types/work.ts';
import { categoryPath } from './categories.ts';

export const BUBBLE_GROUPS = [
  {
    kind: 'web-app',
    label: 'WEB / APP',
    sub: 'Web アプリ・サイト',
    categories: ['app', 'website', 'interactive', 'tool'],
  },
  { kind: 'design', label: 'DESIGN', sub: 'バナー・静止画', categories: ['banner'] },
  { kind: 'ai-motion', label: 'AI MOTION', sub: 'AI 動画', categories: ['ai-video'] },
] as const satisfies readonly { kind: string; label: string; sub: string; categories: readonly WorkCategory[] }[];

export type BubbleKind = (typeof BUBBLE_GROUPS)[number]['kind'];

export type BubbleData = {
  kind: BubbleKind;
  label: string;
  sub: string;
  href: string;
  count: number;
  image?: ImageMedia;
};

/**
 * 公開中の作品（新しい順）から、出すバブルを決める。
 * 作品の無いバブルは出さない。押したときに移るページは、作品のあるカテゴリが1つならそのカテゴリ別の一覧、
 * 2つ以上なら /works/。中の画像は、いちばん新しい作品のサムネイル（静止画だけ）。
 */
export function buildBubbles(published: readonly Work[]): BubbleData[] {
  return BUBBLE_GROUPS.flatMap((group) => {
    const inGroup = published.filter((w) => (group.categories as readonly WorkCategory[]).includes(w.category));
    if (inGroup.length === 0) return [];
    const categories = [...new Set(inGroup.map((w) => w.category))];
    const image = inGroup
      .map((w) => w.attachments.find((a) => a.role === 'thumbnail')?.media)
      .find((m): m is ImageMedia => m?.kind === 'image');
    return [
      {
        kind: group.kind,
        label: group.label,
        sub: group.sub,
        href: categories.length === 1 ? categoryPath(categories[0]!) : '/works/',
        count: inGroup.length,
        image,
      },
    ];
  });
}
