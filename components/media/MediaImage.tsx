import Image from 'next/image';
import type { ImageMedia } from '../../types/work.ts';

/** 台帳の画像を描く。幅と高さを渡して、読み込み中に画面がずれないようにする */
export function MediaImage({
  media,
  className = '',
  sizes,
  priority = false,
}: {
  media: ImageMedia;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
