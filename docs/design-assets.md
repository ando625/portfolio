# デザインの素材（AI で作った画像）

トップのガラスのバブルと背景の画像（ADR-0005）。どれも AI で作り、透明な WebP（軽い画像の形式のこと）にして `public/bubbles/` に置いた。

## 公開の前に必ずすること
- 使った AI ツールの規約で、商用利用とポートフォリオへの掲載が許されているかを確かめ、下の表の「規約を確かめた日」を埋める。
- 埋まっていない素材があるうちは、サイトを公開しない（`docs/delivery-checklist.md`）。

## 使っている素材
| ファイル | 中身 | 使う場所 | 元の画像（作業フォルダの外） | 作った AI ツール | 規約を確かめた日 |
|---|---|---|---|---|---|
| `aurora-orb-blue.webp`（720px・55KB） | 青のガラス玉。羽根の模様 | WEB / APP のバブル | `オーロラに浮かぶ幻想のクリスタル球.png` から切り出した | 未記入 | 未記入 |
| `aurora-orb-flower.webp`（480px・27KB） | ばら色のガラス玉。桜の模様 | 大きめの飾りの泡 | 同上 | 未記入 | 未記入 |
| `aurora-orb-purple.webp`（560px・38KB） | 紫のガラス玉。金の花と光の帯 | DESIGN の場所の飾り（作品ができたら DESIGN のバブル） | 同上 | 未記入 | 未記入 |
| `aurora-orb-green.webp`（560px・45KB） | 緑のガラス玉。雪の結晶 | AI MOTION の場所の飾り（作品ができたら AI MOTION のバブル） | 同上 | 未記入 | 未記入 |
| `bubble-blue.webp`（今は使っていない。2026-11-25 に `aurora-orb-*` へ替えた・720px・104KB） | 青のガラス玉。羽根引きの模様と金箔。中央は透明度30 | WEB / APP のバブル | `glass-assets/feather-transfer/blue-transfer-B.png`（模様の参照: `Glass/` のサファイア色の金箔マーブルガラス玉） | 未記入（本人に確かめる） | 未記入 |
| `bubble-flower.webp`（今は使っていない。2026-11-25 に `aurora-orb-*` へ替えた・560px・66KB） | ばら色のガラス玉。桜と梅の花・細い糸の帯・金箔の模様。中央は透明度30 | 大きめの飾りの泡 | `glass-assets/pink-sakura-ai/pink-sakura-ai.png`（模様は AI の画像編集で描いた。見本: `Glass/桜と梅が舞う透明なガラス玉.png`） | 未記入 | 未記入 |
| `bubble-small.webp`（200px・17KB） | 虹色の透明な小さな泡 | 小さな飾りの泡 | `Glass/虹色に輝く透明な球体.png` | 未記入 | 未記入 |
| `bubble-purple.webp`（今は使っていない。2026-11-25 に `aurora-orb-*` へ替えた・560px・61KB） | 紫のガラス玉。星・光の帯・金箔の模様。中央は透明度30 | DESIGN の場所の飾り（作品ができたら DESIGN のバブル） | `glass-assets/purple-galaxy-ai/purple-galaxy-ai-1.png`（模様は AI の画像編集で描いた。見本: `Glass/紫水晶銀河のガラスオーブ.png`） | 未記入 | 未記入 |
| `bubble-green.webp`（今は使っていない。2026-11-25 に `aurora-orb-*` へ替えた・560px・64KB） | 緑のガラス玉。雪の結晶・金箔の模様。中央は透明度30 | AI MOTION の場所の飾り（作品ができたら AI MOTION のバブル） | `glass-assets/green-snow-ai/green-snow-ai.png`（模様は AI の画像編集で描いた。見本: `Glass/エメラルドと金箔の雪華クリスタルオーブ.png`） | 未記入 | 未記入 |
| `aurora.webp`（1672px・29KB） | 夜のオーロラと水面。文字もガラス玉も無い | トップの1画面目と代表作のうしろの背景（AURORA GLASS） | `幻想的な夜のオーロラと水面.png` | ChatGPT（AURORA GLASS の実装指示書に書いてあった。プランは未記入） | 未記入 |
| `background.webp`（1672px・21KB） | 藍色の漆の台と、紫と緑の組紐 | 今は使っていない（2026-11-25 に `aurora.webp` へ替えた。元に戻せるよう残す） | `藍色漆面と組紐の静謐な情景.png` | 未記入 | 未記入 |

## 作り方の要点（作り直すとき）
- `aurora-orb-*` は、玉の絵（1671×941）から、明るさで玉の縁を測り、玉が枠の92%になる四角に切り出して正方形に直した。玉の外は、縁を少しぼかして透明にした（sharp を使った。玉の中に見えている背景はそのまま残る）。
- 指示文は英語。「写真のような、分厚く重い、中まで詰まったガラスの玉（輪にしない）」「透明度の高いガラスにうすく色を付け、色は模様の糸に集める」「中央は作品の画面を重ねるので模様を薄く」「背景は透明な PNG・白いふちを残さない・影なし・文字なし」を入れる。
- 青・紫・緑は、`glass-assets/` の素材（1672×941）から、玉が枠の92%になる正方形に切り出し、Pillow で WebP（品質82・透明部分の品質90）にした。
- 背景の変換: `cwebp -q 80 -metadata none 幻想的な夜のオーロラと水面.png -o aurora.webp`
- 変換: `cwebp -q 82 -alpha_q 90 -resize 720 720 -metadata none 元の画像.png -o bubble-blue.webp`（バブルの中の画像は1枚 150KB ほどまで。docs/spec.md）
