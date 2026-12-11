// Фильтры и сортировка каталога. Сам запрос делает виджет hotel-catalog.
export interface Filters {
  q: string;
  city: string;
  stars_min: number;
  sort: '' | 'price' | '-price' | '-stars';
}

export const initialFilters: Filters = { q: '', city: '', stars_min: 0, sort: '' };

export const SORT_OPTIONS: { value: Filters['sort']; label: string }[] = [
  { value: '', label: 'По названию' },
  { value: 'price', label: 'Сначала дешевле' },
  { value: '-price', label: 'Сначала дороже' },
  { value: '-stars', label: 'По звёздам' },
];
