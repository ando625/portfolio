// 作品とメディアの型（docs/spec.md・ADR-0002）

export const WORK_CATEGORIES = ['app', 'website', 'banner', 'ai-video', 'interactive', 'tool'] as const;
export type WorkCategory = (typeof WORK_CATEGORIES)[number];

export type Aspect = '16:9' | '9:16';

export type ImageMedia = { kind: 'image'; src: string; alt: string; width: number; height: number };
export type VideoMedia = {
  kind: 'video';
  src: string;
  poster: string;
  aspect: Aspect;
  title: string;
  autoplay?: boolean;
};
export type YouTubeMedia = {
  kind: 'youtube';
  id: string;
  poster?: string;
  aspect: Aspect;
  title: string;
  autoplay?: boolean;
};
export type Media = ImageMedia | VideoMedia | YouTubeMedia;

export type Attachment = {
  // thumbnail: 一覧のカード / screenshot: 画面写真 / demo: 操作を説明する動画 / work: 動画そのものが作品
  // cover: 一覧の大きいカードと詳細ページの上に使う、作品の世界を表す絵（画面ではない。docs/work-cover-prompts.md）
  role: 'thumbnail' | 'screenshot' | 'demo' | 'work' | 'cover';
  media: Media;
  caption?: string;
  // 画面写真に、他の人の素材（無料のイラストなど）が写っているときの表記。ライセンスで決められた文とリンクを書く
  credit?: { text: string; href: string };
};

export type VideoDetails = {
  genre?: 'promotion' | 'story' | 'other';
  target?: string;
  durationSec?: number;
  process?: ('planning' | 'script' | 'generation' | 'editing' | 'sound')[];
  aiTools?: { name: string; usage: string; licenseCheckedOn?: string }[];
};

// バナーなど静止画のデザイン。AI で作るときは、使ったツールと規約を確かめた日を書く（ADR-0005）
export type DesignDetails = {
  aiTools?: { name: string; usage: string; licenseCheckedOn?: string }[];
};

export type Work = {
  slug: string;
  title: string;
  category: WorkCategory;
  status: 'draft' | 'published';
  summary: string;
  purpose: string;
  role: string;
  highlights: string[];
  attachments: Attachment[];
  tools?: string[];
  links?: { demo?: string; repo?: string };
  createdOn?: string;
  video?: VideoDetails;
  design?: DesignDetails;
  // 一覧のカードの画像が白っぽいアプリの画面なら 'light'。暗い背景になじむよう、ノートパソコン風の枠に入れて見せる（画像は暗くしない）
  screenTone?: 'light' | 'dark';
};
