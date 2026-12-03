import Link from 'next/link';
import type { ReactNode } from 'react';
import { CATEGORY_LABELS, categoryPath } from '../../lib/categories.ts';
import type { Attachment, ImageMedia, Work } from '../../types/work.ts';
import { DeviceFrame } from '../media/DeviceFrame';
import { MediaImage } from '../media/MediaImage';
import { Tag } from '../ui/Tag';

const isImage = (a: Attachment): a is Attachment & { media: ImageMedia } => a.media.kind === 'image';

function Block({
  en,
  ja,
  children,
  className = '',
}: {
  en: string;
  ja: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`glass-panel rounded-3xl p-6 sm:p-8 ${className}`}>
      <p className="text-ruri text-xs font-semibold tracking-[0.3em]">{en}</p>
      <h2 className="mt-1 font-serif text-2xl tracking-[0.04em]">{ja}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

/**
 * 作品の詳細。並びは docs/spec.md のとおり
 * 作品の動画 → 目的 → 担当 → 工夫 → 画面と操作 → 使った技術 → リンク。
 * 動画の部品（VideoPlayer・YouTubeEmbed）は、動画のある作品を載せるときに足す。
 */
export function WorkDetail({ work }: { work: Work }) {
  const thumbnail = work.attachments.find((a) => a.role === 'thumbnail');
  const cover = work.attachments.find((a) => a.role === 'cover');
  const screenshots = work.attachments.filter((a) => a.role === 'screenshot').filter(isImage);
  const links = [
    work.links?.demo && { href: work.links.demo, label: '公開中のサイトを見る' },
    work.links?.repo && { href: work.links.repo, label: 'ソースコード（GitHub）' },
  ].filter((l): l is { href: string; label: string } => Boolean(l));

  return (
    <article>
      <Link
        href="/works/"
        className="glass-pill text-mute hover:text-ink inline-block rounded-full px-5 py-1.5 text-sm"
      >
        ← 制作実績の一覧へ
      </Link>

      {/* 作品の世界を表す絵（cover）。あれば、名前の上に横長で置く */}
      {cover && isImage(cover) && (
        <div className="mt-8 overflow-hidden rounded-3xl shadow-[0_18px_40px_rgb(2_4_20/0.7)] ring-1 ring-white/20">
          <MediaImage
            media={cover.media}
            sizes="(min-width: 1520px) 1400px, 100vw"
            priority
            className="aspect-[16/7] w-full object-cover"
          />
        </div>
      )}

      {/* 作品の顔（AURORA GLASS）: 左に名前と説明、右に画面。白っぽい画面はノートパソコン風の枠に入れる */}
      <header className="glass-panel mt-8 grid items-center gap-8 rounded-3xl p-6 sm:p-10 md:grid-cols-[1fr_1.35fr]">
        <div className="relative pl-6">
          <span
            aria-hidden="true"
            className="from-fuji to-ruri absolute top-1 bottom-1 left-0 w-0.5 rounded-full bg-gradient-to-b shadow-[0_0_12px_rgb(160_140_255/0.7)]"
          />
          <div className="text-mute flex items-center gap-3 text-sm">
            <Link href={categoryPath(work.category)}>
              <Tag tone="ruri">{CATEGORY_LABELS[work.category]}</Tag>
            </Link>
            {work.createdOn && <span>{work.createdOn.replace('-', '.')}</span>}
          </div>
          <h1 className="mt-5 font-serif text-4xl tracking-[0.04em] sm:text-5xl">{work.title}</h1>
          <p className="text-ink/85 mt-5 leading-8">{work.summary}</p>
        </div>
        {thumbnail &&
          isImage(thumbnail) &&
          (work.screenTone === 'light' ? (
            <DeviceFrame media={thumbnail.media} sizes="(min-width: 768px) 50vw, 100vw" />
          ) : (
            <div className="overflow-hidden rounded-2xl shadow-[0_18px_40px_rgb(2_4_20/0.7)] ring-1 ring-white/20">
              <MediaImage
                media={thumbnail.media}
                sizes="(min-width: 768px) 50vw, 100vw"
                priority={!cover}
                className="w-full"
              />
            </div>
          ))}
      </header>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Block en="PURPOSE" ja="目的">
          <p className="max-w-3xl leading-8">{work.purpose}</p>
        </Block>

        <Block en="ROLE" ja="担当">
          <p className="max-w-3xl leading-8">{work.role}</p>
        </Block>
      </div>

      <div className="mt-6 grid gap-6">
        <Block en="POINTS" ja="工夫したこと">
          <ul className="max-w-3xl space-y-3">
            {work.highlights.map((h) => (
              <li key={h} className="flex gap-3 leading-8">
                <span
                  aria-hidden="true"
                  className="bg-hisui mt-3 size-2 shrink-0 rounded-full shadow-[0_0_10px_rgb(116_214_185/0.8)]"
                />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </Block>

        {screenshots.length > 0 && (
          <Block en="SCREENS" ja="画面と操作">
            <ul className="grid items-start gap-8 md:grid-cols-2">
              {screenshots.map((s) => {
                const portrait = s.media.height > s.media.width;
                return (
                  <li key={s.media.src} className={portrait ? 'md:row-span-2 md:justify-self-center' : ''}>
                    <figure>
                      <div
                        className={`glass-panel overflow-hidden rounded-xl p-2 ${portrait ? 'mx-auto max-w-[300px]' : ''}`}
                      >
                        <MediaImage
                          media={s.media}
                          sizes={portrait ? '300px' : '(min-width: 768px) 50vw, 100vw'}
                          className="w-full"
                        />
                      </div>
                      {(s.caption || s.credit) && (
                        <figcaption className="text-mute mt-3 text-center text-sm">
                          {s.caption}
                          {s.credit && (
                            <span className="mt-1 block text-xs">
                              アプリ内のイラスト:{' '}
                              <a
                                href={s.credit.href}
                                rel="noopener noreferrer"
                                className="hover:text-ink underline underline-offset-4"
                              >
                                {s.credit.text}
                              </a>
                            </span>
                          )}
                        </figcaption>
                      )}
                    </figure>
                  </li>
                );
              })}
            </ul>
          </Block>
        )}

        {work.tools && work.tools.length > 0 && (
          <Block en="TOOLS" ja="使った技術">
            <ul className="flex flex-wrap gap-2">
              {work.tools.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
          </Block>
        )}

        {links.length > 0 && (
          <Block en="LINKS" ja="リンク">
            <ul className="flex flex-wrap gap-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    rel="noopener noreferrer"
                    className="aurora-button text-ink inline-block rounded-full px-5 py-2 text-sm"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </Block>
        )}
      </div>
    </article>
  );
}
