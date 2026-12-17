'use client';

import { useLayoutEffect } from 'react';

// オープニングが終わる時間（app/globals.css の時間より少し長くする）
const END_MS = 13000;

/** オープニングを、訪れた人の操作で終わらせる。一度見たら、サイトの中を移って戻っても出さない */
export function IntroSkip() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const skip = () => root.classList.add('intro-skip');
    if (!root.dataset.intro) {
      // ほかのページから移ってきたとき（IntroCurtain のスクリプトは、ページを読み込んだときしか動かない）
      root.dataset.intro = 'checked';
      try {
        if (sessionStorage.getItem('intro-seen')) skip();
        else sessionStorage.setItem('intro-seen', '1');
      } catch {
        skip();
      }
    }
    if (root.classList.contains('intro-skip')) return;
    const events = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
    events.forEach((e) => window.addEventListener(e, skip, { passive: true, once: true }));
    const timer = window.setTimeout(skip, END_MS);
    return () => {
      events.forEach((e) => window.removeEventListener(e, skip));
      window.clearTimeout(timer);
      skip();
    };
  }, []);
  return null;
}
