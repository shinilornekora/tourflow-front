// Базовый запрос RTK Query к gateway (/api).
//
// 1. fetchBaseQuery подставляет Bearer-токен из стора и шлёт refresh-cookie.
// 2. Если сервер ответил 401, один раз вызываем /auth/refresh и повторяем запрос.
//    Параллельные запросы ждут ОДИН общий refresh: повторное предъявление уже
//    отозванного refresh-токена сервер принял бы за кражу и снёс бы сессию.
// 3. Любая ошибка приводится к ApiError — компоненты работают с одним форматом.
import {
  fetchBaseQuery,
  type BaseQueryApi,
  type BaseQueryFn,
  type FetchArgs,
} from '@reduxjs/toolkit/query/react';
import { API_PREFIX } from '@/shared/config/env';
import { selectAccessToken, type AuthState } from './authSlice';
import { toApiError, type ApiError } from './errors';
import { sessionLost, sessionReceived } from './sessionEvents';
import type { Session } from './types';

/** Полный адрес нужен и браузеру, и fetch в Node (тесты): относительный URL там не работает. */
function apiBaseUrl(): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost';
  return origin + API_PREFIX;
}

function tokenFrom(state: unknown): string | null {
  // Стор приложения всегда содержит слайс auth (см. app/store).
  return selectAccessToken(state as { auth: AuthState });
}

const rawBaseQuery = fetchBaseQuery({
  baseUrl: apiBaseUrl(),
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    const token = tokenFrom(getState());
    if (token) headers.set('Authorization', `Bearer ${token}`);
    headers.set('Accept', 'application/json');
    return headers;
  },
});

function isSession(v: unknown): v is Session {
  return typeof v === 'object' && v !== null && 'access_token' in v && 'user' in v;
}

let refreshing: Promise<Session | null> | null = null;

/** Один refresh на всё приложение в каждый момент времени. */
export function refreshSession(api: BaseQueryApi): Promise<Session | null> {
  if (!refreshing) {
    refreshing = Promise.resolve(rawBaseQuery({ url: '/auth/refresh', method: 'POST' }, api, {}))
      .then((res) => {
        const session = isSession(res.data) ? res.data : null;
        api.dispatch(session ? sessionReceived(session) : sessionLost());
        return session;
      })
      .finally(() => {
        refreshing = null;
      });
  }
  return refreshing;
}

function urlOf(args: string | FetchArgs): string {
  return typeof args === 'string' ? args : args.url;
}

export const baseQuery: BaseQueryFn<string | FetchArgs, unknown, ApiError> = async (args, api, extra) => {
  const hadToken = tokenFrom(api.getState()) !== null;
  let res = await rawBaseQuery(args, api, extra);
  if (res.error?.status === 401 && hadToken && !urlOf(args).startsWith('/auth/')) {
    const session = await refreshSession(api);
    if (session) res = await rawBaseQuery(args, api, extra);
  }
  if (res.error) return { error: toApiError(res.error), meta: res.meta };
  return { data: res.data, meta: res.meta };
};

/** Для тестов: сбросить общий refresh между кейсами. */
export function resetRefreshState(): void {
  refreshing = null;
}
