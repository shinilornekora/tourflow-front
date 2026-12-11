import type { Role } from '@/shared/api';
import { roleLabel } from '@/shared/lib/format';

export const ROLE_OPTIONS: { value: Role; label: string }[] = (
  ['customer', 'hotel_manager', 'admin'] as const
).map((r) => ({ value: r, label: roleLabel[r] }));
