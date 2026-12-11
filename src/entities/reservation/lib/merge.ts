// Списки броней отдаёт booking-query, а он узнаёт о брони из Kafka с задержкой.
// Поэтому ответ команды (POST /reservations, POST /cancel) — источник правды:
// при показе списка сливаем свежий ответ модели чтения с результатами команд,
// выбирая запись с бóльшей version (1 — подтверждена, 2 — отменена).
import type { Reservation } from '@/shared/api';

export function newer(a: Reservation | undefined, b: Reservation): Reservation {
  return a && a.version > b.version ? a : b;
}

/** include решает, относится ли «ещё не спроецированная» бронь к этому списку. */
export function mergeCommitted(
  list: Reservation[],
  committed: Record<string, Reservation>,
  include: (r: Reservation) => boolean,
): Reservation[] {
  const seen = new Set<string>();
  const out = list.map((r) => {
    seen.add(r.id);
    const c = committed[r.id];
    return c ? newer(c, r) : r;
  });
  for (const c of Object.values(committed)) if (!seen.has(c.id) && include(c)) out.unshift(c);
  return out;
}
