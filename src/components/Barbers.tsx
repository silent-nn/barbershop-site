import { Award, Loader2, AlertCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useCatalog } from '../lib/useCatalog';

export default function Barbers() {
  const { barbers, loading, error } = useCatalog();

  return (
    <section id="barbers" className="bg-ink-900 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          label="Наша команда"
          title="Мастера BLADE & STYLE"
          subtitle="Каждый барбер — это годы практики, чемпионаты и сотни довольных клиентов."
        />

        {loading && (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-gold-500" />
          </div>
        )}

        {error && (
          <div className="mx-auto flex max-w-md items-center gap-3 border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-200">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
            {error}
          </div>
        )}

        <div className="grid gap-8 md:grid-cols-3">
          {barbers.map((barber, i) => (
            <article
              key={barber.id}
              className="card-dark group relative overflow-hidden"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={barber.photo_url}
                  alt={barber.name}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
                <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 border border-gold-500/40 bg-ink-950/80 px-3 py-1.5 text-xs font-semibold text-gold-300 backdrop-blur-sm">
                  <Award className="h-3.5 w-3.5" />
                  {barber.experience_years} лет опыта
                </span>
              </div>

              <div className="relative -mt-14 p-6">
                <h3 className="font-display text-2xl font-bold text-white">{barber.name}</h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-gold-500">
                  {barber.title}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-stone-400">{barber.bio}</p>
              </div>

              <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
