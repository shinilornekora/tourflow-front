// Уведомления: лента и счётчик непрочитанных (бейдж опрашивается раз в 30 с).
import { baseApi } from '@/shared/api';
import type { Notification, Paged } from '@/shared/api';

export const UNREAD_POLL_MS = 30_000;

export const notificationApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    notifications: build.query<Paged<Notification>, void>({
      query: () => ({ url: '/notifications', params: { page: 1 } }),
      providesTags: ['Notification'],
    }),
    unreadCount: build.query<number, void>({
      query: () => '/notifications/unread-count',
      transformResponse: (res: { unread: number }) => res.unread,
      providesTags: ['Notification'],
    }),
  }),
});

export const { useNotificationsQuery, useUnreadCountQuery } = notificationApi;
