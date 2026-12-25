import { useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query/react';
import { errorMessage, type HotelDetails } from '@/shared/api';
import { hasRole, selectRole, STAFF_ROLES } from '@/entities/session';
import { StayForm, useAvailabilityQuery, type Stay } from '@/features/booking-check-availability';
import { BookingModal, type Selection } from '@/features/booking-create';
import { plural } from '@/shared/lib/format';
import { useAppSelector } from '@/shared/lib/store';
import { Alert, Empty, Spinner } from '@/shared/ui';
import { visibleOffers } from '../lib/visibleOffers';
import { OfferCard } from './OfferCard';

/** Поиск свободных номеров на даты и бронирование. */
export function RoomOffers({ details }: { details: HotelDetails }) {
  const { hotel, room_types } = details;
  const role = useAppSelector(selectRole);
  const [stay, setStay] = useState<Stay | null>(null);
  const [selected, setSelected] = useState<Selection | null>(null);
  // Запрос уходит только после отправки формы дат; после брони RTK Query
  // сам перечитает остатки (тег Availability).
  const {
    data: offers,
    isFetching,
    error,
  } = useAvailabilityQuery(stay ? { hotel_id: hotel.id, ...stay } : skipToken);
  const items = offers ? visibleOffers(offers, hasRole(role, STAFF_ROLES)) : [];

  return (
    <>
      <StayForm onSearch={setStay} searching={isFetching} disabled={hotel.status === 'inactive'} />
      {error && <Alert>{errorMessage(error)}</Alert>}
      {isFetching && !offers && <Spinner label="Ищем номера" />}
      {stay &&
        offers &&
        (items.length === 0 ? (
          <Empty>
            На эти даты нет номеров для {stay.guests} {plural(stay.guests, 'гостя', 'гостей', 'гостей')}
          </Empty>
        ) : (
          <section className="stack" aria-label="Свободные номера">
            {items.map((o) => (
              <OfferCard
                key={o.room_type_id}
                offer={o}
                stay={stay}
                hotelId={hotel.id}
                amenities={room_types.find((r) => r.id === o.room_type_id)?.amenities ?? []}
                onBook={() => setSelected({ offer: o, hotelId: hotel.id, hotelName: hotel.name, ...stay })}
              />
            ))}
          </section>
        ))}
      {selected && <BookingModal selection={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
