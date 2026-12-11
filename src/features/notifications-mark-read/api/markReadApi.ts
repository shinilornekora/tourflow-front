import { baseApi } from '@/shared/api';

export const markReadApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    markRead: build.mutation<void, string>({
      query: (id) => ({ url: `/notifications/${id}/read`, method: 'POST' }),
      invalidatesTags: ['Notification'],
    }),
    markAllRead: build.mutation<{ marked: number }, void>({
      query: () => ({ url: '/notifications/read-all', method: 'POST' }),
      invalidatesTags: ['Notification'],
    }),
  }),
});

export const { useMarkReadMutation, useMarkAllReadMutation } = markReadApi;
