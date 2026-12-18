import type { CSSProperties } from 'react';
import { Logo } from '../brand/Logo';
import { IntroSkip } from './IntroSkip';

/**
 * トップを開いたときのオープニング（時間は app/globals.css の「トップのオープニング」）。
 * 水面からロゴが浮かぶ → ネオンのように灯る（2026-12-17 本人が選んだ）→ ロゴが消える →
 * 青・緑・紫の玉が1つずつ現れて弾け、しぶきが下の水面に落ちて波紋になる → 夜明けのように下から景色が見えて、サイト全体が見える
 * （2026-12-18 本人が「オープニングの案3」の12を選んだ）。
 * - 動きは CSS だけで最後まで進む（JavaScript が動かなくても、サイトは必ず見える）
 * - 押す・スクロールする・キーを押すと、その場で終わる（IntroSkip）
 * - 同じタブで2回目以降に開いたときと、OS の「動きを減らす」設定のときは出さない（下の小さなスクリプトで html に印を付ける）
 */
const SKIP_SCRIPT = `try{var d=document.documentElement;d.dataset.intro='checked';if(sessionStorage.getItem('intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-skip')}else{sessionStorage.setItem('intro-seen','1')}}catch(e){}`;

// 弾ける玉。x・y は画面の幅・高さに対する割合（%）。色はしぶきと波紋の色
const BALLS = [
  { src: '/bubbles/glass-main-blue.webp', x: 30, y: 38, color: 'rgb(169 194 255)' },
  { src: '/bubbles/glass-main-green.webp', x: 70, y: 38, color: 'rgb(159 240 192)' },
  { src: '/bubbles/glass-main-purple.webp', x: 50, y: 32, color: 'rgb(214 176 255)' },
];

// しぶき1粒ずつの、横に飛ぶ量（画面の幅の %）・上に跳ねる高さ（画面の高さの %）・大きさ（px）。
// 毎回同じ形にする（ランダムにすると、サーバーとブラウザで中身が変わるため）
const DROPS = [
  [-13, 9, 6],
  [-9, 14, 5],
  [-5, 17, 7],
  [-2, 11, 4],
  [2, 15, 6],
  [5, 19, 5],
  [9, 12, 7],
  [13, 8, 4],
  [-11, 5, 5],
  [11, 4, 6],
  [-6, 7, 4],
  [7, 6, 5],
  [0, 21, 6],
  [-15, 3, 4],
] as const;

// 水面の高さ（画面の高さの %）。app/globals.css の .intro-sea と同じにする
const SEA = 82;

export function IntroCurtain() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP_SCRIPT }} />
      <IntroSkip />
      <div aria-hidden="true" className="intro-sky">
        <span className="intro-sea" />
        {BALLS.map((ball, i) => (
          <div
            key={ball.src}
            className="intro-pop"
            style={
              {
                '--n': i,
                '--c': ball.color,
                '--land': `${SEA - ball.y}svh`,
                left: `${ball.x}%`,
                top: `${ball.y}svh`,
              } as CSSProperties
            }
          >
            <span className="intro-pop-ball" style={{ backgroundImage: `url(${ball.src})` }} />
            {DROPS.map(([dx, up, size], k) => (
              <span
                key={k}
                className="intro-drop"
                style={{ '--dx': `${dx}vw`, '--up': `${up}svh`, width: size, height: size } as CSSProperties}
              />
            ))}
            <span className="intro-ripple" />
          </div>
        ))}
      </div>
      <div className="intro-stage" aria-hidden="true">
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
