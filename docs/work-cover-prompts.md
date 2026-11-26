# 作品ごとのヘッダー写真の指示文

制作実績の一覧の大きいカードと、作品の詳細ページの上に使う絵（PLANS.md「デザインの見直し」の 1）。
画像は本人が ChatGPT などの画像生成で作る。できた画像を作業フォルダに置いたら、WebP（軽い画像の形式のこと）にして台帳（`data/works.ts`）に足す。

## 決まり（どの作品にも共通）
- 作品の「世界」や「使われる場面」を表す絵にする。実在しないアプリの画面・文字・ボタンは描かない（本物の画面は、これまでどおり画面写真で見せる）。
- 文字・ロゴ・透かしを入れない。人の顔を大きく描かない。
- 絵の中身・色・絵柄は、その作品の本物の画面の雰囲気に合わせる。サイトの色（濃紺の夜・オーロラ）には寄せない。明るい画面の作品は、明るい絵にする。サイトに馴染ませるための端のぼかしは、サイトの側（CSS）で行う。
  （2026-11-26 Digital Menu で、サイトの色に寄せすぎてオーロラの窓・シャンパンの絵になり、白黒で落ち着いたアプリと合わなかったため。ほかの作品も画面と見比べて書き直した）
- 強いネオンにしない。
- 大事なものは真ん中寄りに置き、四方に少し余白を残す（カードやページで端が少し切れても困らないように）。
- 使った AI ツールとプラン、規約を確かめた日を、台帳と `docs/design-assets.md` に書く。

## 頼むときのコツ
- 指示文は英語のほうが、配置や「文字を入れない」の指定が守られやすい。
- 1枚ずつ頼み、その作品の本物の画面写真（`public/works/〔slug〕/` の画像）を「色と雰囲気の見本」として添えると、ずれにくい。そのとき「画面の文字やボタンは描かないで」と念を押す。
- 合わなかった画像は「やめてほしい例」として添えると、外れにくくなる。

## 共通の書き出し（どの作品の指示文の先頭にも付ける）
```text
Create a wide header image for a portfolio website.
Size: exactly 1920 x 1080 pixels (16:9, landscape).
Style and colours: follow the description below exactly; it matches the look of the real app.
If a reference screenshot is attached, use it only for colours and mood. Do not copy its text, buttons or layout.
Composition: keep the main subject in the centre 70% of the frame, leave calm, plain space around the edges.
Do not include: any text, letters, numbers, logos, watermarks, user-interface screens, buttons,
or large human faces.
```

## 1. 日本神秘紀行（`mystic-japan`）
和風ファンタジーの神秘スポットを、ゲームの図鑑のように巡る Web アプリ。
本物の画面は、暗い紫の夕暮れの空・滝・湖の鳥居・灯りのともる塔を、アニメの背景画のように描いた絵（見本: `thumbnail.webp`）。
```text
Subject: a mystical Japanese valley at dusk, painted like a detailed anime background.
A vermilion torii gate stands in a still lake in the centre, a tall waterfall falls from steep forested cliffs on the right,
a small pagoda with warm lit windows stands among dark trees on the left, and stone steps lined with small lanterns
climb the hillside. The sky is deep violet with dramatic clouds lit orange by the setting sun,
and the lake reflects the light.
Style: detailed painted anime background art, rich deep violet and navy with warm orange lantern light.
Mood: sacred, quiet, the start of a journey.
```

## 2. Digital Menu（`qrorder`）
QR コードから注文できる、飲食店向けのモバイルオーダー。
本物の画面は、白と黒だけの落ち着いた作り。料理は暗い背景の写真（真上から撮ったピザ、木の板の上のステーキ）（見本: `thumbnail.webp`・`menu-mobile.webp`）。
```text
Subject: a dark, moody overhead (top-down) food photograph, like the photos in a modern restaurant menu.
On a matte black table: a Neapolitan margherita pizza with fresh basil in the centre, a sliced grilled steak
on a wooden board with rosemary and a little steam beside it, and a small black coffee cup.
At one edge, a hand holds a smartphone (screen dark, nothing on it) above a small table stand
with a plain white square card (blank, no code or text).
Style: editorial, minimal and clean, black-and-white surroundings, only the food has natural colour.
Do not add: aurora, candles, champagne, windows, fantasy elements.
Mood: modern, efficient, appetising.
```

## 3. JobMatch AI（`jobmatch-ai`）
スキルの一致度と AI の診断で、合う求人が分かる転職マッチングサービス。
本物の画面は、白と薄い灰色の明るい作りに、藍色がかった紫のボタン、ロゴは紫とピンクの花のような形。スコアは緑（見本: `ai-match.webp`）。
```text
Subject: a bright, clean abstract illustration of a good match.
On a soft white-to-pale-lavender background, two groups of rounded shapes float towards each other:
one group in indigo-violet, the other in soft pink. Where they meet in the centre, they join
with a gentle glow and a small fresh-green spark, like a perfect fit being found.
A few thin, light grey lines connect them, like a calm network.
Style: modern flat-meets-soft-3D illustration, lots of white space, friendly and trustworthy.
Do not add: dark backgrounds, aurora, neon.
Mood: hopeful, clear, encouraging.
```

## 4. CheckPoint AI（`checkpoint-ai`）
AI が業務報告を要約し、仕事の危険度を自動で仕分けする報告管理ツール。
本物の画面は、白と薄い灰色の明るい作りに、青のロゴ。報告は 緑（順調）・橙（要確認）・赤（リスクあり）で色分けし、グラフに紫も使う（見本: `thumbnail.webp`・`ai-insights.webp`）。
```text
Subject: a bright, clean abstract illustration of calm organisation.
On a soft white and very light grey background, many small blank white cards (no text) with soft shadows
float in from the left and are gently sorted into three neat lanes: a green lane, an orange lane and a red lane.
In the centre, a clear blue glass lens looks over the cards, as if checking everything at once.
A few soft, smooth chart curves and bars in blue and light violet sit quietly in the background.
Style: modern business illustration, soft 3D, lots of white space, tidy and reassuring.
Do not add: dark backgrounds, aurora, neon.
Mood: reassuring, orderly, nothing is missed.
```

## 5. SNSアプリ（`snsapp`）
投稿の気持ちを読み取って、お祝いや寄り添いの演出を返す SNS（アプリ名は EagleChat）。
本物の画面は、ごく薄い水色と薄紫の明るい作りに、水色・ピンク・紫の多角形（ローポリ）の鷲と模様。お祝いの投稿は淡い金色の枠で光る（見本: `thumbnail.webp`・`timeline-mobile.webp`）。
```text
Subject: a bright, airy scene with a low-poly geometric eagle gliding gently across the centre.
The eagle is made of soft pastel facets in sky blue, pink and violet. Around it, small rounded
blank speech bubbles (no text) float upwards: some glow with a soft warm gold light (celebration),
others with a gentle pale blue light (comfort). Soft geometric shards in the same pastel colours
fade into the pale background.
Style: clean low-poly illustration, very light pale-blue and lavender background, soft light, lots of white space.
Do not add: dark backgrounds, aurora, neon.
Mood: kind, warm, a place where people feel heard.
```

## できた画像を入れるとき（作業の手順）
- 画像を作業フォルダ（例: `/Users/za/ai-pj/open-pf/`）に置き、どの作品のものかを伝える。
- こちらで WebP にして `public/works/〔slug〕/cover.webp` に置き、台帳に `role: 'cover'` として足す。
- 画像が無い作品は、今のサムネイルを使う。
