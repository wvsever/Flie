import { quarterOf, shiftQuarter } from './contract-quarters';
import { flexiNotes, type FlexiDayWorker } from './flexi-job-rules';
import {
  contractNote,
  minutesOver,
  studentNotes,
  type StudentPlan,
  type StudentQuarter,
} from './student-rules';
import {
  firstRequestDate,
  requestDates,
  requestOpen,
  thirdWorkingDay,
  type DatedRequest,
} from './worker-request-rules';

// The acceptance evidence of BC89, BC90 and BC91; synthetic people and days.
const LEE = '11111111-1111-4111-8111-111111111111';

describe('quarters', () => {
  it('moves over the end of a year', () => {
    expect(quarterOf('2027-06-30')).toBe('2027-Q2');
    expect(shiftQuarter('2027-Q1', -1)).toBe('2026-Q4');
    expect(shiftQuarter('2026-Q4', 1)).toBe('2027-Q1');
    expect(shiftQuarter('2027-Q2', 5)).toBe('2028-Q3');
  });
});

describe('flexi-jobs (BC89)', () => {
  const day = '2027-01-12';
  const site = {
    worksiteId: LEE,
    worksiteLabel: 'Site (demo)',
    startsAt: '07:00',
    endsAt: '15:00',
    construction: 'yes',
  } as const;
  const worker = (over: Partial<FlexiDayWorker> = {}): FlexiDayWorker => ({
    workerId: LEE,
    workerName: 'Lee Example (demo)',
    firstDay: day,
    agreementSignedOn: '2027-01-04',
    checkedQuarters: ['2027-Q1'],
    pensioner: 'yes',
    basicSafety: true,
    shifts: [site],
    starts: [],
    ...over,
  });

  it('says nothing about a pensioner with basic safety training and an agreement', () => {
    expect(flexiNotes(worker(), day, null)).toEqual([]);
    expect(flexiNotes(worker(), day, '06:59')).toEqual([]);
  });

  it('says that no start is recorded from the planned time on', () => {
    expect(flexiNotes(worker(), day, '07:00')).toEqual(['no-start']);
    expect(flexiNotes(worker({ starts: ['2027-01-12T06:10:00Z'] }), day, '12:00')).toEqual([]);
  });

  it('keeps the sector note for a site and out of the yard', () => {
    const yard = { ...site, construction: 'no' } as const;
    for (const pensioner of ['no', 'unknown'] as const) {
      expect(flexiNotes(worker({ pensioner }), day, null)).toEqual(['sector-site']);
      expect(flexiNotes(worker({ pensioner, shifts: [yard] }), day, null)).toEqual([]);
    }
    expect(flexiNotes(worker({ basicSafety: false }), day, null)).toEqual(['sector-site']);
    const unknown = { ...site, construction: 'unknown' } as const;
    expect(flexiNotes(worker({ pensioner: 'no', shifts: [yard, unknown] }), day, null)).toEqual([
      'sector-site',
    ]);
  });

  it('shows an agreement that is missing or dated after the first shift', () => {
    const note = (agreementSignedOn: string | null) =>
      flexiNotes(worker({ agreementSignedOn }), day, null);
    expect(note(null)).toEqual(['agreement-missing']);
    expect(note(day)).toEqual([]);
    expect(note('2027-01-13')).toEqual(['agreement-late']);
  });

  it('counts a check for its own quarter only, and knows when the sector agreement ended', () => {
    expect(flexiNotes(worker(), '2027-04-01', null)).toEqual(['quarter-unchecked']);
    const checked = worker({ checkedQuarters: ['2027-Q2', '2027-Q3'] });
    expect(flexiNotes(checked, '2027-06-30', null)).toEqual([]);
    expect(flexiNotes(checked, '2027-07-01', null)).toEqual(['sector-ended']);
  });
});

