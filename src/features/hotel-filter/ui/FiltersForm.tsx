import { useForm } from 'react-hook-form';
import { Button, Card, Select, TextField } from '@/shared/ui';
import { initialFilters, SORT_OPTIONS, type Filters } from '../model/filters';

const STARS = [
  { value: '0', label: 'Любое' },
  ...[1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: `${n}+` })),
];

export function FiltersForm({ cities, onSearch }: { cities: string[]; onSearch: (f: Filters) => void }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Filters>({ defaultValues: initialFilters });

  return (
    <Card>
      <form
        onSubmit={handleSubmit((f) => onSearch({ ...f, q: f.q.trim() }))}
        className="form-grid"
        aria-label="Поиск отелей"
        noValidate
      >
        <TextField
          label="Название"
          placeholder="Например, Морской"
          error={errors.q?.message}
          {...register('q', { maxLength: { value: 100, message: 'Слишком длинный запрос' } })}
        />
        <Select
          label="Город"
          options={[{ value: '', label: 'Любой' }, ...cities.map((c) => ({ value: c, label: c }))]}
          {...register('city')}
        />
        <Select label="Звёзд от" options={STARS} {...register('stars_min', { valueAsNumber: true })} />
        <Select label="Сортировка" options={SORT_OPTIONS} {...register('sort')} />
        <div className="row" style={{ alignSelf: 'end' }}>
          <Button type="submit" variant="primary">
            Найти
          </Button>
          <Button
            onClick={() => {
              reset(initialFilters);
              onSearch(initialFilters);
            }}
          >
            Сбросить
          </Button>
        </div>
      </form>
    </Card>
  );
}
