// Пользователи (раздел админа) и менеджеры отелей для назначения.
import { baseApi, cleanParams } from '@/shared/api';
import type { Paged, Role, User } from '@/shared/api';

export interface UsersFilter {
  q: string;
  role: Role | '';
}

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    users: build.query<User[], UsersFilter>({
      query: (f) => ({ url: '/users', params: cleanParams({ ...f, page: 1, page_size: 100 }) }),
      transformResponse: (res: Paged<User>) => res.items,
      providesTags: ['User'],
    }),
  }),
});

export const { useUsersQuery } = userApi;
