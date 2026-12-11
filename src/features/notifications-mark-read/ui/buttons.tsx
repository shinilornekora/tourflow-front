import { useUnreadCountQuery } from '@/entities/notification';
import { Button } from '@/shared/ui';
import { useMarkAllReadMutation, useMarkReadMutation } from '../api/markReadApi';

export function MarkReadButton({ id }: { id: string }) {
  const [markRead, { isLoading }] = useMarkReadMutation();
  return (
    <Button small disabled={isLoading} onClick={() => void markRead(id)}>
      Отметить прочитанным
    </Button>
  );
}

export function MarkAllReadButton() {
  const { data: unread = 0 } = useUnreadCountQuery();
  const [markAll, { isLoading }] = useMarkAllReadMutation();
  return (
    <Button small disabled={unread === 0 || isLoading} onClick={() => void markAll()}>
      Прочитать все
    </Button>
  );
}
