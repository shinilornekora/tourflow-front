import { baseApi, sessionReceived, type Session } from '@/shared/api';

export interface RegisterInput {
  full_name: string;
  email: string;
  phone: string;
  password: string;
}

export const registerApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    register: build.mutation<Session, RegisterInput>({
      query: (body) => ({ url: '/auth/register', method: 'POST', body }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled.catch(() => ({ data: null }));
        if (data) dispatch(sessionReceived(data));
      },
    }),
  }),
});

export const { useRegisterMutation } = registerApi;
