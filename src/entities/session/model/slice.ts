// Сессия пользователя: статус и профиль. Сам access-токен лежит в shared/api
// (authSlice), здесь — то, что нужно интерфейсу и защите маршрутов.
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { sessionLost, sessionReceived, type User } from '@/shared/api';

export type AuthStatus = 'unknown' | 'authenticated' | 'anonymous';

export interface SessionState {
  status: AuthStatus;
  user: User | null;
}

const initialState: SessionState = { status: 'unknown', user: null };

export const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    /** Профиль изменился (PATCH /users/me). */
    userUpdated: (state, { payload }: PayloadAction<User>) => {
      state.user = payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sessionReceived, (state, { payload }) => {
        state.status = 'authenticated';
        state.user = payload.user;
      })
      .addCase(sessionLost, (state) => {
        state.status = 'anonymous';
        state.user = null;
      });
  },
});

export const { userUpdated } = sessionSlice.actions;
