import { useMySummaryQuery } from '@/entities/reservation';
import { formatDate, formatMoney } from '@/shared/lib/format';
import { Stat } from '@/shared/ui';

/** Сводка кабинета клиента. После брони и отмены RTK Query перечитает её по тегу Summary. */
export function CustomerSummary() {
  const { data: summary } = useMySummaryQuery();
  if (!summary) return null;
  return (
    <>
      <div className="stats" aria-label="Сводка по заказам" role="group">
        <Stat label="Предстоит поездок" value={summary.upcoming} />
        <Stat label="Сейчас в поездке" value={summary.in_progress} />
        <Stat label="Завершено" value={summary.completed} />
        <Stat label="Потрачено" value={formatMoney(summary.total_spent)} />
      </div>
      {summary.next_check_in && <p className="muted">Ближайший заезд: {formatDate(summary.next_check_in)}</p>}
    </>
  );
}
