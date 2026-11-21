# 土台づくりの決定

| 項目 | 内容 |
|---|---|
| アプリ | ando-studio・制作実績を見せるポートフォリオサイト |
| 決定日 | 2026-11-19 |
| 決めた人 | ando625 |

## 前提
- 利用者・公開範囲: クラウドソーシング（ランサーズなど）で仕事を頼むかもしれない人（クライアント）。一般公開・期限なし
- 扱うデータ: 個人情報を受け取らない。ログインなし・利用者ごとのデータなし。お問い合わせは Google フォームへのリンクだけ（入力は Google に届き、このサイトには届かない）。載せるのは名前の出し方（未決定）と、作品の画面写真・動画
- 言語・フレームワーク: Next.js（React でページを作る仕組み）＋ TypeScript（型のある JavaScript のこと）＋ Tailwind CSS（クラス名で見た目を付ける道具）。フロントだけで、バックエンドは作らない
- 公開先・出力の形: Cloudflare Pages（無料でサイトを置ける場所のこと）。静的 export（前もって作っておいたページを置くだけの方式、`output: 'export'`）。プロジェクト名 `ando-studio`（`https://ando-studio.pages.dev`）
- 外部サービスと送るデータ・使うキー: API キー（サービスを使うための合言葉）は使わない
  - YouTube: 動画の埋め込み。youtube-nocookie.com（追跡用の Cookie を減らした YouTube）を使う。動画ごとに「押したら再生」と「自動再生（消音）」を選べる。自動再生にした動画は、ページを開いた時点で YouTube を読み込み、見る人の情報が YouTube に送られる（使う動画だけにする）
  - Google フォーム: お問い合わせ用のリンク
  - Cloudflare Pages: 公開先。GitHub との接続は Cloudflare の画面で行う
  - 自動再生する短い動画は、外部サービスを使わずサイトの中（`public/videos/`）に置く
- 作る場所: `/Users/za/ai-pj/open-pf/portfolio`（GitHub は `ando625/portfolio` の予定。公開／非公開は未決定）

