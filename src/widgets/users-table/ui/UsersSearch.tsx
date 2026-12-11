import { useForm } from 'react-hook-form';
import type { UsersFilter } from '@/entities/user';
import { ROLE_OPTIONS } from '@/features/user-change-role';
import { Button, Card, Select, TextField } from '@/shared/ui';

export const initialUsersFilter: UsersFilter = { q: '', role: '' };

export function UsersSearch({ onSearch }: { onSearch: (f: UsersFilter) => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UsersFilter>({ defaultValues: initialUsersFilter });
  return (
    <Card>
      <form
        className="form-grid"
        onSubmit={handleSubmit((f) => onSearch({ ...f, q: f.q.trim() }))}
        aria-label="Поиск пользователей"
        noValidate
      >
        <TextField
          label="Имя или email"
          error={errors.q?.message}
          {...register('q', { maxLength: { value: 100, message: 'Слишком длинный запрос' } })}
        />
        <Select label="Роль" options={[{ value: '', label: 'Все' }, ...ROLE_OPTIONS]} {...register('role')} />
        <div style={{ alignSelf: 'end' }}>
          <Button type="submit" variant="primary">
            Найти
          </Button>
        </div>
      </form>
    </Card>
  );
}
