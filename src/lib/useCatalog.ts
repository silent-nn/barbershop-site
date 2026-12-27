import { useEffect, useState } from 'react';
import type { Barber, Service } from './types';
import { fetchBarbers, fetchServices } from './api';

export function useCatalog() {
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const [b, s] = await Promise.all([fetchBarbers(), fetchServices()]);
        if (cancelled) return;
        setBarbers(b);
        setServices(s);
      } catch {
        if (!cancelled) setError('Не удалось загрузить данные. Проверьте соединение.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return { barbers, services, loading, error };
}
