import { Logo } from '../brand/Logo';
import { IntroSkip } from './IntroSkip';

/**
 * トップを開いたときのオープニング（時間は app/globals.css の「トップのオープニング」）。
 * 水面からロゴが浮かぶ → ネオンのように灯る → ロゴが左上へ移り、サイト全体が見える
 * （2026-12-17 本人が選んだ。2026-12-18 本人の指示で、ガラス玉が1個ずつ出る部分を抜き、ロゴだけにした）。
 * - 動きは CSS だけで最後まで進む（JavaScript が動かなくても、サイトは必ず見える）
 * - 押す・スクロールする・キーを押すと、その場で終わる（IntroSkip）
 * - 同じタブで2回目以降に開いたときと、OS の「動きを減らす」設定のときは出さない（下の小さなスクリプトで html に印を付ける）
 */
const SKIP_SCRIPT = `try{var d=document.documentElement;d.dataset.intro='checked';if(sessionStorage.getItem('intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-skip')}else{sessionStorage.setItem('intro-seen','1')}}catch(e){}`;

export function IntroCurtain() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP_SCRIPT }} />
      <IntroSkip />
      <div aria-hidden="true" className="intro-stage">
        <div className="intro-rise">
          <Logo id="logo-shade-intro" className="block h-auto w-full" />
        </div>
        <span className="intro-water" />
        <div className="intro-mirror">
          <Logo id="logo-shade-mirror" className="block h-auto w-full" />
        </div>
      </div>
    </>
  );
}