## 決定
| 分類 | 項目 | 決定（要る／要らない／後で） | 理由 | 要るようになる条件・作る時期 | 状態（作った／未） |
|---|---|---|---|---|---|
| A | A-1 何を・誰に・公開範囲 | 上の「前提」のとおり | PORTFOLIO_PLAN.md の目的と同じ | ― | ― |
| A | A-2 扱うデータ | 個人情報を受け取らない | 静的 export では入力を受け取れず、守る対象も減る | サイトの中にフォームを作るとき | ― |
| A | A-3 言語・フレームワーク | Next.js ＋ TypeScript ＋ Tailwind CSS。バックエンドなし | 見せるだけのサイトでサーバーの処理が要らない | ― | ― |
| A | A-4 公開先 | Cloudflare Pages ＋ 静的 export | 無料プランでも商用利用の制限がない。静的 export の手順が公式にある | ― | ― |
| A | A-5 外部サービス | YouTube・Google フォーム・Cloudflare Pages。キーなし | 自動再生は短い動画をサイト内に置き、YouTube の自動再生も使えるようにする | アクセス解析が欲しくなったら Cloudflare Web Analytics を検討 | ― |
| B | B-1 CLAUDE.md・PLANS.md・docs/glossary.md | 要る | 土台づくりの決まり＋このサイトの決まり（架空の実績を載せない・台帳だけで管理・個人情報を映さない・デザイン方針・自動再生の決まり・依存を増やさない）。PLANS.md は Phase 2 で作るもの／将来に回すもの | ― | 作った |
| B | B-2 requirements.md・spec.md | 要る（両方） | ほとんど相談済み。決まっていない所は「未決定」と書く（名前の出し方・Google フォームの URL・差し色） | ― | 作った |
| B | B-3 ADR | 要る（4つ） | 0001 公開先／0002 作品データの持ち方／0003 動画の置き場所と自動再生／0004 見た目の作り方 | ― | 作った |
| C | C-1 Docker | 要る | 開発・検査は node:26 のコンテナ。パソコンの Node（v25.2.1）は使わない。重い検査は GitHub ではなく手元の push の時点で回す | ― | 作った |
| C | C-2 版の指定 | 要る（パッチ版まで固定） | `.nvmrc` と Dockerfile は 26.13.1、`engines` は `">=26 <27"`。ずれは D-6 で止める | ― | 作った |
| C | C-3 ロックファイル | 要る（npm・package-lock.json） | 追加の道具が要らず、Cloudflare Pages も npm を使う。コンテナの中で作り、`npm ci` で入れる | ― | 作った |
| C | C-4 Linter・Formatter | 要る（ESLint ＋ Prettier） | Next.js 公式の設定（eslint-config-next）＋ prettier-plugin-tailwindcss。`next lint` は Next.js 16 で無いので `eslint` を直接動かす | ― | 作った |
| C | C-5 make check・make ci | 要る（Makefile） | Docker の中で動かす。make ci は CI と同じ中身で、push の前に手元で回す | ― | 作った |
| C | C-6 pre-commit・pre-push | 要る（道具は足さない） | `.githooks/` のスクリプトを `make setup` で有効にする。pre-commit は gitleaks（コミット前に秘密の値を探す道具）＋ make check、pre-push は make ci | ― | 作った |
| C | C-7 .claude/settings.json | 要る | deny: `.env`・`.env.*` を読む（`.env.example` は除く）、`git add -f`・`git add --force`、`git push --force`・`git push -f`・`git filter-branch`・`git filter-repo`。ask: `git push`・依存の追加（`npm install 〔部品名〕`）・デプロイ（`wrangler deploy` など）。コミットは確認なし | ― | 作った |
| D | D-1 Formatter（`--check`） | 要る（手元） | make check・make ci。pre-commit で毎回止まる | ― | 作った |
| D | D-2 Linter | 要る（手元） | make check・make ci | ― | 作った |
| D | D-3 型チェック | 要る（手元） | `tsc --noEmit`。台帳の書き間違いを止める | ― | 作った |
| D | D-4 ユニットテスト | 要る（手元・node:test） | 部品を足さない。台帳の決まり・下書きの除外・作品の無いカテゴリを出さない・YouTube の URL づくり | 画面の部品のテストが要るようになったら Vitest を足す | 作った |
| D | D-5 統合テスト | 要らない | つなぐ相手（API・DB）が無い。D-11 で代わりに確かめる | サイトの中に受け取る処理（Pages Functions など）を足したとき | ― |
| D | D-6 依存ツールのズレ | 要る（手元・make check） | `.nvmrc`・Dockerfile・実際の `node --version`・`engines` が合っているか | ― | 作った |
| D | D-6b 依存の健全性チェック | 要る（自作スクリプト＋npm の標準機能） | 1 許可リスト（使ってよい部品の一覧のこと。dependency-inventory.md）・5 インストール時のスクリプト（`.npmrc` に `ignore-scripts=true`）・7 GitHub Actions は公式の部品だけで SHA 固定 → make check／2 製造中止・3 放置（直接使う部品は2年で赤）・4 できたばかり（7日未満は赤）・6 `npm audit signatures` → make ci | ― | 作った |
| D | D-7 ロックファイル＋npm ci | 要る（手元） | make check・make ci・Dockerfile で `npm ci` | ― | 作った |
| D | D-8 依存の脆弱性（npm audit） | 要る（手元＋GitHub 週1回） | コードを変えない週にも見つかるため | ― | 作った |
| D | D-9 秘密情報の検出 | 要る（pre-commit・make ci・GitHub Actions） | GitHub では gitleaks を Docker の公式イメージで、版を固定して動かす（外部の Actions 部品は使わない）。Secret scanning・Push protection はユーザーが画面で設定 | ― | 作った |
| D | D-10 API 契約 | 要らない | やり取りする API が無い | サイトが自分の API を持ったとき | ― |
| D | D-11 静的 export の構造 | 要る（手元・make ci） | 作品ごとのページ・下書きが出ていない・作品のあるカテゴリだけ・404・リンク切れ・25MiB と 2万ファイルの上限・公開してはいけないファイル・youtube-nocookie | ― | 作った |
| D | D-12 IIS 配信物の構造 | 要らない | IIS に置かない | 公開先を IIS に変えたとき | ― |
| D | D-13 安全チェックの呼び出しの確認 | 要る（手元・make check） | `app/`・`components/` が `data/works` を直接読んでいないか（読んでよいのは `lib/works.ts` だけ） | ― | 作った |
| D | D-14 Dependabot | 要る（月1回） | npm・github-actions・docker。小さい更新はグループ化、cooldown 7日、メジャー版は1つずつ。PR は手元で make ci を回してからマージ | ― | 作った |
| D | D-15 動画・画像の検査 | 要る（手元・make check・M1〜M12） | M1 大きさ（25MiB・ループ動画 5MB・画像 500KB）／M2 形式（MP4（H.264）・WebP・JPEG・PNG）／M3 台帳とファイルの突き合わせ／M4 ポスター画像／M5 縦横比／M6 自動再生は消音・VideoPlayer だけ／M7 ループ動画に音声なし／M8 faststart／M9 EXIF・撮影場所の情報なし／M10 YouTube の ID と自動再生の消音／M11 alt・title（5文字以上）／M12 ファイル名と置き場所 | 画面写真に写った個人情報は自動で見つけられないので、delivery-checklist.md で人が確かめる | 作った |
| E | security-design.md | 後で | ページと `_headers` ができる前に書くと、ほとんどが未決定になる | 公開の前（delivery-checklist.md の項目に入れる） | 未（公開の前に作る） |
| E | dependency-inventory.md | 要る（今） | D-6b の許可リストに使う | ― | 作った |
| E | update-policy.md | 要る（今） | Dependabot の最初の PR が届く前に受け方を決めておく | ― | 作った |
| E | vulnerability-triage.md | 要る（今・ひな形） | 週1回の npm audit が赤になったときに慌てない。秘密の値が漏れたときの手順も入れる | ― | 作った |
| E | delivery-checklist.md | 要る（今・項目だけ） | 「あとで決める」ことが多いので先に一覧にする | ― | 作った |

