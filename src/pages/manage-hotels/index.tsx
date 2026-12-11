import { Link } from 'react-router-dom';
import { errorMessage } from '@/shared/api';
import { HotelCard, useManagedHotelsQuery } from '@/entities/hotel';
import { selectRole } from '@/entities/session';
import { useAppSelector } from '@/shared/lib/store';
import { Alert, Empty, Spinner } from '@/shared/ui';

export default function ManageHotelsPage() {
  const role = useAppSelector(selectRole);
  const { data, isLoading, error } = useManagedHotelsQuery();
  const hotels = data?.items ?? [];
  const isAdmin = role === 'admin';

  return (
    <div className="page stack">
      <div className="row-between">
        <h1 style={{ margin: 0 }}>{isAdmin ? 'Все отели' : 'Мои отели'}</h1>
        {isAdmin && (
          <Link className="neu-btn primary" to="/manage/hotels/new">
            + Добавить отель
          </Link>
        )}
      </div>
      {error && <Alert>{errorMessage(error)}</Alert>}
      {isLoading ? (
        <Spinner />
      ) : hotels.length === 0 ? (
        <Empty>{isAdmin ? 'Отелей пока нет' : 'Вам ещё не назначили ни одного отеля'}</Empty>
      ) : (
        <div className="grid">
          {hotels.map((h) => (
            <HotelCard key={h.id} hotel={h} to={`/manage/hotels/${h.id}`} />
          ))}
        </div>
      )}
    </div>
  );
}
