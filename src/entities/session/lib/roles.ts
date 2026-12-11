import type { Role } from '@/shared/api';

export const STAFF_ROLES: readonly Role[] = ['hotel_manager', 'admin'];

export function hasRole(role: Role | null, allowed: readonly Role[]): boolean {
  return role !== null && allowed.includes(role);
}
