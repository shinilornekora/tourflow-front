// Чтение каталога: списки отелей, города, карточка отеля с типами номеров, журнал.
import { baseApi, cleanParams, fetchAllPages } from '@/shared/api';
import type { AuditRecord, Hotel, HotelDetails, Paged } from '@/shared/api';

export interface HotelQuery {
  q?: string;
  city?: string;
  stars_min?: number;
  guests?: number;
  price_max?: number;
  sort?: string;
  page?: number;
  page_size?: number;
}

export interface AuditQuery {
  hotel_id: string;
  page: number;
}

export const hotelApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    hotels: build.query<Paged<Hotel>, HotelQuery>({
      query: (q) => ({ url: '/hotels', params: cleanParams(q) }),
      providesTags: ['HotelList'],
    }),
    /** Отели менеджера (для админа — все), включая отключённые. */
    managedHotels: build.query<Paged<Hotel>, void>({
      queryFn: (_arg, _api, _extra, baseQuery) =>
        fetchAllPages<Hotel>(baseQuery, '/hotels/managed', { include_inactive: true }),
      providesTags: ['HotelList'],
    }),
    cities: build.query<string[], void>({
      query: () => '/cities',
      transformResponse: (res: { items: string[] }) => res.items,
      providesTags: ['City'],
    }),
    hotelDetails: build.query<HotelDetails, string>({
      query: (id) => `/hotels/${id}`,
      providesTags: (_res, _err, id) => [{ type: 'Hotel', id }],
    }),
    audit: build.query<Paged<AuditRecord>, AuditQuery>({
      query: (q) => ({ url: '/audit', params: cleanParams(q) }),
      providesTags: ['Audit'],
    }),
  }),
});

export const { useHotelsQuery, useManagedHotelsQuery, useCitiesQuery, useHotelDetailsQuery, useAuditQuery } =
  hotelApi;
