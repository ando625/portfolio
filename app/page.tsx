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
      {/* 1画面目（ADR-0005）。広い画面では完成イメージと同じ 1672:941 の枠に、幅に対する割合（cqw）で置く。
          ヘッダーの下まで背景を敷くため、上にずらしてヘッダーと重ねる */}
      <section className="@container relative isolate -mt-16 overflow-hidden pt-16 md:aspect-[1672/941] md:pt-0">
        <Image
          src="/bubbles/background.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-bottom"
        />
        <div
          aria-hidden="true"
          className="to-night absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent"
        />
        <div className="relative z-20 px-5 pt-10 sm:px-8 md:absolute md:top-[10.5cqw] md:left-[5.1cqw] md:w-[19cqw] md:p-0">
          <h1 className="font-serif text-5xl leading-[1.25] tracking-[0.08em] whitespace-nowrap sm:text-6xl md:text-[max(2.2rem,4.3cqw)]">
            想像を、
            <br />
            現実に。
          </h1>
          <p className="text-mute mt-6 font-serif text-xs tracking-[0.2em] md:mt-[2.2cqw] md:text-[max(0.62rem,0.74cqw)]">
            CREATIVE DEVELOPMENT STUDIO
          </p>
          <p className="text-ink/85 mt-6 font-serif text-sm leading-8 md:mt-[2.6cqw] md:text-[max(0.78rem,0.95cqw)] md:leading-[1.9]">
            Web アプリを、
            <br />
            企画から公開まで一人で作る
            <br />
            クリエイティブスタジオ。
          </p>
          <span aria-hidden="true" className="bg-mute/70 mt-6 block h-px w-8 md:mt-[2cqw]" />
        </div>
        {bubbles.length > 0 && <BubbleField bubbles={bubbles} />}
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
