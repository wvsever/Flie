import type { Engagement } from '../api/models';
import { lendingQuestions, projectsToRead, type LendingShift } from './lending-rules';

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
      },
    ]);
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
