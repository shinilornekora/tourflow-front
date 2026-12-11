import { baseApi, type Role, type User } from '@/shared/api';
import { userChanged } from '@/entities/user';

export const roleApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    changeRole: build.mutation<User, { id: string; role: Role }>({
      query: ({ id, role }) => ({ url: `/users/${id}/role`, method: 'PATCH', body: { role } }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled.catch(() => ({ data: null }));
        if (data) dispatch(userChanged(data));
      },
    }),
  }),
});

export const { useChangeRoleMutation } = roleApi;
