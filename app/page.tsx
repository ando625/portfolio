import Link from 'next/link';
import { BubbleField } from '../components/bubbles/BubbleField';
import { Container } from '../components/layout/Container';
import { SectionHeading } from '../components/ui/Section';
import { WorkCard } from '../components/works/WorkCard';
import { buildBubbles } from '../lib/bubbles.ts';
import { getPublishedWorks, getWorkBySlug } from '../lib/works.ts';

// 代表作（docs/spec.md のトップ）
const FEATURED_SLUG = 'qrorder';

// 「できること（要約）」と「お問い合わせへのボタン」は、Services と Contact のページを作るときに足す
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
    </>
  );
}
