// Правила валидации для react-hook-form. Возвращают true или текст ошибки,
// поэтому подходят в поле `validate` у register() и легко тестируются отдельно.
import { isoDay, nightsBetween } from './format';

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_PATTERN = /^\+?[\d\s()-]{7,20}$/;
export const URL_PATTERN = /^https?:\/\/\S+$/i;

export const MIN_PASSWORD = 8;

export function isEmail(v: string): true | string {
  return EMAIL_PATTERN.test(v.trim()) || 'Введите корректный email, например anna@example.com';
}

/** Телефон необязателен, но если указан — только цифры, пробелы, скобки, дефис и «+». */
export function isPhone(v: string): true | string {
  return v.trim() === '' || PHONE_PATTERN.test(v.trim()) || 'Телефон в формате +7 900 000-00-00';
}

export function isUrlOrEmpty(v: string): true | string {
  return v.trim() === '' || URL_PATTERN.test(v.trim()) || 'Ссылка должна начинаться с http:// или https://';
}

export function notBlank(v: string): true | string {
  return v.trim() !== '' || 'Поле не может состоять из пробелов';
}

/** Дата не раньше сегодняшней (нельзя выбрать вчера). */
export function notPast(v: string, today: string = isoDay()): true | string {
  if (!v) return 'Укажите дату';
  return v >= today || 'Дата уже прошла — выберите сегодня или позже';
}

/** Дата выезда хотя бы на ночь позже даты заезда. */
export function after(checkIn: string) {
  return (checkOut: string): true | string => {
    if (!checkOut) return 'Укажите дату';
    return nightsBetween(checkIn, checkOut) >= 1 || 'Выезд должен быть позже заезда';
  };
}

export function inRange(min: number, max: number, what: string) {
  return (v: number): true | string => {
    if (!Number.isFinite(v)) return `Укажите ${what}`;
    if (!Number.isInteger(v)) return `Укажите ${what} целым числом`;
    return (v >= min && v <= max) || `Допустимо от ${min} до ${max}`;
  };
}
