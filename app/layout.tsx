import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { RevealOnScroll } from '../components/motion/RevealOnScroll';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'ando-studio', template: '%s | ando-studio' },
  description: '制作実績のポートフォリオサイト（準備中）',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <body className="relative isolate flex min-h-screen flex-col font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <RevealOnScroll />
      </body>
    </html>
  );
}
