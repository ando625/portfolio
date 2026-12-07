import Image from 'next/image';

/**
 * トップを開いたときのオープニング（2026-12-07 本人の指示）。
 * 暗い背景に ando-studio のロゴが浮かび、そのあと真ん中から穴が広がるように、玉が浮いている1画面目が見えてくる。
 * - 動きは CSS だけで最後まで進む（JavaScript が動かなくても、幕は必ず消える）
 * - 同じタブで2回目以降に開いたときと、OS の「動きを減らす」設定のときは出さない（下の小さなスクリプトで html に印を付ける）
 * - 幕は押しても邪魔にならないよう pointer-events を切り、読み上げにも出さない
 */
const SKIP_SCRIPT = `try{var d=document.documentElement;if(sessionStorage.getItem('intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-skip')}else{sessionStorage.setItem('intro-seen','1')}}catch(e){}`;

export function IntroCurtain() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP_SCRIPT }} />
      <div aria-hidden="true" className="intro-curtain">
        <div className="intro-logo">
          <Image src="/brand/logo.webp" alt="" width={748} height={168} priority className="h-auto w-full" />
          <span className="intro-logo-shine" />
        </div>
      </div>
    </>
  );
}
