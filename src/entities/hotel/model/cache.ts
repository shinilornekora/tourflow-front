// Команды над отелем возвращают свежую запись — кладём её прямо в кэш
// карточки отеля, не дожидаясь повторного запроса.
import type { Hotel, RoomType } from '@/shared/api';
import { hotelApi } from '../api/hotelApi';

export const hotelUpdated = (hotel: Hotel) =>
  hotelApi.util.updateQueryData('hotelDetails', hotel.id, (draft) => {
    draft.hotel = hotel;
  });

export const roomTypeUpdated = (room: RoomType) =>
  hotelApi.util.updateQueryData('hotelDetails', room.hotel_id, (draft) => {
    const i = draft.room_types.findIndex((r) => r.id === room.id);
    if (i === -1) draft.room_types.push(room);
    else draft.room_types[i] = room;
  });
