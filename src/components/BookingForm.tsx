import { useMemo, useState } from 'react';
import {
  CalendarDays,
  Clock,
  User,
  Scissors,
  Phone,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { createBooking } from '../lib/api';
import { useCatalog } from '../lib/useCatalog';
import type { BookingInput } from '../lib/types';

const TIME_SLOTS = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];

function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function maxIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function nextDays(count: number): Date[] {
  const days: Date[] = [];
  const start = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    days.push(d);
  }
  return days;
}

const WEEKDAYS = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

function isoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function BookingForm() {
  const { barbers, services, loading, error: catalogError } = useCatalog();

  const [barberId, setBarberId] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [weekOffset, setWeekOffset] = useState(0);

  const selectedService = services.find((s) => s.id === serviceId);
  const selectedBarber = barbers.find((b) => b.id === barberId);

  const days = useMemo(() => {
    const start = new Date();
    start.setDate(start.getDate() + weekOffset * 7);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [weekOffset]);

  const isValid =
    barberId !== '' && serviceId !== '' && date !== '' && time !== '' &&
    name.trim().length >= 2 && phone.trim().length >= 9;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid || status === 'submitting') return;

    const payload: BookingInput = {
      barber_id: barberId,
      service_id: serviceId,
      customer_name: name.trim(),
      customer_phone: phone.trim(),
      booking_date: date,
      booking_time: time,
    };

    setStatus('submitting');
    setErrorMsg('');
    try {
      await createBooking(payload);
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMsg('Не удалось отправить заявку. Позвоните нам — примем запись по телефону.');
    }
  }

  function reset() {
    setStatus('idle');
    setBarberId('');
    setServiceId('');
    setDate('');
    setTime('');
    setName('');
    setPhone('');
    setWeekOffset(0);
  }

  const inputCls =
    'w-full border border-gold-500/20 bg-ink-900 px-4 py-3.5 text-white placeholder-stone-500 outline-none transition-colors focus:border-gold-400 focus:ring-1 focus:ring-gold-400/40';
  const labelCls = 'mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-stone-300';

  return (
    <section id="booking" className="bg-noise py-24">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeading
          label="Онлайн-запись"
          title="Забронируйте своё кресло"
          subtitle="Выберите мастера, услугу и удобное время — мы подтвердим запись звонком."
        />

        {catalogError && (
          <div className="mx-auto mb-8 flex max-w-md items-center gap-3 border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-200">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
            {catalogError}
          </div>
        )}

        {status === 'success' ? (
          <div className="card-dark mx-auto max-w-lg p-10 text-center">
            <CheckCircle2 className="mx-auto h-16 w-16 text-gold-400" strokeWidth={1.5} />
            <h3 className="mt-6 font-display text-2xl font-bold text-white">Заявка принята!</h3>
            <p className="mt-4 leading-relaxed text-stone-300">
              {selectedBarber?.name} ждёт вас {date ? new Date(date + 'T00:00:00').getDate() : ''}{' '}
              {date ? MONTHS[new Date(date + 'T00:00:00').getMonth()] : ''} в {time}.
              Услуга: {selectedService?.name.toLowerCase()} — {selectedService?.price_uah} ₴.
            </p>
            <p className="mt-2 text-sm text-stone-400">
              Администратор свяжется с вами по номеру {phone} для подтверждения.
            </p>
            <button onClick={reset} className="btn-outline mt-8 px-8 py-3 text-sm uppercase tracking-widest">
              Записать ещё
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card-dark p-6 sm:p-10">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className={labelCls} htmlFor="barber">
                  <User className="h-4 w-4 text-gold-500" /> Мастер
                </label>
                <select
                  id="barber"
                  value={barberId}
                  onChange={(e) => setBarberId(e.target.value)}
                  className={inputCls}
                  required
                >
                  <option value="">Выберите мастера</option>
                  {barbers.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} — {b.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelCls} htmlFor="service">
                  <Scissors className="h-4 w-4 text-gold-500" /> Услуга
                </label>
                <select
                  id="service"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className={inputCls}
                  required
                >
                  <option value="">Выберите услугу</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — {s.price_uah} ₴
                    </option>
                  ))}
                </select>
                {selectedService && (
                  <p className="mt-2 text-xs text-gold-500">
                    Длительность: {selectedService.duration_minutes} мин
                  </p>
                )}
              </div>
            </div>

            <div className="mt-8">
              <p className={labelCls}>
                <CalendarDays className="h-4 w-4 text-gold-500" /> Дата
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setWeekOffset((w) => Math.max(0, w - 1))}
                  disabled={weekOffset === 0}
                  aria-label="Предыдущая неделя"
                  className="btn-outline h-11 w-11 shrink-0 p-0 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div className="grid flex-1 grid-cols-7 gap-1.5 sm:gap-2">
                  {days.map((d) => {
                    const iso = isoDate(d);
                    const selected = date === iso;
                    const isToday = iso === todayIso();
                    return (
                      <button
                        key={iso}
                        type="button"
                        onClick={() => setDate(iso)}
                        className={`flex flex-col items-center gap-0.5 border py-2 transition-all duration-200 sm:py-2.5 ${
                          selected
                            ? 'border-gold-400 bg-gradient-to-b from-gold-600 to-gold-400 text-ink-950'
                            : 'border-gold-500/20 text-stone-300 hover:border-gold-500/50 hover:text-gold-300'
                        }`}
                      >
                        <span className="text-[10px] font-semibold uppercase tracking-wider opacity-80">
                          {WEEKDAYS[d.getDay()]}
                        </span>
                        <span className="font-display text-base font-bold leading-none sm:text-lg">
                          {d.getDate()}
                        </span>
                        <span className="text-[9px] uppercase tracking-wide opacity-60 sm:text-[10px]">
                          {isToday ? 'сегодня' : MONTHS[d.getMonth()].slice(0, 3)}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => setWeekOffset((w) => Math.min(2, w + 1))}
                  disabled={weekOffset === 2}
                  aria-label="Следующая неделя"
                  className="btn-outline h-11 w-11 shrink-0 p-0 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="mt-8">
              <p className={labelCls}>
                <Clock className="h-4 w-4 text-gold-500" /> Время
              </p>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                {TIME_SLOTS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTime(t)}
                    className={`border py-2.5 text-sm font-semibold transition-all duration-200 ${
                      time === t
                        ? 'border-gold-400 bg-gradient-to-b from-gold-600 to-gold-400 text-ink-950'
                        : 'border-gold-500/20 text-stone-300 hover:border-gold-500/50 hover:text-gold-300'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div>
                <label className={labelCls} htmlFor="name">
                  <User className="h-4 w-4 text-gold-500" /> Имя
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ваше имя"
                  className={inputCls}
                  required
                  minLength={2}
                />
              </div>
              <div>
                <label className={labelCls} htmlFor="phone">
                  <Phone className="h-4 w-4 text-gold-500" /> Телефон
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+380 __ ___ __ __"
                  className={inputCls}
                  required
                  minLength={9}
                />
              </div>
            </div>

            {status === 'error' && (
              <div className="mt-6 flex items-center gap-3 border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-200">
                <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={!isValid || status === 'submitting'}
              className="btn-gold mt-10 w-full px-8 py-4 text-sm uppercase tracking-[0.2em] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> Отправляем…
                </>
              ) : (
                'Подтвердить запись'
              )}
            </button>

            {selectedService && selectedBarber && date && time && (
              <p className="mt-4 text-center text-sm text-stone-400">
                {selectedBarber.name} · {selectedService.name} · {selectedService.price_uah} ₴ · {time}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
