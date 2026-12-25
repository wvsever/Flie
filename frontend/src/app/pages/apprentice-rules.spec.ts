import {
  apprenticeNotes,
  endsSoon,
  type Apprentice,
  type ApprenticeShift,
} from './apprentice-rules';

// BC75, ADR 0144; synthetic data. 4 January 2027 is a Monday.
const record = (over: Partial<Apprentice> = {}): Apprentice => ({
  workerId: 'lee',
  mentorWorkerId: 'mia',
  kind: 'alternating',
  startsOn: '2026-09-01',
  endsOn: '2027-06-30',
  schoolDays: [1, 2],
  adultOn: null,
  ...over,
});
const shift = (
  date: string,
  startsAt = '07:00',
  endsAt = '15:30',
  workerId = 'lee',
  worksiteId = 'north',
): ApprenticeShift => ({ workerId, worksiteId, date, startsAt, endsAt });
const mentor = (date: string, worksiteId = 'north'): ApprenticeShift =>
  shift(date, '07:00', '15:30', 'mia', worksiteId);
const notes = (one: Apprentice, shifts: ApprenticeShift[]): Record<string, readonly string[]> =>
  Object.fromEntries(apprenticeNotes([one], shifts).map(({ kind, dates }) => [kind, dates]));

describe('apprenticeNotes', () => {
  it('names a school day, and a mentor who is away or on another site', () => {
    const shifts = ['2027-01-04', '2027-01-06', '2027-01-07', '2027-01-08'].map((day) =>
      shift(day),
    );
    expect(
      notes(record(), [
        ...shifts,
        mentor('2027-01-04'),
        mentor('2027-01-06'),
        mentor('2027-01-07', 'south'),
      ]),
    ).toEqual({ 'school-day': ['2027-01-04'], 'mentor-absent': ['2027-01-07', '2027-01-08'] });
  });

  it('asks a mentor of an apprentice only', () => {
    const shifts = [shift('2027-01-06')];
    expect(notes(record({ mentorWorkerId: null }), shifts)).toEqual({
      'no-mentor': ['2027-01-06'],
    });
    expect(notes(record({ mentorWorkerId: null, kind: 'student' }), shifts)).toEqual({});
  });

  it('names a shift just outside the agreement, not one long after it', () => {
    const one = record({ mentorWorkerId: null, kind: 'student', endsOn: '2027-01-05' });
    expect(notes(one, [shift('2027-01-06'), shift('2027-03-03')])).toEqual({
      outside: ['2027-01-06'],
    });
  });

  it('stops the rules for minors on the eighteenth birthday, during the agreement', () => {
    const one = record({
      mentorWorkerId: null,
      kind: 'young-worker',
      schoolDays: [],
      adultOn: '2027-01-07',
    });
    const long = ['2027-01-06', '2027-01-07'].map((day) => shift(day, '06:00', '16:00'));
    expect(notes(one, long)).toEqual({ 'day-hours': ['2027-01-06'] });
    expect(notes({ ...one, adultOn: null }, long)).toEqual({});
  });

  it('checks a minor’s week, Sunday, night and rest, with the break taken off', () => {
    const one = record({
      mentorWorkerId: null,
      kind: 'young-worker',
      schoolDays: [],
      adultOn: '2028-01-01',
    });
    const week = [4, 5, 6, 7, 8].map((day) => shift(`2027-01-0${day}`, '07:00', '16:00'));
    expect(notes(one, week)).toEqual({});
    expect(notes(one, [...week, shift('2027-01-09', '08:00', '12:00')])).toEqual({
      'week-hours': ['2027-01-09'],
      saturday: ['2027-01-09'],
    });
    expect(
      notes(one, [shift('2027-01-09', '13:00', '20:30'), shift('2027-01-10', '07:00', '11:00')]),
    ).toEqual({
      sunday: ['2027-01-10'],
      saturday: ['2027-01-09'],
      night: ['2027-01-09'],
      rest: ['2027-01-10'],
    });
    // Easter Monday; the day itself is no Saturday or Sunday.
    expect(notes(one, [shift('2027-03-29')])).toEqual({ holiday: ['2027-03-29'] });
    expect(notes({ ...one, adultOn: null }, [shift('2027-03-29')])).toEqual({});
  });
});

it('says an agreement ends soon from 60 days before', () => {
  expect(endsSoon({ endsOn: '2027-03-01' }, '2026-12-31')).toBe(true);
  expect(endsSoon({ endsOn: '2027-03-01' }, '2026-12-30')).toBe(false);
  expect(endsSoon({ endsOn: '2027-03-01' }, '2027-03-02')).toBe(false);
  expect(endsSoon({ endsOn: null }, '2027-03-02')).toBe(false);
});
