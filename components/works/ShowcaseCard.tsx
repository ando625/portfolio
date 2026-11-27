import Link from 'next/link';
import type { BentoSize } from '../../lib/bento.ts';
import { CATEGORY_LABELS, workPath } from '../../lib/categories.ts';
import type { ImageMedia, Work } from '../../types/work.ts';
import { DeviceFrame } from '../media/DeviceFrame';
import { MediaImage } from '../media/MediaImage';
import { Tag } from '../ui/Tag';

function thumbnailOf(work: Work): ImageMedia | undefined {
  const media = work.attachments.find((a) => a.role === 'thumbnail')?.media;
  if (!media) return undefined;
  if (media.kind === 'image') return media;
  // 動画のサムネイルは、ポスターの静止画を使う
  const poster = media.poster;
  return poster ? { kind: 'image', src: poster, alt: media.title, width: 1280, height: 720 } : undefined;
}

function Arrow({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-10 shrink-0 place-items-center rounded-full ring-1 ring-white/50 transition-colors group-hover:bg-white/15 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 12h14m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/**
 * 制作実績の一覧のカード（AURORA GLASS のデザイン案）。カード全体が詳細ページへのリンク。
 * - feature（大）: 作品の絵（cover）があれば絵を上・文字を下に置く。無ければ、暗い画像は枠いっぱいに敷いて文字を重ね、白い画面はノートパソコン風の枠に入れて文字を右に置く
 * - compact（小）: 画像を左、文字を右に置く。作品の絵（cover）があれば、画面写真の代わりに絵を出す
 */
export function ShowcaseCard({ work, size }: { work: Work; size: BentoSize }) {
  const thumb = thumbnailOf(work);
  const light = work.screenTone === 'light';
  const label = CATEGORY_LABELS[work.category];

  // 大きいカードで、作品の世界を表す絵（cover）があれば、絵を上・文字を下に置く（2026-11-26 本人が選んだ）
  const cover = work.attachments.find((a) => a.role === 'cover')?.media;
  if (size === 'feature' && cover?.kind === 'image') {
    return (
      <Link href={workPath(work.slug)} className="group glass-card flex h-full flex-col overflow-hidden rounded-3xl">
        <span className="block overflow-hidden">
          <MediaImage
            media={cover}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </span>
        <div className="flex flex-1 flex-col gap-3 p-6 sm:p-8">
          <div className="text-mute flex items-center gap-3 text-xs">
            <span className="whitespace-nowrap">
              <Tag tone="ruri">{label}</Tag>
            </span>
            {work.createdOn && <span>{work.createdOn.replace('-', '.')}</span>}
          </div>
          <h3 className="text-2xl font-bold">{work.title}</h3>
          <p className="text-mute text-sm leading-7">{work.summary}</p>
          <Arrow className="mt-auto self-end" />
        </div>
      </Link>
    );
  }

  if (size === 'feature' && thumb && !light) {
    return (
      <Link
        href={workPath(work.slug)}
        className="group glass-card flex h-full flex-col overflow-hidden rounded-3xl md:min-h-[320px] md:flex-row"
      >
        <MediaImage
          media={thumb}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 md:absolute md:inset-y-0 md:right-0 md:-z-10 md:aspect-auto md:h-full md:w-[68%] md:[mask-image:linear-gradient(to_right,transparent,#000_32%)]"
        />
        <span
          aria-hidden="true"
          className="from-night/90 via-night/55 absolute inset-0 -z-10 hidden bg-gradient-to-r via-45% to-transparent md:block"
        />
        <div className="flex flex-1 flex-col gap-3 p-7 sm:p-9 md:max-w-[46%]">
          <p className="text-ink/80 text-xs tracking-[0.3em]">{label}</p>
          <h3 className="text-2xl font-bold sm:text-3xl">{work.title}</h3>
          <p className="text-ink/85 text-sm leading-7">{work.summary}</p>
          <Arrow className="mt-auto" />
        </div>
      </Link>
    );
  }

  const feature = size === 'feature';
  // 小さいカードも、作品の絵（cover）があれば画面写真の代わりに使う（2026-11-27 本人が選んだ）。絵は枠に入れない
  const image = cover?.kind === 'image' ? cover : thumb;
  const framed = light && image === thumb;
  return (
    <Link
      href={workPath(work.slug)}
      className={`group glass-card grid h-full items-center gap-5 overflow-hidden p-5 sm:p-6 ${
        feature ? 'rounded-3xl md:grid-cols-[1.25fr_1fr]' : 'rounded-2xl sm:grid-cols-[44%_1fr]'
      }`}
    >
      {image &&
        (framed ? (
          <DeviceFrame
            media={image}
            sizes={feature ? '(min-width: 768px) 30vw, 100vw' : '(min-width: 768px) 16vw, 100vw'}
          />
        ) : (
          <span className="block overflow-hidden rounded-xl shadow-[0_14px_30px_rgb(2_4_20/0.6)] ring-1 ring-white/20">
            <MediaImage
              media={image}
              sizes={feature ? '(min-width: 768px) 30vw, 100vw' : '(min-width: 768px) 16vw, 100vw'}
              className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </span>
        ))}
      <div className="flex h-full flex-col gap-3">
        <div className="text-mute flex items-center gap-3 text-xs">
          <span className="whitespace-nowrap">
            <Tag tone="ruri">{label}</Tag>
          </span>
          {work.createdOn && <span>{work.createdOn.replace('-', '.')}</span>}
        </div>
        <h3 className={`font-bold ${feature ? 'text-2xl' : 'text-lg'}`}>{work.title}</h3>
        <p className={`text-mute text-sm leading-7 ${feature ? '' : 'line-clamp-3'}`}>{work.summary}</p>
        <Arrow className="mt-auto self-end" />
      </div>
    </Link>
  );
}
