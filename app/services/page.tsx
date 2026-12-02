import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '../../components/layout/Container';
import { SectionHeading } from '../../components/ui/Section';
import { CATEGORY_DESCRIPTIONS, CATEGORY_LABELS, categoryPath, workPath } from '../../lib/categories.ts';
import { getActiveCategories, getPublishedWorks } from '../../lib/works.ts';
import { PageBackdrop } from '../../components/layout/PageBackdrop';

export const metadata: Metadata = {
  title: '対応できること',
  description: '自主制作で実際に作ったものがある分野と、その作品の一覧です。',
};

// 公開中の作品があるカテゴリだけを、作品へのリンク付きで出す（作品の無い仕事は「できること」に書かない）
export default function ServicesPage() {
  const works = getPublishedWorks();
  return (
    <>
      <PageBackdrop />
      <Container className="py-16">
        <SectionHeading en="SERVICES" ja="対応できること" as="h1" />
        <p className="text-mute mt-5 max-w-2xl leading-8">
          ここに載せているのは、自主制作で実際に作ったものがある分野だけです。作品が増えたら、対応できることも増やしていきます。
        </p>

        {getActiveCategories().map((category) => {
          const inCategory = works.filter((w) => w.category === category);
          return (
            <section key={category} data-reveal className="glass-panel mt-10 rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-bold">{CATEGORY_LABELS[category]}</h2>
              <p className="mt-4 max-w-3xl leading-8">{CATEGORY_DESCRIPTIONS[category]}</p>
              <h3 className="text-mute mt-8 text-sm font-semibold">この分野の自主制作（{inCategory.length}件）</h3>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {inCategory.map((w) => (
                  <li key={w.slug}>
                    <Link href={workPath(w.slug)} className="glass-card block h-full rounded-xl px-4 py-3">
                      <span className="block font-semibold">{w.title}</span>
                      <span className="text-mute mt-1 block text-sm leading-6">{w.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={categoryPath(category)}
                className="text-ruri mt-6 inline-block text-sm underline underline-offset-4"
              >
                {CATEGORY_LABELS[category]}の制作実績を見る
              </Link>
            </section>
          );
        })}
      </Container>
    </>
  );
}
