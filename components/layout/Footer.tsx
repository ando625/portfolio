import Link from 'next/link';
import { CONTACT_PATH } from '../../lib/contact.ts';
import { Container } from './Container';

export function Footer() {
  return (
    <footer className="border-line/60 mt-24 border-t">
      <Container className="text-mute flex flex-wrap items-center justify-between gap-4 py-8 text-sm">
        <p>© {new Date().getFullYear()} ando-studio</p>
        <Link href={CONTACT_PATH} className="hover:text-ink underline underline-offset-4">
          お問い合わせ
        </Link>
      </Container>
    </footer>
  );
}