## 確かめた版
| 道具 | 版 | 確かめた場所 | 日付 |
|---|---|---|---|
| Node.js | 26.13.1（v26 は LTS） | https://nodejs.org/en/about/previous-releases | 2026-11-19 |
| Cloudflare Pages のビルド環境 | 指定が無いと Node 22.23.4。`.nvmrc` か `.node-version` で指定できる。`engines` は読まない | https://developers.cloudflare.com/pages/configuration/build-image/ | 2026-11-19 |
| Cloudflare Pages の無料プランの上限 | ビルド月500回・1ファイル 25MiB・2万ファイル | https://developers.cloudflare.com/pages/platform/limits/ | 2026-11-17 |
| next | 16.4.6（2026-11-09 公開） | `npm view next version` | 2026-11-19 |
| react | 19.3.1（2026-10-14 公開） | `npm view react version` | 2026-11-19 |
| typescript | 7.0.2（2026-07-08 公開） | `npm view typescript version` | 2026-11-19 |
| tailwindcss | 4.3.5（2026-11-06 公開） | `npm view tailwindcss version` | 2026-11-19 |
| eslint | 10.15.0（2026-11-13 公開） | `npm view eslint version` | 2026-11-21 |
| eslint-config-next | 16.4.6（2026-11-09 公開） | `npm view eslint-config-next version` | 2026-11-19 |
| prettier | 3.10.1（2026-11-12 公開） | `npm view prettier version` | 2026-11-19 |
| prettier-plugin-tailwindcss | 0.8.1（2026-07-15 公開） | `npm view prettier-plugin-tailwindcss version` | 2026-11-19 |
| gitleaks の Docker イメージ | `ghcr.io/gitleaks/gitleaks:v8.30.1`（2026-03-21 公開）＋ `sha256:c00b6bd0…bbb7f` で固定 | https://github.com/gitleaks/gitleaks/releases | 2026-11-19 |
| actions/checkout | v7.0.1（`3d3c42e5…`） | https://github.com/actions/checkout/releases | 2026-11-19 |
| actions/setup-node | v7.1.0（`949feb24…`） | https://github.com/actions/setup-node/releases | 2026-11-19 |
| Docker の Node イメージ | `node:26.13.1-trixie-slim`（Debian 13） | `docker manifest inspect` | 2026-11-19 |

