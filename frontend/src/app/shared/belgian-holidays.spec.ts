import { belgianPublicHolidays, easterSunday } from './belgian-holidays';

describe("Belgium's public holidays", () => {
  it('finds Easter Sunday', () => {
    expect(easterSunday(2024)).toBe('2024-03-31');
    expect(easterSunday(2026)).toBe('2026-04-05');
    expect(easterSunday(2027)).toBe('2027-03-28');
    expect(easterSunday(2038)).toBe('2038-04-25');
  });

  it('lists the ten days of art. 1 of the royal decree of 18 April 1974, in date order', () => {
    expect(belgianPublicHolidays(2026)).toEqual([
      { holiday: 'new-year', date: '2026-01-01' },
      { holiday: 'easter-monday', date: '2026-04-06' },
      { holiday: 'labour-day', date: '2026-05-01' },
      { holiday: 'ascension', date: '2026-05-14' },
      { holiday: 'whit-monday', date: '2026-05-25' },
      { holiday: 'national-day', date: '2026-07-21' },
      { holiday: 'assumption', date: '2026-08-15' },
      { holiday: 'all-saints', date: '2026-11-01' },
      { holiday: 'armistice', date: '2026-11-11' },
      { holiday: 'christmas', date: '2026-12-25' },
    ]);
  });
});
