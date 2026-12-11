import { errorMessage, type RoomType } from '@/shared/api';
import { Button } from '@/shared/ui';
import { useSetRoomStatusMutation } from '../api/roomStatusApi';

export function ArchiveRoomTypeButton({
  room,
  onError,
}: {
  room: RoomType;
  onError: (message: string) => void;
}) {
  const [setStatus, { isLoading }] = useSetRoomStatusMutation();
  const active = room.status === 'active';
  return (
    <Button
      small
      disabled={isLoading}
      onClick={() => {
        setStatus({ id: room.id, status: active ? 'archived' : 'active', version: room.version })
          .unwrap()
          .catch((e: unknown) => onError(errorMessage(e)));
      }}
    >
      {active ? 'В архив' : 'Вернуть'}
    </Button>
  );
}
