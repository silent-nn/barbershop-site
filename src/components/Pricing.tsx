import { useState } from 'react';
import { Clock, Loader2, AlertCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useCatalog } from '../lib/useCatalog';
import type { Service } from '../lib/types';

const tabs = [
  { key: 'haircut', label: 'Стрижки' },
  { key: 'beard', label: 'Борода и уход' },
] as const;

type TabKey = (typeof tabs)[number]['key'];

function ServiceRow({ service }: { service: Service }) {
  return (
    <div className="group flex items-start justify-between gap-4 border-b border-gold-500/10 py-5 transition-colors hover:border-gold-500/25">
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3">
          <h3 className="font-display text-lg font-semibold text-white transition-colors group-hover:text-gold-300">
            {service.name}
          </h3>
          <span className="hidden h-px flex-1 border-b border-dotted border-gold-500/25 sm:block" />
          <span className="font-display text-xl font-bold text-gold-400">
            {service.price_uah} ₴
          </span>
        </div>
        {service.description && (
          <p className="mt-1.5 text-sm leading-relaxed text-stone-400">{service.description}</p>
        )}
      </div>
      <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 border border-gold-500/20 px-2.5 py-1 text-xs text-stone-400">
        <Clock className="h-3.5 w-3.5 text-gold-500" />
        {service.duration_minutes} мин
      </span>
    </div>
  );
}

export default function Pricing() {
  const { services, loading, error } = useCatalog();
  const [tab, setTab] = useState<TabKey>('haircut');

  const filtered = services.filter((s) => s.category === tab);

  return (
    <section id="pricing" className="bg-noise relative py-24">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeading
          label="Прайс-лист"
          title="Цены в гривне"
          subtitle="Прозрачные цены без сюрпризов. В стоимость всегда входят консультация мастера и укладка."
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

        {!loading && !error && (
          <>
            <div className="mb-10 flex justify-center">
              <div className="inline-flex border border-gold-500/25 p-1">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={`px-6 py-2.5 text-sm font-semibold uppercase tracking-widest transition-all duration-300 ${
                      tab === t.key
                        ? 'bg-gradient-to-r from-gold-600 to-gold-400 text-ink-950'
                        : 'text-stone-400 hover:text-gold-300'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              {filtered.map((service) => (
                <ServiceRow key={service.id} service={service} />
              ))}
            </div>

            <p className="mt-8 text-center text-sm text-stone-500">
              Комплексные процедуры и уход — точную стоимость уточняйте у администратора.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
