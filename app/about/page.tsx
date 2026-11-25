import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '../../components/layout/Container';
import { SectionHeading } from '../../components/ui/Section';
import { Tag } from '../../components/ui/Tag';
import { workPath } from '../../lib/categories.ts';
import { getToolsInUse } from '../../lib/works.ts';
import { PageBackdrop } from '../../components/layout/PageBackdrop';

export const metadata: Metadata = {
  title: '自己紹介・スキル',
  description: 'ando-studio の強みと、制作で使っている技術とツールです。',
};

// 2026-11-21: 強みの文は、公開中の5作品の事実から下書きした（本人が直す）。
// 名前は屋号の ando-studio だけを出す（本人が決めた）。まだ持っていないスキルは書かない。
const STRENGTHS = [
  {
    title: '企画から公開まで、一人で通して作れる',
    body: '載せている作品は、どれも企画・設計から、画面・サーバー・データベース・環境づくりまで一人で作りました。途中で人に渡す所が無いので、全体を見ながら作れます。',
    works: [] as { slug: string; label: string }[],
  },
  {
    title: 'AI を組み込んだ機能を作れる',
    body: 'Gemini API を使って、求人との相性の診断、業務報告の要約と仕分け、社内マニュアルに答える相談室（RAG）などを作りました。費用がかかりすぎないよう、AI を呼ぶ場面も考えて設計します。',
    works: [
      { slug: 'jobmatch-ai', label: 'JobMatch AI' },
      { slug: 'checkpoint-ai', label: 'CheckPoint AI' },
      { slug: 'mystic-japan', label: '日本神秘紀行' },
    ],
  },
  {
    title: '使う人の手間を減らす画面',
    body: 'お客様がログインせずに注文できるモバイルオーダーや、スマートフォンでも押しやすい画面など、使う人の手間が少なくなる形を考えて作ります。',
    works: [
      { slug: 'qrorder', label: 'Digital Menu' },
      { slug: 'snsapp', label: 'SNSアプリ' },
    ],
  },
];

export default function AboutPage() {
  const tools = getToolsInUse();
  return (
    <>
      <PageBackdrop />
      <Container className="py-16">
        <SectionHeading en="ABOUT" ja="自己紹介" as="h1" />
        <p className="mt-6 max-w-2xl leading-8">
          ando-studio は、Web
          アプリを企画から公開まで一人で作っている個人のスタジオです。ブランドコピーは「想像を、現実に。」。頭の中にある「こんなものがあったら」を、実際に動く形にします。
        </p>

        <section className="mt-14">
          <SectionHeading en="STRENGTHS" ja="強み" />
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {STRENGTHS.map((s) => (
              <li key={s.title} className="glass-panel rounded-2xl p-6">
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="text-mute mt-3 text-sm leading-7">{s.body}</p>
                <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  {s.works.length === 0 ? (
                    <Link href="/works/" className="text-ruri underline underline-offset-4">
                      制作実績を見る
                    </Link>
                  ) : (
                    s.works.map((w) => (
                      <Link key={w.slug} href={workPath(w.slug)} className="text-ruri underline underline-offset-4">
                        {w.label}
                      </Link>
                    ))
                  )}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <SectionHeading en="SKILLS" ja="使える技術とツール" />
          <p className="text-mute mt-4 text-sm">
            載せている作品で実際に使ったものだけです。（ ）は使った作品の数です。
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {tools.map((t) => (
              <li key={t.name}>
                <Tag>
                  {t.name}（{t.count}）
                </Tag>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}
