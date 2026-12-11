import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { errorMessage } from '@/shared/api';
import { applyServerErrors } from '@/shared/lib/form';
import { MIN_PASSWORD } from '@/shared/lib/validation';
import { Alert, Button, Card, TextField } from '@/shared/ui';
import { useChangePasswordMutation, type PasswordInput } from '../api/passwordApi';

const FIELDS = ['current_password', 'new_password'] as const;
const empty: PasswordInput = { current_password: '', new_password: '' };

export function PasswordForm() {
  const [change, { isLoading }] = useChangePasswordMutation();
  const [msg, setMsg] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<PasswordInput>({ defaultValues: empty });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await change(values).unwrap();
      reset(empty);
      setMsg({ tone: 'success', text: 'Пароль изменён' });
    } catch (e) {
      applyServerErrors(e, setError, FIELDS);
      setMsg({ tone: 'error', text: errorMessage(e) });
    }
  });

  return (
    <Card>
      <form className="stack" onSubmit={onSubmit} aria-label="Смена пароля" noValidate>
        <h2 style={{ margin: 0 }}>Смена пароля</h2>
        {msg && <Alert tone={msg.tone}>{msg.text}</Alert>}
        <TextField
          label="Текущий пароль"
          type="password"
          autoComplete="current-password"
          error={errors.current_password?.message}
          {...register('current_password', { required: 'Введите текущий пароль' })}
        />
        <TextField
          label="Новый пароль"
          type="password"
          autoComplete="new-password"
          error={errors.new_password?.message}
          {...register('new_password', {
            required: 'Придумайте новый пароль',
            minLength: { value: MIN_PASSWORD, message: `Минимум ${MIN_PASSWORD} символов` },
            validate: (v, all) => v !== all.current_password || 'Новый пароль совпадает с текущим',
          })}
        />
        <Button type="submit" disabled={isLoading}>
          Сменить пароль
        </Button>
      </form>
    </Card>
  );
}
