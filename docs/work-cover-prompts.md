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

## 3. JobMatch AI（`jobmatch-ai`）・4. CheckPoint AI（`checkpoint-ai`）
2つのアプリは、Freepik（無料で使えるイラストの素材集）の絵をアプリの中で使っている（ロボットと人・虫眼鏡で報告書を確かめる人たち）。
ヘッダー写真は、その「題材」だけを借りて、SNSアプリのヘッダー（パステルのガラス風）の絵柄で新しく作る。5枚の絵柄が近くなり、一覧で並べたときにそろう。
（2026-11-26 抽象画はアプリと合わなかった。Freepik の絵をそのまま使う案も出たが、本人の提案で、SNSアプリの絵柄に寄せて作り直す）

- 見本として添えるのは、SNSアプリのヘッダー画像（本人が作ったもの）だけにする。Freepik の絵は ChatGPT に渡さない（作り変えてよいかを、規約で確かめられていないため）。
- 題材は言葉で伝え、Freepik の絵の配置や人物をまねさせない。
- 作り直しても合わなかったときの予備: Freepik の絵をそのまま使う（JobMatch AI は `repos/jobmatchAI/frontend/public/hoom.jpg`、CheckPoint AI は `repos/checkpointAI/next/public/19729.jpg`）。そのときは「Designed by Freepik」と freepik.com へのリンクを、絵の近くかフッターに書く（2026-11-26 Freepik のヘルプのページで確認。https://www.freepik.com/ai/faq/attribution-how-when-and-where ）。

### 3. JobMatch AI
本物の画面は、白い明るい作りに藍色がかった紫のボタン。スコアは緑。アプリの中の絵は、ロボットと人が並んで働く場面。
```text
Subject: a friendly AI robot and a young job seeker sit side by side at a desk, each with an open laptop
(laptop screens are blank, no text). The robot is small, round and white with a soft glowing face.
The person is a simple, stylised character shown from the side, face small and simple.
Between them, blank rounded speech bubbles and a few soft gears float upwards, and where their ideas meet,
a small fresh-green spark of light shines, like a good match being found.
Style: bright, airy pastel illustration made of soft translucent glass and gentle low-poly facets,
very light lavender and white background, soft glow. Colours: indigo-violet, soft pink, white, one small green accent.
Do not add: dark backgrounds, aurora, neon, any text.
Mood: friendly, hopeful, trustworthy.
```

### 4. CheckPoint AI
本物の画面は、白い明るい作りに青のロゴ。報告は 緑（順調）・橙（要確認）・赤（リスクあり）で色分け。アプリの中の絵は、虫眼鏡で報告書のチェックリストを確かめる人たち。
```text
Subject: a large translucent glass clipboard with a report checklist stands in the centre
(blank lines only, no text): a few rows have soft check marks. A big clear glass magnifying glass
hovers over it, as if checking everything at once. Two or three small, stylised office workers
stand around it, seen from the side or back, looking at the report together.
Next to the clipboard, small blank report cards flow into three soft lanes of light: green, orange and red.
A few soft chart bars and a smooth line chart float in the background.
Style: bright, airy pastel illustration made of soft translucent glass and gentle low-poly facets,
very light blue-grey and white background, soft glow. Colours: clear blue, white, with small green, orange and red accents.
Do not add: dark backgrounds, aurora, neon, any text.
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
