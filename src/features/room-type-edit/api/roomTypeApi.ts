import { baseApi, type RoomType, type RoomTypeInput } from '@/shared/api';
import { roomTypeUpdated } from '@/entities/hotel';

export const roomTypeApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** id = null — новый тип номера в отеле hotelId. */
    saveRoomType: build.mutation<RoomType, { hotelId: string; id: string | null; body: RoomTypeInput }>({
      query: ({ hotelId, id, body }) =>
        id
          ? { url: `/room-types/${id}`, method: 'PUT', body }
          : { url: `/hotels/${hotelId}/room-types`, method: 'POST', body },
      invalidatesTags: ['Availability', 'HotelList'],
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled.catch(() => ({ data: null }));
        if (data) dispatch(roomTypeUpdated(data));
      },
    }),
  }),
});

export const { useSaveRoomTypeMutation } = roomTypeApi;
