import { useForm } from 'react-hook-form';
import { errorMessage, type Reservation } from '@/shared/api';
import { useCancelReservationMutation } from '@/entities/reservation';
import { Alert, Button, Modal, TextField } from '@/shared/ui';

interface Values {
  reason: string;
}

export function CancelBookingModal({ r, onClose }: { r: Reservation; onClose: () => void }) {
  const [cancel, { isLoading, error }] = useCancelReservationMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({ defaultValues: { reason: '' } });

  const onSubmit = handleSubmit(async ({ reason }) => {
    const ok = await cancel({ id: r.id, hotel_id: r.hotel_id, reason: reason.trim() })
      .unwrap()
      .then(() => true)
      .catch(() => false);
    if (ok) onClose();
  });

  return (
    <Modal title="Отменить бронь?" onClose={onClose}>
      <form className="stack" onSubmit={onSubmit} noValidate>
        <p>
          {r.hotel_name}, {r.room_type_name}
        </p>
        <TextField
          label="Причина (необязательно)"
          error={errors.reason?.message}
          {...register('reason', { maxLength: { value: 500, message: 'Не длиннее 500 символов' } })}
        />
        {error && <Alert>{errorMessage(error)}</Alert>}
        <div className="row">
          <Button onClick={onClose}>Не отменять</Button>
          <Button type="submit" variant="danger" disabled={isLoading}>
            Отменить бронь
          </Button>
        </div>
      </form>
    </Modal>
  );
}
