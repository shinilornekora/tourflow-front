import { describe, expect, it } from 'vitest';
import { http, HttpResponse } from 'msw';
import { makeStore } from '@/app/store';
import { selectAccessToken } from '@/shared/api';
import { db } from '@/test/gateway';
import { server } from '@/test/setup';
import { SESSION_HINT } from '../lib/hint';
import { selectRole, selectStatus } from '../model/selectors';
import { restoreSession } from './sessionApi';

describe('восстановление сессии', () => {
  it('гость без отметки о сессии сразу становится anonymous без запроса refresh', async () => {
    let refreshes = 0;
    server.use(
      http.post('*/api/auth/refresh', () => {
        refreshes++;
        return new HttpResponse(null, { status: 401 });
      }),
    );
    const store = makeStore();
    await store.dispatch(restoreSession());
    expect(selectStatus(store.getState())).toBe('anonymous');
    expect(refreshes).toBe(0);
  });

  it('восстанавливает сессию по refresh-cookie', async () => {
    db.refreshUser = 'u-man';
    localStorage.setItem(SESSION_HINT, '1');
    const store = makeStore();
    expect(selectStatus(store.getState())).toBe('unknown');
    await store.dispatch(restoreSession());
    expect(selectStatus(store.getState())).toBe('authenticated');
    expect(selectRole(store.getState())).toBe('hotel_manager');
    expect(selectAccessToken(store.getState())).toBe('token-u-man');
  });

  it('просроченная cookie → anonymous, и отметка снимается', async () => {
    localStorage.setItem(SESSION_HINT, '1');
    const store = makeStore();
    await store.dispatch(restoreSession());
    expect(selectStatus(store.getState())).toBe('anonymous');
    expect(localStorage.getItem(SESSION_HINT)).toBeNull();
  });
});
