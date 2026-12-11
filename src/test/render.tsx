import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { createMemoryRouter, MemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '@/app/router';
import { makeStore, type AppStore } from '@/app/store';
import { StoreProvider } from '@/app/providers/StoreProvider';
import { SESSION_HINT } from '@/entities/session';
import { db } from './gateway';
import { users } from './fixtures';

/** «Браузер с живой сессией»: refresh-cookie есть, SPA восстановит её сама. */
export function loginAs(who: keyof typeof users): void {
  db.refreshUser = users[who].id;
  localStorage.setItem(SESSION_HINT, '1');
}

/**
 * Рендерит всё приложение со своим Redux-стором: у каждого теста своё
 * состояние и свой кэш RTK Query, как у отдельной вкладки браузера.
 */
export function renderApp(path = '/', opts: { as?: keyof typeof users } = {}) {
  if (opts.as) loginAs(opts.as);
  const store = makeStore();
  const utils = render(
    <StoreProvider store={store}>
      <RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />
    </StoreProvider>,
  );
  return { store, ...utils };
}

/** Рендерит отдельный компонент со стором и роутером (для компонентных тестов фич). */
export function renderWithStore(ui: ReactElement, store: AppStore = makeStore()) {
  const utils = render(
    <StoreProvider store={store}>
      <MemoryRouter>{ui}</MemoryRouter>
    </StoreProvider>,
  );
  return { store, ...utils };
}
