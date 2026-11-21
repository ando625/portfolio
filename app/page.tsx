import Image from 'next/image';
import Link from 'next/link';
import { BubbleField } from '../components/bubbles/BubbleField';
import { Container } from '../components/layout/Container';
import { SectionHeading } from '../components/ui/Section';
import { WorkCard } from '../components/works/WorkCard';
import { buildBubbles } from '../lib/bubbles.ts';
import { CATEGORY_DESCRIPTIONS, CATEGORY_LABELS } from '../lib/categories.ts';
import { getActiveCategories, getPublishedWorks, getWorkBySlug } from '../lib/works.ts';

// 代表作（docs/spec.md のトップ）
const FEATURED_SLUG = 'qrorder';

// 「お問い合わせへのボタン」は、Contact のページ（Google フォーム）ができてから足す
export default function Home() {
  const bubbles = buildBubbles(getPublishedWorks());
  const featured = getWorkBySlug(FEATURED_SLUG);
  return (
    <>
      {/* 1画面目: 背景（藍色の漆の台と組紐）の上に、左に文字・右にバブル */}
      <section className="relative isolate overflow-hidden">
        <Image
          src="/bubbles/background.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-bottom opacity-90"
        />
        <div
          aria-hidden="true"
          className="to-night absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-b from-transparent"
        />
        <Container className="grid items-center gap-6 pt-14 pb-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-10">
          <div>
            <h1 className="font-serif text-5xl leading-[1.35] tracking-[0.12em] sm:text-6xl">
              想像を、
              <br />
              現実に。
            </h1>
            <p className="text-mute mt-6 text-xs tracking-[0.3em]">ANDO STUDIO</p>
            <p className="text-ink/85 mt-6 max-w-sm text-sm leading-8">
              Web アプリを、企画から公開まで一人で作っています。
            </p>
            <span aria-hidden="true" className="bg-mute/60 mt-6 block h-px w-8" />
          </div>
          {bubbles.length > 0 && (
            <div>
              <BubbleField bubbles={bubbles} />
            </div>
          )}
        </Container>
      </section>

      {featured && (
        <Container className="mt-12">
          <SectionHeading en="FEATURED" ja="代表作" />
          <div className="mt-8">
            <WorkCard work={featured} size="wide" />
          </div>
          <Link href="/works/" className="text-ruri mt-8 inline-block underline underline-offset-4">
            制作実績をすべて見る
          </Link>
        </Container>
      )}

      <Container className="mt-20">
        <SectionHeading en="SERVICES" ja="対応できること" />
        <ul className="mt-8 grid max-w-3xl gap-6">
          {getActiveCategories().map((c) => (
            <li key={c} className="border-line bg-night-2/60 rounded-2xl border p-6">
              <h3 className="text-lg font-bold">{CATEGORY_LABELS[c]}</h3>
              <p className="text-mute mt-3 text-sm leading-7">{CATEGORY_DESCRIPTIONS[c]}</p>
            </li>
          ))}
        </ul>
        <Link href="/services/" className="text-ruri mt-8 inline-block underline underline-offset-4">
          対応できることを詳しく見る
        </Link>
      </Container>
    </>
  );
}
