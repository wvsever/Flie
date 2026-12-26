import { describe, expect, it } from 'vitest';
import type { Derogation } from '../api/models';
import { derogationsEndingSoon } from './derogations-ending';

const one = (id: string, firstDay: string, lastDay: string, over: Partial<Derogation> = {}) => ({
  id,
  vehicleId: 'van',
  zoneId: 'zone',
  firstDay,
  lastDay,
  reference: null,
  recordedAt: '2026-01-01T00:00:00Z',
  ...over,
});
const ids = (list: Derogation[], days = 14, vehicles = ['van']): string[] =>
  derogationsEndingSoon(list, '2026-06-01', days, new Set(vehicles)).map(({ id }) => id);

describe('derogations that end soon', () => {
  it('names those within the period, first day first, of active vehicles only', () => {
    const list = [
      one('b', '2026-01-01', '2026-06-15'),
      one('later', '2026-01-01', '2026-06-16', { zoneId: 'other' }),
      one('a', '2026-01-01', '2026-06-01', { zoneId: 'third' }),
      one('one-day', '2026-06-03', '2026-06-03', { zoneId: 'fifth' }),
      one('ended', '2026-01-01', '2026-05-31', { zoneId: 'fourth' }),
    ];
    expect(ids(list)).toEqual(['a', 'b']);
    expect(ids(list, 14, [])).toEqual([]);
  });

  it('leaves out one that another continues without a day between', () => {
    const first = one('a', '2026-01-01', '2026-06-10');
    expect(ids([first, one('b', '2026-06-11', '2026-12-31')])).toEqual([]);
    expect(ids([first, one('b', '2026-06-12', '2026-12-31')])).toEqual(['a']);
    expect(ids([first, one('b', '2026-06-11', '2026-12-31', { zoneId: 'other' })])).toEqual(['a']);
  });
});
