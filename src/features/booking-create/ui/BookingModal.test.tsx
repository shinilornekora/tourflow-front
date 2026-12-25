import { describe, expect, it, vi } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '@/test/setup';
import { renderWithStore } from '@/test/render';
import { reservation } from '@/test/fixtures';
import { selectCommitted } from '@/entities/reservation';
import type { Selection } from '../model/selection';
import { BookingModal } from './BookingModal';

const selection: Selection = {
  offer: {
    room_type_id: 'rt-std',
    name: 'Стандарт',
    capacity: 2,
    total_rooms: 5,
    free: 5,
    price_per_night: { amount: 100, currency: 'RUB' },
    total_price: { amount: 200, currency: 'RUB' },
  },
  hotelId: 'h-sea',
  hotelName: 'Морской бриз',
  check_in: '2099-03-01',
  check_out: '2099-03-03',
  guests: 2,
};

describe('фича: бронирование', () => {
  it('повтор после сбоя идёт с тем же ключом идемпотентности, ответ попадает в стор', async () => {
    const keys: (string | null)[] = [];
    let fail = true;
    server.use(
      http.post('*/api/reservations', ({ request }) => {
        keys.push(request.headers.get('Idempotency-Key'));
        if (fail) {
          fail = false;
          return HttpResponse.json(
            { error: { code: 'unavailable', message: 'Сервис недоступен' } },
            { status: 503 },
          );
        }
        return HttpResponse.json(reservation({ id: 'r-new' }), { status: 201 });
      }),
    );
    const user = userEvent.setup();
    const { store } = renderWithStore(<BookingModal selection={selection} onClose={vi.fn()} />);
    const dialog = screen.getByRole('dialog', { name: 'Подтверждение брони' });
    await user.click(within(dialog).getByRole('button', { name: 'Подтвердить' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Сервис недоступен');
    await user.click(within(dialog).getByRole('button', { name: 'Подтвердить' }));
    expect(await screen.findByRole('dialog', { name: 'Номер забронирован' })).toBeInTheDocument();
    expect(keys).toHaveLength(2);
    expect(keys[0]).toBeTruthy();
    expect(keys[1]).toBe(keys[0]);
    expect(selectCommitted(store.getState())['r-new']).toBeDefined();
  });
});
