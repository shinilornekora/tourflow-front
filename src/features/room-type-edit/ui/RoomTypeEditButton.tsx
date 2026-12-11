import { useState } from 'react';
import type { RoomType } from '@/shared/api';
import { Button } from '@/shared/ui';
import { RoomTypeEditor } from './RoomTypeEditor';

/** «+ Тип номера» (room не передан) или «Изменить» у существующего типа. */
export function RoomTypeEditButton({ hotelId, room }: { hotelId: string; room?: RoomType }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {room ? (
        <Button small onClick={() => setOpen(true)}>
          Изменить
        </Button>
      ) : (
        <Button small variant="primary" onClick={() => setOpen(true)}>
          + Тип номера
        </Button>
      )}
      {open && <RoomTypeEditor hotelId={hotelId} room={room ?? null} onClose={() => setOpen(false)} />}
    </>
  );
}
