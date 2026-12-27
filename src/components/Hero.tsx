import { Scissors, Sparkles, Award, Clock } from 'lucide-react';

const stats = [
  { icon: Scissors, value: '12 000+', label: 'стрижек за 8 лет' },
  { icon: Award, value: '3', label: 'мастера высшего класса' },
  { icon: Sparkles, value: '4.9', label: 'средняя оценка клиентов' },
  { icon: Clock, value: '10:00–21:00', label: 'ежедневно, без выходных' },
];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/3998397/pexels-photo-3998397.jpeg?auto=compress&cs=tinysrgb&w=1920')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/70" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-16 lg:px-8">
        <div className="max-w-2xl">
          <p className="section-label animate-fade-up mb-6" style={{ animationDelay: '100ms' }}>
            Барбершоп · Киев
          </p>

          <h1
            className="animate-fade-up font-display text-5xl font-extrabold leading-[1.1] text-white sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '200ms' }}
          >
            BLADE <span className="gold-text">&</span> STYLE
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-stone-300"
            style={{ animationDelay: '300ms' }}
          >
            Мужские стрижки, борода и уход премиум-класса. Тёмная кожа кресел,
            золотая классика инструментов — и мастер, который знает, что вам идёт.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-col gap-4 sm:flex-row"
            style={{ animationDelay: '400ms' }}
          >
            <a href="#booking" className="btn-gold px-10 py-4 text-sm uppercase tracking-[0.2em]">
              Записаться онлайн
            </a>
            <a
              href="#pricing"
              className="btn-outline px-10 py-4 text-sm uppercase tracking-[0.2em]"
            >
              Смотреть прайс
            </a>
          </div>

          <div
            className="animate-fade-up mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4"
            style={{ animationDelay: '500ms' }}
          >
            {stats.map((s) => (
              <div key={s.label} className="border-l border-gold-500/30 pl-4">
                <s.icon className="mb-2 h-5 w-5 text-gold-500" strokeWidth={1.5} />
                <p className="font-display text-xl font-bold text-white sm:text-2xl">{s.value}</p>
                <p className="mt-1 text-xs leading-snug text-stone-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
