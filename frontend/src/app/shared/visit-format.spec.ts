import { formatVisitDate } from './visit-format';

describe('formatVisitDate', () => {
  it('writes the calendar day out in the locale, never shifted by a time zone', () => {
    expect(formatVisitDate('2026-12-10', 'en-GB')).toBe('Thursday, 10 December 2026');
    expect(formatVisitDate('2026-12-10', 'nl-BE')).toBe('donderdag 10 december 2026');
    expect(formatVisitDate('2026-12-10', 'fr-BE')).toBe('jeudi 10 décembre 2026');
  });

  it('can leave the year out', () => {
    expect(formatVisitDate('2026-12-08', 'en-GB', { year: false })).toBe('Tuesday 8 December');
  });
});
