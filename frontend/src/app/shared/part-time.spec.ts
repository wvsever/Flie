import {
  deviations,
  hoursAtDawn,
  keepsLongEnough,
  lastNoticeDay,
  noticeOf,
  parseWeeklyHours,
  weeklyHoursText,
  type PlannedDay,
  type RecordedSession,
} from './part-time';

// BC55, ADR 0124; synthetic data.
const ZONE = 'Europe/Brussels';
const shift = (startsAt: string, endsAt: string) => ({ startsAt, endsAt });
const planned = (
  date: string,
  ...versions: [string, ReturnType<typeof shift>[]][]
): PlannedDay => ({
  workerId: 'lena',
  date,
  versions: versions.map(([publishedAt, shifts]) => ({ publishedAt, shifts })),
});
type Entry = RecordedSession['events'][number];
const session = (
  date: string,
  from: string,
  to: string,
  events: Entry[] = [],
): RecordedSession => ({
  date,
  startedAt: `${from}:00.000Z`,
  endedAt: to === '' ? null : `${to}:00.000Z`,
  workedMs: 0,
  breakMs: 0,
  events,
});

describe('last day for notice', () => {
  it('leaves seven full working days before a Thursday shift', () => {
    expect(lastNoticeDay('2027-01-21', 7, [])).toBe('2027-01-11');
    expect(lastNoticeDay('2027-01-21', 3, [])).toBe('2027-01-15');
  });

  it('passes over public holidays and the company’s days off', () => {
    // Easter Monday 29 March 2027 is no working day.
    expect(lastNoticeDay('2027-04-01', 3, [])).toBe('2027-03-25');
    expect(lastNoticeDay('2027-01-21', 7, [{ startsOn: '2027-01-14', endsOn: '2027-01-15' }])).toBe(
      '2027-01-07',
    );
  });
});

describe('notice of a schedule', () => {
  const day = planned(
    '2027-01-21',
    ['2027-01-11T22:30:00.000Z', [shift('08:00', '14:00')]],
    ['2027-01-12T22:30:00.000Z', [shift('09:00', '14:00')]],
    ['2027-01-13T08:00:00.000Z', [shift('09:00', '14:00')]],
    ['2027-01-20T08:00:00.000Z', []],
  );

  it('dates each change on the company’s clock and marks what came late', () => {
    expect(noticeOf(day, 7, [], ZONE)).toMatchObject({
      lastDay: '2027-01-11',
      late: true,
      steps: [
        { kind: 'planned', publishedOn: '2027-01-11', hours: '08:00–14:00', late: false },
        { kind: 'changed', publishedOn: '2027-01-12', hours: '09:00–14:00', late: true },
        { kind: 'cancelled', publishedOn: '2027-01-20', hours: '', late: true },
      ],
    });
  });

  it('compares with the plan as it stood when the day began', () => {
    const moved = planned(
      '2027-01-21',
      ['2027-01-08T08:00:00.000Z', [shift('08:00', '14:00')]],
      ['2027-01-20T23:30:00.000Z', [shift('10:00', '14:00')]],
    );
    // Published at 00:30 on the day itself, in Belgium.
    expect(hoursAtDawn(moved, ZONE)).toEqual([shift('08:00', '14:00')]);
  });
});

describe('deviations from the schedule', () => {
  const plan = (date: string, ...shifts: ReturnType<typeof shift>[]): PlannedDay =>
    planned(date, ['2027-01-04T08:00:00.000Z', shifts]);

  it('lists what differs, how much, and entries that were not made at the moment itself', () => {
    const entry = (type: Entry['type'], at: string, origin: Entry['origin']): Entry => ({
      type,
      occurredAt: `${at}:00.000Z`,
      receivedAt: `${at}:00.000Z`,
      origin,
    });
    const rows = deviations(
      [
        plan('2027-01-18', shift('08:00', '14:00')),
        plan('2027-01-19', shift('08:00', '14:00')),
        plan('2027-01-20', shift('08:00', '14:00')),
        plan('2027-01-22', shift('08:00', '14:00')),
      ],
      [
        session('2027-01-18', '2027-01-18T07:00', '2027-01-18T14:30', [
          entry('start', '2027-01-18T07:00', 'live'),
          entry('break', '2027-01-18T11:00', 'later'),
          entry('resume', '2027-01-18T11:30', 'live'),
          entry('stop', '2027-01-18T14:30', 'correction'),
        ]),
        session('2027-01-19', '2027-01-19T07:00', '2027-01-19T13:00'),
        session('2027-01-21', '2027-01-21T21:00', '2027-01-22T01:00'),
        session('2027-01-22', '2027-01-22T06:45', ''),
      ],
      ZONE,
      '2027-01-22',
    );
    expect(rows.map((row) => [row.date, row.kind, row.startDiff, row.endDiff])).toEqual([
      ['2027-01-18', 'differs', 0, 90],
      ['2027-01-19', 'same', 0, 0],
      ['2027-01-20', 'not-recorded', 0, 0],
      ['2027-01-21', 'not-planned', 0, 0],
      ['2027-01-22', 'running', -15, 0],
    ]);
    expect(rows[0]).toMatchObject({
      later: true,
      corrected: true,
      recorded: [{ start: '08:00', end: '15:30', breaks: ['12:00–12:30'] }],
    });
  });

  it('counts an end after midnight with the day the work started, and no day to come', () => {
    const rows = deviations(
      [plan('2027-01-18', shift('18:00', '23:00')), plan('2027-01-20', shift('08:00', '12:00'))],
      [session('2027-01-18', '2027-01-18T17:00', '2027-01-18T23:30')],
      ZONE,
      '2027-01-18',
    );
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ kind: 'differs', endDiff: 90 });
  });
});

describe('typed values', () => {
  it('reads weekly hours as decimals or as hours and minutes', () => {
    expect(['24', '24,5', '24.75', '19:20', '40'].map(parseWeeklyHours)).toEqual([
      1440, 1470, 1485, 1160, 2400,
    ]);
    for (const text of ['', '0', '41', '24:60', '-3', 'ten'])
      expect(parseWeeklyHours(text)).toBeNull();
    expect(weeklyHoursText(1160)).toBe('19:20');
  });

  it('warns below six years, and when no period is set', () => {
    expect([null, 5, 6].map(keepsLongEnough)).toEqual([false, false, true]);
  });
});
