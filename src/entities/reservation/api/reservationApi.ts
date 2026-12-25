// Чтение броней и сводок — их отдаёт booking-query (модель чтения).
import { baseApi, cleanParams, fetchAllPages } from '@/shared/api';
import type { CustomerSummary, HotelSummary, Paged, Reservation, ReservationStatus } from '@/shared/api';
import { reservationCommitted } from '../model/committedSlice';

export interface ReservationFilter {
  hotel_id: string;
  status: ReservationStatus | '';
}

export const reservationApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    myReservations: build.query<Paged<Reservation>, void>({
      queryFn: (_arg, _api, _extra, baseQuery) =>
        fetchAllPages<Reservation>(baseQuery, '/reservations/my', {}),
      providesTags: ['Reservation'],
    }),
    hotelReservations: build.query<Paged<Reservation>, ReservationFilter>({
      queryFn: (filter, _api, _extra, baseQuery) =>
        fetchAllPages<Reservation>(baseQuery, '/reservations', filter),
      providesTags: ['Reservation'],
    }),
    mySummary: build.query<CustomerSummary, void>({
      query: () => '/reservations/my/summary',
      providesTags: ['Summary'],
    }),
    /** hotel_id '' — по всем отелям менеджера. */
    hotelSummary: build.query<HotelSummary, string>({
      query: (hotelId) => ({ url: '/reservations/summary', params: cleanParams({ hotel_id: hotelId }) }),
      providesTags: ['Summary'],
    }),
    /**
     * Отмена брони — общая команда для клиента (до дня заезда) и персонала
     * (до дня выезда, с причиной). Правила проверяет сервер, UI их повторяет.
     */
    cancelReservation: build.mutation<Reservation, { id: string; hotel_id: string; reason: string }>({
      query: ({ id, ...body }) => ({ url: `/reservations/${id}/cancel`, method: 'POST', body }),
      invalidatesTags: ['Reservation', 'Summary', 'Availability', 'Audit', 'Notification'],
      // Модель чтения узнает об отмене позже — запоминаем ответ команды.
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled.catch(() => ({ data: null }));
        if (data) dispatch(reservationCommitted(data));
      },
    }),
  }),
});

export const {
  useMyReservationsQuery,
  useHotelReservationsQuery,
  useMySummaryQuery,
  useHotelSummaryQuery,
  useCancelReservationMutation,
} = reservationApi;
