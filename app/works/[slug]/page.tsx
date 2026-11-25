import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WorkDetail } from '../../../components/works/WorkDetail';
import { getPublishedWorks, getWorkBySlug } from '../../../lib/works.ts';
import { PageBackdrop } from '../../../components/layout/PageBackdrop';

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
    <>
      <PageBackdrop />
      <div className="mx-auto w-full max-w-[1520px] px-5 py-12 sm:px-8 md:px-[6.6vw]">
        <WorkDetail work={work} />
      </div>
    </>
  );
}
