/** Клиент и гость не видят категории, занятые на выбранные даты; персонал видит всё с остатками. */
export function visibleOffers<T extends { free: number }>(items: T[], isStaff: boolean): T[] {
  return isStaff ? items : items.filter((o) => o.free > 0);
}
