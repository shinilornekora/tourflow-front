import { baseApi, type User } from '@/shared/api';
import { userUpdated } from '@/entities/session';

export interface ProfileInput {
  full_name: string;
  phone: string;
  version: number;
}

export const profileApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    updateMe: build.mutation<User, ProfileInput>({
      query: (body) => ({ url: '/users/me', method: 'PATCH', body }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled.catch(() => ({ data: null }));
        if (data) dispatch(userUpdated(data));
      },
    }),
  }),
});

export const { useUpdateMeMutation } = profileApi;
