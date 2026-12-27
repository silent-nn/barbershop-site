import { createClient } from '@supabase/supabase-js';
import { supabaseUrl, supabaseAnonKey } from './supabaseEnv';
import type { Barber, BookingInput, Service } from './types';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function fetchBarbers(): Promise<Barber[]> {
  const { data, error } = await supabase
    .from('barbers')
    .select('*')
    .eq('is_active', true)
    .order('sort_order');

  if (error) throw error;
  return data ?? [];
}

export async function fetchServices(): Promise<Service[]> {
  const { data, error } = await supabase.from('services').select('*').order('sort_order');

  if (error) throw error;
  return data ?? [];
}

export async function createBooking(input: BookingInput): Promise<void> {
  const { error } = await supabase.from('bookings').insert({
    barber_id: input.barber_id,
    service_id: input.service_id,
    customer_name: input.customer_name,
    customer_phone: input.customer_phone,
    booking_date: input.booking_date,
    booking_time: input.booking_time,
  });

  if (error) throw error;
}
