import { errorMessage, type Hotel } from '@/shared/api';
import { Button } from '@/shared/ui';
import { useSetHotelStatusMutation } from '../api/hotelStatusApi';

const CONFIRM = 'Отключить отель? Все будущие брони будут отменены, гости получат уведомления.';

export function ToggleStatusButton({ hotel, onError }: { hotel: Hotel; onError: (message: string) => void }) {
  const [setStatus, { isLoading }] = useSetHotelStatusMutation();
  const active = hotel.status === 'active';
  const toggle = () => {
    if (active && !window.confirm(CONFIRM)) return;
    setStatus({ id: hotel.id, status: active ? 'inactive' : 'active', version: hotel.version })
      .unwrap()
      .catch((e: unknown) => onError(errorMessage(e)));
  };
  return (
    <Button small variant={active ? 'danger' : 'primary'} disabled={isLoading} onClick={toggle}>
      {active ? 'Отключить' : 'Включить'}
    </Button>
  );
}
