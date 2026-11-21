import type { Metadata } from 'next';
import { Container } from '../../components/layout/Container';
import { SectionHeading } from '../../components/ui/Section';
import { CategoryNav } from '../../components/works/CategoryNav';
import { WorkGrid } from '../../components/works/WorkGrid';
import { getActiveCategories, getPublishedWorks } from '../../lib/works.ts';

export const metadata: Metadata = {
  title: '制作実績',
  description: 'これまでに作った Web アプリなどの制作実績の一覧です。',
};

export default function WorksPage() {
  return (
    <Container className="py-16">
      <SectionHeading en="WORKS" ja="制作実績" as="h1" />
      <CategoryNav categories={getActiveCategories()} />
      <WorkGrid works={getPublishedWorks()} />
    </Container>
  );
}
