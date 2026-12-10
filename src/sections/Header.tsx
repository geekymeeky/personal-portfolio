import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { nav, profile } from '../data';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors ${
        scrolled ? 'border-line bg-page/85 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#top" className="font-semibold tracking-tight">
          {profile.name}
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-7 text-[0.95rem] text-muted md:flex">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="transition-colors hover:text-ink">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={profile.resume}
          download
          className="btn border border-line bg-card py-2 text-sm hover:border-ink/30"
        >
          <Download className="size-4" aria-hidden />
          Résumé
        </a>
      </div>
    </header>
  );
}
