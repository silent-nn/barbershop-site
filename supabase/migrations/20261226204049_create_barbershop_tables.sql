/*
# Create barbershop tables (single-tenant, no auth)

1. Plain-English summary
This migration creates the data foundation for the BLADE & STYLE barbershop
website: a list of barbers, a list of bookable services, and online booking
requests submitted by visitors through the booking form.

2. New Tables
- `barbers` — barbers working at the shop.
  - `id` (uuid, primary key)
  - `name` (text, not null) — display name.
  - `title` (text, not null) — short title shown on the card.
  - `experience_years` (integer, not null) — years of experience.
  - `bio` (text, not null) — short biography paragraph.
  - `photo_url` (text, not null) — portrait photo.
  - `sort_order` (integer, not null, default 0) — display order.
  - `is_active` (boolean, not null, default true).
- `services` — bookable services with prices in UAH.
  - `id` (uuid, primary key)
  - `name` (text, not null) — service name.
  - `category` (text, not null) — either 'haircut' or 'beard'.
  - `price_uah` (integer, not null) — price in Ukrainian hryvnia.
  - `duration_minutes` (integer, not null) — slot length.
  - `description` (text) — optional short description.
  - `sort_order` (integer, not null, default 0).
- `bookings` — online booking requests from the public form.
  - `id` (uuid, primary key)
  - `barber_id` (uuid, not null, references barbers.id on delete restrict)
  - `service_id` (uuid, not null, references services.id on delete restrict)
  - `customer_name` (text, not null)
  - `customer_phone` (text, not null)
  - `booking_date` (date, not null)
  - `booking_time` (time, not null)
  - `status` (text, not null, default 'pending') — pending / confirmed / cancelled.
  - `created_at` (timestamptz, default now())

3. Security
- RLS enabled on all three tables.
- No sign-in screen exists, so all policies target `anon, authenticated`.
- Barbers and services are intentionally public read-only catalogs (SELECT only).
- Bookings: anyone can INSERT a booking; nobody can SELECT, UPDATE or DELETE
  through the public API, so visitor data stays private.

4. Grants
- SELECT on barbers and services for `anon, authenticated`.
- INSERT (name, phone, ids, date, time) on bookings for `anon, authenticated`.
- SELECT/UPDATE/DELETE on bookings are NOT granted to public roles.
- service_role gets full grants for future admin use.
*/

CREATE TABLE IF NOT EXISTS barbers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  title text NOT NULL,
  experience_years integer NOT NULL,
  bio text NOT NULL,
  photo_url text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL CHECK (category IN ('haircut', 'beard')),
  price_uah integer NOT NULL,
  duration_minutes integer NOT NULL,
  description text,
  sort_order integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  barber_id uuid NOT NULL REFERENCES barbers(id) ON DELETE RESTRICT,
  service_id uuid NOT NULL REFERENCES services(id) ON DELETE RESTRICT,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  booking_date date NOT NULL,
  booking_time time NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE barbers ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Public read-only catalog of barbers (single-tenant site, no sign-in).
DROP POLICY IF EXISTS "Public can view active barbers" ON barbers;
CREATE POLICY "Public can view active barbers" ON barbers
FOR SELECT TO anon, authenticated USING (true);

-- Public read-only catalog of services (single-tenant site, no sign-in).
DROP POLICY IF EXISTS "Public can view services" ON services;
CREATE POLICY "Public can view services" ON services
FOR SELECT TO anon, authenticated USING (true);

-- Anyone can submit a booking; nobody can read or change bookings
-- through the public API (keep visitor contact data private).
DROP POLICY IF EXISTS "Anyone can submit a booking" ON bookings;
CREATE POLICY "Anyone can submit a booking" ON bookings
FOR INSERT TO anon, authenticated WITH CHECK (true);

GRANT SELECT ON barbers, services TO anon, authenticated;
GRANT INSERT (barber_id, service_id, customer_name, customer_phone, booking_date, booking_time)
  ON bookings TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON barbers, services, bookings TO service_role;