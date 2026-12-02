import type { Metadata } from 'next';
import { PageHeading } from '../../components/ui/Section';
import { CategoryNav } from '../../components/works/CategoryNav';
import { WorkGrid } from '../../components/works/WorkGrid';
import { getActiveCategories, getPublishedWorks } from '../../lib/works.ts';
import { PageBackdrop } from '../../components/layout/PageBackdrop';

export const metadata: Metadata = {
  title: '制作実績',
  description: 'すべて個人で企画・制作した、自主制作の Web アプリの一覧です（お仕事として受けたものではありません）。',
};

export default function WorksPage() {
  return (
    <>
      <PageBackdrop />
      <div className="mx-auto w-full max-w-[1520px] px-5 py-16 sm:px-8 md:px-[6.6vw]">
        <PageHeading
          en="WORKS"
          ja="制作実績"
          lead="すべて個人で企画・制作した、自主制作の Web アプリです（お仕事として受けたものではありません）。"
        />
        <CategoryNav categories={getActiveCategories()} />
        <WorkGrid works={getPublishedWorks()} />
        {/* 一覧に載せていない制作物も見てもらえるよう、GitHub への入口を置く（2026-11-27 本人の依頼） */}
        <section
          data-reveal
          className="glass-card mt-16 flex flex-col items-start gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div>
            <p className="text-ruri text-xs tracking-[0.3em]">GITHUB</p>
            <h2 className="mt-2 text-xl font-bold">ほかの制作物</h2>
            <p className="text-mute mt-2 text-sm leading-7">
              ここに載せていないアプリや、学習で作ったものは GitHub で公開しています。
            </p>
          </div>
          <a
            href="https://github.com/ando625"
            rel="noopener noreferrer"
            className="aurora-button text-ink inline-block shrink-0 rounded-full px-5 py-2 text-sm"
          >
            GitHub を見る
          </a>
        </section>
      </div>
    </>
  );
}
