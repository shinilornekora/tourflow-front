import { baseApi, cleanParams, type Availability } from '@/shared/api';
import type { Stay } from '../model/stay';

export interface AvailabilityQuery extends Stay {
  hotel_id: string;
}

export const availabilityApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    availability: build.query<Availability[], AvailabilityQuery>({
      query: (q) => ({ url: '/availability', params: cleanParams(q) }),
      transformResponse: (res: { items: Availability[] }) => res.items,
      // После брони или отмены остатки меняются — тег сбрасывают эти команды.
      providesTags: ['Availability'],
    }),
  }),
});

export const { useAvailabilityQuery } = availabilityApi;
