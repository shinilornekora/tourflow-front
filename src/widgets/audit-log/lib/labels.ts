import type { AuditRecord } from '@/shared/api';
import { roleLabel } from '@/shared/lib/format';

const ACTIONS: Record<string, string> = {
  reservation_created: 'Бронь создана',
  reservation_cancelled: 'Бронь отменена',
};

export function actionLabel(action: string): string {
  return ACTIONS[action] ?? action;
}

export function actorLabel(r: AuditRecord): string {
  return r.actor_role === 'system' ? 'Система' : (roleLabel[r.actor_role] ?? r.actor_role);
}
