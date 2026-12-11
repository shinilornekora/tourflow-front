import { baseApi, type Hotel, type HotelInput } from '@/shared/api';
import { hotelUpdated } from '@/entities/hotel';

export const hotelEditApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** id = null — создание (только админ), иначе — изменение. */
    saveHotel: build.mutation<Hotel, { id: string | null; body: HotelInput }>({
      query: ({ id, body }) =>
        id ? { url: `/hotels/${id}`, method: 'PUT', body } : { url: '/hotels', method: 'POST', body },
      invalidatesTags: ['HotelList', 'City'],
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled.catch(() => ({ data: null }));
        if (data) dispatch(hotelUpdated(data));
      },
    }),
  }),
});

export const { useSaveHotelMutation } = hotelEditApi;
