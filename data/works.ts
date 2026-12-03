// 作品の台帳。作品はここにだけ書く。ページや部品からは直接読まず、lib/works.ts を通す（D-13）。
// 架空の作品は書かない。作りかけは status: 'draft' にする（公開されない）。
//
// 2026-11-20: 5つのアプリの紹介文は、各リポジトリの README から下書きした。本人が直してから 'published' にする。
// 2026-11-21: 本人の判断で、5つとも 'published' にした。
// 5つとも、教材や課題ではない自主制作で、担当した範囲（role）は個人制作だと本人に確かめた（2026-11-20）。
// market-analyzer は、本人の判断で載せない（2026-11-20）。
// 完成した年月（createdOn）は、本人の話（作るのにかかったのは最初のコミットから長くても1週間ほど）をもとに、
// 最初のコミットの日に1週間を足した月にした。同じ月の作品は、最初のコミットが新しい順に並べた（並べ替えは順番を保つため）。
// 画面写真は 2026-11-20 に、各アプリを手元の Docker で動かし、見本のデータだけで撮った（日本神秘紀行は公開中のサイトから）。
import type { Work } from '../types/work.ts';

export const works: Work[] = [
  {
    slug: 'mystic-japan',
    title: '日本神秘紀行',
    category: 'app',
    status: 'published',
    summary: '日本の神秘スポットを、ゲームの図鑑のように巡る和風ファンタジーの Web アプリ',
    purpose:
      'AI を使って、世界観のある Web アプリを個人でどこまで作れるかを試す。企画・画像・音楽・コードまで AI と一緒に作り切る。',
    role: '企画・AI を使った開発と素材制作（コードは Codex、画像と企画は ChatGPT、音楽は SUNO AI）',
    highlights: [
      '旅行サイトではなく、ゲームのメニュー画面や図鑑のような見た目と体験にした',
      '神話クイズで4問中3問以上正解すると御朱印がもらえ、スポットが解放される。進み具合はデータベースに残る',
      'スポットのことを質問できる AI 旅ガイド（Gemini API）。スポットの神話や歴史を渡して、その場所に合った答えを返す',
      'アプリ全体とスポットごとの BGM、静止画がゆっくり動く演出で、ゲームのような没入感を出した',
    ],
    attachments: [
      {
        role: 'cover',
        media: {
          kind: 'image',
          src: '/works/mystic-japan/cover.webp',
          alt: '夕暮れの紫の空の下、湖に立つ朱色の鳥居と滝・灯りのともる塔を描いた絵',
          width: 1600,
          height: 900,
        },
      },
      {
        role: 'thumbnail',
        media: {
          kind: 'image',
          src: '/works/mystic-japan/thumbnail.webp',
          alt: '日本神秘紀行のホーム画面。鳥居と滝の夜景にメニューが並ぶ',
          width: 1200,
          height: 675,
        },
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/mystic-japan/map.webp',
          alt: '日本地図にスポットのピンが並ぶ「日本の絶景MAP」の画面',
          width: 1280,
          height: 720,
        },
        caption: '日本地図からスポットを選ぶ',
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/mystic-japan/spot.webp',
          alt: 'スポット「青い池」の詳細画面。オーロラと青い池の画像',
          width: 1280,
          height: 720,
        },
        caption: 'スポットの詳細（画像・BGM・AI旅ガイド・御朱印）',
      },
    ],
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
    createdOn: '2026-07',
  },
  {
    slug: 'qrorder',
    title: 'Digital Menu',
    category: 'app',
    status: 'published',
    summary: 'QR コードを読むだけで、テーブルから注文が届く飲食店向けのモバイルオーダー',
    purpose:
      '少ない人数でもお店を回せるように、注文を取る・伝票を運ぶ手間をシステムに任せる。注文の記録を売上の分析にも使えるようにする。',
    role: '企画・設計・フロントエンド・バックエンド・環境構築（個人制作）',
    highlights: [
      'お客はログイン不要。QR コードから開いたページで、そのまま注文できるようにした',
      '注文した瞬間に、厨房の画面へ通知が届く（Laravel Reverb の WebSocket）。ページを読み込み直す必要がない',
      '注文全体ではなく料理1品ずつ「提供済み」を管理し、複数品の注文でも出し忘れを防ぐ',
      '日別の売上・注文件数・人気料理のランキングを、管理画面のダッシュボードで見られる',
    ],
    attachments: [
      {
        role: 'cover',
        media: {
          kind: 'image',
          src: '/works/qrorder/cover.webp',
          alt: '黒いテーブルを真上から撮った、ピザ・ステーキ・コーヒーと、スマートフォンを持つ手と卓上の QR コードのカード',
          width: 1600,
          height: 900,
        },
      },
      {
        role: 'thumbnail',
        media: {
          kind: 'image',
          src: '/works/qrorder/thumbnail.webp',
          alt: 'Digital Menu のトップ画面。ピザの写真の上に店名と入店ボタン',
          width: 1200,
          height: 675,
        },
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/qrorder/menu-mobile.webp',
          alt: 'スマートフォンで開いたテーブル1のメニュー画面',
          width: 780,
          height: 1688,
        },
        caption: 'お客のメニュー（スマートフォン）',
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/qrorder/kitchen.webp',
          alt: '厨房の画面。テーブルごとに注文と提供済みボタンが並ぶ',
          width: 1280,
          height: 720,
        },
        caption: '厨房の画面（Kitchen Display）',
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/qrorder/sales.webp',
          alt: '売上レポートの画面。売上・注文数・人気メニュー・カテゴリ別売上',
          width: 1280,
          height: 720,
        },
        caption: '売上ダッシュボード',
      },
    ],
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Laravel 13', 'PHP 8.5', 'Laravel Reverb', 'MySQL', 'Docker'],
    links: { repo: 'https://github.com/ando625/QROrder' },
    createdOn: '2026-04',
  },
  {
    slug: 'jobmatch-ai',
    title: 'JobMatch AI',
    category: 'app',
    status: 'published',
    summary: 'スキルの一致度と AI の診断で、合う求人が分かる転職マッチングサービス',
    purpose:
      '自分に合う求人かどうかの判断にかかる時間を減らす。スキルを登録するだけで一致度が分かり、気になる求人だけ AI の詳しい分析を受けられるようにする。',
    role: '企画・設計・フロントエンド・バックエンド・AI 連携・環境構築（個人制作）',
    highlights: [
      '求人カードには、登録したスキルと求人の必須スキルの一致度（0〜100%）をいつも表示する',
      'Gemini API は「AI マッチ診断」を押したときだけ呼び、費用の無駄をなくした。自己紹介と仕事内容も合わせて分析する',
      '求職者・企業・管理者の3つの立場ごとに、使える画面と API を Laravel の Policy と Middleware で分けた',
      '企業と求職者が、応募から面接の調整までアプリの中でやり取りできるメッセージ機能',
    ],
    attachments: [
      {
        role: 'cover',
        media: {
          kind: 'image',
          src: '/works/jobmatch-ai/cover.webp',
          alt: 'パステルのガラス風の絵。ロボットと人が並んでパソコンに向かい、間の吹き出しが緑に光る',
          width: 1600,
          height: 900,
        },
      },
      {
        role: 'thumbnail',
        media: {
          kind: 'image',
          src: '/works/jobmatch-ai/thumbnail.webp',
          alt: '求人の詳細画面。AIマッチスコア71点と、AIが書いた診断の文',
          width: 1200,
          height: 675,
        },
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/jobmatch-ai/ai-match.webp',
          alt: '求人の詳細画面。AIマッチスコア71点と、AIが書いた診断の文',
          width: 1280,
          height: 720,
        },
        caption: 'AIマッチ診断',
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/jobmatch-ai/ai-trend.webp',
          alt: 'トレンド・スキル分析の画面。Reactについて AI が答えた文',
          width: 1280,
          height: 720,
        },
        caption: 'スキルのトレンド分析',
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/jobmatch-ai/ai-company.webp',
          alt: '企業向けAI診断。応募者の採用のメリット・懸念点・結論',
          width: 1280,
          height: 720,
        },
        caption: '企業向けのAI診断',
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/jobmatch-ai/jobs.webp',
          alt: '求人カードの一覧。各カードにスキル適合度が表示されている',
          width: 1280,
          height: 720,
        },
        caption: '求人ごとのスキル適合度',
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/jobmatch-ai/company.webp',
          alt: '企業の管理画面。掲載中の求人と応募者数の一覧',
          width: 1280,
          height: 720,
        },
        caption: '企業向けの管理画面',
      },
    ],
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
    createdOn: '2026-03',
    screenTone: 'light',
  },
  {
    slug: 'checkpoint-ai',
    title: 'CheckPoint AI',
    category: 'app',
    status: 'published',
    summary: 'AI が業務報告を要約し、仕事の危険度を自動で仕分けする報告管理ツール',
    purpose:
      '職場の「言った・言わない」をなくし、報告する側も確認する側も自分のペースで仕事ができるようにする。たまった報告を AI が要約し、助けが必要な人をすぐ見つけられるようにする。',
    role: '企画・設計・フロントエンド・バックエンド・AI 連携・環境構築（個人制作）',
    highlights: [
      '投稿された報告を Python と Gemini が分析し、「順調」「要確認」「リスクあり」の3段階で自動で仕分ける',
      '長い報告も3行ほどに要約し、朝の進捗確認を短くする',
      '毎日のスコアをグラフにして、チームの調子の変化を数字でつかめるようにした',
      '社内マニュアルを読み取って質問に答える AI 相談室（RAG）。検索は自分のコンテナの中で行い、外部サービスの障害に左右されにくくした',
    ],
    attachments: [
      {
        role: 'cover',
        media: {
          kind: 'image',
          src: '/works/checkpoint-ai/cover.webp',
          alt: 'パステルのガラス風の絵。チェックリストの付いたクリップボードを虫眼鏡と3人が確かめ、報告が緑・橙・赤の3列に流れる',
          width: 1600,
          height: 900,
        },
      },
      {
        role: 'thumbnail',
        media: {
          kind: 'image',
          src: '/works/checkpoint-ai/thumbnail.webp',
          alt: '分析データの画面。平均スコア・週間推移・ステータス分布のグラフ',
          width: 1200,
          height: 675,
        },
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/checkpoint-ai/ai-report.webp',
          alt: '投稿した業務報告。AIの判定「要確認」・スコア・AIの要約',
          width: 1280,
          height: 720,
        },
        caption: 'AIが仕分けて要約した業務報告',
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/checkpoint-ai/ai-insights.webp',
          alt: 'AI詳細分析の画面。来週の予測スコア・AIの総評・話題ごとの傾向',
          width: 1280,
          height: 720,
        },
        caption: 'AIによるチームの分析',
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/checkpoint-ai/ai-chat.webp',
          alt: '社内マニュアル AI相談室。有給休暇と手当の質問に AI が答えている',
          width: 1280,
          height: 720,
        },
        caption: 'マニュアルに答えるAI相談室',
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/checkpoint-ai/top.webp',
          alt: 'CheckPoint AI のトップ画面',
          width: 1280,
          height: 720,
        },
        // 右のイラストは Freepik の無料素材（アプリの repos/checkpointAI/next/public/19729.jpg）。表記は Freepik のヘルプの決まり（Designed by Freepik とリンク）に合わせる（2026-11-26 確認）
        credit: { text: 'Designed by Freepik', href: 'https://www.freepik.com/' },
      },
    ],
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
    createdOn: '2026-03',
    screenTone: 'light',
  },
  {
    slug: 'snsapp',
    title: 'SNSアプリ',
    category: 'app',
    status: 'published',
    summary: '投稿の気持ちを読み取って、お祝いや寄り添いの演出を返す SNS',
    purpose:
      'ただ投稿するだけでなく、温かい場所になる SNS を作る。画面がきびきび動く心地よさと、投稿の気持ちに反応する優しさを形にする。',
    role: '企画・設計・フロントエンド・バックエンド・環境構築（個人制作）',
    highlights: [
      '投稿の言葉を、自分で決めたルールで Python が0〜100点に点数化する（機械学習は使わない独自の仕組み）',
      '投稿の直後だけ、点数に応じて金色のお祝いや青色の寄り添うメッセージを表示する。古い投稿は光らないようにした',
      'コメントやいいねがあると、ベルのマークに未読の数が出て、押すとその投稿まで移動する',
      'スマートフォンでもパソコンでも、文字が重ならず押しやすいレイアウトにした',
    ],
    attachments: [
      {
        role: 'cover',
        media: {
          kind: 'image',
          src: '/works/snsapp/cover.webp',
          alt: 'パステルの多角形の鷲が飛び、金色と水色に光る吹き出しが浮かぶ絵',
          width: 1600,
          height: 900,
        },
      },
      {
        role: 'thumbnail',
        media: {
          kind: 'image',
          src: '/works/snsapp/thumbnail.webp',
          alt: 'タイムライン。前向きな投稿が金色の枠とお祝いの言葉で表示されている',
          width: 1200,
          height: 675,
        },
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/snsapp/timeline-mobile.webp',
          alt: 'スマートフォンで開いたタイムライン',
          width: 780,
          height: 1688,
        },
        caption: 'タイムライン（スマートフォン）',
      },
      {
        role: 'screenshot',
        media: {
          kind: 'image',
          src: '/works/snsapp/top.webp',
          alt: 'EagleChat のトップ画面。ログインと登録のボタン',
          width: 1280,
          height: 720,
        },
      },
    ],
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Laravel 13', 'PHP 8.5', 'Python', 'MySQL', 'Docker'],
    links: { repo: 'https://github.com/ando625/snsapp' },
    createdOn: '2026-03',
    screenTone: 'light',
  },
];
