import { useState } from 'react';
import { Link } from 'react-router-dom';
import { errorMessage } from '@/shared/api';
import { formatDate, formatMoney } from '@/shared/lib/format';
import { newKey } from '@/shared/lib/id';
import { Alert, Button, Modal } from '@/shared/ui';
import { useBookMutation } from '../api/bookingApi';
import type { Selection } from '../model/selection';

/**
 * Подтверждение брони. Ключ идемпотентности создаётся один раз на открытие
 * окна: двойной клик или повтор после обрыва сети дадут ту же бронь, а не вторую.
 */
export function BookingModal({ selection: sel, onClose }: { selection: Selection; onClose: () => void }) {
  const [key] = useState(newKey);
  const [book, { data: booked, isLoading, error }] = useBookMutation();

  const confirm = () => {
    void book({
      key,
      hotel_id: sel.hotelId,
      room_type_id: sel.offer.room_type_id,
      check_in: sel.check_in,
      check_out: sel.check_out,
      guests: sel.guests,
    })
      .unwrap()
      .catch(() => undefined);
  };

  if (booked) {
    return (
      <Modal title="Номер забронирован" onClose={onClose}>
        <Alert tone="success">
          {sel.hotelName}, {booked.room_type_name}: {formatDate(booked.check_in)} —{' '}
          {formatDate(booked.check_out)}
        </Alert>
        <div className="row" style={{ marginTop: 16 }}>
          <Button onClick={onClose}>Остаться здесь</Button>
          <Link className="neu-btn primary" to="/cabinet/bookings">
            К моим броням
          </Link>
        </div>
      </Modal>
    );
  }
  return (
    <Modal title="Подтверждение брони" onClose={isLoading ? () => undefined : onClose}>
      <div className="stack">
        <div className="neu-inset">
          <p>
            <b>{sel.hotelName}</b>, {sel.offer.name}
          </p>
          <p>
            {formatDate(sel.check_in)} — {formatDate(sel.check_out)}, гостей: {sel.guests}
          </p>
          <p>
            Итого: <b>{formatMoney(sel.offer.total_price)}</b>
          </p>
        </div>
        {error && <Alert>{errorMessage(error)}</Alert>}
        <div className="row">
          <Button onClick={onClose} disabled={isLoading}>
            Отмена
          </Button>
          <Button variant="primary" onClick={confirm} disabled={isLoading}>
            {isLoading ? 'Бронируем…' : 'Подтвердить'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
