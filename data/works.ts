// 作品の台帳。作品はここにだけ書く。ページや部品からは直接読まず、lib/works.ts を通す（D-13）。
// 架空の作品は書かない。作りかけは status: 'draft' にする（公開されない）。
//
// 2026-11-20: 6つのアプリの紹介文は、各リポジトリの README から下書きした。本人が直してから 'published' にする。
// 公開する前に足すもの: 画面写真（thumbnail を1つ以上）・完成した年月（createdOn）・担当した範囲（role）の確認。
import type { Work } from '../types/work.ts';

export const works: Work[] = [
  {
    slug: 'qrorder',
    title: 'Digital Menu',
    category: 'app',
    status: 'draft',
    summary: 'QR コードを読むだけで、テーブルから注文が届く飲食店向けのモバイルオーダー',
    purpose:
      '少ない人数でもお店を回せるように、注文を取る・伝票を運ぶ手間をシステムに任せる。注文の記録を売上の分析にも使えるようにする。',
    role: '企画・設計・フロントエンド・バックエンド・環境構築（個人制作）', // 要確認
    highlights: [
      'お客はログイン不要。QR コードから開いたページで、そのまま注文できるようにした',
      '注文した瞬間に、厨房の画面へ通知が届く（Laravel Reverb の WebSocket）。ページを読み込み直す必要がない',
      '注文全体ではなく料理1品ずつ「提供済み」を管理し、複数品の注文でも出し忘れを防ぐ',
      '日別の売上・注文件数・人気料理のランキングを、管理画面のダッシュボードで見られる',
    ],
    attachments: [],
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Laravel 13', 'PHP 8.5', 'Laravel Reverb', 'MySQL', 'Docker'],
    links: { repo: 'https://github.com/ando625/QROrder' },
  },
  {
    slug: 'mystic-japan',
    title: '日本神秘紀行',
    category: 'app',
    status: 'draft',
    summary: '日本の神秘スポットを、ゲームの図鑑のように巡る和風ファンタジーの Web アプリ',
    purpose:
      'AI を使って、世界観のある Web アプリを個人でどこまで作れるかを試す。企画・画像・音楽・コードまで AI と一緒に作り切る。',
    role: '企画・AI を使った開発と素材制作（コードは Codex、画像と企画は ChatGPT、音楽は SUNO AI）', // 要確認
    highlights: [
      '旅行サイトではなく、ゲームのメニュー画面や図鑑のような見た目と体験にした',
      '神話クイズで4問中3問以上正解すると御朱印がもらえ、スポットが解放される。進み具合はデータベースに残る',
      'スポットのことを質問できる AI 旅ガイド（Gemini API）。スポットの神話や歴史を渡して、その場所に合った答えを返す',
      'アプリ全体とスポットごとの BGM、静止画がゆっくり動く演出で、ゲームのような没入感を出した',
    ],
    attachments: [],
    tools: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Laravel 13',
      'PHP 8.5',
      'PostgreSQL',
      'Gemini API',
      'Docker',
    ],
    links: { repo: 'https://github.com/ando625/mystic-japan' },
  },
  {
    slug: 'checkpoint-ai',
    title: 'CheckPoint AI',
    category: 'app',
    status: 'draft',
    summary: 'AI が業務報告を要約し、仕事の危険度を自動で仕分けする報告管理ツール',
    purpose:
      '職場の「言った・言わない」をなくし、報告する側も確認する側も自分のペースで仕事ができるようにする。たまった報告を AI が要約し、助けが必要な人をすぐ見つけられるようにする。',
    role: '企画・設計・フロントエンド・バックエンド・AI 連携・環境構築（個人制作）', // 要確認
    highlights: [
      '投稿された報告を Python と Gemini が分析し、「順調」「要確認」「リスクあり」の3段階で自動で仕分ける',
      '長い報告も3行ほどに要約し、朝の進捗確認を短くする',
      '毎日のスコアをグラフにして、チームの調子の変化を数字でつかめるようにした',
      '社内マニュアル（PDF）を読み取って質問に答える AI 相談室（RAG）。検索は自分のコンテナの中で行い、外部サービスの障害に左右されにくくした',
    ],
    attachments: [],
    tools: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Laravel 13',
      'PHP 8.5',
      'Python',
      'FastAPI',
      'Gemini API',
      'LlamaIndex',
      'MySQL',
      'Docker',
    ],
    links: { repo: 'https://github.com/ando625/checkpointAI' },
  },
  {
    slug: 'snsapp',
    title: 'SNSアプリ',
    category: 'app',
    status: 'draft',
    summary: '投稿の気持ちを読み取って、お祝いや寄り添いの演出を返す SNS',
    purpose:
      'ただ投稿するだけでなく、温かい場所になる SNS を作る。画面がきびきび動く心地よさと、投稿の気持ちに反応する優しさを形にする。',
    role: '企画・設計・フロントエンド・バックエンド・環境構築（個人制作）', // 要確認
    highlights: [
      '投稿の言葉を、自分で決めたルールで Python が0〜100点に点数化する（機械学習は使わない独自の仕組み）',
      '投稿の直後だけ、点数に応じて金色のお祝いや青色の寄り添うメッセージを表示する。古い投稿は光らないようにした',
      'コメントやいいねがあると、ベルのマークに未読の数が出て、押すとその投稿まで移動する',
      'スマートフォンでもパソコンでも、文字が重ならず押しやすいレイアウトにした',
    ],
    attachments: [],
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Laravel 13', 'PHP 8.5', 'Python', 'MySQL', 'Docker'],
    links: { repo: 'https://github.com/ando625/snsapp' },
  },
  {
    slug: 'market-analyzer',
    title: 'Market Analyzer',
    category: 'app',
    status: 'draft',
    summary: '書籍の価格と評価を自動で集めて、カテゴリごとに分析する市場分析ツール',
    purpose:
      'スクレイピングの技術と、ネット上のルールやマナーを一緒に学ぶ。練習用に許可されたサイト（books.toscrape.com）だけを対象に、集めたデータを役に立つ情報に加工する。',
    role: '企画・設計・フロントエンド・バックエンド・データ収集・環境構築（個人制作）', // 要確認
    highlights: [
      'Python がデータを集め、Laravel が保存と集計、Next.js がグラフ表示と、役割をはっきり分けた',
      '1時間ごとに自動で集め直し、ボタンを押さなくても新しいデータを保つ',
      '「評価が高くて安い」カテゴリを自動で見つけ、掘り出し物として目立たせる',
      '相手のサーバーに負担をかけないよう、取りに行く間隔を空けた。保存は全部成功か全部失敗かを保証する',
    ],
    attachments: [],
    tools: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Recharts',
      'Laravel 13',
      'PHP 8.5',
      'Python',
      'FastAPI',
      'BeautifulSoup4',
      'MySQL',
      'Docker',
    ],
    links: { repo: 'https://github.com/ando625/market-analyzer' },
  },
  {
    slug: 'jobmatch-ai',
    title: 'JobMatch AI',
    category: 'app',
    status: 'draft',
    summary: 'スキルの一致度と AI の診断で、合う求人が分かる転職マッチングサービス',
    purpose:
      '自分に合う求人かどうかの判断にかかる時間を減らす。スキルを登録するだけで一致度が分かり、気になる求人だけ AI の詳しい分析を受けられるようにする。',
    role: '企画・設計・フロントエンド・バックエンド・AI 連携・環境構築（個人制作）', // 要確認
    highlights: [
      '求人カードには、登録したスキルと求人の必須スキルの一致度（0〜100%）をいつも表示する',
      'Gemini API は「AI マッチ診断」を押したときだけ呼び、費用の無駄をなくした。自己紹介と仕事内容も合わせて分析する',
      '求職者・企業・管理者の3つの立場ごとに、使える画面と API を Laravel の Policy と Middleware で分けた',
      '企業と求職者が、応募から面接の調整までアプリの中でやり取りできるメッセージ機能',
    ],
    attachments: [],
    tools: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Laravel 13',
      'PHP 8.5',
      'Python',
      'FastAPI',
      'Gemini API',
      'MySQL',
      'Docker',
    ],
    links: { repo: 'https://github.com/ando625/jobmatchAI' },
  },
];
