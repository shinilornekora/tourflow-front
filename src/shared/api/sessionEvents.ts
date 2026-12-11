// События жизненного цикла сессии. Объявлены в shared, потому что их
// порождает слой API (тихий refresh токена по 401), а слушают слайсы
// shared/api/authSlice (токен) и entities/session (статус и профиль).
import { createAction } from '@reduxjs/toolkit';
import type { Session } from './types';

/** Вход, регистрация или успешный refresh: пришёл новый access-токен. */
export const sessionReceived = createAction<Session>('session/received');

/** Выход или refresh-cookie больше не действует. */
export const sessionLost = createAction('session/lost');
