import { useState } from 'react';
import { Link } from 'react-router-dom';
import { errorMessage, type Hotel, type RoomType } from '@/shared/api';
import { useHotelDetailsQuery } from '@/entities/hotel';
import { selectRole } from '@/entities/session';
import { HotelForm } from '@/features/hotel-edit';
import { ToggleStatusButton } from '@/features/hotel-toggle-status';
import { HotelManagers } from '@/features/hotel-assign-manager';
import { useAppSelector } from '@/shared/lib/store';
import { Alert, Spinner } from '@/shared/ui';
import { RoomTypes } from './RoomTypes';

/** Создание (id = 'new') и редактирование отеля со всеми его настройками. */
export function HotelEditor({ id }: { id: string }) {
  if (id === 'new') return <Editor hotel={null} />;
  return <ExistingHotel id={id} />;
}

function ExistingHotel({ id }: { id: string }) {
  const { data, error, isLoading } = useHotelDetailsQuery(id);
  if (error) return <Alert>{errorMessage(error)}</Alert>;
  if (isLoading || !data) return <Spinner />;
  return <Editor hotel={data.hotel} rooms={data.room_types} />;
}

function Editor({ hotel, rooms = [] }: { hotel: Hotel | null; rooms?: RoomType[] }) {
  const isAdmin = useAppSelector(selectRole) === 'admin';
  // Последняя ошибка любого действия в редакторе (статус, архив типа номера).
  const [actionError, setActionError] = useState<string | null>(null);

  return (
    <>
      {actionError && <Alert>{actionError}</Alert>}
      <HotelForm
        hotel={hotel}
        canEdit={isAdmin || hotel !== null}
        actions={
          hotel && (
            <>
              <Link className="neu-btn small" to={`/manage/hotels/${hotel.id}/audit`}>
                Журнал
              </Link>
              {/* Включать и отключать отель может только админ. */}
              {isAdmin && <ToggleStatusButton hotel={hotel} onError={setActionError} />}
            </>
          )
        }
      />
      {hotel && (
        <>
          <RoomTypes hotelId={hotel.id} rooms={rooms} onError={setActionError} />
          {isAdmin && <HotelManagers hotel={hotel} />}
        </>
      )}
    </>
  );
}
