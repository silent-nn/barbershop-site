/*
# Seed barbers and services catalogs

1. Plain-English summary
Fills the barbers and services catalogs with the shop's real content:
three masters and the price list (haircuts and beard care, prices in UAH).

2. Tables modified
- `barbers`: inserts three barbers with photos, experience and bios.
- `services`: inserts haircut and beard-care services with UAH prices and durations.

3. Security
No changes. Policies and grants were created in the previous migration.

4. Notes
Rows are referenced later only by name/category, never by generated ids,
so re-running on a fresh rebuild stays consistent. `is_active = true` rows
only are shown by the site.
*/

INSERT INTO barbers (name, title, experience_years, bio, photo_url, sort_order) VALUES
(
  'Максим Бондаренко',
  'Топ-барбер, основатель',
  12,
  'Основатель BLADE & STYLE. Фаворит среди клиентов за классические стрижки и горячее бритьё. Обучался у барберов Лондона и Нью-Йорка, регулярный участник международных чемпионатов.',
  'https://images.pexels.com/photos/5188606/pexels-photo-5188606.jpeg?auto=compress&cs=tinysrgb&w=800',
  1
),
(
  'Данил Ковальчук',
  'Старший барбер',
  8,
  'Мастер фейдов и креативных форм. Идеальный переход — его фирменный знак. Работает быстро, аккуратно и всегда подберёт форму под тип лица.',
  'https://images.pexels.com/photos/2174113/pexels-photo-2174113.jpeg?auto=compress&cs=tinysrgb&w=800',
  2
),
(
  'Артём Шевченко',
  'Барбер, бородач-стилист',
  6,
  'Специалист по уходу за бородой: оформление, окрашивание, горячие полотенца и уходовые ритуалы. Превращает укладку в 30-минутный спа для бороды.',
  'https://images.pexels.com/photos/9992819/pexels-photo-9992819.jpeg?auto=compress&cs=tinysrgb&w=800',
  3
);

INSERT INTO services (name, category, price_uah, duration_minutes, description, sort_order) VALUES
('Мужская стрижка', 'haircut', 500, 60, 'Стрижка любой сложности с консультацией, мытьём головы и укладкой', 1),
('Стрижка машинкой (одна длина)', 'haircut', 350, 30, 'Ровная стрижка одной длины по всей голове', 2),
('Фейд / переход', 'haircut', 600, 60, 'Плавный переход с окантовкой опасной бритвой', 3),
('Камуфляж седины', 'haircut', 450, 40, 'Мягкое окрашивание седых волос в натуральный оттенок', 4),
('Оформление бороды', 'beard', 400, 40, 'Форма, окантовка опасной бритвой, уходовое масло', 5),
('Бритьё опасной бритвой', 'beard', 450, 45, 'Горячие полотенца, распаривание, классическое бритьё', 6),
('Комплекс: стрижка + борода', 'beard', 800, 90, 'Полный уход: стрижка головы и оформление бороды со скидкой', 7),
('Окрашивание бороды', 'beard', 500, 50, 'Стойкое окрашивание в тон натурального цвета', 8);