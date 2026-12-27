import { useEffect, useState } from 'react';
import { Menu, X, Scissors } from 'lucide-react';

const links = [
  { href: '#pricing', label: 'Прайс' },
  { href: '#barbers', label: 'Мастера' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#booking', label: 'Запись' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gold-500/15 bg-ink-950/90 py-3 shadow-lg backdrop-blur-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center border border-gold-500/50 bg-ink-900">
            <Scissors className="h-5 w-5 text-gold-400" strokeWidth={1.5} />
          </span>
          <span className="font-display text-lg font-bold tracking-[0.2em] text-white">
            BLADE <span className="text-gold-400">&</span> STYLE
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium uppercase tracking-widest text-stone-300 transition-colors hover:text-gold-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#booking"
            className="btn-gold px-6 py-2.5 text-sm uppercase tracking-widest"
          >
            Записаться
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center border border-gold-500/30 text-gold-300 lg:hidden"
          aria-label="Меню"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-gold-500/15 bg-ink-950/95 backdrop-blur-md lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-2 py-3 text-sm font-medium uppercase tracking-widest text-stone-200 transition-colors hover:text-gold-300"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="btn-gold mt-2 px-6 py-3 text-sm uppercase tracking-widest"
            >
              Записаться
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
