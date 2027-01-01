import type { StudentList } from '../pages/team-learners';
import { must } from '../testing/must';
import {
  byHours,
  correctionDay,
  mealCsv,
  vouchersGiven,
  mealRows,
  monthsOf,
  quarterToCorrect,
  type MealLists,
  type WorkedDays,
} from './meal-days';

// BC35, ADR 0118 amendment; synthetic data.
const AN = '11111111-1111-4111-8111-111111111111';
const BO = '22222222-2222-4222-8222-222222222222';
const CY = '33333333-3333-4333-8333-333333333333';
const person = (
  workerId: string,
  workerName: string,
  employer: 'own' | 'agency' | null,
  startsOn = '2026-01-01',
  endsOn: string | null = null,
) => ({ workerId, workerName, employer, startsOn, endsOn });
const day = (workerId: string, date: string, waiting = false) => ({
  workerId,
  date,
  minutes: waiting ? 0 : 480,
  waiting,
});
const list = (workerId: string, startsOn: string, endsOn: string | null): StudentList => ({
  records: [{ engagementId: 'e1' }],
  engagements: [
    { id: 'e1', workerId, startsOn, endsOn },
    // Without a record on the list, so it names nobody.
    { id: 'e2', workerId: AN, startsOn: '2026-01-01', endsOn: null },
  ],
});
const lists = (overrides: Partial<MealLists> = {}): MealLists => ({
  students: null,
  flexi: null,
  categories: {
    engagements: [AN, BO].map((workerId) => ({
      workerId,
      startsOn: '2026-01-01',
      endsOn: null,
      workerCategory: 'manual' as const,
    })),
    manualCommittee: [{ committee: '124', startsOn: '2020-01-01' }],
  },
  ...overrides,
});
const months: readonly WorkedDays[] = [
  {
    month: '2026-07',
    days: [day(AN, '2026-07-01'), day(BO, '2026-07-01'), day(AN, '2026-07-02')],
    people: [person(AN, 'An "A" (demo)', 'own'), person(BO, 'Bo (demo)', 'own')],
  },
  { month: '2026-08', days: [], people: [] },
  {
    month: '2026-09',
    days: [day(AN, '2026-09-01'), day(AN, '2026-09-28', true), day(CY, '2026-09-01')],
    people: [person(AN, 'An "A" (demo)', 'own'), person(CY, 'Cy (demo)', 'agency')],
  },
];

describe('days for meal vouchers', () => {
  it('knows the months of a quarter and the day the number must be right', () => {
    expect(monthsOf('2026-Q3')).toEqual(['2026-07', '2026-08', '2026-09']);
    expect(['2026-Q2', '2026-Q3', '2026-Q4', '2027-Q1'].map(correctionDay)).toEqual([
      '2026-07-31',
      '2026-10-31',
      '2027-01-31',
      '2027-04-30',
    ]);
  });

  it('names the quarter to put right only in the month after it', () => {
    expect(['2027-01-31', '2027-02-01', '2026-12-29', '2026-10-01'].map(quarterToCorrect)).toEqual([
      '2026-Q4',
      null,
      null,
      '2026-Q3',
    ]);
  });

  it('counts approved days of the own workers, and keeps waiting days apart', () => {
    const { rows, unknown } = mealRows('2026-Q3', months, lists());
    expect(rows.map(({ name, months: m, days, waiting }) => [name, m, days, waiting])).toEqual([
      ['An "A" (demo)', [2, 0, 1], 3, 1],
      ['Bo (demo)', [1, 0, 0], 1, 0],
    ]);
    expect(rows.flatMap((row) => row.notes)).toEqual([]);
    expect(unknown).toEqual([]);
  });

  it('names a worker without an engagement on the day instead of dropping them', () => {
    const [first] = months;
    const read = [
      { ...must(first), people: [person(AN, 'An', 'own', '2026-07-02'), person(BO, 'Bo', null)] },
    ];
    const { rows, unknown } = mealRows('2026-Q3', read, lists());
    expect(rows.map((row) => [row.name, row.days])).toEqual([['An', 1]]);
    expect(unknown).toEqual(['An', 'Bo']);
  });

  it('says on how many days the agreement may not apply, one reason a day', () => {
    const notes = (overrides: Partial<MealLists>) =>
      mealRows('2026-Q3', months, lists(overrides)).rows[0]?.notes;
    expect(notes({ students: list(AN, '2026-07-01', '2026-07-31') })).toEqual([
      { kind: 'student', days: 2 },
    ]);
    expect(notes({ flexi: list(AN, '2026-09-01', null) })).toEqual([{ kind: 'flexi', days: 1 }]);
    expect(notes({ categories: null })).toEqual([{ kind: 'unknown-staff', days: 3 }]);
    expect(
      notes({
        categories: {
          engagements: [
            { workerId: AN, startsOn: '2026-01-01', endsOn: null, workerCategory: 'other' },
          ],
          manualCommittee: [],
        },
      }),
    ).toEqual([{ kind: 'other-staff', days: 3 }]);
  });

  it('counts by hours, rounded up and never above the maximum', () => {
    expect(byHours(480 * 3, { dailyHours: 7.6, maximumDays: 65 })).toBe(4);
    expect(byHours(456 * 3, { dailyHours: 7.6, maximumDays: 65 })).toBe(3);
    expect(byHours(480 * 70, { dailyHours: 8, maximumDays: 65 })).toBe(65);
    expect(byHours(0, { dailyHours: 8, maximumDays: 65 })).toBe(0);
  });

  it('reads a pasted list of vouchers, in any order of names, and adds up months', () => {
    const { rows } = mealRows('2026-Q3', months, lists());
    const [an, bo] = rows.map((row) => row.workerId);
    const given = vouchersGiven('(demo) "A", An;2\r\nán a demo\t1,00\n\nBo demo: 0\n', rows);
    expect([...given.counts]).toEqual([
      [an, 3],
      [bo, 0],
    ]);
    expect(given.unread).toEqual([]);
    const [, first, second] = mealCsv('2026-Q3', rows, null, given).split('\r\n');
    expect(first).toContain('"24.00","3","0","1"');
    expect(second).toContain('"0","-1","0"');
  });

  it('places no line without a name and a number, or with a name two workers share', () => {
    const { rows } = mealRows('2026-Q3', months, lists());
    const twins = rows.map((row) => ({ ...row, name: 'Bo Same' }));
    expect(vouchersGiven('Worker\n12\nCy 4\n7 Bo demo 3', rows)).toEqual({
      counts: new Map(),
      unread: ['Worker', '12', 'Cy 4', '7 Bo demo 3'],
    });
    const shared = vouchersGiven('Same Bo 3', twins);
    expect(shared.counts.size).toBe(0);
    expect(shared.unread).toEqual(['Same Bo 3']);
    expect(mealCsv('2026-Q3', twins, null, shared)).toContain('"24.00","","","1"');
  });

  it('writes one line per worker, with the hours column only when that method is used', () => {
    const { rows } = mealRows('2026-Q3', months, lists({ categories: null }));
    const [header, first] = mealCsv('2026-Q3', rows, null).split('\r\n');
    expect(header).not.toContain('vouchers by hours');
    expect(first).toBe(
      `"${AN}","An ""A"" (demo)","2026-Q3","2","0","1","3","24.00","1","unknown-staff: 3"`,
    );
    expect(mealCsv('2026-Q3', rows, { dailyHours: 8, maximumDays: 65 })).toContain(
      '"vouchers by hours"',
    );
  });
});
