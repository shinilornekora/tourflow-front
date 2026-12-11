import type { HotelQuery } from '@/entities/hotel';
import type { Filters } from '@/features/hotel-filter';

export const PAGE_SIZE = 12;

export function toHotelQuery(filters: Filters, page: number): HotelQuery {
  return { ...filters, page, page_size: PAGE_SIZE };
}

export function pageCount(total: number): number {
  return Math.max(1, Math.ceil(total / PAGE_SIZE));
}
