import { describe, expect, it } from 'vitest';
import { http, HttpResponse } from 'msw';
import { server } from '@/test/setup';
import { makeStore } from '@/app/store';
import { baseApi } from './baseApi';
import { selectAccessToken } from './authSlice';
import { cleanParams } from './params';
import { sessionReceived } from './sessionEvents';
import { users } from '@/test/fixtures';

// Тестовый эндпоинт поверх того же baseQuery, что и у всего приложения.
const probeApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    probe: build.query<unknown, string>({ query: (url) => url }),
    send: build.mutation<unknown, string>({ query: (url) => ({ url, method: 'POST' }) }),
  }),
});

function storeWithToken(token: string) {
  const store = makeStore();
  store.dispatch(sessionReceived({ access_token: token, expires_at: '', user: users.customer }));
  return store;
}

describe('baseQuery (RTK Query → gateway)', () => {
  it('подставляет Bearer-токен из стора', async () => {
    let auth: string | null = null;
    server.use(
      http.get('*/api/echo', ({ request }) => {
        auth = request.headers.get('Authorization');
        return HttpResponse.json({ ok: true });
      }),
    );
    const store = storeWithToken('abc');
    const res = await store.dispatch(probeApi.endpoints.probe.initiate('/echo'));
    expect(res.data).toEqual({ ok: true });
    expect(auth).toBe('Bearer abc');
  });

  it('при 401 делает ОДИН refresh на все параллельные запросы и повторяет их', async () => {
    let refreshes = 0;
    server.use(
      http.post('*/api/auth/refresh', async () => {
        refreshes++;
        await new Promise((r) => setTimeout(r, 20));
        return HttpResponse.json({ access_token: 'fresh', expires_at: '', user: users.customer });
      }),
      http.get('*/api/protected', ({ request }) =>
        request.headers.get('Authorization') === 'Bearer fresh'
          ? HttpResponse.json({ ok: 1 })
          : HttpResponse.json({ error: { code: 'unauthorized', message: 'no' } }, { status: 401 }),
      ),
    );
    const store = storeWithToken('stale');
    const results = await Promise.all(
      [1, 2, 3].map((i) => store.dispatch(probeApi.endpoints.probe.initiate(`/protected?i=${i}`))),
    );
    expect(results.map((r) => r.data)).toEqual([{ ok: 1 }, { ok: 1 }, { ok: 1 }]);
    expect(refreshes).toBe(1);
    expect(selectAccessToken(store.getState())).toBe('fresh');
  });

  it('если refresh не удался — отдаёт 401 и завершает сессию', async () => {
    server.use(
      http.post('*/api/auth/refresh', () => new HttpResponse(null, { status: 401 })),
      http.get('*/api/protected', () =>
        HttpResponse.json({ error: { code: 'unauthorized', message: 'Требуется вход' } }, { status: 401 }),
      ),
    );
    const store = storeWithToken('stale');
    const res = await store.dispatch(probeApi.endpoints.probe.initiate('/protected'));
    expect(res.error).toMatchObject({ status: 401, message: 'Требуется вход' });
    expect(selectAccessToken(store.getState())).toBeNull();
    expect(store.getState().session.status).toBe('anonymous');
  });

  it('без токена не пытается обновлять сессию', async () => {
    let refreshes = 0;
    server.use(
      http.post('*/api/auth/refresh', () => {
        refreshes++;
        return new HttpResponse(null, { status: 401 });
      }),
      http.get('*/api/protected', () => new HttpResponse(null, { status: 401 })),
    );
    const res = await makeStore().dispatch(probeApi.endpoints.probe.initiate('/protected'));
    expect(res.error).toMatchObject({ status: 401, code: 'unknown' });
    expect(refreshes).toBe(0);
  });

  it('сетевую ошибку отдаёт как ApiError(network), 204 — без тела', async () => {
    server.use(
      http.get('*/api/down', () => HttpResponse.error()),
      http.post('*/api/empty', () => new HttpResponse(null, { status: 204 })),
    );
    const store = makeStore();
    const down = await store.dispatch(probeApi.endpoints.probe.initiate('/down'));
    expect(down.error).toMatchObject({ code: 'network', message: 'Нет связи с сервером' });
    const empty = await store.dispatch(probeApi.endpoints.send.initiate('/empty'));
    expect(empty).toEqual({ data: null });
  });

  it('cleanParams убирает пустые значения из query', () => {
    expect(cleanParams({ a: 1, b: '', c: undefined, d: false, e: 'x', f: null })).toEqual({ a: 1, e: 'x' });
  });
});
