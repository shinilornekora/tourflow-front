import { describe, expect, it } from 'vitest';
import { roomType } from '@/test/fixtures';
import { toFormValues, toInput } from './form';

describe('форма типа номера', () => {
  it('цена в рублях превращается в копейки, удобства — в список', () => {
    const input = toInput(
      { ...toFormValues(null), name: ' Люкс ', price: 9900.5, amenities: 'Wi-Fi, , Балкон ' },
      null,
    );
    expect(input).toMatchObject({
      name: 'Люкс',
      price: { amount: 990050, currency: 'RUB' },
      amenities: ['Wi-Fi', 'Балкон'],
    });
  });

  it('при редактировании подставляет текущие значения и версию', () => {
    const room = roomType({ amenities: ['Wi-Fi', 'Завтрак'], version: 3 });
    const values = toFormValues(room);
    expect(values.amenities).toBe('Wi-Fi, Завтрак');
    expect(toInput(values, room).version).toBe(3);
  });
});
