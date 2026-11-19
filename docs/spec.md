# 仕様

## 構成
- Next.js（React でページを作る仕組み）の App Router と、静的 export（作ったページを置くだけの方式）（`output: 'export'`）。
- TypeScript（型のある JavaScript のこと）と Tailwind CSS（クラス名で見た目を付ける道具）。
- ほとんどの部品は Server Components（ビルド時に作り終える部品のこと）。ブラウザで動く必要がある部品だけ `'use client'` にする（ヘッダーの開閉メニュー・YouTube・動画ファイルの3つ）。

```
data/works.ts    作品の台帳（ここだけを書き換える）
types/work.ts    作品とメディアの型
lib/works.ts     台帳を読む係（ページはここを通す）
  ├─ getPublishedWorks()     status が 'published' の作品だけ（新しい順）
  ├─ getActiveCategories()   公開中の作品があるカテゴリだけ
  └─ getWorkBySlug(slug)     詳細ページ用に1件
app/             ページ
components/      部品（layout / works / media / ui）
public/works/〔slug〕/   作品の画像
public/videos/           自動再生する短い動画
```

## 作品データの型（`types/work.ts`）
必須は少なく、あとから足せる形にする。カテゴリ（何の仕事か）とメディア（付ける画像・動画）を分ける。

```ts
type WorkCategory = 'app' | 'website' | 'banner' | 'ai-video' | 'interactive' | 'tool';

type Aspect = '16:9' | '9:16';

type Media =
  | { kind: 'image'; src: string; alt: string; width: number; height: number }
  | { kind: 'video'; src: string; poster: string; aspect: Aspect; title: string; autoplay?: boolean }
  | { kind: 'youtube'; id: string; poster?: string; aspect: Aspect; title: string; autoplay?: boolean };

type Attachment = {
  role: 'thumbnail' | 'screenshot' | 'demo' | 'work';
  //     一覧のカード / 画面写真 / 操作を説明する動画 / 動画そのものが作品
  media: Media;
  caption?: string;
};

type Work = {
  slug: string;
  title: string;
  category: WorkCategory;
  status: 'draft' | 'published';
  summary: string;           // 一覧に出す一言
  purpose: string;           // 目的
  role: string;              // 担当した範囲
  highlights: string[];      // 工夫した点（何を意図したか）
  attachments: Attachment[]; // thumbnail を1つ以上
  tools?: string[];          // 使った技術・ツール
  links?: { demo?: string; repo?: string };
  createdOn?: string;        // 完成した年月（並べる順番に使う）
  video?: VideoDetails;      // AI 動画のときだけ
};

type VideoDetails = {
  genre?: 'promotion' | 'story' | 'other';  // 企業・商品 PR / ストーリー / その他
  target?: string;                          // 想定ターゲット
  durationSec?: number;                     // 長さ（秒）
  process?: ('planning' | 'script' | 'generation' | 'editing' | 'sound')[];  // 担当した工程
  aiTools?: { name: string; usage: string; licenseCheckedOn?: string }[];   // 使った AI ツールと、規約を確かめた日
};
```

- `role: 'demo'` の動画は詳細ページの「画面と操作」に、`role: 'work'` の動画は詳細ページの一番上に出す。
- `autoplay: true` の動画は消音で自動再生する。YouTube の自動再生は、ページを開いた時点で YouTube を読み込むので、決めた動画だけに使う。

## ページ
| URL | ページ | 中身 |
|---|---|---|
| `/` | トップ | 一言の紹介・代表作（QROrder）を大きく・新しい作品・できること（要約）・お問い合わせへのボタン |
| `/works/` | 制作実績一覧 | 公開中の全作品のカードと、カテゴリへのリンク |
| `/works/category/〔category〕/` | カテゴリ別の一覧 | 作品のあるカテゴリだけ作る |
| `/works/〔slug〕/` | 制作実績詳細 | 作品の動画 → 目的 → 担当 → 工夫 → 画面と操作 → 使った技術 → リンク |
| `/services/` | 対応できること | 公開中の作品があるカテゴリだけ、作品へのリンク付きで出す |
| `/about/` | 自己紹介・スキル | 強み・得意なこと・使える技術とツール |
| `/contact/` | お問い合わせ | Google フォームへのリンク |
| `/404` | 見つからないページ | |

- 動的ルート（`[slug]`・`[category]`）は、generateStaticParams（作り置くページの一覧を返す関数）で、公開する分だけ作る。
- カテゴリの絞り込みは、カテゴリ別のページへのリンクにする（静的 export では URL の `?` 以降をビルド時に読めないため。ページごとに URL ができるので、応募文に貼れる）。

## 部品（`components/`）
- layout: Header（スマートフォンでは開閉メニュー）・Footer・Container
- works: WorkCard・WorkGrid・CategoryNav・WorkDetail
- media: MediaImage・VideoPlayer（動画ファイル。一時停止ボタン付き）・YouTubeEmbed（ふだんは押してから読み込む。`autoplay` のときは消音で自動再生）・AspectBox（16:9 / 9:16 の枠）
- ui: Button・Section（英語の小見出し＋日本語の見出し）・Tag

## 動画の決まり
- 自動再生する短い動画: `public/videos/` に置き、`<video autoplay muted loop playsinline poster>`。1ファイル 25MiB まで（Cloudflare Pages の上限）。目安は 5MB 以下。
- 作品の本編: YouTube（限定公開）を youtube-nocookie（追跡を減らした YouTube のこと）で埋め込む。
- 自動再生するものには一時停止ボタンを付け、`prefers-reduced-motion` のときは静止画（ポスター画像（動画の再生前に見せる画像のこと））を見せる。
- 一覧のカードでは自動再生しない。縦型と横型は、同じ列に混ぜず段を分ける。

## 静的 export と Cloudflare Pages の制約
- 使えないもの: `generateStaticParams()` の無い動的ルート、標準の画像最適化（`images.unoptimized: true` にし、画像は自分で WebP にして軽くする）、Server Actions、Cookie、`next.config` の redirects・headers・Proxy、ISR。
  - 出典: https://nextjs.org/docs/app/guides/static-exports（2026-11-17 確認）
- ヘッダーと転送は `public/_headers`・`public/_redirects` で書く。
- 無料プランの上限: ビルドは月500回・1ファイル 25MiB・2万ファイル。
- ビルド: `npx next build`、出力は `out/`。Node.js（JavaScript を動かす道具）の版は `.nvmrc` で指定する。

## 検査
`docs/setup-decisions.md` の D を見る。

## 未決定
- 名前の出し方・Google フォームの URL・差し色
