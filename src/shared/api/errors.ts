// Единый формат ошибки API. Бэкенд отвечает телом
// { "error": { "code", "message", "fields"? } } — приводим к плоскому виду,
// а сетевые сбои и прочие ошибки fetchBaseQuery — к тому же формату.
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { ApiErrorBody } from './types';

export interface ApiError {
  status: number;
  code: string;
  message: string;
  fields: Record<string, string>;
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null;
}

function isErrorBody(v: unknown): v is ApiErrorBody {
  return (
    isRecord(v) &&
    isRecord(v.error) &&
    typeof v.error.code === 'string' &&
    typeof v.error.message === 'string'
  );
}

export function isApiError(e: unknown): e is ApiError {
  return (
    isRecord(e) && typeof e.status === 'number' && typeof e.code === 'string' && typeof e.message === 'string'
  );
}

export function toApiError(e: FetchBaseQueryError): ApiError {
  if (typeof e.status === 'number') {
    if (isErrorBody(e.data)) {
      const { code, message, fields } = e.data.error;
      return { status: e.status, code, message, fields: fields ?? {} };
    }
    return { status: e.status, code: 'unknown', message: `Ошибка запроса (${e.status})`, fields: {} };
  }
  if (e.status === 'FETCH_ERROR')
    return { status: 0, code: 'network', message: 'Нет связи с сервером', fields: {} };
  return { status: 0, code: 'unknown', message: 'Сервер вернул неожиданный ответ', fields: {} };
}

/** Текст ошибки для пользователя: ApiError, SerializedError RTK или Error. */
export function errorMessage(e: unknown): string {
  if (isApiError(e)) return e.message;
  if (isRecord(e) && typeof e.message === 'string') return e.message;
  return 'Неизвестная ошибка';
}

/** Ошибки отдельных полей формы, которые вернул сервер (валидация 422, занятый email и т. п.). */
export function errorFields(e: unknown): Record<string, string> {
  return isApiError(e) ? e.fields : {};
}
