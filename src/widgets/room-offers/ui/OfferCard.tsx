import { Link } from 'react-router-dom';
import type { Availability } from '@/shared/api';
import { selectIsAuthenticated, selectRole } from '@/entities/session';
import type { Stay } from '@/features/booking-check-availability';
import { formatMoney, nightsBetween, plural } from '@/shared/lib/format';
import { useAppSelector } from '@/shared/lib/store';
import { Button, Card } from '@/shared/ui';

export function OfferCard({
  offer: o,
  stay,
  hotelId,
  amenities,
  onBook,
}: {
  offer: Availability;
  stay: Stay;
  hotelId: string;
  amenities: string[];
  onBook: () => void;
}) {
  const authed = useAppSelector(selectIsAuthenticated);
  const role = useAppSelector(selectRole);
  const nights = nightsBetween(stay.check_in, stay.check_out);

  return (
    <Card>
      <div className="row-between">
        <div>
          <h3>{o.name}</h3>
          <p className="muted">
            до {o.capacity} гостей · свободно {o.free} из {o.total_rooms}
            {amenities.length ? ` · ${amenities.join(', ')}` : ''}
          </p>
        </div>
        <div className="row">
          <div style={{ textAlign: 'right' }}>
            <b>{formatMoney(o.total_price)}</b>
            <div className="muted">
              {formatMoney(o.price_per_night)} × {nights} {plural(nights, 'ночь', 'ночи', 'ночей')}
            </div>
          </div>
          {authed && role === 'customer' ? (
            <Button variant="primary" disabled={o.free < 1} onClick={onBook}>
              Забронировать
            </Button>
          ) : !authed ? (
            <Link className="neu-btn" to="/login" state={{ from: `/hotels/${hotelId}` }}>
              Войти, чтобы забронировать
            </Link>
          ) : (
            <span className="muted">Бронируют только клиенты</span>
          )}
        </div>
      </div>
    </Card>
  );
}
