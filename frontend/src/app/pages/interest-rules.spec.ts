import {
  interestCents,
  interestOn,
  percentText,
  periodOf,
  rateOf,
  readPercent,
} from './interest-rules';

// BC66 and BC68, ADR 0177. The rates are those of the note of FPS Finance (July 2026).
describe('interest on a late payment', () => {
  it('finds the half year or year a day belongs to', () => {
    expect(periodOf('commercial', '2026-06-30')).toBe('2026-01-01');
    expect(periodOf('commercial', '2026-07-01')).toBe('2026-07-01');
    expect(periodOf('legal', '2026-12-31')).toBe('2026-01-01');
  });

  it('knows the published rates, takes a typed one after them, and never replaces a published one', () => {
    const typed = [
      { kind: 'commercial', startsOn: '2027-01-01', rateBp: 990 },
      { kind: 'commercial', startsOn: '2026-01-01', rateBp: 1 },
    ] as const;
    expect(rateOf('commercial', '2023-01-01', [])).toBe(1050);
    expect(rateOf('commercial', '2023-07-01', [])).toBe(1200);
    expect(rateOf('legal', '2024-01-01', [])).toBe(575);
    expect(rateOf('commercial', '2027-01-01', typed)).toBe(990);
    expect(rateOf('commercial', '2026-01-01', typed)).toBe(1050);
    expect(rateOf('legal', '2027-01-01', typed)).toBeNull();
    expect(rateOf('commercial', '2015-07-01', [])).toBeNull();
  });

  it('counts a year of 365 days and rounds to the cent, halves up', () => {
    expect(interestCents(100_000, 1050, 365)).toBe(10_500);
    expect(interestCents(100_000, 1050, 366)).toBe(10_529);
    expect(interestCents(365, 5000, 1)).toBe(1); // Exactly half a cent.
    expect(interestCents(364, 5000, 1)).toBe(0);
  });

  it('splits at a new rate and at a payment, and joins periods with one rate', () => {
    const { lines, totalCents, missing } = interestOn(
      [
        { from: '0001-01-01', cents: 100_000 },
        { from: '2025-07-11', cents: 40_000 },
      ],
      '2025-06-21',
      '2026-07-10',
      'commercial',
      [],
    );
    expect(
      lines.map(({ from, until, days, cents, rateBp }) => [from, until, days, cents, rateBp]),
    ).toEqual([
      ['2025-06-21', '2025-06-30', 10, 100_000, 1150],
      ['2025-07-01', '2025-07-10', 10, 100_000, 1050],
      ['2025-07-11', '2026-07-10', 365, 40_000, 1050],
    ]);
    expect(lines.map((line) => line.interestCents)).toEqual([315, 288, 4_200]);
    expect(totalCents).toBe(4_803);
    expect(missing).toEqual([]);
  });

  it('names a period without a rate instead of guessing one', () => {
    const interest = interestOn(
      [{ from: '0001-01-01', cents: 100_000 }],
      '2026-12-31',
      '2027-07-02',
      'commercial',
      [],
    );
    expect(interest.missing).toEqual(['2027-01-01', '2027-07-01']);
    expect(interest.lines.map(({ until }) => until)).toEqual(['2026-12-31']);
  });

  it('counts nothing before the first day or while nothing is unpaid', () => {
    const nothing = { lines: [], totalCents: 0, missing: [] };
    const all = [{ from: '0001-01-01', cents: 5 }];
    expect(interestOn(all, '2026-02-02', '2026-02-01', 'legal', [])).toEqual(nothing);
    expect(
      interestOn([{ from: '0001-01-01', cents: 0 }], '2026-02-02', '2027-02-05', 'legal', []),
    ).toEqual(nothing);
  });

  it('reads and writes a percentage', () => {
    expect(['10,5', '10.50 %', '8', '0,01'].map(readPercent)).toEqual([1050, 1050, 800, 1]);
    expect(['', '0', '50,01', '-1', '1.234', '1e1'].map(readPercent)).toEqual(
      Array.from({ length: 6 }, () => null),
    );
    expect([percentText(1050, 'nl-BE'), percentText(800, 'en-BE')]).toEqual(['10,5', '8']);
  });
});
