import { useMemo } from 'react';
import { mergeCommitted, selectCommitted, splitByTime, useMyReservationsQuery } from '@/entities/reservation';
import { selectUser } from '@/entities/session';
import { useAppSelector } from '@/shared/lib/store';

/** Брони клиента: модель чтения + ответы наших команд, которые она ещё не увидела. */
export function useMyReservations() {
  const query = useMyReservationsQuery();
  const committed = useAppSelector(selectCommitted);
  const userId = useAppSelector(selectUser)?.id;
  const split = useMemo(
    () => splitByTime(mergeCommitted(query.data?.items ?? [], committed, (r) => r.customer_id === userId)),
    [query.data, committed, userId],
  );
  return { split, isLoading: query.isLoading, error: query.error };
}
