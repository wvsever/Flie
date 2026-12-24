import type { Engagement } from '../api/models';
import {
  lendingQuestions,
  lentOn,
  longerThanAllowed,
  notesFor,
  projectsToRead,
  type LendingShift,
} from './lending-rules';

// BC26, ADR 0047: worked out in the browser from the plan, engagements and project chains.
const engagement = (employerId: string, startsOn = '2026-01-01', endsOn: string | null = null) =>
  ({
    id: `e-${employerId}`,
    workerId: 'w',
    employerId,
    startsOn,
    endsOn,
    postingStatus: 'domestic',
    postingNote: null,
    version: 1,
  }) satisfies Engagement;
const employers = [
  { id: 'own', ownCompany: true },
  { id: 'plasterer', ownCompany: false },
];
const workers = [
  { id: 'w1', engagements: [engagement('own')] },
  { id: 'w2', engagements: [engagement('plasterer')] },
  // Own employee until the 8th, then with the plasterer.
  {
    id: 'w3',
    engagements: [
      engagement('own', '2026-01-01', '2026-12-08'),
      engagement('plasterer', '2026-12-09'),
    ],
  },
];
const sites = [
  { id: 's1', projectId: 'p1' },
  { id: 's2', projectId: 'p2' },
  { id: 's3', projectId: null },
];
const shift = (workerId: string, worksiteId: string, date: string): LendingShift => ({
  workerId,
  workerName: workerId === 'w1' ? 'Ana' : workerId === 'w2' ? 'Bo' : 'Cas',
  worksiteId,
  worksiteLabel: worksiteId,
  date,
});
const withoutOwn = [{ ownCompany: false }, { ownCompany: false }];
const withOwn = [{ ownCompany: false }, { ownCompany: true }];

describe('lending rules', () => {
  it('asks once per own employee and site on a project whose chain lacks the own company', () => {
    const shifts = [
      shift('w1', 's1', '2026-12-08'),
      shift('w1', 's1', '2026-12-07'),
      shift('w1', 's1', '2026-12-10'),
      shift('w2', 's1', '2026-12-07'),
    ];
    const questions = lendingQuestions(
      shifts,
      workers,
      employers,
      sites,
      new Map([['p1', withoutOwn]]),
    );
    expect(questions).toEqual([
      {
        key: 'w1|s1',
        workerId: 'w1',
        workerName: 'Ana',
        worksiteId: 's1',
        worksiteLabel: 's1',
        projectId: 'p1',
        from: '2026-12-07',
        to: '2026-12-10',
        days: 3,
        openDays: 3,
      },
    ]);
  });

  it('counts the planned days no lending note for that worker covers (ADR 0047 amendment)', () => {
    const shifts = ['2026-12-07', '2026-12-08', '2026-12-10'].map((date) =>
      shift('w1', 's1', date),
    );
    const chains = new Map([['p1', withoutOwn]]);
    const note = (workerId: string | null, startsOn: string, endsOn: string) => ({
      workerId,
      startsOn,
      endsOn,
    });
    const open = (notes: ReturnType<typeof note>[]) =>
      lendingQuestions(shifts, workers, employers, sites, chains, notes)[0]?.openDays;
    expect(open([])).toBe(3);
    expect(open([note('w1', '2026-12-07', '2026-12-08')])).toBe(1);
    expect(
      open([note('w1', '2026-12-07', '2026-12-08'), note('w1', '2026-12-10', '2026-12-10')]),
    ).toBe(0);
    // Another worker's note, or one whose link was removed on erasure, answers nothing.
    expect(
      open([note('w2', '2026-12-01', '2026-12-31'), note(null, '2026-12-01', '2026-12-31')]),
    ).toBe(3);
    expect(lentOn([note('w1', '2026-12-07', '2026-12-08')], 'w1', '2026-12-09')).toBe(false);
    expect(
      notesFor(
        [
          note('w1', '2026-12-10', '2026-12-12'),
          note('w1', '2026-11-01', '2026-11-30'),
          note('w1', '2026-12-01', '2026-12-07'),
        ],
        'w1',
        '2026-12-07',
        '2026-12-10',
      ).map((n) => n.startsOn),
    ).toEqual(['2026-12-01', '2026-12-10']);
  });

  it('finds a note longer than the three months of the PC 124 agreement', () => {
    const long = (startsOn: string, endsOn: string) => longerThanAllowed({ startsOn, endsOn });
    expect(long('2027-01-01', '2027-03-31')).toBe(false);
    expect(long('2027-01-01', '2027-04-01')).toBe(true);
    expect(long('2026-11-30', '2027-02-27')).toBe(false);
    expect(long('2026-12-08', '2027-06-08')).toBe(true);
  });

  it('says nothing once the own company is in the chain, or when no chain is recorded or read', () => {
    const shifts = [shift('w1', 's1', '2026-12-07'), shift('w1', 's2', '2026-12-08')];
    expect(lendingQuestions(shifts, workers, employers, sites, new Map([['p1', withOwn]]))).toEqual(
      [],
    );
    expect(lendingQuestions(shifts, workers, employers, sites, new Map([['p1', []]]))).toEqual([]);
    expect(lendingQuestions(shifts, workers, employers, sites, new Map())).toEqual([]);
  });

  it('follows the engagement in force on each day and ignores sites without a project', () => {
    const shifts = [
      shift('w3', 's1', '2026-12-08'),
      shift('w3', 's1', '2026-12-09'),
      shift('w1', 's3', '2026-12-09'),
    ];
    const questions = lendingQuestions(
      shifts,
      workers,
      employers,
      sites,
      new Map([['p1', withoutOwn]]),
    );
    expect(questions.map((q) => [q.key, q.days, q.from])).toEqual([['w3|s1', 1, '2026-12-08']]);
  });

  it('reads only the chains of projects where an own employee is planned', () => {
    const shifts = [
      shift('w2', 's2', '2026-12-07'),
      shift('w1', 's1', '2026-12-07'),
      shift('w1', 's3', '2026-12-07'),
      shift('w3', 's2', '2026-12-10'),
    ];
    expect(projectsToRead(shifts, workers, employers, sites)).toEqual(['p1']);
  });
});
