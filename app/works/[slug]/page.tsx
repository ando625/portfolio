import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '../../../components/layout/Container';
import { WorkDetail } from '../../../components/works/WorkDetail';
import { getPublishedWorks, getWorkBySlug } from '../../../lib/works.ts';

type Params = { slug: string };

// 公開する作品のページだけを作り置く（下書きのページは作らない）
export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  return getPublishedWorks().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const work = getWorkBySlug((await params).slug);
  return work ? { title: work.title, description: work.summary } : {};
}

export default async function WorkPage({ params }: { params: Promise<Params> }) {
  const work = getWorkBySlug((await params).slug);
  if (!work) notFound();
  return (
    <Container className="py-12">
      <WorkDetail work={work} />
    </Container>
  );
}
