// Сменили роль — обновляем пользователя во всех закэшированных списках сразу,
// не дожидаясь повторного запроса.
import type { ThunkAction, UnknownAction } from '@reduxjs/toolkit';
import type { User } from '@/shared/api';
import { userApi } from '../api/userApi';

type UsersState = Parameters<typeof userApi.util.selectCachedArgsForQuery>[0];

export const userChanged =
  (user: User): ThunkAction<void, UsersState, unknown, UnknownAction> =>
  (dispatch, getState) => {
    for (const args of userApi.util.selectCachedArgsForQuery(getState(), 'users')) {
      dispatch(
        userApi.util.updateQueryData('users', args, (draft) => {
          const i = draft.findIndex((u) => u.id === user.id);
          if (i !== -1) draft[i] = user;
        }),
      );
    }
  };
