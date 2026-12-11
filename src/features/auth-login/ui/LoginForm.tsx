import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { errorMessage } from '@/shared/api';
import { isEmail } from '@/shared/lib/validation';
import { Alert, Button, TextField } from '@/shared/ui';
import { useLoginMutation, type LoginInput } from '../api/loginApi';

export function LoginForm() {
  const [login, { isLoading, error }] = useLoginMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({ defaultValues: { email: '', password: '' } });

  const onSubmit = handleSubmit(async (values) => {
    // Ошибку покажет error из хука мутации; редирект делает GuestOnly.
    await login({ ...values, email: values.email.trim() })
      .unwrap()
      .catch(() => undefined);
  });

  return (
    <form className="stack" onSubmit={onSubmit} aria-label="Вход" noValidate>
      <h1>Вход</h1>
      {error && <Alert>{errorMessage(error)}</Alert>}
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email', { required: 'Введите email', validate: isEmail })}
      />
      <TextField
        label="Пароль"
        type="password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register('password', { required: 'Введите пароль' })}
      />
      <Button type="submit" variant="primary" disabled={isLoading}>
        {isLoading ? 'Входим…' : 'Войти'}
      </Button>
      <p className="muted">
        Нет аккаунта? <Link to="/register">Зарегистрируйтесь</Link>
      </p>
    </form>
  );
}
