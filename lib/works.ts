// 作品の台帳（data/works.ts）を読む係。台帳を読んでよいのはこのファイルだけ（D-13）。
import { works as allWorks } from '../data/works.ts';
import { WORK_CATEGORIES, type Work, type WorkCategory } from '../types/work.ts';

/** 下書きを除いて、公開する作品だけを新しい順に返す */
export function publishedWorks(works: readonly Work[]): Work[] {
  return works
    .filter((w) => w.status === 'published')
    .sort((a, b) => (b.createdOn ?? '').localeCompare(a.createdOn ?? ''));
}

/** 公開中の作品が1件以上あるカテゴリだけを、決まった順で返す（作品の無いカテゴリを出さない） */
export function activeCategories(works: readonly Work[]): WorkCategory[] {
  const used = new Set(publishedWorks(works).map((w) => w.category));
  return WORK_CATEGORIES.filter((c) => used.has(c));
}

/** 公開中の作品で使った技術を、使った作品の数が多い順に返す（同じ数なら、先に出てきた順） */
export function toolsInUse(works: readonly Work[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const w of publishedWorks(works))
    for (const t of new Set(w.tools ?? [])) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
}

/** 台帳の決まりを確かめ、問題の一覧を返す（空なら問題なし） */
export function validateWorks(works: readonly Work[]): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const w of works) {
    const at = `作品「${w.slug}」`;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(w.slug)) problems.push(`${at}: slug は英小文字・数字・ハイフンだけにする`);
    if (seen.has(w.slug)) problems.push(`${at}: slug が重なっている`);
    seen.add(w.slug);
    if (w.status !== 'published') continue;
    if (!w.attachments.some((a) => a.role === 'thumbnail'))
      problems.push(`${at}: サムネイル（role: 'thumbnail'）が無い`);
    for (const a of w.attachments) {
      if (a.media.kind === 'image' && a.media.alt.trim().length < 5)
        problems.push(`${at}: 画像の alt が空か短すぎる（5文字以上）`);
      if (a.media.kind !== 'image' && a.media.title.trim().length < 5)
        problems.push(`${at}: 動画の title が空か短すぎる（5文字以上）`);
    }
    if (w.category === 'ai-video' && !w.video?.aiTools?.every((t) => t.licenseCheckedOn)) {
      problems.push(`${at}: AI 動画は、使った AI ツールの規約を確かめた日（licenseCheckedOn）を書く`);
    }
    if (w.category === 'banner' && !w.design?.aiTools?.every((t) => t.licenseCheckedOn)) {
      problems.push(
        `${at}: バナーは、使った AI ツール（使っていなければ空の配列）と規約を確かめた日（licenseCheckedOn）を書く`,
      );
    }
  }
  return problems;
}

// ページから使う関数（台帳の中身をここで渡す）
export const getPublishedWorks = (): Work[] => publishedWorks(allWorks);
export const getActiveCategories = (): WorkCategory[] => activeCategories(allWorks);
export const getToolsInUse = (): { name: string; count: number }[] => toolsInUse(allWorks);
export const getWorkBySlug = (slug: string): Work | undefined => getPublishedWorks().find((w) => w.slug === slug);
