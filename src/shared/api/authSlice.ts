// Access-токен живёт только в памяти (в Redux-сторе), а не в localStorage:
// XSS не унесёт его «на потом». Refresh-токен — в HttpOnly-cookie, JS его не видит.
import { createSlice } from '@reduxjs/toolkit';
import { sessionLost, sessionReceived } from './sessionEvents';

export interface AuthState {
  accessToken: string | null;
}

const initialState: AuthState = { accessToken: null };

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(sessionReceived, (state, { payload }) => {
        state.accessToken = payload.access_token;
      })
      .addCase(sessionLost, (state) => {
        state.accessToken = null;
      });
  },
});

export const selectAccessToken = (state: { auth: AuthState }): string | null => state.auth.accessToken;
