// Маршруты приложения: объект-конфиг для createBrowserRouter (data router).
// В тестах тот же массив отдаётся в createMemoryRouter.
import type { RouteObject } from 'react-router-dom';
import { ErrorPage, ForbiddenPage, NotFoundPage } from '@/pages/not-found';
import { GuestOnly, RequireAuth, RequireRole } from './guards';
import * as Page from './lazyPages';
import { RoutePath } from './paths';
import { Root } from './Root';

export const routes: RouteObject[] = [
  {
    path: RoutePath.hotels,
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      // Публичные страницы: каталог и карточка отеля.
      { index: true, element: <Page.HotelsPage /> },
      { path: RoutePath.hotel, element: <Page.HotelPage /> },
      {
        path: RoutePath.login,
        element: (
          <GuestOnly>
            <Page.LoginPage />
          </GuestOnly>
        ),
      },
      {
        path: RoutePath.register,
        element: (
          <GuestOnly>
            <Page.RegisterPage />
          </GuestOnly>
        ),
      },
      { path: RoutePath.forbidden, element: <ForbiddenPage /> },
      {
        element: <RequireAuth />,
        children: [
          // Личный кабинет есть у всех ролей.
          { path: RoutePath.profile, element: <Page.ProfilePage /> },
          { path: RoutePath.notifications, element: <Page.NotificationsPage /> },
          {
            element: <RequireRole roles={['customer']} />,
            children: [{ path: RoutePath.myBookings, element: <Page.MyBookingsPage /> }],
          },
          {
            element: <RequireRole roles={['admin']} />,
            children: [
              { path: RoutePath.hotelNew, element: <Page.HotelEditPage /> },
              { path: RoutePath.users, element: <Page.UsersPage /> },
            ],
          },
          {
            element: <RequireRole roles={['hotel_manager', 'admin']} />,
            children: [
              { path: RoutePath.manageHotels, element: <Page.ManageHotelsPage /> },
              { path: RoutePath.manageBookings, element: <Page.ManageBookingsPage /> },
              { path: RoutePath.hotelEdit, element: <Page.HotelEditPage /> },
              { path: RoutePath.hotelAudit, element: <Page.AuditPage /> },
            ],
          },
        ],
      },
      { path: RoutePath.notFound, element: <NotFoundPage /> },
    ],
  },
];
