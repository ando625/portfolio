# 作品ごとのヘッダー写真の指示文

制作実績の一覧の大きいカードと、作品の詳細ページの上に使う絵（PLANS.md「デザインの見直し」の 1）。
画像は本人が ChatGPT などの画像生成で作る。できた画像を作業フォルダに置いたら、WebP（軽い画像の形式のこと）にして台帳（`data/works.ts`）に足す。

## 決まり（どの作品にも共通）
- 作品の「世界」や「使われる場面」を表す絵にする。実在しないアプリの画面・文字・ボタンは描かない（本物の画面は、これまでどおり画面写真で見せる）。
- 文字・ロゴ・透かしを入れない。人の顔を大きく描かない。
- 絵の中身と色は、その作品の本物の画面の雰囲気（色・写真の撮り方）に合わせる。サイトの色（濃紺の夜）は、絵の端を暗く落として馴染ませるだけにする。強いネオンにしない。
  （2026-11-26 Digital Menu で、サイトの色に寄せすぎてオーロラの窓・シャンパンの絵になり、白黒で落ち着いたアプリと合わなかったため）
- 大事なものは真ん中寄りに置き、四方に少し余白を残す（カードやページで端が少し切れても困らないように）。
- 使った AI ツールとプラン、規約を確かめた日を、台帳と `docs/design-assets.md` に書く。

## 頼むときのコツ
- 指示文は英語のほうが、配置や「文字を入れない」の指定が守られやすい。
- 1枚ずつ頼み、サイトの背景画像（`hero-aurora-cords-3.webp` の元の画像）を一緒に添えると、色がそろいやすい。

## 共通の書き出し（どの作品の指示文の先頭にも付ける）
```text
Create a wide header image for a portfolio website.
Size: exactly 1920 x 1080 pixels (16:9, landscape).
Style: cinematic, photorealistic with a soft painterly finish; calm and luxurious.
Colour palette: follow the mood described in the subject below (it matches the real app).
Only let the outer edges fall off softly into deep navy-black (#0a1230) so the image blends into a dark website. No harsh neon.
Composition: keep the main subject in the centre 70% of the frame, leave calm space around the edges.
Do not include: any text, letters, numbers, logos, watermarks, user-interface screens, buttons,
or large human faces.
```

## 1. 日本神秘紀行（`mystic-japan`）
和風ファンタジーの神秘スポットを、ゲームの図鑑のように巡る Web アプリ。
```text
Subject: a mystical Japanese landscape at night, like the opening scene of a fantasy journey.
A vermilion torii gate stands at the edge of a still lake, a tall waterfall falls from misty mountains behind it,
and a small wooden shrine glows with warm lantern light. Aurora light ripples across the night sky
and is reflected in the water. A few glowing petals and fireflies drift in the air.
Mood: sacred, quiet, inviting the viewer to explore.
```

## 2. Digital Menu（`qrorder`）
QR コードから注文できる、飲食店向けのモバイルオーダー。
本物の画面は、白と黒だけの落ち着いた作り。料理は暗い背景の写真（真上から撮ったピザ、木の板の上のステーキ）。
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
```text
Subject: an abstract scene of matching. Two groups of small glowing glass orbs (one blue, one violet)
float in a dark navy space and are drawn towards each other; where they meet, thin threads of light
connect them and form a gentle bright point in the centre. A soft aurora glows in the background.
Mood: hopeful, clear, a good match being found.
```

## 4. CheckPoint AI（`checkpoint-ai`）
AI が業務報告を要約し、仕事の危険度を自動で仕分けする報告管理ツール。
```text
Subject: an abstract scene of calm organisation. Many small translucent glass cards (blank, no text)
float in a dark navy space and are gently sorted into three soft streams of light:
a calm blue-green stream, a soft amber stream and a faint red-violet stream.
In the centre, a clear glass lens gathers the light, as if looking over everything at once.
Mood: reassuring, orderly, nothing is missed.
```

## 5. SNSアプリ（`snsapp`）
投稿の気持ちを読み取って、お祝いや寄り添いの演出を返す SNS。
```text
Subject: a warm, gentle scene of messages and feelings. Small rounded glass bubbles (blank, no text)
rise softly through a dark navy night like lanterns. Some bubbles glow with warm gold light (celebration),
others with soft blue light (comfort). A faint aurora shines above, and tiny sparkles float between the bubbles.
Mood: kind, warm, a place where people feel heard.
```

## できた画像を入れるとき（作業の手順）
- 画像を作業フォルダ（例: `/Users/za/ai-pj/open-pf/`）に置き、どの作品のものかを伝える。
- こちらで WebP にして `public/works/〔slug〕/cover.webp` に置き、台帳に `role: 'cover'` として足す。
- 画像が無い作品は、今のサムネイルを使う。
