// カテゴリの表示名（docs/requirements.md の「載せる仕事の種類」に合わせる）
import type { WorkCategory } from '../types/work.ts';

export const CATEGORY_LABELS: Record<WorkCategory, string> = {
  app: 'Web アプリ',
  website: 'Web サイト・LP',
  banner: 'バナー・広告画像',
  'ai-video': 'AI 動画',
  interactive: 'インタラクティブ',
  tool: '業務ツール・自動化',
};

export const categoryPath = (category: WorkCategory): string => `/works/category/${category}/`;
export const workPath = (slug: string): string => `/works/${slug}/`;
