import { baseApi, type RoomStatus, type RoomType } from '@/shared/api';
import { roomTypeUpdated } from '@/entities/hotel';

/** Архивный тип номера не продаётся, существующие брони сохраняются. */
export const roomStatusApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    setRoomStatus: build.mutation<RoomType, { id: string; status: RoomStatus; version: number }>({
      query: ({ id, status, version }) => ({
        url: `/room-types/${id}/status`,
        method: 'PATCH',
        body: { status, version },
      }),
      invalidatesTags: ['Availability', 'HotelList'],
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled.catch(() => ({ data: null }));
        if (data) dispatch(roomTypeUpdated(data));
      },
    }),
  }),
});

export const { useSetRoomStatusMutation } = roomStatusApi;
