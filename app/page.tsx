import Image from 'next/image';
import Link from 'next/link';
import { BubbleField } from '../components/bubbles/BubbleField';
import { Container } from '../components/layout/Container';
import { IntroCurtain } from '../components/motion/IntroCurtain';
import { SectionHeading } from '../components/ui/Section';
import { WorkGrid } from '../components/works/WorkGrid';
import { buildBubbles } from '../lib/bubbles.ts';
import { CATEGORY_DESCRIPTIONS, CATEGORY_LABELS } from '../lib/categories.ts';
import { CONTACT_PATH } from '../lib/contact.ts';
import { getActiveCategories, getPublishedWorks } from '../lib/works.ts';

export default function Home() {
  const works = getPublishedWorks();
  const bubbles = buildBubbles(works);
  return (
    <>
      <IntroCurtain />
      {/* 1画面目（ADR-0005・AURORA GLASS）。オーロラの背景を、ヘッダーの下から制作実績のうしろまで敷く */}
      <div className="relative isolate -mt-16 overflow-x-clip">
        <div
          aria-hidden="true"
          className="intro-world absolute inset-x-0 top-0 -z-10 h-[100svh] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_80%,transparent)] md:aspect-[1602/982] md:h-auto"
        >
          <Image
            src="/bubbles/hero-aurora-cords-3.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
          />
          {/* 画像の右上にある暗い帯の境目を、ヘッダーの下でなめらかにつなぐ（左上の組紐は暗くしない） */}
          <div className="from-night via-night/70 absolute top-0 right-0 left-[45%] h-[9%] bg-gradient-to-b to-transparent [mask-image:linear-gradient(to_right,transparent,#000_20%)]" />
          {/* 左の文字を読みやすくするため、左側だけ光を抑える */}
          <div className="from-night/75 via-night/25 absolute inset-0 bg-gradient-to-r via-35% to-transparent" />
        </div>

        {/* 広い画面では、デザイン案と同じ 1672:610 の枠に、幅に対する割合（cqw）で置く */}
        <section className="@container relative overflow-hidden pt-16 md:aspect-[1672/640] md:pt-0">
          <div className="relative z-20 px-5 pt-10 sm:px-8 md:absolute md:top-[6.8cqw] md:left-[8.4cqw] md:w-[19cqw] md:p-0">
            <h1 className="font-serif text-5xl leading-[1.25] tracking-[0.08em] whitespace-nowrap sm:text-6xl md:text-[max(2.2rem,4.1cqw)]">
              想像を、
              <br />
              現実に。
            </h1>
            <p className="text-mute mt-6 font-serif text-xs tracking-[0.2em] md:mt-[1.9cqw] md:text-[max(0.62rem,0.78cqw)]">
              CREATIVE DEVELOPMENT STUDIO
            </p>
            <p className="text-ink/85 mt-6 text-sm leading-8 md:mt-[1.8cqw] md:text-[max(0.78rem,0.96cqw)] md:leading-[1.65]">
              Web アプリを、
              <br />
              企画から公開まで一人で作る
              <br />
              クリエイティブスタジオ。
            </p>
            <span aria-hidden="true" className="bg-mute/70 mt-6 block h-px w-8 md:mt-[1.6cqw]" />
            <Link
              href="/works/"
              className="aurora-button mt-6 inline-flex items-center gap-3 rounded-full px-6 py-2.5 text-sm md:mt-[1.6cqw] md:px-[1.9cqw] md:py-[0.7cqw] md:text-[max(0.8rem,1.05cqw)]"
            >
              View Works
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M5 12h14m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          {bubbles.length > 0 && <BubbleField bubbles={bubbles} />}
        </section>
      </div>

      {/* 下の方（制作実績から下）。上の玉と組紐に合わせた背景を敷き、上の端は透かして1画面目の背景につなげる */}
      <div className="relative isolate pb-10">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_80%,transparent)]"
        >
          <Image
            src="/bubbles/cords-lower.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[50%_calc(100%+240px)]"
          />
          {/* 文字の側（左）だけ光を抑えて、見出しやリンクを読みやすくする */}
          <div className="from-night/85 via-night/45 absolute inset-0 bg-gradient-to-r via-45% to-transparent" />
        </div>

        {/* 左右から出るカードが、画面の横にはみ出してスクロールを作らないようにする */}
        <div className="overflow-x-clip">
          <Container className="pt-12 md:pt-4">
            <SectionHeading en="WORKS" ja="制作実績" />
            <p className="text-mute mt-4 text-sm leading-7">すべて個人で企画・制作した、自主制作の Web アプリです。</p>
            <WorkGrid works={works} varied />
            <Link href="/works/" className="text-ruri mt-8 inline-block underline underline-offset-4">
              制作実績をすべて見る
            </Link>
          </Container>
        </div>

        <Container className="mt-20">
          <SectionHeading en="SERVICES" ja="対応できること" />
          <ul className="mt-8 grid max-w-3xl gap-6">
            {getActiveCategories().map((c) => (
              <li key={c} data-reveal className="glass-panel rounded-2xl p-6">
                <h3 className="text-lg font-bold">{CATEGORY_LABELS[c]}</h3>
                <p className="text-mute mt-3 text-sm leading-7">{CATEGORY_DESCRIPTIONS[c]}</p>
              </li>
            ))}
          </ul>
          <Link href="/services/" className="text-ruri mt-8 inline-block underline underline-offset-4">
            対応できることを詳しく見る
          </Link>
        </Container>

        <Container className="mt-20">
          <div
            data-reveal
            className="glass-panel flex flex-col items-start gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <div>
              <SectionHeading en="CONTACT" ja="お問い合わせ" />
              <p className="text-mute mt-3 text-sm leading-7">制作のご相談は、こちらからお送りください。</p>
            </div>
            <Link
              href={CONTACT_PATH}
              className="aurora-button text-ink inline-block shrink-0 rounded-full px-7 py-3 text-sm font-semibold"
            >
              お問い合わせへ
            </Link>
          </div>
        </Container>
      </div>
    </>
  );
}
