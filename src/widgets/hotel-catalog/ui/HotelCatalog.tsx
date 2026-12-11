import { useState } from 'react';
import { errorMessage } from '@/shared/api';
import { HotelCard, useCitiesQuery, useHotelsQuery } from '@/entities/hotel';
import { FiltersForm, initialFilters, type Filters } from '@/features/hotel-filter';
import { plural } from '@/shared/lib/format';
import { Alert, Empty, Pager, Spinner } from '@/shared/ui';
import { pageCount, toHotelQuery } from '../model/query';

/** Каталог: фильтры (фича hotel-filter) + запрос отелей + пагинация. */
export function HotelCatalog() {
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [page, setPage] = useState(1);
  const { data: cities = [] } = useCitiesQuery();
  const { data, isLoading, error } = useHotelsQuery(toHotelQuery(filters, page));
  const hotels = data?.items ?? [];
  const total = data?.total ?? 0;

  const search = (f: Filters) => {
    setFilters(f);
    setPage(1);
  };

  return (
    <>
      <FiltersForm cities={cities} onSearch={search} />
      {error && <Alert>{errorMessage(error)}</Alert>}
      {isLoading ? (
        <Spinner />
      ) : hotels.length === 0 ? (
        <Empty>По вашему запросу отелей не нашлось</Empty>
      ) : (
        <>
          <p className="muted">
            Найдено {total} {plural(total, 'отель', 'отеля', 'отелей')}
          </p>
          <div className="grid">
            {hotels.map((h) => (
              <HotelCard key={h.id} hotel={h} to={`/hotels/${h.id}`} />
            ))}
          </div>
          <Pager page={page} pages={pageCount(total)} onChange={setPage} />
        </>
      )}
    </>
  );
}
