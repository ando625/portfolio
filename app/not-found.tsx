import Link from 'next/link';
import { Container } from '../components/layout/Container';
import { PageBackdrop } from '../components/layout/PageBackdrop';

export default function NotFound() {
  return (
    <>
      <PageBackdrop />
      <Container className="py-24">
        <p className="text-ruri text-sm font-semibold tracking-[0.3em]">404</p>
        <h1 className="mt-3 text-2xl font-bold">ページが見つかりません</h1>
        <p className="text-mute mt-4">URL が変わったか、ページが無くなった可能性があります。</p>
        <Link href="/" className="text-ruri mt-8 inline-block underline underline-offset-4">
          トップへ戻る
        </Link>
      </Container>
    </>
  );
}
