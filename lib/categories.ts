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

// 対応できること（/services/）の説明。作品のあるカテゴリだけが表示される
export const CATEGORY_DESCRIPTIONS: Record<WorkCategory, string> = {
  app: '企画・設計から、画面（フロントエンド）・サーバー（バックエンド）・データベース・Docker での環境づくりまで、一人で通して作ります。AI（Gemini API）を組み込んだ機能にも対応します。',
  website: '会社やお店の紹介サイトや、商品・サービスを紹介する LP を作ります。',
  banner: 'SNS や広告に使うバナー・画像を、AI も使って作ります。',
  'ai-video': 'AI を使って、企業・商品の PR 動画やストーリー動画を作ります。',
  interactive: '見る人が操作して楽しめる Web のコンテンツを作ります。',
  tool: '毎日の作業を減らす業務ツールや、自動化の仕組みを作ります。',
};

export const categoryPath = (category: WorkCategory): string => `/works/category/${category}/`;
export const workPath = (slug: string): string => `/works/${slug}/`;
