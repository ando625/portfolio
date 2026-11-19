import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // 作ったページを out/ に書き出して、Cloudflare Pages に置くだけにする（ADR-0001）
  output: 'export',
  // /works/qrorder → /works/qrorder/index.html の形にする（静的な置き場所でそのまま開ける）
  trailingSlash: true,
  // 標準の画像最適化はサーバーが要るので使わない。画像は自分で WebP にして軽くする
  images: { unoptimized: true },
  // 本番でソースマップ（元のコードを復元できるファイル）を出さない
  productionBrowserSourceMaps: false,
};

export default nextConfig;
