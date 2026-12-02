'use client';

import { useEffect } from 'react';

/**
 * `data-reveal` の付いた要素を、画面に入ったときに下からふわっと出す（2026-12-02 本人が選んだ「1」）。
 * - 隠すのは、この部品が動いてから（<html> に reveal-ready を付けてから）。JavaScript が無くても中身は見える
 * - OS の「動きを減らす」設定のときは、何もしない（globals.css でも止める）
 * - 一度出た要素は、もう隠さない
 * - ページを移ったときや、あとから描かれた要素も見張る（MutationObserver）
 */
export function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('reveal-ready');
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    const watch = () => document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);
  return null;
}
