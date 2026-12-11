import { useForm } from 'react-hook-form';
import { isoDay } from '@/shared/lib/format';
import { after, inRange, notPast } from '@/shared/lib/validation';
import { Button, Card, TextField } from '@/shared/ui';
import { defaultStay, MAX_GUESTS, type Stay } from '../model/stay';

/** Даты поездки: нельзя выбрать прошедший день, выезд — минимум через ночь. */
export function StayForm({
  onSearch,
  disabled = false,
  searching = false,
}: {
  onSearch: (stay: Stay) => void;
  disabled?: boolean;
  searching?: boolean;
}) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Stay>({ defaultValues: defaultStay(), mode: 'onChange' });
  const checkIn = watch('check_in');

  return (
    <Card>
      <h2>Проверить свободные номера</h2>
      <form className="form-grid" onSubmit={handleSubmit(onSearch)} aria-label="Даты поездки" noValidate>
        <TextField
          label="Заезд"
          type="date"
          min={isoDay(0)}
          error={errors.check_in?.message}
          {...register('check_in', { required: 'Укажите дату заезда', validate: (v) => notPast(v) })}
        />
        <TextField
          label="Выезд"
          type="date"
          min={checkIn}
          error={errors.check_out?.message}
          {...register('check_out', {
            required: 'Укажите дату выезда',
            validate: (v, values) => after(values.check_in)(v),
            deps: ['check_in'],
          })}
        />
        <TextField
          label="Гостей"
          type="number"
          min={1}
          max={MAX_GUESTS}
          error={errors.guests?.message}
          {...register('guests', {
            valueAsNumber: true,
            validate: inRange(1, MAX_GUESTS, 'количество гостей'),
          })}
        />
        <div style={{ alignSelf: 'end' }}>
          <Button type="submit" variant="primary" disabled={searching || disabled}>
            Показать номера
          </Button>
        </div>
      </form>
    </Card>
  );
}
