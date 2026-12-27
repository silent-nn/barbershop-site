import { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useReveal } from '../lib/useReveal';

const reviews = [
  {
    name: 'Игорь К.',
    text: 'Хожу к Максиму уже два года. Ни разу не вышел недовольным — всегда точная окантовка и правильный совет по укладке. Атмосфера — как мужской клуб, а не салон.',
    rating: 5,
    service: 'Мужская стрижка',
  },
  {
    name: 'Сергей Д.',
    text: 'Данил сделал лучший фейд в моей жизни, seriously. Записался онлайн за минуту, приняли минута в минуту. Цена полностью соответствует уровню.',
    rating: 5,
    service: 'Фейд / переход',
  },
  {
    name: 'Анна М.',
    text: 'Приводила мужа перед свадьбой — бритьё опасной бритвой с горячими полотенцами. Муж вышел как голливудский актёр. Спасибо, Артём!',
    rating: 5,
    service: 'Бритьё опасной бритвой',
  },
  {
    name: 'Владимир П.',
    text: 'Подарил отцу сертификат на комплекс «стрижка + борода». Отцу 61, он очень придирчивый, но даже он сказал: «сделали как надо». Это высшая оценка.',
    rating: 5,
    service: 'Комплекс',
  },
  {
    name: 'Тарас Б.',
    text: 'Камуфляж седины — магия. Никто и не заметил, что я что-то делал с волосами, но выгляжу лет на пять моложе. Очень деликатная работа.',
    rating: 5,
    service: 'Камуфляж седины',
  },
  {
    name: 'Егор С.',
    text: 'Приятный интерьер, кофе, музыка, никаких очередей. Стригут действительно качественно — перепробовал четыре барбершопа в городе, остался здесь.',
    rating: 5,
    service: 'Мужская стрижка',
  },
];

function ReviewCard({ review }: { review: (typeof reviews)[number] }) {
  return (
    <div className="card-dark relative flex h-full flex-col p-8">
      <Quote className="absolute right-6 top-6 h-10 w-10 text-gold-500/15" />
      <div className="mb-4 flex gap-1">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
        ))}
      </div>
      <p className="flex-1 text-sm leading-relaxed text-stone-300">{review.text}</p>
      <div className="mt-6 border-t border-gold-500/15 pt-4">
        <p className="font-display text-base font-semibold text-white">{review.name}</p>
        <p className="mt-0.5 text-xs uppercase tracking-widest text-gold-500">
          {review.service}
        </p>
      </div>
    </div>
  );
}

export default function Reviews() {
  const [page, setPage] = useState(0);
  const { setRef, visible } = useReveal<HTMLDivElement>();
  const perPage = 3;
  const pageCount = Math.ceil(reviews.length / perPage);
  const pageReviews = reviews.slice(page * perPage, page * perPage + perPage);

  return (
    <section id="reviews" className="bg-ink-900 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          label="Отзывы"
          title="Что говорят клиенты"
          subtitle="Более 400 оценок со средней 4.9 из 5 на картах и в соцсетях."
        />

        <div
          ref={setRef}
          className={`transition-all duration-700 ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="grid gap-6 md:grid-cols-3">
            {pageReviews.map((r) => (
              <ReviewCard key={r.name} review={r} />
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              aria-label="Предыдущие отзывы"
              className="btn-outline h-11 w-11 p-0 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {Array.from({ length: pageCount }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  aria-label={`Страница отзывов ${i + 1}`}
                  className={`h-2 w-8 transition-all duration-300 ${
                    page === i ? 'bg-gold-400' : 'bg-gold-500/25 hover:bg-gold-500/50'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
              disabled={page === pageCount - 1}
              aria-label="Следующие отзывы"
              className="btn-outline h-11 w-11 p-0 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
