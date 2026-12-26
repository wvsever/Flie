import { describe, expect, it } from 'vitest';
import { apprenticeNotes } from '../../../frontend/src/app/pages/apprentice-rules';
import { APPRENTICE_DAY_NOTES, apprenticeDayNotes } from '../../src/domain/apprentice-day';
import { APPRENTICE_KINDS, type Apprentice } from '../../src/domain/apprentices';
import { addDays } from '../../src/domain/timesheets';

// BC75, ADR 0144 amendment: the supervisor's notes come from the server, the office's from the
// browser. A rule changed on one side only fails here. Synthetic data.
const TIMES = ['05:00', '07:00', '12:00', '15:30', '17:00', '20:00', '21:00'];

describe('the notes a supervisor gets for a day', () => {
  it('are those the office reads for that day, for every day of a year', () => {
    let seed = 11;
    const next = (n: number): number => (seed = (seed * 48_271) % 2_147_483_647) % n;
    const seen = new Set<string>();
    for (let day = 0; day < 365; day += 1) {
      const date = addDays('2026-12-25', day);
      const time = () => TIMES[next(TIMES.length)] ?? '';
      const shifts = ['an', 'an', 'bo', 'mia'].map((workerId) => ({
        workerId,
        worksiteId: `s${next(2)}`,
        date,
        startsAt: time(),
        endsAt: time(),
      }));
      const record = (workerId: string): Apprentice => ({
        workerId,
        mentorWorkerId: next(3) === 0 ? null : 'mia',
        kind: APPRENTICE_KINDS[next(3)] ?? 'student',
        startsOn: addDays(date, next(4) - 2),
        endsOn: next(2) === 0 ? null : addDays(date, next(4) + 1),
        schoolDays: [1 + next(6)],
        adultOn: next(2) === 0 ? null : addDays(date, next(3)),
      });
      const records = [record('an'), record('bo')];
      const notes = apprenticeDayNotes(records, shifts, date);
      for (const { kind } of notes) seen.add(kind);
      expect(notes, date).toEqual(
        apprenticeNotes(records, shifts)
          .filter(({ kind }) => (APPRENTICE_DAY_NOTES as readonly string[]).includes(kind))
          .map(({ workerId, kind }) => ({ workerId, kind })),
      );
    }
    expect([...seen].sort()).toEqual([...APPRENTICE_DAY_NOTES].sort());
  });

  it('say nothing about a worker without a record', () => {
    const shift = { workerId: 'an', worksiteId: 's', startsAt: '05:00', endsAt: '21:00' };
    expect(apprenticeDayNotes([], [shift], '2026-12-25')).toEqual([]);
  });
});
