import type { RoomType, RoomTypeInput } from '@/shared/api';

export interface RoomFormValues {
  name: string;
  description: string;
  capacity: number;
  total_rooms: number;
  /** В рублях; на сервер уходит в копейках. */
  price: number;
  /** Через запятую. */
  amenities: string;
}

export function toFormValues(room: RoomType | null): RoomFormValues {
  return {
    name: room?.name ?? '',
    description: room?.description ?? '',
    capacity: room?.capacity ?? 2,
    total_rooms: room?.total_rooms ?? 1,
    price: room ? room.price.amount / 100 : 3000,
    amenities: room?.amenities.join(', ') ?? '',
  };
}

export function toInput(v: RoomFormValues, room: RoomType | null): RoomTypeInput {
  return {
    name: v.name.trim(),
    description: v.description.trim(),
    capacity: v.capacity,
    total_rooms: v.total_rooms,
    price: { amount: Math.round(v.price * 100), currency: 'RUB' },
    amenities: v.amenities
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    photo_url: room?.photo_url ?? '',
    version: room?.version,
  };
}
