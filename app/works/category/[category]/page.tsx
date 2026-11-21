import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '../../../../components/layout/Container';
import { SectionHeading } from '../../../../components/ui/Section';
import { CategoryNav } from '../../../../components/works/CategoryNav';
import { WorkGrid } from '../../../../components/works/WorkGrid';
import { CATEGORY_LABELS } from '../../../../lib/categories.ts';
import { getActiveCategories, getPublishedWorks } from '../../../../lib/works.ts';
import type { WorkCategory } from '../../../../types/work.ts';

type Params = { category: string };

// 作品のあるカテゴリのページだけを作り置く（それ以外の URL は作らない）
export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  return getActiveCategories().map((category) => ({ category }));
}

function activeCategory(value: string): WorkCategory | undefined {
  return getActiveCategories().find((c) => c === value);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const category = activeCategory((await params).category);
  return category ? { title: `${CATEGORY_LABELS[category]}の制作実績` } : {};
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const category = activeCategory((await params).category);
  if (!category) notFound();
  const works = getPublishedWorks().filter((w) => w.category === category);
  return (
    <Container className="py-16">
      <SectionHeading en="WORKS" ja={`${CATEGORY_LABELS[category]}の制作実績`} as="h1" />
      <CategoryNav categories={getActiveCategories()} current={category} />
      <WorkGrid works={works} layout="bento" />
    </Container>
  );
}
