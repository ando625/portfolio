# 仕様

## 構成
- Next.js（React でページを作る仕組み）の App Router と、静的 export（作ったページを置くだけの方式）（`output: 'export'`）。
- TypeScript（型のある JavaScript のこと）と Tailwind CSS（クラス名で見た目を付ける道具）。
- ほとんどの部品は Server Components（ビルド時に作り終える部品のこと）。ブラウザで動く必要がある部品だけ `'use client'` にする（ヘッダーの開閉メニュー・ヘッダーの今いるページの印・YouTube・動画ファイル・トップのバブル）。

```
data/works.ts    作品の台帳（ここだけを書き換える）
types/work.ts    作品とメディアの型
lib/works.ts     台帳を読む係（ページはここを通す）
  ├─ getPublishedWorks()     status が 'published' の作品だけ（新しい順）
  ├─ getActiveCategories()   公開中の作品があるカテゴリだけ
  └─ getWorkBySlug(slug)     詳細ページ用に1件
lib/bubbles.ts   バブルとカテゴリの対応表（WEB / APP・DESIGN・AI MOTION）
lib/bubble-physics.ts  バブルの動きの計算（ブラウザに頼らない関数だけ。テストする）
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
  design?: DesignDetails;    // バナーのときだけ
};

type VideoDetails = {
  genre?: 'promotion' | 'story' | 'other';  // 企業・商品 PR / ストーリー / その他
  target?: string;                          // 想定ターゲット
  durationSec?: number;                     // 長さ（秒）
  process?: ('planning' | 'script' | 'generation' | 'editing' | 'sound')[];  // 担当した工程
  aiTools?: { name: string; usage: string; licenseCheckedOn?: string }[];   // 使った AI ツールと、規約を確かめた日
};

type DesignDetails = {
  aiTools?: { name: string; usage: string; licenseCheckedOn?: string }[];   // バナーは必須（AI を使っていなければ空の配列）
};
```

- `role: 'demo'` の動画は詳細ページの「画面と操作」に、`role: 'work'` の動画は詳細ページの一番上に出す。
- `autoplay: true` の動画は消音で自動再生する。YouTube の自動再生は、ページを開いた時点で YouTube を読み込むので、決めた動画だけに使う。

## ページ
| URL | ページ | 中身 |
|---|---|---|
| `/` | トップ | ブランドコピー「想像を、現実に。」・ガラスのバブル（下の「トップのバブル」）・制作実績（公開中の全作品のカード。カードごとに違う方向から出る。2026-12-17 に「代表作」をやめた）・できること（要約）・お問い合わせへのボタン |
| `/works/` | 制作実績一覧 | 公開中の全作品のカードと、カテゴリへのリンク |
| `/works/category/〔category〕/` | カテゴリ別の一覧 | 作品のあるカテゴリだけ作る。Bento Grid（大きさの違うカードを敷き詰める並べ方）で並べる |
| `/works/〔slug〕/` | 制作実績詳細 | 作品の動画 → 目的 → 担当 → 工夫 → 画面と操作 → 使った技術 → リンク |
| `/services/` | 対応できること | 公開中の作品があるカテゴリだけ、作品へのリンク付きで出す |
| `/process/` | 制作の流れ | ご相談から納品までの7つの手順と修正の決まり（本人が決めたことだけを書く。2026-12-17） |
| `/about/` | 自己紹介・スキル | 強み・得意なこと・使える技術とツール |
| `/contact/` | お問い合わせ | Google フォームへのリンク |
| `/404` | 見つからないページ | |

- 動的ルート（`[slug]`・`[category]`）は、generateStaticParams（作り置くページの一覧を返す関数）で、公開する分だけ作る。
- カテゴリの絞り込みは、カテゴリ別のページへのリンクにする（静的 export では URL の `?` 以降をビルド時に読めないため。ページごとに URL ができるので、応募文に貼れる）。
- メニューは `Works / Services / About / Contact`。画面では日本語を大きく、英語を小さく添える（制作実績 WORKS・できること SERVICES・プロフィール ABOUT。2026-11-26 本人が決めた）。今いるページのメニューには、下に光る線を引く。