describe('student contracts (BC90)', () => {
  const saturday = '2027-07-03';
  const plan = (over: Partial<StudentPlan['students'][number]> = {}, days: string[] = []) =>
    ({
      enabled: true,
      students: [
        {
          workerId: LEE,
          engagementId: LEE,
          startsOn: '2027-07-01',
          endsOn: '2027-08-31',
          firstDay: saturday,
          contractSignedOn: '2027-07-01',
          chairLetterOn: '2027-06-20',
          riskTalkOn: '2027-07-02',
          ...over,
        },
      ],
      basicSafety: [{ workerId: LEE, obtainedOn: '2026-05-01', validUntil: null }],
      unemploymentDays: days,
    }) satisfies StudentPlan;
  const kinds = (read: StudentPlan, ...dates: string[]) =>
    studentNotes(
      read,
      dates.map((date) => ({ workerId: LEE, date })),
    ).map(({ kind }) => kind);

  it('compares the contract with the first shift', () => {
    expect(contractNote('2027-07-01', saturday)).toBeNull();
    expect(contractNote(saturday, saturday)).toBeNull();
    expect(contractNote('2027-07-04', saturday)).toBe('contract-late');
    expect(contractNote(null, saturday)).toBe('contract-missing');
    expect(kinds(plan({ contractSignedOn: '2027-07-04' }), saturday)).toEqual(['contract-late']);
  });

  it('is over from half an hour above the declared hours', () => {
    const line = (approved: number, planned: number): StudentQuarter => ({
      quarter: '2027-Q3',
      hours: 160,
      approvedMinutes: approved * 60,
      plannedMinutes: planned * 60,
    });
    expect(minutesOver(line(142, 18))).toBe(0);
    expect(minutesOver(line(142, 18.5))).toBe(30);
    expect(minutesOver(line(142, 24))).toBe(360);
  });

  it('looks for economic unemployment in the week of the Saturday and the next', () => {
    expect(kinds(plan(), saturday)).toEqual([]);
    for (const date of ['2027-06-28', '2027-07-05', '2027-07-11'])
      expect(kinds(plan({}, [date]), saturday)).toEqual(['saturday-unemployment']);
    for (const date of ['2027-06-27', '2027-07-12'])
      expect(kinds(plan({}, [date]), saturday)).toEqual([]);
  });

  it('asks for the letter, the risk talk and the training on a Saturday only', () => {
    const bare = { ...plan({ chairLetterOn: null, riskTalkOn: '2027-07-04' }), basicSafety: [] };
    expect(kinds(bare, saturday)).toEqual([
      'saturday-letter',
      'saturday-risk-talk',
      'saturday-safety',
    ]);
    expect(kinds(bare, '2027-07-02', '2027-07-05')).toEqual([]);
    // After the engagement the same person is no student any more.
    expect(kinds(bare, '2027-09-04')).toEqual([]);
  });
});

describe('the risk talk of a student (BC90)', () => {
  it('does not accept a talk held after the first day for a later Saturday', () => {
    const read = (riskTalkOn: string): StudentPlan => ({
      enabled: true,
      students: [
        {
          workerId: LEE,
          engagementId: LEE,
          startsOn: '2027-07-01',
          endsOn: null,
          firstDay: '2027-07-03',
          contractSignedOn: '2027-07-01',
          chairLetterOn: '2027-06-20',
          riskTalkOn,
        },
      ],
      basicSafety: [{ workerId: LEE, obtainedOn: '2026-05-01', validUntil: null }],
      unemploymentDays: [],
    });
    const later = [{ workerId: LEE, date: '2027-07-10' }];
    expect(studentNotes(read('2027-07-03'), later)).toEqual([]);
    expect(studentNotes(read('2027-07-07'), later).map(({ kind }) => kind)).toEqual([
      'saturday-risk-talk',
    ]);
  });
});

describe('written requests (BC91)', () => {
  const dates = (over: Partial<DatedRequest>) =>
    requestDates({
      kind: 'time-credit',
      madeOn: '2027-03-10',
      size: 'up-to-10',
      adviserConfirmed: false,
      ...over,
    }).map(({ kind, date }) => `${kind} ${date}`);

  it('gives the answer and postponement days of time credit', () => {
    expect(dates({})).toEqual(['credit-postpone 2027-04-10', 'credit-answer 2027-04-30']);
    expect(dates({ madeOn: '2027-01-31' })).toEqual([
      'credit-postpone 2027-02-28',
      'credit-answer 2027-02-28',
    ]);
    expect(dates({ size: '11-to-19' })).toEqual(['credit-postpone 2027-04-10']);
    expect(dates({ size: null })).toEqual([
      'credit-postpone 2027-04-10',
      'credit-answer-small 2027-04-30',
    ]);
  });

  it('gives a month, or two with fewer than twenty workers, for predictable work', () => {
    const work = { kind: 'predictable-work', madeOn: '2027-01-15' } as const;
    expect(dates(work)).toEqual(['predictable 2027-03-15']);
    expect(dates({ ...work, size: '11-to-19' })).toEqual(['predictable 2027-03-15']);
    expect(dates({ ...work, size: '20-plus' })).toEqual(['predictable 2027-02-15']);
    expect(dates({ ...work, size: null })).toEqual([
      'predictable-large 2027-02-15',
      'predictable-small 2027-03-15',
    ]);
  });

  it('shows the day for a dismissal before an adviser confirmed the rule', () => {
    const letter = { kind: 'dismissal-reasons', madeOn: '2027-03-25', size: null } as const;
    expect(dates(letter)).toEqual(['dismissal 2027-05-30']);
    // Thursday; Friday and Saturday count, Easter Monday 29 March does not.
    expect(thirdWorkingDay('2027-03-25')).toBe('2027-03-30');
    expect(thirdWorkingDay('2027-12-31')).toBe('2028-01-05');
    expect(dates({ ...letter, adviserConfirmed: true })).toEqual(['dismissal 2027-05-30']);
  });

  it('finds the first day of all, and closes a request', () => {
    const request = {
      kind: 'time-credit',
      madeOn: '2027-03-10',
      size: null,
      adviserConfirmed: false,
    } as const;
    expect(firstRequestDate([{ ...request, madeOn: '2027-04-01' }, request])).toBe('2027-04-10');
    // The term of a dismissal letter runs whether or not somebody asked an adviser.
    expect(firstRequestDate([{ ...request, kind: 'dismissal-reasons' }])).toBe('2027-05-13');
    expect(firstRequestDate([])).toBeNull();
    expect(requestOpen({ answeredOn: null, alreadyGiven: true })).toBe(false);
  });
});
