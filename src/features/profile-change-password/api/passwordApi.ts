import { baseApi } from '@/shared/api';

export interface PasswordInput {
  current_password: string;
  new_password: string;
}

export const passwordApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    changePassword: build.mutation<void, PasswordInput>({
      query: (body) => ({ url: '/users/me/password', method: 'POST', body }),
    }),
  }),
});

export const { useChangePasswordMutation } = passwordApi;
