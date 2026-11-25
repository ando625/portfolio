// 1画面目の構図（ADR-0005）。AURORA GLASS のデザイン案（1672×941。2026-11-25 本人が承認）から測った値を、
// 1画面目の幅に対する割合で持つ。cx・cy は玉の中心、d は直径。
import type { BubbleKind } from '../../lib/bubbles.ts';

export type Place = { cx: number; cy: number; d: number };
export type DecorKind = 'small' | 'flower' | 'purple' | 'green' | 'glass';

/** 作品のバブルの置き場所（作品の種類ごと） */
export const SLOT: Record<BubbleKind, Place> = {
  'web-app': { cx: 0.4545, cy: 0.1938, d: 0.297 },
  design: { cx: 0.7452, cy: 0.1262, d: 0.196 },
  'ai-motion': { cx: 0.6914, cy: 0.2751, d: 0.168 },
};

/**
 * 作品がまだ無い種類の場所には、同じ色のガラス玉を「飾りの泡」として置く（作品も文字も入れない。2026-11-21 本人が決めた）。
 * 作品ができてバブルを出すと、飾りは自動で消える。
 */
export const EMPTY_SLOT_GLASS: Partial<Record<BubbleKind, DecorKind>> = { design: 'purple', 'ai-motion': 'green' };

/** スマートフォン（縦に並べるとき）の飾りの置き場所。無いものはスマートフォンでは出さない */
export type NarrowPlace = { left: string; top: string; size: string };

/** kind が 'glass' のときは、src の飾りのガラス玉を使う */
export type DecorItem = Place & { kind: DecorKind; src?: string; narrow?: NarrowPlace };

const NARROW_GLASS: Record<string, NarrowPlace> = {
  purple: { left: '64%', top: '-4%', size: '30vw' },
  green: { left: '-6%', top: '62%', size: '26vw' },
};

/**
 * 作品のバブル以外の飾り（花の大きめの泡と、13個の小さなガラス玉。2026-11-25 本人が用意した素材）。
 * 置き場所は、作品のバブルや左の文字と重ならない所にした。
 */
const EXTRA: DecorItem[] = [
  { cx: 0.615, cy: 0.088, d: 0.084, kind: 'flower' },
  {
    cx: 0.3,
    cy: 0.07,
    d: 0.034,
    kind: 'glass',
    src: '/bubbles/glass-deco-01.webp',
    narrow: { left: '82%', top: '44%', size: '10vw' },
  },
  { cx: 0.335, cy: 0.315, d: 0.03, kind: 'glass', src: '/bubbles/glass-deco-02.webp' },
  { cx: 0.555, cy: 0.33, d: 0.036, kind: 'glass', src: '/bubbles/glass-deco-03.webp' },
  { cx: 0.86, cy: 0.075, d: 0.036, kind: 'glass', src: '/bubbles/glass-deco-04.webp' },
  { cx: 0.95, cy: 0.075, d: 0.03, kind: 'glass', src: '/bubbles/glass-deco-05.webp' },
  {
    cx: 0.905,
    cy: 0.135,
    d: 0.045,
    kind: 'glass',
    src: '/bubbles/glass-deco-06.webp',
    narrow: { left: '6%', top: '2%', size: '11vw' },
  },
  { cx: 0.965, cy: 0.215, d: 0.034, kind: 'glass', src: '/bubbles/glass-deco-07.webp' },
  { cx: 0.87, cy: 0.235, d: 0.04, kind: 'glass', src: '/bubbles/glass-deco-08.webp' },
  { cx: 0.8, cy: 0.33, d: 0.034, kind: 'glass', src: '/bubbles/glass-deco-09.webp' },
  {
    cx: 0.93,
    cy: 0.32,
    d: 0.032,
    kind: 'glass',
    src: '/bubbles/glass-deco-10.webp',
    narrow: { left: '84%', top: '86%', size: '9vw' },
  },
  { cx: 0.52, cy: 0.06, d: 0.026, kind: 'glass', src: '/bubbles/glass-deco-11.webp' },
  { cx: 0.668, cy: 0.05, d: 0.022, kind: 'glass', src: '/bubbles/glass-deco-12.webp' },
  { cx: 0.6, cy: 0.345, d: 0.028, kind: 'glass', src: '/bubbles/glass-deco-13.webp' },
];

/** 出すバブルの種類から、飾りの一覧を決める */
export function decorFor(shown: readonly BubbleKind[]): DecorItem[] {
  const glass = (Object.keys(EMPTY_SLOT_GLASS) as BubbleKind[])
    .filter((k) => !shown.includes(k))
    .map((k) => {
      const kind = EMPTY_SLOT_GLASS[k]!;
      return { ...SLOT[k], kind, narrow: NARROW_GLASS[kind] };
    });
  return [...glass, ...EXTRA];
}

/** 文字の上に玉が入らないよう、動く範囲の左端（幅に対する割合） */
export const LEFT_WALL = 0.27;

/** ヘッダー（メニュー）の高さ。玉がメニューの上に入らないよう、動く範囲の上端にする */
export const TOP_WALL_PX = 72;

/** 広い画面での置き場所を、CSS の変数（cqw は1画面目の幅の1%）にする */
export function placeVars(p: Place): Record<string, string> {
  return {
    '--l': `${((p.cx - p.d / 2) * 100).toFixed(2)}cqw`,
    '--t': `${((p.cy - p.d / 2) * 100).toFixed(2)}cqw`,
    '--d': `${(p.d * 100).toFixed(2)}cqw`,
  };
}
