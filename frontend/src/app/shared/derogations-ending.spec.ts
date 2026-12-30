import { describe, expect, it } from 'vitest';
import type { Derogation } from '../api/models';
import { derogationsEndingSoon, extensionHorizon, extensionsToAsk } from './derogations-ending';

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

describe('extensions to ask in Brussels', () => {
  const asked = (list: Derogation[], today: string) =>
    extensionsToAsk(list, today, 14, new Set(['van']), new Set(['zone'])).map(
      ({ derogation, askBy }) => [derogation.id, askBy],
    );
  const long = one('a', '2022-01-01', '2026-12-31');

  it('names one from the reminder period before the three months until it ends', () => {
    expect(asked([long], '2026-09-15')).toEqual([]);
    expect(asked([long], '2026-09-16')).toEqual([['a', '2026-09-30']]);
    expect(asked([long], '2026-12-31')).toEqual([['a', '2026-09-30']]);
    expect(asked([long], '2027-01-01')).toEqual([]);
  });

  it('leaves out other zones, a continued one and one too short to extend', () => {
    expect(asked([{ ...long, zoneId: 'ghent' }], '2026-10-01')).toEqual([]);
    expect(asked([long, one('b', '2027-01-01', '2031-12-31')], '2026-10-01')).toEqual([]);
    expect(asked([one('short', '2026-10-01', '2026-12-31')], '2026-10-01')).toEqual([]);
  });

  it('reads far enough ahead', () => {
    for (const today of ['2026-09-16', '2026-11-14', '2026-11-30', '2027-02-14'])
      for (let ahead = 80; ahead < 125; ahead += 1) {
        const lastDay = new Date(Date.parse(today) + ahead * 86_400_000).toISOString().slice(0, 10);
        if (asked([one('x', '2022-01-01', lastDay)], today).length > 0)
          expect(lastDay < extensionHorizon(today, 14), `${today} ${lastDay}`).toBe(true);
      }
  });
});
