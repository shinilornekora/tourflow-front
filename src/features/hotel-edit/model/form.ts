import type { Hotel, HotelInput } from '@/shared/api';

export type HotelFormValues = Omit<HotelInput, 'version'>;

export const emptyHotel: HotelFormValues = {
  name: '',
  city: '',
  address: '',
  description: '',
  stars: 3,
  photo_url: '',
};

export function toFormValues(hotel: Hotel | null): HotelFormValues {
  if (!hotel) return emptyHotel;
  const { name, city, address, description, stars, photo_url } = hotel;
  return { name, city, address, description, stars, photo_url };
}

/** Обрезаем пробелы по краям, чтобы « Сочи » и «Сочи» не стали разными городами. */
export function toInput(values: HotelFormValues, version?: number): HotelInput {
  return {
    name: values.name.trim(),
    city: values.city.trim(),
    address: values.address.trim(),
    description: values.description.trim(),
    stars: values.stars,
    photo_url: values.photo_url.trim(),
    version,
  };
}
