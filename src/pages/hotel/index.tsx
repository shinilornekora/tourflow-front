import { Link, useParams } from 'react-router-dom';
import { errorMessage } from '@/shared/api';
import { HotelInfo, useHotelDetailsQuery } from '@/entities/hotel';
import { RoomOffers } from '@/widgets/room-offers';
import { Alert, Spinner } from '@/shared/ui';

export default function HotelPage() {
  const { id = '' } = useParams();
  // key: при переходе на другой отель форма дат и выбор номера начинаются заново.
  return <Hotel key={id} id={id} />;
}

function Hotel({ id }: { id: string }) {
  const { data: details, error, isLoading } = useHotelDetailsQuery(id);

  if (error)
    return (
      <div className="page">
        <Alert>{errorMessage(error)}</Alert>
      </div>
    );
  if (isLoading || !details) return <Spinner />;

  return (
    <div className="page stack">
      <Link to="/">← Ко всем отелям</Link>
      <HotelInfo hotel={details.hotel} />
      <RoomOffers details={details} />
    </div>
  );
}
