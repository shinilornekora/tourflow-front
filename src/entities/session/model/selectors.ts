import type { Role } from '@/shared/api';
import type { SessionState } from './slice';

type State = { session: SessionState };

export const selectStatus = (s: State) => s.session.status;
export const selectUser = (s: State) => s.session.user;
export const selectRole = (s: State): Role | null => s.session.user?.role ?? null;
export const selectIsAuthenticated = (s: State) => s.session.status === 'authenticated';
