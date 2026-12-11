import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { errorMessage, type User } from '@/shared/api';
import { selectUser } from '@/entities/session';
import { applyServerErrors } from '@/shared/lib/form';
import { roleLabel } from '@/shared/lib/format';
import { useAppSelector } from '@/shared/lib/store';
import { isPhone, notBlank } from '@/shared/lib/validation';
import { Alert, Badge, Button, Card, TextField } from '@/shared/ui';
import { useUpdateMeMutation } from '../api/profileApi';

interface Values {
  full_name: string;
  phone: string;
}

const FIELDS = ['full_name', 'phone'] as const;

export function ProfileForm() {
  const user = useAppSelector(selectUser);
  if (!user) return null;
  return <Profile user={user} />;
}

function Profile({ user }: { user: User }) {
  const [save, { isLoading }] = useUpdateMeMutation();
  const [msg, setMsg] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<Values>({ defaultValues: { full_name: user.full_name, phone: user.phone } });

  useEffect(() => reset({ full_name: user.full_name, phone: user.phone }), [user, reset]);

  const onSubmit = handleSubmit(async (values) => {
    try {
      await save({
        full_name: values.full_name.trim(),
        phone: values.phone.trim(),
        version: user.version,
      }).unwrap();
      setMsg({ tone: 'success', text: 'Профиль сохранён' });
    } catch (e) {
      applyServerErrors(e, setError, FIELDS);
      setMsg({ tone: 'error', text: errorMessage(e) });
    }
  });

  return (
    <Card>
      <form className="stack" onSubmit={onSubmit} aria-label="Профиль" noValidate>
        <div className="row-between">
          <h1 style={{ margin: 0 }}>Профиль</h1>
          <Badge>{roleLabel[user.role]}</Badge>
        </div>
        <p className="muted">{user.email}</p>
        {msg && <Alert tone={msg.tone}>{msg.text}</Alert>}
        <TextField
          label="Имя и фамилия"
          autoComplete="name"
          error={errors.full_name?.message}
          {...register('full_name', { required: 'Введите имя', validate: notBlank })}
        />
        <TextField
          label="Телефон"
          type="tel"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register('phone', { validate: isPhone })}
        />
        <Button type="submit" variant="primary" disabled={isLoading}>
          Сохранить
        </Button>
      </form>
    </Card>
  );
}
