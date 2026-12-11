import { useMemo, useState, type ReactNode } from 'react';
import { errorMessage } from '@/shared/api';
import { useManagedHotelsQuery } from '@/entities/hotel';
import {
  mergeCommitted,
  ReservationCard,
  selectCommitted,
  useHotelReservationsQuery,
  type ReservationFilter,
} from '@/entities/reservation';
import { StaffCancel } from '@/features/booking-cancel-by-staff';
import { useAppSelector } from '@/shared/lib/store';
import { Alert, Empty, Spinner } from '@/shared/ui';
import { initialReservationFilter, ReservationFilters } from './ReservationFilters';

/** Брони отелей для менеджера и админа. summary — слот для сводки по выбранному отелю ('' — по всем). */
export function HotelReservations({ summary }: { summary?: (hotelId: string) => ReactNode }) {
  const [filter, setFilter] = useState<ReservationFilter>(initialReservationFilter);
  const { hotel_id: hotelId, status } = filter;
  const { data: hotels } = useManagedHotelsQuery();
  const { data, isLoading, error } = useHotelReservationsQuery(filter);
  const committed = useAppSelector(selectCommitted);

  // Отменённое менеджером сразу видно отменённым, даже если модель чтения ещё не догнала.
  const list = useMemo(
    () =>
      mergeCommitted(data?.items ?? [], committed, () => false).filter((r) => !status || r.status === status),
    [data, committed, status],
  );

  return (
    <>
      <ReservationFilters hotels={hotels?.items ?? []} onChange={setFilter} />
      {summary?.(hotelId)}
      {error && <Alert>{errorMessage(error)}</Alert>}
      {isLoading ? (
        <Spinner />
      ) : list.length === 0 ? (
        <Empty>Броней нет</Empty>
      ) : (
        <div className="stack">
          {list.map((r) => (
            <ReservationCard key={r.id} r={r} actions={<StaffCancel r={r} />} />
          ))}
        </div>
      )}
    </>
  );
}
