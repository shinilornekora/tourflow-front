import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routes } from '@/app/router';
import { makeStore } from '@/app/store';
import { StoreProvider } from '@/app/providers/StoreProvider';
import { BASE_URL } from '@/shared/config/env';
import { SidebarSlot } from '@/shared/ui';
import '@/app/styles/index.css';

async function boot() {
  let banner: ReactNode = null;
  // Демо (GitHub Pages, npm run dev:mock): фронт работает без бэкенда, на MSW.
  // Условие записано прямо через process.env, чтобы webpack (DefinePlugin + terser)
  // вырезал демо-код (MSW, фейковый gateway) из обычной сборки.
  if (process.env.MOCK === '1') {
    const [{ startDemo }, { DemoBanner }] = await Promise.all([
      import('@/demo/demo'),
      import('@/demo/DemoBanner'),
    ]);
    await startDemo();
    banner = <DemoBanner />;
  }
  const container = document.getElementById('root');
  if (!container) throw new Error('В index.html нет элемента #root');
  // На github.io приложение живёт в подпапке /tourflow-front/.
  const router = createBrowserRouter(routes, { basename: BASE_URL.replace(/\/$/, '') || '/' });
  createRoot(container).render(
    <StrictMode>
      <StoreProvider store={makeStore()}>
        <SidebarSlot.Provider value={banner}>
          <RouterProvider router={router} />
        </SidebarSlot.Provider>
      </StoreProvider>
    </StrictMode>,
  );
}

void boot();
