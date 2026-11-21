# 部品の台帳（許可リスト）

`package.json` に書く部品は、ここに理由と一緒に載せる。ここに無い部品が入ると `make check` が止める（`scripts/check-deps.ts`）。
部品を足すとき・消すときは、この表も同じコミットで直す。

- 見る人に届くか: 「届く」は、サイトを見る人のブラウザに送られるコードに入る部品。「ビルドだけ」は、開発・ビルド・検査のときだけ使う部品。
- インストール時のスクリプト: `.npmrc` で `ignore-scripts=true` にしているので、すべて止まる。止めると困る部品だけ「許可（理由）」と書く。

| 部品 | 版 | 種類 | 理由 | 見る人に届くか | インストール時のスクリプト |
|---|---|---|---|---|---|
| `next` | 16.4.6 | dependencies | ページを作る仕組み（ADR-0001） | 届く | 止める |
| `react` | 19.3.1 | dependencies | Next.js が使う、画面を部品で組む仕組み | 届く | 止める |
| `react-dom` | 19.3.1 | dependencies | React をブラウザに表示する | 届く | 止める |
| `@tailwindcss/postcss` | 4.3.5 | devDependencies | Tailwind CSS を Next.js のビルドにつなぐ（ADR-0004） | ビルドだけ | 止める |
| `tailwindcss` | 4.3.5 | devDependencies | 見た目を付ける道具（ADR-0004） | ビルドだけ | 止める |
| `typescript` | 6.0.3 | devDependencies | 型チェック。7 系は Next.js 16.4 で試験的な設定が要るので 6 系にする | ビルドだけ | 止める |
| `@types/node` | 26.6.6 | devDependencies | Node.js の型 | ビルドだけ | 止める |
| `@types/react` | 19.3.0 | devDependencies | React の型 | ビルドだけ | 止める |
| `@types/react-dom` | 19.3.0 | devDependencies | React DOM の型 | ビルドだけ | 止める |
| `eslint` | 10.15.0 | devDependencies | Linter（動かさずに危ない書き方を探す道具）。C-4。9 系は 2026-08-06 で EOL。2026-11-21 に 10.14.0 から上げた（minimatch の弱点 GHSA-g3hv-75wg-m249 を直すため。公開から7日たったことを確かめた）。eslint-config-next 16.4 以降は ESLint 10 に対応（中の一部の部品は peer の警告が出るが、公式が想定している） | ビルドだけ | 止める |
| `eslint-config-next` | 16.4.6 | devDependencies | Next.js 公式の ESLint の設定（C-4） | ビルドだけ | 止める |
| `prettier` | 3.10.0 | devDependencies | Formatter（書式を自動でそろえる道具）。C-4。3.10.1 は公開から7日たっていなかったため | ビルドだけ | 止める |
| `prettier-plugin-tailwindcss` | 0.8.1 | devDependencies | className の並び順をそろえる（C-4） | ビルドだけ | 止める |

確かめた日: 2026-11-19（版は `npm view 〔部品名〕 time` で、公開から7日以上たっていることを確かめた）
