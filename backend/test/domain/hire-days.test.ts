import { describe, expect, it } from 'vitest';
import { hireDaysHere, type HirePlace } from '../../src/domain/hire-days';

const place = (here: boolean, placedOn: string | null, recordedOn = '2026-06-01'): HirePlace => ({
  here,
  placedOn,
  recordedAt: `${recordedOn}T08:00:00.000Z`,
});
const HIRE = { hiredOn: '2026-06-01', goneOn: null };
const days = (
  places: readonly HirePlace[],
  hire: typeof HIRE | { hiredOn: string; goneOn: string } = HIRE,
) => hireDaysHere(hire, places, '2026-06-10', 'Europe/Brussels');

describe('hireDaysHere (BC10, BC72)', () => {
  it('counts the first and the last day, until it went back or until today', () => {
    expect(days([place(true, null)])).toBe(10);
    expect(days([place(true, '2026-06-04')])).toBe(7);
    // Standing there before the hire began, on paper, adds nothing.
    expect(days([place(true, '2026-05-20')])).toBe(10);
    expect(days([place(true, null)], { hiredOn: '2026-06-01', goneOn: '2026-06-03' })).toBe(3);
    expect(days([place(true, null)], { hiredOn: '2026-06-20', goneOn: '2026-06-25' })).toBe(0);
  });

  it('gives the day of a move to the new place, and adds up two stays', () => {
    const moved = [
      place(true, '2026-06-01'),
      place(false, '2026-06-04'),
      place(true, null, '2026-06-08'),
    ];
    expect(days(moved)).toBe(3 + 3);
    expect(days(moved.map((each) => ({ ...each, here: !each.here })))).toBe(4);
  });

  it('reads the day of an untyped move in the company’s time zone', () => {
    const late = { here: false, placedOn: null, recordedAt: '2026-06-04T22:30:00.000Z' };
    expect(days([place(true, null), late])).toBe(4);
  });

  it('never counts below zero when the typed days are out of order', () => {
    expect(days([place(true, '2026-06-08'), place(false, '2026-06-03')])).toBe(0);
  });
});
