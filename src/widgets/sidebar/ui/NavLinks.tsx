import { NavLink } from 'react-router-dom';
import type { Role } from '@/shared/api';

/** Пункты меню зависят от роли; сами маршруты дополнительно защищены в app/guards. */
export function NavLinks({ role }: { role: Role | null }) {
  const staff = role === 'hotel_manager' || role === 'admin';
  return (
    <nav className="nav" aria-label="Основная навигация">
      <NavLink to="/" end>
        Отели
      </NavLink>
      {role === 'customer' && <NavLink to="/cabinet/bookings">Мои заказы</NavLink>}
      {staff && (
        <>
          <NavLink to="/manage/hotels">{role === 'admin' ? 'Отели (упр.)' : 'Мои отели'}</NavLink>
          <NavLink to="/manage/bookings">Брони</NavLink>
        </>
      )}
      {role === 'admin' && <NavLink to="/admin/users">Пользователи</NavLink>}
    </nav>
  );
}
