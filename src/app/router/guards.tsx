// Защита маршрутов по ролям.
//  RequireAuth — только для вошедших (гостя отправляем на /login и запоминаем, откуда он пришёл);
//  RequireRole — только для перечисленных ролей (остальным — страница «Нет доступа»);
//  GuestOnly   — вход и регистрация; вошедшего возвращаем туда, откуда он пришёл.
import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import type { Role } from '@/shared/api';
import { hasRole, selectRole, selectStatus } from '@/entities/session';
import { useAppSelector } from '@/shared/lib/store';
import { Spinner } from '@/shared/ui';
import { RoutePath } from './paths';

/** Пока сессия восстанавливается — показываем загрузку, а не мигаем редиректом. */
export function RequireAuth() {
  const status = useAppSelector(selectStatus);
  const location = useLocation();
  if (status === 'unknown') return <Spinner />;
  if (status === 'anonymous')
    return <Navigate to={RoutePath.login} replace state={{ from: location.pathname }} />;
  return <Outlet />;
}

export function RequireRole({ roles }: { roles: readonly Role[] }) {
  const role = useAppSelector(selectRole);
  if (!hasRole(role, roles)) return <Navigate to={RoutePath.forbidden} replace />;
  return <Outlet />;
}

function fromState(state: unknown): string {
  if (typeof state === 'object' && state !== null && 'from' in state && typeof state.from === 'string')
    return state.from;
  return RoutePath.hotels;
}

export function GuestOnly({ children }: { children: ReactNode }) {
  const status = useAppSelector(selectStatus);
  const location = useLocation();
  if (status === 'authenticated') return <Navigate to={fromState(location.state)} replace />;
  return <>{children}</>;
}
