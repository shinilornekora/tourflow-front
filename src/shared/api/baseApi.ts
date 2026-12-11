// Единственный экземпляр RTK Query. Эндпоинты добавляют слайсы через
// baseApi.injectEndpoints (entities — чтение, features — команды), поэтому
// код API разложен по слоям FSD, а кэш и теги общие.
import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: [
    'Me',
    'User',
    'Hotel',
    'HotelList',
    'City',
    'Availability',
    'Reservation',
    'Summary',
    'Audit',
    'Notification',
  ],
  endpoints: () => ({}),
});
