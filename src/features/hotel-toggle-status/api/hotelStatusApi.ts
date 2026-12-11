import { baseApi, type Hotel, type HotelStatus } from '@/shared/api';
import { hotelUpdated } from '@/entities/hotel';

export const hotelStatusApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Включение и отключение отеля (только админ). Отключение отменяет будущие брони. */
    setHotelStatus: build.mutation<Hotel, { id: string; status: HotelStatus; version: number }>({
      query: ({ id, status, version }) => ({
        url: `/hotels/${id}/status`,
        method: 'PATCH',
        body: { status, version },
      }),
      invalidatesTags: ['HotelList', 'Reservation', 'Summary', 'Notification'],
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled.catch(() => ({ data: null }));
        if (data) dispatch(hotelUpdated(data));
      },
    }),
  }),
});

export const { useSetHotelStatusMutation } = hotelStatusApi;
