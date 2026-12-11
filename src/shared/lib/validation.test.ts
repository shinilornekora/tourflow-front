import { describe, expect, it } from 'vitest';
import { after, inRange, isEmail, isPhone, isUrlOrEmpty, notBlank, notPast } from './validation';

describe('правила валидации форм', () => {
  it('email обязан содержать @ и домен', () => {
    expect(isEmail('anna@example.com')).toBe(true);
    expect(isEmail('anna.example.com')).toMatch(/корректный email/);
    expect(isEmail('anna@')).toMatch(/корректный email/);
  });

  it('нельзя выбрать вчерашнюю дату', () => {
    expect(notPast('2026-12-10', '2026-12-11')).toMatch(/уже прошла/);
    expect(notPast('2026-12-11', '2026-12-11')).toBe(true);
    expect(notPast('', '2026-12-11')).toBe('Укажите дату');
  });

  it('выезд хотя бы на ночь позже заезда', () => {
    expect(after('2099-01-10')('2099-01-10')).toBe('Выезд должен быть позже заезда');
    expect(after('2099-01-10')('2099-01-09')).toBe('Выезд должен быть позже заезда');
    expect(after('2099-01-10')('2099-01-11')).toBe(true);
  });

  it('числа в диапазоне и целые', () => {
    const guests = inRange(1, 10, 'количество гостей');
    expect(guests(0)).toBe('Допустимо от 1 до 10');
    expect(guests(2.5)).toMatch(/целым числом/);
    expect(guests(Number.NaN)).toBe('Укажите количество гостей');
    expect(guests(3)).toBe(true);
  });

  it('телефон, ссылка и пустые строки', () => {
    expect(isPhone('')).toBe(true);
    expect(isPhone('+7 (900) 000-00-00')).toBe(true);
    expect(isPhone('звоните')).toMatch(/Телефон/);
    expect(isUrlOrEmpty('ftp://x')).toMatch(/http/);
    expect(isUrlOrEmpty('https://images.example.com/a.jpg')).toBe(true);
    expect(notBlank('   ')).toMatch(/пробелов/);
  });
});