## トップのオープニング（`components/motion/IntroCurtain.tsx`）
ロゴの部分は 2026-12-17 に本人が12案から選んだ。玉の部分は 2026-12-18 に本人が「オープニングの案3」の12を選んだ。時間は `app/globals.css` の `--intro-balls`・`--intro-gap`・`--intro-site` で変える。

1. 水面からロゴが浮かび上がる。
2. ロゴが1文字ずつ、ネオンのように灯る。
3. ロゴが消え、下に水面の線が出る。
4. 青・緑・紫の玉が1つずつ（1.45秒おきに）現れて弾ける。しぶきが水面に落ちて、波紋が広がる。
5. 夜明けのように下から景色が見えて、背景・文字・ヘッダーがそろい、ふつうのトップページになる（全部で約12秒）。

- 画面を押す・スクロールする・キーを押すと、その場で終わる。
- 同じタブで2回目からと、OS の「動きを減らす」設定のときは出さない。
- JavaScript が動かなくても、最後まで進んでサイトが見える。

## トップのバブル（`docs/adr/0005-design-glass-bubbles.md`）
| バブル | カテゴリ | 押したときに移るページ |
|---|---|---|
| WEB / APP | `app`・`website`・`interactive`・`tool` | 作品のあるカテゴリが1つなら、そのカテゴリ別の一覧。2つ以上なら `/works/` |
| DESIGN（静止画） | `banner` | `/works/category/banner/` |
| AI MOTION（動画） | `ai-video` | `/works/category/ai-video/` |

- 出すバブルは `getActiveCategories()` から決める。公開中の作品が1つも無いバブルは出さない。
- 置き場所は完成イメージ（ADR-0005）から測った割合で決める（`components/bubbles/scene.ts`）。作品の無い種類の場所には、同じ色のガラス玉を飾りの泡として置く。
- 中に入れる画像は、そのバブルの作品の thumbnail から選ぶ。動画は入れず静止画にする（`<video>` の決まりのため）。
- 飾りの泡: 文字も作品も入っていない小さな泡を数個と、花の模様の大きめの泡を1つ置く。押せるが弾けない。`aria-hidden` にし、Tab でも止まらない。大きめの泡も作品のバブルには数えない。
- 動きの順番
  1. 最初はふつうのリンクとして描く（Server Components（ビルド時に作り終える部品のこと））。
  2. ブラウザで `BubbleField` が動き出し、漂う・押すと逃げる・ぶつかって跳ね返る動きを足す。
  3. 押すと弾け、バブルの位置から円が広がって画面を覆い（`clip-path`）、移るページへ進む。
- 動きを減らす場合
  - `prefers-reduced-motion` のとき: バブルは止まったまま。押すと、弾けずにそのまま移る。
  - スマートフォン（画面の幅が狭いとき）: 縦に並べ、ゆっくり漂うだけにする。タップで弾ける。押して動かせるのはバブルの上だけにし、ページのスクロールを邪魔しない。
  - キーボード: Tab で作品のバブルを順に選び、Enter で移る。
- 重くしないための決まり
  - 動かすときは `transform` だけを変える。`backdrop-filter` は使わない。
  - タブが隠れたときと、バブルが画面の外にあるときは、requestAnimationFrame（画面の書き換えごとに処理を呼ぶ仕組み）を止める。
  - バブルの中の画像は1枚 150KB ほどまでにする。

## 部品（`components/`）
- layout: Header（スマートフォンでは開閉メニュー）・Footer・Container
- works: WorkCard・WorkGrid・CategoryNav・WorkDetail
- media: MediaImage・VideoPlayer（動画ファイル。一時停止ボタン付き）・YouTubeEmbed（ふだんは押してから読み込む。`autoplay` のときは消音で自動再生）・AspectBox（16:9 / 9:16 の枠）
- ui: Button・Section（英語の小見出し＋日本語の見出し）・Tag
- bubbles: BubbleField（動き。`'use client'`）・Bubble（ガラスのバブル1つ。リンク）・DecorBubble（飾りの泡）・PopTransition（弾けて円が広がる動き）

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

名前の出し方は、屋号の ando-studio だけに決めた（2026-11-21）。
