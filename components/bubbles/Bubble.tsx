import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, MouseEventHandler, Ref } from 'react';
import type { BubbleData } from '../../lib/bubbles.ts';

type Props = {
  data: BubbleData;
  ref?: Ref<HTMLAnchorElement>;
  style?: CSSProperties;
  popping?: boolean;
  float?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

/** 作品のガラスのバブル1つ。ふつうのリンクなので、動きが無くても押せば移る */
export function Bubble({ data, ref, style, popping = false, float = false, onClick }: Props) {
  return (
    <Link
      ref={ref}
      href={data.href}
      onClick={onClick}
      style={style}
      aria-label={`${data.label}（${data.sub}）の制作実績 ${data.count}件`}
      className={`group z-10 block shrink-0 rounded-full ${style?.position === 'absolute' ? '' : 'relative size-[min(78vw,320px)]'} ${float ? 'bubble-float' : ''}`}
    >
      <span
        className={`glass-bubble block size-full transition-[transform,opacity] duration-300 ease-out ${
          popping ? 'scale-125 opacity-0' : 'group-hover:scale-[1.03] group-focus-visible:scale-[1.03]'
        }`}
      >
        {data.image && (
          <span className="absolute inset-[8%] overflow-hidden rounded-full">
            <Image src={data.image.src} alt="" fill sizes="320px" className="object-cover opacity-85" />
          </span>
        )}
        <span aria-hidden="true" className="glass-shine absolute inset-0 rounded-full" />
        <span className="bg-night/85 border-line absolute bottom-[14%] left-1/2 -translate-x-1/2 rounded-full border px-5 py-2 text-center whitespace-nowrap">
          <span className="block text-base font-bold tracking-[0.18em]">{data.label}</span>
          <span className="text-mute block text-xs">
            {data.sub}・{data.count}件
          </span>
        </span>
      </span>
    </Link>
  );
}
