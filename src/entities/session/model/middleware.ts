import type { Middleware } from '@reduxjs/toolkit';
import { sessionLost, sessionReceived } from '@/shared/api';
import { setSessionHint } from '../lib/hint';

/** Побочный эффект сессии: ставим или снимаем отметку в localStorage. */
export const sessionHintMiddleware: Middleware = () => (next) => (action) => {
  const result = next(action);
  if (sessionReceived.match(action)) setSessionHint(true);
  else if (sessionLost.match(action)) setSessionHint(false);
  return result;
};
