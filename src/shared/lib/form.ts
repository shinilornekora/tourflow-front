import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { errorFields } from '@/shared/api';

/** Переносит ошибки полей из ответа сервера (422, занятый email) в react-hook-form. */
export function applyServerErrors<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
): void {
  const byField = errorFields(error);
  for (const field of fields) {
    const message = byField[field];
    if (message) setError(field, { type: 'server', message });
  }
}
