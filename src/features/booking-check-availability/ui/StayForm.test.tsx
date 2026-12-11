import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { isoDay } from '@/shared/lib/format';
import { StayForm } from './StayForm';

async function fill(checkIn: string, checkOut: string, guests = '2') {
  const user = userEvent.setup();
  await user.clear(screen.getByLabelText('Заезд'));
  await user.type(screen.getByLabelText('Заезд'), checkIn);
  await user.clear(screen.getByLabelText('Выезд'));
  await user.type(screen.getByLabelText('Выезд'), checkOut);
  await user.clear(screen.getByLabelText('Гостей'));
  await user.type(screen.getByLabelText('Гостей'), guests);
  await user.click(screen.getByRole('button', { name: 'Показать номера' }));
}

describe('фича: даты поездки (react-hook-form)', () => {
  it('нельзя выбрать вчерашнюю дату заезда', async () => {
    const onSearch = vi.fn();
    render(<StayForm onSearch={onSearch} />);
    await fill(isoDay(-1), isoDay(2));
    expect(await screen.findByText(/Дата уже прошла/)).toBeInTheDocument();
    expect(screen.getByLabelText('Заезд')).toHaveAttribute('aria-invalid', 'true');
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('выезд должен быть позже заезда, гостей — от 1 до 10', async () => {
    const onSearch = vi.fn();
    render(<StayForm onSearch={onSearch} />);
    await fill('2099-01-10', '2099-01-10', '0');
    expect(await screen.findByText('Выезд должен быть позже заезда')).toBeInTheDocument();
    expect(screen.getByText('Допустимо от 1 до 10')).toBeInTheDocument();
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('корректные даты уходят в поиск', async () => {
    const onSearch = vi.fn();
    render(<StayForm onSearch={onSearch} />);
    await fill('2099-01-10', '2099-01-12', '3');
    expect(onSearch).toHaveBeenCalledWith(
      { check_in: '2099-01-10', check_out: '2099-01-12', guests: 3 },
      expect.anything(),
    );
  });
});
