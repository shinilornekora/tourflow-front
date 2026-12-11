import { useState } from 'react';
import type { Reservation } from '@/shared/api';
import { canCustomerCancel } from '@/entities/reservation';
import { Button } from '@/shared/ui';
import { CancelBookingModal } from './CancelBookingModal';

/** Отмена брони клиентом: до дня заезда — кнопка, потом — пояснение. */
export function CancelBooking({ r, showHint }: { r: Reservation; showHint?: boolean }) {
  const [open, setOpen] = useState(false);
  if (!canCustomerCancel(r))
    return showHint ? <span className="muted">Отмена возможна только до дня заезда</span> : null;
  return (
    <>
      <Button small variant="danger" onClick={() => setOpen(true)}>
        Отменить
      </Button>
      {open && <CancelBookingModal r={r} onClose={() => setOpen(false)} />}
    </>
  );
}
