import type { Metadata } from 'next';
import { PageHeading } from '../../components/ui/Section';
import { CategoryNav } from '../../components/works/CategoryNav';
import { WorkGrid } from '../../components/works/WorkGrid';
import { getActiveCategories, getPublishedWorks } from '../../lib/works.ts';
import { PageBackdrop } from '../../components/layout/PageBackdrop';

export const metadata: Metadata = {
  title: '制作実績',
  description: 'これまでに作った Web アプリなどの制作実績の一覧です。',
};

export default function WorksPage() {
  return (
    <>
      <PageBackdrop />
      <div className="mx-auto w-full max-w-[1520px] px-5 py-16 sm:px-8 md:px-[6.6vw]">
        <PageHeading en="WORKS" ja="制作実績" lead="これまでに作った Web アプリなどの制作実績の一覧です。" />
        <CategoryNav categories={getActiveCategories()} />
        <WorkGrid works={getPublishedWorks()} />
      </div>
    </>
  );
}
