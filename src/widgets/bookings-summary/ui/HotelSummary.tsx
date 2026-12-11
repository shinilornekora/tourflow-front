import { useHotelSummaryQuery } from '@/entities/reservation';
import { formatMoney } from '@/shared/lib/format';
import { Stat } from '@/shared/ui';

/** hotelId '' — по всем отелям менеджера. */
export function HotelSummary({ hotelId }: { hotelId: string }) {
  const { data: summary } = useHotelSummaryQuery(hotelId);
  if (!summary) return null;
  return (
    <div className="stats" role="group" aria-label="Сводка по броням">
      <Stat label="Подтверждено" value={summary.confirmed} />
      <Stat label="Предстоит заездов" value={summary.upcoming} />
      <Stat label="Отменено" value={summary.cancelled} />
      <Stat label="Выручка" value={formatMoney(summary.revenue)} />
    </div>
  );
}
