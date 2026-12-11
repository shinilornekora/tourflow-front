import { describe, expect, it } from 'vitest';
import { sessionLost } from '@/shared/api';
import { reservation } from '@/test/fixtures';
import { committedSlice, reservationCommitted } from './committedSlice';

const reduce = committedSlice.reducer;

describe('слайс: брони из ответов команд', () => {
  it('хранит более новую версию брони', () => {
    let s = reduce(
      undefined,
      reservationCommitted(reservation({ id: 'a', version: 2, status: 'cancelled' })),
    );
    s = reduce(s, reservationCommitted(reservation({ id: 'a', version: 1 })));
    expect(s.byId.a?.status).toBe('cancelled');
  });

  it('очищается при выходе', () => {
    const s = reduce(undefined, reservationCommitted(reservation({ id: 'a' })));
    expect(reduce(s, sessionLost()).byId).toEqual({});
  });
});
