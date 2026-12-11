// Восстановление сессии после перезагрузки: POST /auth/refresh по HttpOnly-cookie.
// refreshSession сам сообщает стору sessionReceived / sessionLost.
import { baseApi, refreshSession, sessionLost, type Session } from '@/shared/api';
import type { AppThunkDispatch } from '@/shared/lib/store';
import { hasSessionHint } from '../lib/hint';

export const sessionApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    restore: build.mutation<Session | null, void>({
      queryFn: async (_arg, api) => ({ data: await refreshSession(api) }),
    }),
  }),
});

/** Вызывается один раз при старте приложения. */
export function restoreSession() {
  return async (dispatch: AppThunkDispatch): Promise<void> => {
    if (!hasSessionHint()) {
      dispatch(sessionLost());
      return;
    }
    await dispatch(sessionApi.endpoints.restore.initiate()).unwrap();
  };
}
