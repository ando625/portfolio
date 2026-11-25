import Image from 'next/image';

/**
 * どのページにも敷く、上のオーロラの背景と飾りのガラス玉（AURORA GLASS。サイト全体の見た目をそろえる）。
 * トップは1画面目に自分の背景を持つので、その下に隠れる。読み上げソフトには読ませない。
 */
export function PageBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[440px] overflow-hidden md:h-[34vw] md:max-h-[560px]"
    >
      <Image src="/bubbles/aurora.webp" alt="" fill sizes="100vw" className="object-cover object-top opacity-80" />
      <div className="to-night absolute inset-0 bg-gradient-to-b from-transparent via-transparent" />
      <Image
        src="/bubbles/glass-deco-12.webp"
        alt=""
        width={240}
        height={240}
        className="absolute top-[18%] right-[6%] hidden w-[16vw] max-w-[260px] opacity-90 md:block"
      />
      <Image
        src="/bubbles/glass-deco-04.webp"
        alt=""
        width={240}
        height={240}
        className="absolute top-[52%] right-[22%] hidden w-[6vw] max-w-[100px] opacity-80 md:block"
      />
    </div>
  );
}
