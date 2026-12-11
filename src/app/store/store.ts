// Redux-стор приложения: кэш RTK Query + слайсы сессии и броней.
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { authSlice, baseApi } from '@/shared/api';
import { sessionHintMiddleware, sessionSlice } from '@/entities/session';
import { committedSlice } from '@/entities/reservation';

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  [authSlice.name]: authSlice.reducer,
  [sessionSlice.name]: sessionSlice.reducer,
  [committedSlice.name]: committedSlice.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;

/** Фабрика, а не синглтон: у каждого теста свой стор, как у отдельной вкладки браузера. */
export function makeStore(preloadedState?: Partial<RootState>) {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefault) => getDefault().concat(baseApi.middleware, sessionHintMiddleware),
  });
  // refetchOnFocus / refetchOnReconnect и пауза опроса, пока вкладка не в фокусе.
  setupListeners(store.dispatch);
  return store;
}

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
