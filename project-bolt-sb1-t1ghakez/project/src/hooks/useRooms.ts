import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Room } from '@/types';

interface UseRoomsResult {
  rooms: Room[];
  loading: boolean;
  error: string | null;
}

export function useRooms(): UseRoomsResult {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { data, error } = await supabase
        .from('rooms')
        .select('*')
        .order('sort_order', { ascending: true });

      if (cancelled) return;

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      setRooms((data ?? []) as unknown as Room[]);
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return { rooms, loading, error };
}
