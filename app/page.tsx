import Link from 'next/link';
import { Container } from '../components/layout/Container';

// 仮のトップ。ガラスのバブル（ADR-0005）は次の段階で作る。架空の実績は載せない。
export default function Home() {
  return (
    <Container className="py-24">
      <p className="text-ruri text-sm font-semibold tracking-[0.3em]">PORTFOLIO</p>
      <h1 className="mt-3 text-3xl font-bold sm:text-4xl">想像を、現実に。</h1>
      <p className="text-mute mt-4">トップページは準備中です。</p>
      <Link href="/works/" className="text-ruri mt-8 inline-block underline underline-offset-4">
        制作実績を見る
      </Link>
    </Container>
  );
}
