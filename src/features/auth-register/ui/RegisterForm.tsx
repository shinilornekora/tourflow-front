import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { errorMessage } from '@/shared/api';
import { applyServerErrors } from '@/shared/lib/form';
import { isEmail, isPhone, MIN_PASSWORD, notBlank } from '@/shared/lib/validation';
import { Alert, Button, TextField } from '@/shared/ui';
import { useRegisterMutation, type RegisterInput } from '../api/registerApi';

const FIELDS = ['full_name', 'email', 'phone', 'password'] as const;

export function RegisterForm() {
  const [registerUser, { isLoading, error }] = useRegisterMutation();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterInput>({ defaultValues: { full_name: '', email: '', phone: '', password: '' } });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await registerUser({
        ...values,
        full_name: values.full_name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
      }).unwrap();
    } catch (e) {
      applyServerErrors(e, setError, FIELDS);
    }
  });

  return (
    <form className="stack" onSubmit={onSubmit} aria-label="Регистрация" noValidate>
      <h1>Регистрация</h1>
      {error && <Alert>{errorMessage(error)}</Alert>}
      <TextField
        label="Имя и фамилия"
        autoComplete="name"
        error={errors.full_name?.message}
        {...register('full_name', {
          required: 'Введите имя',
          validate: notBlank,
          maxLength: { value: 100, message: 'Не длиннее 100 символов' },
        })}
      />
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email', { required: 'Введите email', validate: isEmail })}
      />
      <TextField
        label="Телефон"
        type="tel"
        autoComplete="tel"
        error={errors.phone?.message}
        {...register('phone', { validate: isPhone })}
      />
      <TextField
        label="Пароль"
        type="password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register('password', {
          required: 'Придумайте пароль',
          minLength: { value: MIN_PASSWORD, message: `Минимум ${MIN_PASSWORD} символов` },
        })}
      />
      <Button type="submit" variant="primary" disabled={isLoading}>
        Создать аккаунт
      </Button>
      <p className="muted">
        Уже есть аккаунт? <Link to="/login">Войдите</Link>
      </p>
    </form>
  );
}
