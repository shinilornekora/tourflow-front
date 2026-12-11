import { useState } from 'react';
import type { Reservation } from '@/shared/api';
import { canStaffCancel } from '@/entities/reservation';
import { Button } from '@/shared/ui';
import { StaffCancelModal } from './StaffCancelModal';

/** Отмена брони менеджером или админом: до дня выезда, причина обязательна. */
export function StaffCancel({ r }: { r: Reservation }) {
  const [open, setOpen] = useState(false);
  if (!canStaffCancel(r)) return null;
  return (
    <>
      <Button small variant="danger" onClick={() => setOpen(true)}>
        Отменить
      </Button>
      {open && <StaffCancelModal r={r} onClose={() => setOpen(false)} />}
    </>
  );
}
