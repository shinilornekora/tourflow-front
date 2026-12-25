import { useForm } from 'react-hook-form';
import { errorMessage, type Reservation } from '@/shared/api';
import { useCancelReservationMutation } from '@/entities/reservation';
import { notBlank } from '@/shared/lib/validation';
import { Alert, Button, Modal, TextField } from '@/shared/ui';

interface Values {
  reason: string;
}

export function StaffCancelModal({ r, onClose }: { r: Reservation; onClose: () => void }) {
  const [cancel, { isLoading, error }] = useCancelReservationMutation();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Values>({ defaultValues: { reason: '' }, mode: 'onChange' });
  const reason = watch('reason');

  const onSubmit = handleSubmit(async (values) => {
    const ok = await cancel({ id: r.id, hotel_id: r.hotel_id, reason: values.reason.trim() })
      .unwrap()
      .then(() => true)
      .catch(() => false);
    if (ok) onClose();
  });

  return (
    <Modal title="Отменить бронь гостя?" onClose={onClose}>
      <form className="stack" onSubmit={onSubmit} noValidate>
        <p>
          {r.hotel_name}, {r.room_type_name}
        </p>
        <TextField
          label="Причина (обязательно, её увидит гость)"
          error={errors.reason?.message}
          {...register('reason', {
            required: 'Укажите причину',
            validate: notBlank,
            maxLength: { value: 500, message: 'Не длиннее 500 символов' },
          })}
        />
        {error && <Alert>{errorMessage(error)}</Alert>}
        <div className="row">
          <Button onClick={onClose}>Не отменять</Button>
          <Button type="submit" variant="danger" disabled={isLoading || reason.trim() === ''}>
            Отменить бронь
          </Button>
        </div>
      </form>
    </Modal>
  );
}
