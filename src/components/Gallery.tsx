import { useReveal } from '../lib/useReveal';

const photos = [
  'https://images.pexels.com/photos/7518739/pexels-photo-7518739.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/897265/pexels-photo-897265.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/31840006/pexels-photo-31840006.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3037244/pexels-photo-3037244.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3998419/pexels-photo-3998419.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/13138585/pexels-photo-13138585.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3998429/pexels-photo-3998429.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/4625629/pexels-photo-4625629.jpeg?auto=compress&cs=tinysrgb&w=800',
];

export default function Gallery() {
  const { setRef, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="gallery" className="py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div
          ref={setRef}
          className={`mb-14 text-center transition-all duration-700 ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <p className="section-label mb-4">Галерея</p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Наши работы
          </h2>
          <div className="gold-line mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {photos.map((src, i) => (
            <a
              key={src}
              href={src.replace('w=800', 'w=1400')}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative aspect-square overflow-hidden border border-gold-500/10 transition-all duration-700 hover:border-gold-500/40 ${
                visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <img
                src={src}
                alt={`Работа барберов BLADE & STYLE ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gold-900/0 transition-colors duration-500 group-hover:bg-gold-900/30" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="border border-gold-300/60 bg-ink-950/70 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gold-200 backdrop-blur-sm">
                  Смотреть
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
