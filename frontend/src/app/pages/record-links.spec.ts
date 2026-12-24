import type { SafetyQualification } from '../api/models';
import { mentorFor, type Apprentice } from './apprentice-rules';
import { learnersOn } from './team-learners';
import { attendees, trainingNeeds } from './training-links';
import type { Training } from './training-rules';

// ADR 0180: what one list of worker records says to another page; synthetic data.
const apprentice = (over: Partial<Apprentice> = {}): Apprentice => ({
  workerId: 'an',
  mentorWorkerId: 'mia',
  kind: 'alternating',
  startsOn: '2026-09-01',
  endsOn: '2027-06-30',
  schoolDays: [],
  adultOn: null,
  ...over,
});
const qualification = (over: Partial<SafetyQualification> = {}): SafetyQualification =>
  ({
    workerId: 'an',
    kind: 'forklift',
    label: null,
    obtainedOn: '2022-01-10',
    validUntil: '2027-01-10',
    exemptionReason: null,
    ...over,
  }) as SafetyQualification;

describe('learnersOn', () => {
  const students = {
    records: [{ engagementId: 'g1' }],
    engagements: [
      { id: 'g1', workerId: 'bo', startsOn: '2026-07-01', endsOn: '2026-08-31' },
      { id: 'g2', workerId: 'cy', startsOn: '2026-07-01', endsOn: null },
    ],
  };
  const on = (date: string, apprentices: Apprentice[] = []): string[] => [
    ...learnersOn({ students, apprentices }, date),
  ];

  it('names a student only through an engagement with a student contract, on its days', () => {
    expect(on('2026-08-31')).toEqual(['bo']);
    expect(on('2026-09-01')).toEqual([]);
  });

  it('names learners and student apprentices, but not a young worker', () => {
    expect(on('2026-10-01', [apprentice()])).toEqual(['an']);
    expect(on('2026-10-01', [apprentice({ kind: 'student', endsOn: null })])).toEqual(['an']);
    expect(on('2026-10-01', [apprentice({ kind: 'young-worker' })])).toEqual([]);
    expect(on('2026-08-31', [apprentice()])).toEqual(['bo']);
  });

  it('names nobody from a list it could not read', () => {
    expect([...learnersOn({ students: null, apprentices: null }, '2026-10-01')]).toEqual([]);
  });
});

describe('mentorFor', () => {
  it('gives the mentor of the agreement that covers the day or starts next', () => {
    const later = apprentice({ mentorWorkerId: 'lou', startsOn: '2027-09-01', endsOn: null });
    expect(mentorFor([later, apprentice()], 'an', '2026-12-24')).toBe('mia');
    expect(mentorFor([later, apprentice()], 'an', '2027-08-01')).toBe('lou');
    expect(mentorFor([apprentice({ mentorWorkerId: null })], 'an', '2026-12-24')).toBeNull();
    expect(mentorFor([apprentice()], 'bo', '2026-12-24')).toBeNull();
  });
});

describe('attendees', () => {
  const training = {
    startsOn: '2026-11-02',
    endsOn: '2026-11-03',
    attendance: [
      { workerId: 'an', date: '2026-11-03', minutes: 480 },
      { workerId: 'an', date: '2026-11-02', minutes: 240 },
      { workerId: 'bo', date: '2026-11-02', minutes: 480 },
    ],
  } as unknown as Training;

  it('adds up the days and marks who already has one of that kind from this training', () => {
    const records = [
      qualification({ workerId: 'bo', obtainedOn: '2026-11-02' }),
      qualification({ workerId: 'an', obtainedOn: '2020-11-02' }),
    ];
    expect(attendees(training, records, 'forklift')).toEqual([
      { workerId: 'an', lastDay: '2026-11-03', minutes: 720, recorded: false },
      { workerId: 'bo', lastDay: '2026-11-02', minutes: 480, recorded: true },
    ]);
    expect(attendees(training, records, 'crane').some(({ recorded }) => recorded)).toBe(false);
  });
});

describe('trainingNeeds', () => {
  const TODAY = '2026-12-24';
  const active = new Set(['an', 'bo']);
  const needs = (records: SafetyQualification[]): [string, string[]][] =>
    trainingNeeds(records, active, TODAY).map(({ kind, people }) => [
      kind,
      people.map(({ workerId }) => workerId),
    ]);

  it('names active workers whose last record ends soon or ended in the past year', () => {
    expect(
      needs([
        qualification(),
        qualification({ workerId: 'bo', validUntil: '2026-02-01' }),
        qualification({ workerId: 'gone' }),
        qualification({ kind: 'crane', validUntil: '2025-12-01' }),
        qualification({ kind: 'first-aid', validUntil: '2027-04-01' }),
      ]),
    ).toEqual([['forklift', ['bo', 'an']]]);
  });

  it('is silent once a newer record runs on or has no last day', () => {
    expect(needs([qualification(), qualification({ validUntil: '2031-12-01' })])).toEqual([]);
    expect(needs([qualification({ validUntil: null }), qualification()])).toEqual([]);
  });

  it('keeps courses recorded as other apart by name', () => {
    const other = (label: string) => qualification({ kind: 'other', label });
    expect(needs([other('Asbestos (demo)'), other('Lifting (demo)')])).toHaveLength(2);
  });
});
