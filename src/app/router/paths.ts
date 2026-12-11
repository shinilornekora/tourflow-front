/** Все пути приложения в одном месте. */
export const RoutePath = {
  hotels: '/',
  hotel: '/hotels/:id',
  login: '/login',
  register: '/register',
  forbidden: '/forbidden',
  profile: '/cabinet/profile',
  notifications: '/cabinet/notifications',
  myBookings: '/cabinet/bookings',
  manageHotels: '/manage/hotels',
  hotelNew: '/manage/hotels/new',
  hotelEdit: '/manage/hotels/:id',
  hotelAudit: '/manage/hotels/:id/audit',
  manageBookings: '/manage/bookings',
  users: '/admin/users',
  notFound: '*',
} as const;
