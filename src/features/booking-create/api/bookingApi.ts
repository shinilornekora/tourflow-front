import { baseApi, type Reservation } from '@/shared/api';
import { reservationCommitted } from '@/entities/reservation';

export interface BookInput {
  /** Ключ идемпотентности: повтор запроса с тем же ключом вернёт ту же бронь. */
  key: string;
  /** Отель — ключ шардирования booking: по нему сервер выбирает базу. */
  hotel_id: string;
  room_type_id: string;
  check_in: string;
  check_out: string;
  guests: number;
}

export const bookingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    book: build.mutation<Reservation, BookInput>({
      query: ({ key, ...body }) => ({
        url: '/reservations',
        method: 'POST',
        body,
        headers: { 'Idempotency-Key': key },
      }),
      invalidatesTags: ['Availability', 'Reservation', 'Summary', 'Notification'],
      // Модель чтения узнает о брони позже — запоминаем ответ команды.
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled.catch(() => ({ data: null }));
        if (data) dispatch(reservationCommitted(data));
      },
    }),
  }),
});

export const { useBookMutation } = bookingApi;
