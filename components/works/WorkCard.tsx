import Link from 'next/link';
import { CATEGORY_LABELS, workPath } from '../../lib/categories.ts';
import type { ImageMedia, Work } from '../../types/work.ts';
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

export type CardSize = 'normal' | 'large' | 'wide';

const LAYOUT: Record<CardSize, { card: string; image: string; sizes: string }> = {
  normal: { card: 'flex-col', image: 'aspect-video', sizes: '(min-width: 768px) 33vw, 100vw' },
  // 2×2 のカード: 画像を残りの高さいっぱいに広げ、下に余白を作らない
  large: {
    card: 'flex-col',
    image: 'aspect-video md:aspect-auto md:min-h-0 md:flex-1 [&_img]:object-left',
    sizes: '(min-width: 768px) 66vw, 100vw',
  },
  // 横に広いカード: 画像と文を横に並べ、隣のカードと高さをそろえる
  wide: {
    card: 'flex-col md:flex-row',
    image: 'aspect-video md:w-1/2 md:shrink-0 [&_img]:object-left',
    sizes: '(min-width: 768px) 33vw, 100vw',
  },
};

/** 作品カード。カード全体が詳細ページへのリンク */
export function WorkCard({ work, size = 'normal' }: { work: Work; size?: CardSize }) {
  const layout = LAYOUT[size];
  const thumb = thumbnailOf(work);
  return (
    <Link
      href={workPath(work.slug)}
      className={`group border-line bg-night-2/70 hover:border-ruri/60 flex h-full overflow-hidden ${layout.card} rounded-2xl border transition-colors`}
    >
      {thumb && (
        <div className={`overflow-hidden ${layout.image}`}>
          <MediaImage
            media={thumb}
            sizes={layout.sizes}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      )}
      <div className={`flex flex-col gap-3 p-5 ${size === 'large' ? '' : 'flex-1'}`}>
        <div className="text-mute flex items-center gap-3 text-xs">
          <Tag tone="ruri">{CATEGORY_LABELS[work.category]}</Tag>
          {work.createdOn && <span>{work.createdOn.replace('-', '.')}</span>}
        </div>
        <h3 className={`font-bold ${size === 'large' ? 'text-2xl' : 'text-lg'}`}>{work.title}</h3>
        <p className="text-mute text-sm leading-7">{work.summary}</p>
      </div>
    </Link>
  );
}
