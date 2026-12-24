import {
  hoursInWeek,
  isoWeekday,
  normalWeekFromWorkRules,
  planWeekNotes,
  type PlannedShift,
  type WorkRulesFramework,
  type WorkRulesHours,
} from './work-rules';

// BC41, ADR 0063: the ticket's synthetic company records "Mon–Fri, 06:00–19:00, 4–9 h a day,
// 40/45 h a week" (Work Rules Act, art. 6, § 1, 1°, as replaced by the Act of 18 May 2026).
const monday = '2026-12-07';
const hours: WorkRulesFramework = {
  days: [1, 2, 3, 4, 5],
  windowStart: '06:00',
  windowEnd: '19:00',
  minDailyMinutes: 240,
  maxDailyMinutes: 540,
  normalWeeklyMinutes: 2400,
  maxWeeklyMinutes: 2700,
};
const framework: WorkRulesHours = { id: 'a1', startsOn: '2026-06-01', hours, reference: null };

let n = 0;
const shift = (date: string, startsAt: string, endsAt: string, who = 'w1'): PlannedShift => ({
  id: `s${String(++n)}`,
  workerId: who,
  workerName: who === 'w1' ? 'Ada Synthetic' : 'Ben Example',
  date,
  startsAt,
  endsAt,
});

describe('work rules hours on the plan', () => {
  it('names the weekday of a local date', () => {
    expect(isoWeekday('2026-12-07')).toBe(1);
    expect(isoWeekday('2026-12-12')).toBe(6);
    expect(isoWeekday('2026-12-13')).toBe(7);
  });

  it('notes an early start, a Saturday, a 10-hour day and a week above the maximum', () => {
    const tuesday = shift('2026-12-08', '05:30', '14:00');
    const saturday = shift('2026-12-12', '07:00', '15:00');
    const notes = planWeekNotes([framework], monday, [
      shift('2026-12-07', '07:00', '16:00'),
      tuesday,
      shift('2026-12-09', '06:00', '16:00'),
      shift('2026-12-10', '07:00', '16:00'),
      shift('2026-12-11', '07:00', '16:00'),
      saturday,
    ]);
    expect(notes.map((note) => [note.kind, note.date])).toEqual([
      ['early', '2026-12-08'],
      ['daily-max', '2026-12-09'],
      ['day', '2026-12-12'],
      ['weekly-max', monday],
    ]);
    expect(notes[0]).toMatchObject({ shiftId: tuesday.id, limit: '06:00' });
    expect(notes[1]).toMatchObject({ minutes: 600, limitMinutes: 540 });
    expect(notes[2]).toMatchObject({ shiftId: saturday.id });
    // 9 + 8.5 + 10 + 9 + 9 + 8 hours planned against 45.
    expect(notes[3]).toMatchObject({ minutes: 53.5 * 60, limitMinutes: 2700 });
  });

  it('checks a shorter Friday against its own hours, and asks no more than they allow', () => {
    const friday = {
      ...framework,
      hours: {
        ...hours,
        minDailyMinutes: 480,
        dayWindows: [{ day: 5, windowStart: '07:00', windowEnd: '13:00' }],
      },
    };
    const kinds = (endsAt: string): string[] =>
      planWeekNotes([friday], monday, [shift('2026-12-11', '07:00', endsAt)]).map((n) => n.kind);
    expect(kinds('13:00')).toEqual([]);
    expect(kinds('15:00')).toEqual(['late']);
    expect(kinds('12:00')).toEqual(['daily-min']);
    expect(planWeekNotes([friday], monday, [shift('2026-12-10', '06:00', '15:00')])).toEqual([]);
  });

  it('notes an end after the window and adds two shifts of one day together', () => {
    const notes = planWeekNotes([framework], monday, [
      shift('2026-12-07', '06:00', '11:00', 'w2'),
      shift('2026-12-07', '12:00', '19:30', 'w2'),
    ]);
    expect(notes.map((note) => note.kind)).toEqual(['late', 'daily-max']);
    expect(notes[1]).toMatchObject({ minutes: 750 });
  });

  it('makes no note inside the hours, with nothing recorded, or once they are cleared', () => {
    const inside = [shift('2026-12-07', '07:00', '15:00'), shift('2026-12-12', '07:00', '15:00')];
    expect(planWeekNotes([framework], monday, inside.slice(0, 1))).toEqual([]);
    expect(planWeekNotes([], monday, inside)).toEqual([]);
    const cleared: WorkRulesHours = {
      id: 'a2',
      startsOn: monday,
      hours: null,
      reference: null,
    };
    expect(planWeekNotes([framework, cleared], monday, inside)).toEqual([]);
    expect(hoursInWeek([framework, cleared], monday)).toBe(false);
    expect(hoursInWeek([framework], monday)).toBe(true);
    expect(hoursInWeek([], monday)).toBe(false);
  });

  it('checks each day against the value in force that day', () => {
    const later: WorkRulesHours = {
      ...framework,
      id: 'a3',
      startsOn: '2026-12-10',
      hours: { ...hours, days: [1, 2, 3, 4, 5, 6] },
    };
    const notes = planWeekNotes([framework, later], monday, [
      shift('2026-12-12', '07:00', '15:00'),
    ]);
    expect(notes).toEqual([]);
  });

  it('gives a normal week below 40 hours to the working-time notes, until the next value', () => {
    const short: WorkRulesHours = {
      ...framework,
      id: 'b1',
      startsOn: '2026-09-01',
      hours: { ...hours, normalWeeklyMinutes: 38 * 60 },
    };
    const cleared: WorkRulesHours = {
      id: 'b2',
      startsOn: '2027-01-01',
      hours: null,
      reference: null,
    };
    expect(normalWeekFromWorkRules([cleared, framework, short])).toEqual([
      {
        id: 'work-rules-b1',
        kind: 'normal-week',
        workerId: null,
        startsOn: '2026-09-01',
        endsOn: '2026-12-31',
        weeklyMinutes: 38 * 60,
        reference: null,
      },
    ]);
  });
});
