import type { RoomType } from '@/shared/api';
import { RoomTypeEditButton } from '@/features/room-type-edit';
import { ArchiveRoomTypeButton } from '@/features/room-type-archive';
import { formatMoney } from '@/shared/lib/format';
import { Badge, Card, Empty } from '@/shared/ui';

export function RoomTypes({
  hotelId,
  rooms,
  onError,
}: {
  hotelId: string;
  rooms: RoomType[];
  onError: (message: string) => void;
}) {
  return (
    <Card>
      <div className="row-between">
        <h2 style={{ margin: 0 }}>Типы номеров</h2>
        <RoomTypeEditButton hotelId={hotelId} />
      </div>
      <div className="stack" style={{ marginTop: 16 }}>
        {rooms.length === 0 && <Empty>Добавьте первый тип номера, чтобы отель появился в поиске</Empty>}
        {rooms.map((r) => (
          <div key={r.id} className="neu-inset row-between" aria-label={r.name}>
            <div>
              <b>{r.name}</b> {r.status === 'archived' && <Badge tone="bad">В архиве</Badge>}
              <div className="muted">
                до {r.capacity} гостей · номеров: {r.total_rooms} · {formatMoney(r.price)} / ночь
              </div>
            </div>
            <div className="row">
              <RoomTypeEditButton hotelId={hotelId} room={r} />
              <ArchiveRoomTypeButton room={r} onError={onError} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
