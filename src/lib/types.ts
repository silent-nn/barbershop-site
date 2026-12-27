export interface Barber {
  id: string;
  name: string;
  title: string;
  experience_years: number;
  bio: string;
  photo_url: string;
  sort_order: number;
  is_active: boolean;
}

export interface Service {
  id: string;
  name: string;
  category: 'haircut' | 'beard';
  price_uah: number;
  duration_minutes: number;
  description: string | null;
  sort_order: number;
}

export interface BookingInput {
  barber_id: string;
  service_id: string;
  customer_name: string;
  customer_phone: string;
  booking_date: string;
  booking_time: string;
}
