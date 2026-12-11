import { useForm } from 'react-hook-form';
import { errorMessage, type Hotel } from '@/shared/api';
import { useUsersQuery } from '@/entities/user';
import { Alert, Button, Card, Empty, Select } from '@/shared/ui';
import { useAssignManagerMutation, useRemoveManagerMutation } from '../api/managersApi';

interface Values {
  userId: string;
}

export function HotelManagers({ hotel }: { hotel: Hotel }) {
  const { data: managers = [] } = useUsersQuery({ q: '', role: 'hotel_manager' });
  const [assign, assignState] = useAssignManagerMutation();
  const [remove, removeState] = useRemoveManagerMutation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({ defaultValues: { userId: '' } });

  const ids = hotel.manager_ids ?? [];
  const name = (id: string) => managers.find((u) => u.id === id)?.full_name ?? id;
  const candidates = managers.filter((u) => !ids.includes(u.id));
  const error = assignState.error ?? removeState.error;

  const onSubmit = handleSubmit(async ({ userId }) => {
    await assign({ hotelId: hotel.id, userId })
      .unwrap()
      .then(() => reset())
      .catch(() => undefined);
  });

  return (
    <Card>
      <h2>Менеджеры отеля</h2>
      <div className="stack">
        {error && <Alert>{errorMessage(error)}</Alert>}
        {ids.length === 0 && <Empty>Менеджеры не назначены</Empty>}
        {ids.map((id) => (
          <div key={id} className="neu-inset row-between">
            <span>{name(id)}</span>
            <Button small variant="danger" onClick={() => void remove({ hotelId: hotel.id, userId: id })}>
              Снять
            </Button>
          </div>
        ))}
        <form
          className="row"
          style={{ alignItems: 'end' }}
          onSubmit={onSubmit}
          aria-label="Назначение менеджера"
          noValidate
        >
          <div style={{ flex: 1, minWidth: 200 }}>
            <Select
              label="Назначить менеджера"
              error={errors.userId?.message}
              options={[
                { value: '', label: 'Выберите пользователя' },
                ...candidates.map((u) => ({ value: u.id, label: `${u.full_name} (${u.email})` })),
              ]}
              {...register('userId', { required: 'Выберите менеджера из списка' })}
            />
          </div>
          <Button type="submit" variant="primary" disabled={assignState.isLoading}>
            Назначить
          </Button>
        </form>
      </div>
    </Card>
  );
}
