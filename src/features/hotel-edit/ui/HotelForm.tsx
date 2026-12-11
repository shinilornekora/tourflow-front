import { useEffect, useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { errorMessage, type Hotel } from '@/shared/api';
import { applyServerErrors } from '@/shared/lib/form';
import { inRange, isUrlOrEmpty, notBlank } from '@/shared/lib/validation';
import { Alert, Badge, Button, Card, Select, TextArea, TextField } from '@/shared/ui';
import { useSaveHotelMutation } from '../api/hotelEditApi';
import { toFormValues, toInput, type HotelFormValues } from '../model/form';

const FIELDS = ['name', 'city', 'address', 'description', 'photo_url'] as const;
const STAR_OPTIONS = [1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: '★'.repeat(n) }));
const required = (what: string) => ({
  required: `Укажите ${what}`,
  validate: notBlank,
  maxLength: { value: 200, message: 'Не длиннее 200 символов' },
});

export function HotelForm({
  hotel,
  canEdit,
  actions,
}: {
  hotel: Hotel | null;
  canEdit: boolean;
  /** Кнопки в шапке формы (журнал, включение/отключение) — их передаёт виджет. */
  actions?: ReactNode;
}) {
  const navigate = useNavigate();
  const [save, { isLoading, error }] = useSaveHotelMutation();
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<HotelFormValues>({ defaultValues: toFormValues(hotel) });

  useEffect(() => reset(toFormValues(hotel)), [hotel, reset]);

  const onSubmit = handleSubmit(async (values) => {
    setSaved(false);
    try {
      const h = await save({ id: hotel?.id ?? null, body: toInput(values, hotel?.version) }).unwrap();
      setSaved(true);
      if (!hotel) navigate(`/manage/hotels/${h.id}`, { replace: true });
    } catch (e) {
      applyServerErrors(e, setError, FIELDS);
    }
  });

  return (
    <Card>
      <form className="stack" onSubmit={onSubmit} aria-label="Данные отеля" noValidate>
        <div className="row-between">
          <h1 style={{ margin: 0 }}>{hotel ? hotel.name : 'Новый отель'}</h1>
          {hotel && (
            <div className="row">
              <Badge tone={hotel.status === 'active' ? 'ok' : 'bad'}>
                {hotel.status === 'active' ? 'Активен' : 'Отключён'}
              </Badge>
              {actions}
            </div>
          )}
        </div>
        {error && <Alert>{errorMessage(error)}</Alert>}
        {saved && <Alert tone="success">Сохранено</Alert>}
        <fieldset className="form-grid plain" disabled={!canEdit}>
          <TextField
            label="Название"
            error={errors.name?.message}
            {...register('name', required('название'))}
          />
          <TextField label="Город" error={errors.city?.message} {...register('city', required('город'))} />
          <TextField
            label="Адрес"
            error={errors.address?.message}
            {...register('address', required('адрес'))}
          />
          <Select
            label="Звёзды"
            options={STAR_OPTIONS}
            error={errors.stars?.message}
            {...register('stars', { valueAsNumber: true, validate: inRange(1, 5, 'число звёзд') })}
          />
        </fieldset>
        <fieldset className="stack plain" disabled={!canEdit}>
          <TextField
            label="Ссылка на фото"
            type="url"
            error={errors.photo_url?.message}
            {...register('photo_url', { validate: isUrlOrEmpty })}
          />
          <TextArea
            label="Описание"
            error={errors.description?.message}
            {...register('description', { maxLength: { value: 2000, message: 'Не длиннее 2000 символов' } })}
          />
        </fieldset>
        {canEdit && (
          <div>
            <Button type="submit" variant="primary" disabled={isLoading}>
              {hotel ? 'Сохранить' : 'Создать отель'}
            </Button>
          </div>
        )}
      </form>
    </Card>
  );
}
