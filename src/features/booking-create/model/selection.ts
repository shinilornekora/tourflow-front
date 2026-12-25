import type { Availability } from '@/shared/api';

/** Выбранное предложение и даты, с которыми его нашли. */
export interface Selection {
  offer: Availability;
  hotelId: string;
  hotelName: string;
  check_in: string;
  check_out: string;
  guests: number;
}
