import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { errorMessage } from '@/shared/api';
import { ReservationCard } from '@/entities/reservation';
import { CancelBooking } from '@/features/booking-cancel';
import { Alert, Empty, Spinner, Tabs } from '@/shared/ui';
import { useMyReservations } from '../model/useMyReservations';

type Tab = 'active' | 'history';

/** «Мои заказы»: вкладки «Предстоящие» и «История», список и отмена. summary — блок под шапкой. */
export function MyReservations({ summary }: { summary?: ReactNode }) {
  const [tab, setTab] = useState<Tab>('active');
  const { split, isLoading, error } = useMyReservations();
  const visible = split[tab];

  return (
    <>
      <div className="row-between">
        <h1 style={{ margin: 0 }}>Мои заказы</h1>
        <Tabs
          value={tab}
          onChange={setTab}
          items={[
            { value: 'active', label: `Предстоящие (${split.active.length})` },
            { value: 'history', label: `История (${split.history.length})` },
          ]}
        />
      </div>
      {summary}
      {error && <Alert>{errorMessage(error)}</Alert>}
      {isLoading ? (
        <Spinner />
      ) : visible.length === 0 ? (
        <Empty>
          {tab === 'active' ? (
            <>
              Предстоящих поездок нет. <Link to="/">Найти отель</Link>
            </>
          ) : (
            'История заказов пуста'
          )}
        </Empty>
      ) : (
        <div className="stack">
          {visible.map((r) => (
            <ReservationCard key={r.id} r={r} actions={<CancelBooking r={r} showHint={tab === 'active'} />} />
          ))}
        </div>
      )}
    </>
  );
}
