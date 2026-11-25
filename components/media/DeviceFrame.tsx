import type { ImageMedia } from '../../types/work.ts';
import { MediaImage } from './MediaImage';

/**
 * 白っぽいアプリの画面を、暗い背景になじむようノートパソコン風の枠に入れる（AURORA GLASS）。
 * 画面そのものは暗くしない。
 */
export function DeviceFrame({ media, sizes }: { media: ImageMedia; sizes: string }) {
  return (
    <span className="relative block px-[4%] pb-[5%]">
      <span className="block rounded-t-lg bg-[#05081a] p-[2.5%] shadow-[0_18px_40px_rgb(2_4_20/0.8)] ring-1 ring-white/20">
        <span className="block overflow-hidden rounded-sm">
          <MediaImage
            media={media}
            sizes={sizes}
            className="block w-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </span>
      </span>
      {/* ノートパソコンの台 */}
      <span className="absolute bottom-[1%] left-0 block h-[4.5%] w-full rounded-b-lg bg-gradient-to-b from-[#c9cfe6] to-[#6f7899] shadow-[0_10px_20px_rgb(2_4_20/0.7)]" />
    </span>
  );
}
