import { baseApi, type Hotel } from '@/shared/api';
import { hotelUpdated } from '@/entities/hotel';

interface Args {
  hotelId: string;
  userId: string;
}

async function patchHotel(
  dispatch: (a: ReturnType<typeof hotelUpdated>) => unknown,
  queryFulfilled: Promise<{ data: Hotel }>,
) {
  const { data } = await queryFulfilled.catch(() => ({ data: null }));
  if (data) dispatch(hotelUpdated(data));
}

/** Назначение и снятие менеджеров отеля (только админ). */
export const managersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    assignManager: build.mutation<Hotel, Args>({
      query: ({ hotelId, userId }) => ({
        url: `/hotels/${hotelId}/managers`,
        method: 'POST',
        body: { user_id: userId },
      }),
      invalidatesTags: ['HotelList'],
      onQueryStarted: (_arg, { dispatch, queryFulfilled }) => patchHotel(dispatch, queryFulfilled),
    }),
    removeManager: build.mutation<Hotel, Args>({
      query: ({ hotelId, userId }) => ({ url: `/hotels/${hotelId}/managers/${userId}`, method: 'DELETE' }),
      invalidatesTags: ['HotelList'],
      onQueryStarted: (_arg, { dispatch, queryFulfilled }) => patchHotel(dispatch, queryFulfilled),
    }),
  }),
});

export const { useAssignManagerMutation, useRemoveManagerMutation } = managersApi;
