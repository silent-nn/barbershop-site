import { MapPin, Phone, Clock, Instagram, Facebook, Send, Scissors } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gold-500/15 bg-ink-950 py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-gold-500/50 bg-ink-900">
                <Scissors className="h-5 w-5 text-gold-400" strokeWidth={1.5} />
              </span>
              <span className="font-display text-lg font-bold tracking-[0.2em] text-white">
                BLADE <span className="text-gold-400">&</span> STYLE
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-stone-400">
              Премиальный барбершоп в центре Киева. Классика, фейды и уход за бородой
              на уровне международных стандартов.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-gold-500/25 text-gold-400 transition-all duration-300 hover:border-gold-400 hover:bg-gold-500/10"
              >
                <Instagram className="h-4.5 w-4.5" strokeWidth={1.5} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center border border-gold-500/25 text-gold-400 transition-all duration-300 hover:border-gold-400 hover:bg-gold-500/10"
              >
                <Facebook className="h-4.5 w-4.5" strokeWidth={1.5} />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="flex h-10 w-10 items-center justify-center border border-gold-500/25 text-gold-400 transition-all duration-300 hover:border-gold-400 hover:bg-gold-500/10"
              >
                <Send className="h-4.5 w-4.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="section-label mb-5">Контакты</h3>
            <ul className="space-y-4 text-sm text-stone-300">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <span>ул. Крещатик, 24, Киев, 01001</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <a href="tel:+380441234567" className="transition-colors hover:text-gold-300">
                  +38 (044) 123-45-67
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <span>
                  Пн–Вс: 10:00 – 21:00
                  <br />
                  <span className="text-stone-500">без выходных и праздников</span>
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="section-label mb-5">Навигация</h3>
            <ul className="space-y-3 text-sm">
              {[
                { href: '#pricing', label: 'Прайс-лист' },
                { href: '#barbers', label: 'Мастера' },
                { href: '#gallery', label: 'Галерея работ' },
                { href: '#reviews', label: 'Отзывы клиентов' },
                { href: '#booking', label: 'Онлайн-запись' },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-stone-300 transition-all duration-300 hover:pl-2 hover:text-gold-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gold-500/10 pt-8 sm:flex-row">
          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} BLADE & STYLE Barbershop. Все права защищены.
          </p>
          <p className="text-xs text-stone-500">Сделано с вниманием к деталям</p>
        </div>
      </div>
    </footer>
  );
}
