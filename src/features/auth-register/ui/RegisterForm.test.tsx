import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '@/test/setup';
import { renderWithStore } from '@/test/render';
import { RegisterForm } from './RegisterForm';

describe('фича: регистрация (react-hook-form)', () => {
  it('не отправляет форму с почтой без @, коротким паролем и пустым именем', async () => {
    let sent = 0;
    server.use(
      http.post('*/api/auth/register', () => {
        sent++;
        return new HttpResponse(null, { status: 500 });
      }),
    );
    const user = userEvent.setup();
    renderWithStore(<RegisterForm />);
    await user.type(screen.getByLabelText('Имя и фамилия'), '   ');
    await user.type(screen.getByLabelText('Email'), 'anna.example.com');
    await user.type(screen.getByLabelText('Телефон'), 'позвоните мне');
    await user.type(screen.getByLabelText('Пароль'), '123');
    await user.click(screen.getByRole('button', { name: 'Создать аккаунт' }));

    expect(await screen.findByText(/корректный email/)).toBeInTheDocument();
    expect(screen.getByText('Минимум 8 символов')).toBeInTheDocument();
    expect(screen.getByText('Поле не может состоять из пробелов')).toBeInTheDocument();
    expect(screen.getByText(/Телефон в формате/)).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
    expect(sent).toBe(0);
  });
});
