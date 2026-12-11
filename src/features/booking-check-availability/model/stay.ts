import { isoDay } from '@/shared/lib/format';

/** Даты поездки и число гостей. */
export interface Stay {
  check_in: string;
  check_out: string;
  guests: number;
}

/** По умолчанию — через неделю на две ночи, вдвоём. */
export function defaultStay(): Stay {
  return { check_in: isoDay(7), check_out: isoDay(9), guests: 2 };
}

export const MAX_GUESTS = 10;
