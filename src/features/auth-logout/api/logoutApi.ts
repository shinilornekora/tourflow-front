import { baseApi, sessionLost } from '@/shared/api';

export const logoutApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    logout: build.mutation<void, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
      // Локально выходим в любом случае, даже если сервер недоступен,
      // и сбрасываем кэш RTK Query: данные прошлого пользователя не должны остаться.
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        await queryFulfilled.catch(() => undefined);
        dispatch(sessionLost());
        dispatch(baseApi.util.resetApiState());
      },
    }),
  }),
});

export const { useLogoutMutation } = logoutApi;