注意: 部品は、入れる日に版をもう一度確かめる。D-6b の「公開から7日未満の版は使わない」に当たるもの（今日の時点では eslint 10.15.0・prettier 3.10.1）は、7日以上たった版を使う。TypeScript 7 が Next.js 16.4 で使えるかは、入れるときに公式で確かめる。

## 作る途中で変わったこと
| 項目 | 予定 | 実際 | 理由 |
|---|---|---|---|
| typescript | 7.0.2 | 6.0.3 | Next.js 16.4 で TypeScript 7 を使うには試験的な設定（`experimental.useTypeScriptCli`）が要り、ESLint の TypeScript 用の部品も 6.1 未満にしか対応していない |
| eslint | 10.15.0 | 10.14.0 | 10.15.0 は公開から7日未満。9 系は 2026-08-06 で EOL。eslint-config-next 16.4 以降は ESLint 10 に公式で対応（中の一部の部品は peer の警告が出る） |
| prettier | 3.10.1 | 3.10.0 | 3.10.1 は公開から7日未満 |
| ロックファイル | ― | `npm install --before=2026-11-12` で作成 | 間接的に入る部品も、公開から7日以上たった版にするため |
| ESLint の警告 | ― | 警告も失敗にする（`--max-warnings 0`） | `<img>` に alt が無いなどが警告どまりで、検査を通ってしまうため |
| .claude/settings.json の deny | `.env.*` を読む | `.env`・`.env.local`・`.env.*.local`・`.env.development`・`.env.production`・`.env.test` を名前で指定 | `.env.*` だと `.env.example` まで読めなくなるため |
| .env.example | AI が作る | **ユーザーが作る** | 作業中の AI の許可設定（`.env.*` の書き込みの禁止）に当たったため。中身は下の「残っていること」 |
| GitHub Actions | 手元と同じコマンド | 軽い検査だけ（gitleaks と週1回の npm audit） | C-1 の「重い検査は手元の push の時点で回す」に合わせた |
| デザイン | 明るい背景・ブルーかターコイズの差し色 | ダークネイビーの背景とガラスのバブル（`docs/adr/0005-design-glass-bubbles.md`） | 最初のデザインは仮のものだった。2026-11-20 にユーザーが参考デザインを用意し、正式に決めた |

## 残っていること（2026-11-19 時点）
- `make ci` は、`npm audit` が minimatch の脆弱性（moderate・ビルドだけの部品・GHSA-g3hv-75wg-m249）で赤。直った eslint 10.15.0 が公開から7日たつ 2026-11-21 6:34（日本時間）以降に上げる（`docs/vulnerability-triage.md`）。
- `.env.example` をユーザーが作る（中身はコメントだけ。キーの名前も今は無い）。
- GitHub のリポジトリの作成・push・Secret scanning と Push protection の設定・Cloudflare Pages の接続（ユーザーが画面で行う）。

## 秘密の値が漏れたときの手順
| キー | 発行元 | 無効化・再発行の方法 |
|---|---|---|
| （今は無い） | ― | API キーを使わない決定（A-5）。将来キーを使うことになったら、この表に足し、`.env.example` に名前だけを書く。漏れたら、ファイルを消すだけで終わらせず、発行元の管理画面でキーを無効化して再発行する。履歴の書き換えは AI がしない |
