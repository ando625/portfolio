import type { Metadata } from 'next';
import { Container } from '../../components/layout/Container';
import { PageBackdrop } from '../../components/layout/PageBackdrop';
import { PageHeading } from '../../components/ui/Section';
import { CONTACT_FORM_URL } from '../../lib/contact.ts';

export const metadata: Metadata = {
  title: 'お問い合わせ',
  description: '制作のご相談・お問い合わせの窓口です。Google フォームで受け付けています。',
};

// 入力は Google フォームで受け取る（静的 export では受け取れないため）。メールアドレスは載せない（2026-12-17 本人が決めた）
export default function ContactPage() {
  return (
    <>
      <PageBackdrop />
      <Container className="py-16">
        <PageHeading en="CONTACT" ja="お問い合わせ" lead="制作のご相談・お問い合わせは、フォームからお送りください。" />
        <section className="glass-panel mt-12 max-w-3xl rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold">お問い合わせフォーム</h2>
          <p className="mt-4 leading-8">
            ご依頼の種類・ご予算・ご希望の納期などをお聞きします。ご予算が決まっていないときは「相談して決めたい」を選べます。
          </p>
          <a
            href={CONTACT_FORM_URL}
            rel="noopener noreferrer"
            className="aurora-button text-ink mt-6 inline-block rounded-full px-7 py-3 text-sm font-semibold"
          >
            フォームを開く
          </a>
          <p className="text-mute mt-4 text-sm leading-7">
            Google フォームのページへ移ります。Google へのログインは要りません。
          </p>
        </section>
        <section className="mt-10 max-w-3xl">
          <h2 className="text-lg font-bold">修正について</h2>
          <p className="mt-3 leading-8">修正は2回まで無料です。3回目からは、別途料金をいただきます。</p>
        </section>
      </Container>
    </>
  );
}
