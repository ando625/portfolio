# ADR-0001 公開先を Cloudflare Pages ＋ 静的 export にする

- 状態: 決定
- 日付: 2026-11-19

## 背景
仕事の募集に使うサイトを、無料で公開したい。サーバーの処理（入力の受け取り・ログイン）は要らない。

## 決定
Cloudflare Pages（無料でサイトを置ける場所のこと）に、Next.js の静的 export（作ったページを置くだけの方式）（`output: 'export'`）で置く。GitHub に push（手元の変更を GitHub に送ること）すると自動でビルドして公開し、PR（変更を取り込む前の確認依頼のこと）ごとにプレビューを作る。

## 比べたもの
| 案 | 良い点 | 選ばなかった理由 |
|---|---|---|
| Vercel Hobby | Next.js と相性がよい | 無料プランは非商用限定。仕事の募集は商用にあたる可能性が高い |
| Cloudflare Workers | サーバーの処理も書ける | 今回はサーバーの処理が無いので不要 |
| GitHub Pages | 無料 | Cloudflare Pages の PR ごとのプレビューが便利なため |

## 結果
- サーバーが無いので、攻撃される入口が少ない。
- 入力の受け取りはできない（お問い合わせは Google フォーム）。必要になったら Pages Functions を検討する。
- 無料プランの上限（ビルド月500回・1ファイル 25MiB・2万ファイル）を守る。D-11 の検査で確かめる。
- 出典: https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/ ・ https://developers.cloudflare.com/pages/platform/limits/
