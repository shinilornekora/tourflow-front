// Отметка «в этом браузере была сессия». Без неё гостю не шлём заведомо
// лишний POST /auth/refresh, который всё равно ответил бы 401.
export const SESSION_HINT = 'tf_had_session';

export function setSessionHint(on: boolean): void {
  try {
    if (on) localStorage.setItem(SESSION_HINT, '1');
    else localStorage.removeItem(SESSION_HINT);
  } catch {
    // приватный режим браузера: просто не запоминаем
  }
}

export function hasSessionHint(): boolean {
  try {
    return localStorage.getItem(SESSION_HINT) !== null;
  } catch {
    return true;
  }
}
