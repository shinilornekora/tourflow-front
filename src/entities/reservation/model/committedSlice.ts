// Брони, которые мы сами только что создали или изменили командой (см. lib/merge).
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { sessionLost, type Reservation } from '@/shared/api';
import { newer } from '../lib/merge';

export interface CommittedState {
  byId: Record<string, Reservation>;
}

const initialState: CommittedState = { byId: {} };

export const committedSlice = createSlice({
  name: 'reservations',
  initialState,
  reducers: {
    reservationCommitted: (state, { payload }: PayloadAction<Reservation>) => {
      state.byId[payload.id] = newer(state.byId[payload.id], payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(sessionLost, () => initialState);
  },
});

export const { reservationCommitted } = committedSlice.actions;

export const selectCommitted = (s: { reservations: CommittedState }) => s.reservations.byId;
