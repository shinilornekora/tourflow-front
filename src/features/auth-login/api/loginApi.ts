import { baseApi, sessionReceived, type Session } from '@/shared/api';

export interface LoginInput {
  email: string;
  password: string;
}

export const loginApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<Session, LoginInput>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled.catch(() => ({ data: null }));
        if (data) dispatch(sessionReceived(data));
      },
    }),
  }),
});

export const { useLoginMutation } = loginApi;
