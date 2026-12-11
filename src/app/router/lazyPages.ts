// Каждая страница — отдельный чанк webpack: админские страницы клиент не скачивает.
import { lazy } from 'react';

export const HotelsPage = lazy(() => import(/* webpackChunkName: "page-hotels" */ '@/pages/hotels'));
export const HotelPage = lazy(() => import(/* webpackChunkName: "page-hotel" */ '@/pages/hotel'));
export const LoginPage = lazy(() => import(/* webpackChunkName: "page-login" */ '@/pages/auth/LoginPage'));
export const RegisterPage = lazy(
  () => import(/* webpackChunkName: "page-register" */ '@/pages/auth/RegisterPage'),
);
export const ProfilePage = lazy(() => import(/* webpackChunkName: "page-profile" */ '@/pages/profile'));
export const MyBookingsPage = lazy(
  () => import(/* webpackChunkName: "page-my-bookings" */ '@/pages/my-bookings'),
);
export const NotificationsPage = lazy(
  () => import(/* webpackChunkName: "page-notifications" */ '@/pages/notifications'),
);
export const ManageHotelsPage = lazy(
  () => import(/* webpackChunkName: "page-manage-hotels" */ '@/pages/manage-hotels'),
);
export const HotelEditPage = lazy(
  () => import(/* webpackChunkName: "page-hotel-edit" */ '@/pages/hotel-edit'),
);
export const ManageBookingsPage = lazy(
  () => import(/* webpackChunkName: "page-manage-bookings" */ '@/pages/manage-bookings'),
);
export const UsersPage = lazy(() => import(/* webpackChunkName: "page-admin-users" */ '@/pages/admin-users'));
export const AuditPage = lazy(() => import(/* webpackChunkName: "page-audit" */ '@/pages/audit'));
