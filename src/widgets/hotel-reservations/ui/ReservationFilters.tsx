import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { Hotel, ReservationStatus } from '@/shared/api';
import type { ReservationFilter } from '@/entities/reservation';
import { Card, Select } from '@/shared/ui';

const STATUSES: { value: ReservationStatus | ''; label: string }[] = [
  { value: '', label: 'Любой' },
  { value: 'confirmed', label: 'Подтверждённые' },
  { value: 'cancelled', label: 'Отменённые' },
];

export const initialReservationFilter: ReservationFilter = { hotel_id: '', status: '' };

/** Фильтры применяются сразу при выборе — без кнопки «Найти». */
export function ReservationFilters({
  hotels,
  onChange,
}: {
  hotels: Hotel[];
  onChange: (f: ReservationFilter) => void;
}) {
  const { register, watch } = useForm<ReservationFilter>({ defaultValues: initialReservationFilter });

  useEffect(() => {
    const sub = watch((v) => onChange({ hotel_id: v.hotel_id ?? '', status: v.status ?? '' }));
    return () => sub.unsubscribe();
  }, [watch, onChange]);

  return (
    <Card>
      <form className="form-grid" aria-label="Фильтр броней" onSubmit={(e) => e.preventDefault()}>
        <Select
          label="Отель"
          options={[
            { value: '', label: 'Все мои отели' },
            ...hotels.map((h) => ({ value: h.id, label: h.name })),
          ]}
          {...register('hotel_id')}
        />
        <Select label="Статус" options={STATUSES} {...register('status')} />
      </form>
    </Card>
  );
}
