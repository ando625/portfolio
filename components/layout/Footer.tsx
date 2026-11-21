import { Container } from './Container';

export function Footer() {
  return (
    <footer className="border-line/60 mt-24 border-t">
      <Container className="text-mute py-8 text-sm">
        <p>© {new Date().getFullYear()} ando-studio</p>
      </Container>
    </footer>
  );
}
