// Бэкенд молча режет page_size до 50, поэтому полные списки собираем постранично.
import type { BaseQueryFn, FetchArgs } from '@reduxjs/toolkit/query';
import type { ApiError } from './errors';
import { cleanParams } from './params';
import type { Paged } from './types';

/** Максимальный page_size у gateway для списков броней и отелей. */
export const MAX_PAGE_SIZE = 50;

type Page<T> = { data: Paged<T> } | { error: ApiError };

/**
 * Забирает все страницы списка. maxPages страхует от бесконечного цикла,
 * если total растёт на лету.
 */
export async function fetchAll<T>(
  load: (page: number, pageSize: number) => Promise<Page<T>>,
  maxPages = 20,
): Promise<Page<T>> {
  const items: T[] = [];
  let total = 0;
  for (let page = 1; page <= maxPages; page++) {
    const res = await load(page, MAX_PAGE_SIZE);
    if ('error' in res) return res;
    items.push(...res.data.items);
    total = res.data.total;
    if (res.data.items.length === 0 || items.length >= total) break;
  }
  return { data: { items, page: 1, page_size: items.length, total } };
}

type BaseQueryCall = (
  args: string | FetchArgs,
) => ReturnType<BaseQueryFn<string | FetchArgs, unknown, ApiError>>;

/** fetchAll поверх baseQuery из queryFn эндпоинта RTK Query. */
export function fetchAllPages<T>(baseQuery: BaseQueryCall, url: string, query: object): Promise<Page<T>> {
  return fetchAll<T>(async (page, pageSize) => {
    const res = await baseQuery({ url, params: cleanParams({ ...query, page, page_size: pageSize }) });
    if (res.error) return { error: res.error };
    return { data: res.data as Paged<T> };
  });
}
