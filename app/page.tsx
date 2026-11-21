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
      <Container className="pt-16 sm:pt-24">
        <p className="text-ruri text-xs font-semibold tracking-[0.3em]">ANDO STUDIO</p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">想像を、現実に。</h1>
        <p className="text-mute mt-5 max-w-xl leading-8">
          Web アプリを、企画から公開まで一人で作っています。バブルを押すと、その種類の制作実績へ移ります。
        </p>
      </Container>

      {bubbles.length > 0 && (
        <Container className="mt-6">
          <BubbleField bubbles={bubbles} />
        </Container>
      )}

      {featured && (
        <Container className="mt-16">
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
