import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '../../components/layout/Container';
import { PageBackdrop } from '../../components/layout/PageBackdrop';
import { PageHeading } from '../../components/ui/Section';
import { CONTACT_PATH } from '../../lib/contact.ts';

export const metadata: Metadata = {
  title: '制作の流れ',
  description: 'ご相談から納品までの流れと、修正についての決まりです。',
};

// 書くのは本人が決めたことだけ（フォームで受け付ける・修正は2回まで無料）。
// お支払いの時期・返事の日数などは、決まってから足す（2026-12-17）。
const STEPS: { title: string; body: string }[] = [
  {
    title: 'ご相談',
    body: 'お問い合わせフォームから、ご依頼の種類・ご予算・ご希望の納期をお送りください。ご予算が決まっていないときは「相談して決めたい」を選べます。',
  },
  {
    title: 'ヒアリング',
    body: '作る目的、見てほしい相手、参考にしたいサイトや動画、お手元にある素材（ロゴ・写真・文章など）をお聞きします。',
  },
  {
    title: 'お見積もり',
    body: '作業ごとに項目と金額を分けてお出しします。お見積もりに含まれない作業も、あわせてお伝えします。',
  },
  {
    title: 'ご依頼の確定',
    body: '作るもの・納期・修正の回数を、メールなど文字に残る形で確かめてから作り始めます。',
  },
  {
    title: '制作',
    body: '途中の段階でも見ていただき、方向がずれていないかを確かめながら進めます。',
  },
  {
    title: 'ご確認・修正',
    body: '仕上がりをご確認いただき、ご要望に合わせて直します。修正は2回まで無料です。3回目からは、別途料金をいただきます。',
  },
  {
    title: '納品',
    body: '完成したデータやサイトをお渡しします。',
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageBackdrop />
      <Container className="py-16">
        <PageHeading en="PROCESS" ja="制作の流れ" lead="ご相談から納品まで、次の順番で進めます。" />

        <ol className="mt-12 max-w-3xl">
          {STEPS.map((step, i) => (
            <li key={step.title} data-reveal className="relative flex gap-5 pb-10 last:pb-0 sm:gap-7">
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="from-ruri/60 to-fuji/20 absolute top-12 bottom-0 left-6 w-px bg-gradient-to-b"
                />
              )}
              <span
                aria-hidden="true"
                className="border-ruri/50 text-ruri relative flex size-12 shrink-0 items-center justify-center rounded-full border font-serif text-lg shadow-[0_0_16px_rgb(141_184_255/0.25)]"
              >
                {i + 1}
              </span>
              <div className="pt-2.5">
                <h2 className="text-lg font-bold">{step.title}</h2>
                <p className="mt-2 leading-8">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <section className="glass-panel mt-14 max-w-3xl rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold">まずはご相談から</h2>
          <p className="mt-4 leading-8">「こんなものは作れる？」という段階のご相談でも大丈夫です。</p>
          <Link
            href={CONTACT_PATH}
            className="aurora-button text-ink mt-6 inline-block rounded-full px-7 py-3 text-sm font-semibold"
          >
            お問い合わせへ
          </Link>
        </section>
      </Container>
    </>
  );
}
