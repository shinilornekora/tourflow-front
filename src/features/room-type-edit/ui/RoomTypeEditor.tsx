import { useForm } from 'react-hook-form';
import { errorMessage, type RoomType } from '@/shared/api';
import { inRange, notBlank } from '@/shared/lib/validation';
import { Alert, Button, Modal, TextArea, TextField } from '@/shared/ui';
import { useSaveRoomTypeMutation } from '../api/roomTypeApi';
import { toFormValues, toInput, type RoomFormValues } from '../model/form';

function positivePrice(v: number): true | string {
  if (!Number.isFinite(v)) return 'Укажите цену';
  return (v > 0 && v <= 10_000_000) || 'Цена от 1 до 10 000 000 ₽';
}

/** Модалка добавления (room = null) или изменения типа номера. */
export function RoomTypeEditor({
  hotelId,
  room,
  onClose,
}: {
  hotelId: string;
  room: RoomType | null;
  onClose: () => void;
}) {
  const [save, { isLoading, error }] = useSaveRoomTypeMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RoomFormValues>({ defaultValues: toFormValues(room) });

  const onSubmit = handleSubmit(async (values) => {
    const ok = await save({ hotelId, id: room?.id ?? null, body: toInput(values, room) })
      .unwrap()
      .then(() => true)
      .catch(() => false);
    if (ok) onClose();
  });

  return (
    <Modal title={room ? 'Изменить тип номера' : 'Новый тип номера'} onClose={onClose}>
      <form className="stack" onSubmit={onSubmit} aria-label="Тип номера" noValidate>
        {error && <Alert>{errorMessage(error)}</Alert>}
        <TextField
          label="Название"
          error={errors.name?.message}
          {...register('name', { required: 'Укажите название', validate: notBlank })}
        />
        <div className="form-grid">
          <TextField
            label="Вместимость"
            type="number"
            min={1}
            error={errors.capacity?.message}
            {...register('capacity', { valueAsNumber: true, validate: inRange(1, 20, 'вместимость') })}
          />
          <TextField
            label="Количество номеров"
            type="number"
            min={1}
            error={errors.total_rooms?.message}
            {...register('total_rooms', {
              valueAsNumber: true,
              validate: inRange(1, 1000, 'количество номеров'),
            })}
          />
          <TextField
            label="Цена за ночь, ₽"
            type="number"
            min={1}
            step="0.01"
            error={errors.price?.message}
            {...register('price', { valueAsNumber: true, validate: positivePrice })}
          />
        </div>
        <TextField label="Удобства через запятую" {...register('amenities')} />
        <TextArea
          label="Описание"
          error={errors.description?.message}
          {...register('description', { maxLength: { value: 2000, message: 'Не длиннее 2000 символов' } })}
        />
        <div className="row">
          <Button onClick={onClose}>Отмена</Button>
          <Button type="submit" variant="primary" disabled={isLoading}>
            Сохранить
          </Button>
        </div>
      </form>
    </Modal>
  );
}
