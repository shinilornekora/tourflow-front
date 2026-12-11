import { describe, expect, it } from 'vitest';
import { errorFields, errorMessage, isApiError, toApiError } from './errors';

describe('ошибки API', () => {
  it('разбирает тело ошибки бэкенда с полями', () => {
    const e = toApiError({
      status: 422,
      data: { error: { code: 'validation', message: 'Проверьте поля', fields: { email: 'занят' } } },
    });
    expect(e).toEqual({
      status: 422,
      code: 'validation',
      message: 'Проверьте поля',
      fields: { email: 'занят' },
    });
    expect(isApiError(e)).toBe(true);
    expect(errorMessage(e)).toBe('Проверьте поля');
    expect(errorFields(e)).toEqual({ email: 'занят' });
  });

  it('ответ без тела ошибки и сетевой сбой', () => {
    expect(toApiError({ status: 500, data: 'oops' }).message).toBe('Ошибка запроса (500)');
    expect(toApiError({ status: 'FETCH_ERROR', error: 'TypeError' }).code).toBe('network');
  });

  it('понимает SerializedError и неизвестные значения', () => {
    expect(errorMessage({ message: 'упало' })).toBe('упало');
    expect(errorMessage('x')).toBe('Неизвестная ошибка');
    expect(errorFields(new Error('x'))).toEqual({});
  });
});
