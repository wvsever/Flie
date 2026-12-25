import {
  dayOff,
  hireDays,
  insurerDay,
  loadTotals,
  paperMark,
  stillOnHire,
  taskDay,
  tasksDueEarly,
  tasksOf,
  type CompanyPaper,
  type DamageFile,
  type OfficeTask,
  type Tool,
  type VehicleLoad,
} from './office-rules';
import { parseCents, parseThousandths } from './register-form';

const TODAY = '2026-12-24';
const paper = (over: Partial<CompanyPaper>): CompanyPaper => ({
  id: 'p1',
  version: 1,
  kind: 'insurance',
  name: 'Policy',
  otherParty: null,
  reference: null,
  startsOn: null,
  endsOn: null,
  noticeBy: null,
  keptAt: null,
  sentTo: null,
  sentOn: null,
  closedOn: null,
  replacesId: null,
  ...over,
});
const tool = (over: Partial<Tool>): Tool => ({
  id: 't1',
  version: 1,
  kind: 'machine',
  name: 'Digger',
  identifier: null,
  ownership: 'hired',
  owner: null,
  worksiteId: null,
  vehicleId: null,
  placedOn: null,
  hiredOn: null,
  hireEndsOn: null,
  dayCostCents: null,
  goneOn: null,
  conformity: 'unknown',
  conformityPlace: null,
  nextInspectionOn: null,
  ...over,
});

describe('office rules', () => {
  it.each([
    [{}, null],
    [{ endsOn: '2027-01-23' }, 'endsSoon'],
    [{ endsOn: '2027-01-24' }, null],
    [{ endsOn: '2026-12-24' }, 'endsSoon'],
    [{ endsOn: '2026-12-23' }, 'ended'],
    [{ endsOn: '2027-06-30', noticeBy: '2027-01-10' }, 'noticeSoon'],
    [{ endsOn: '2027-06-30', noticeBy: '2026-12-01' }, 'noticePassed'],
    [{ endsOn: '2026-12-01', closedOn: '2026-12-02' }, 'closed'],
  ] as const)('marks a paper with %j as %s', (over, mark) => {
    expect(paperMark(paper(over), [], TODAY)).toBe(mark);
  });

  it('stops marking a renewed paper', () => {
    const old = paper({ endsOn: '2026-12-01' });
    expect(paperMark(old, [old, paper({ id: 'p2', replacesId: 'p1' })], TODAY)).toBe('renewed');
  });

  it('lists a yearly task in its years, on a day that exists', () => {
    const task: OfficeTask = {
      id: 'k',
      version: 1,
      name: 'Accounts',
      dueMonth: 2,
      dueDay: 29,
      firstYear: 2026,
      lastYear: 2028,
    };
    expect([2025, 2026, 2028, 2029].map((year) => tasksOf([task], year).length)).toEqual([
      0, 1, 1, 0,
    ]);
    expect([taskDay(task, 2027), taskDay(task, 2028)]).toEqual(['2027-02-28', '2028-02-29']);
    expect(taskDay({ ...task, dueDay: null, dueMonth: null }, 2027)).toBeNull();
  });

  it('names a line of next January from 30 days before it, until it is ticked', () => {
    const task: OfficeTask = {
      id: 'k1',
      version: 1,
      name: 'Union premium',
      dueMonth: 1,
      dueDay: 10,
      firstYear: 2025,
      lastYear: null,
    };
    const early = (today: string, ticks: { year: number; taskId: string }[] = []) =>
      tasksDueEarly([task, { ...task, lastYear: 2025 }], ticks, today).length;
    expect([early('2025-12-10'), early('2025-12-11'), early('2026-01-02')]).toEqual([0, 1, 0]);
    expect(early('2025-12-20', [{ year: 2025, taskId: 'k1' }])).toBe(1);
    expect(early('2025-12-20', [{ year: 2026, taskId: 'k1' }])).toBe(0);
  });

  it('counts hire days with both ends and lists what is still on hire, first end first', () => {
    expect(hireDays(tool({ hiredOn: '2026-12-20' }), TODAY)).toBe(5);
    expect(hireDays(tool({ hiredOn: '2026-12-25' }), TODAY)).toBeNull();
    const tools = [
      tool({ id: 'open' }),
      tool({ id: 'later', hireEndsOn: '2027-01-02' }),
      tool({ id: 'first', hireEndsOn: '2026-12-27' }),
      tool({ id: 'back', goneOn: '2026-12-01' }),
      tool({ id: 'own', ownership: 'own' }),
    ];
    expect(stillOnHire(tools).map(({ id }) => id)).toEqual(['first', 'later', 'open']);
  });

  it('notes weekend days and Belgian public holidays', () => {
    expect(
      ['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27', '2026-12-28'].map(dayOff),
    ).toEqual([false, true, true, true, false]);
  });

  it('gives the first day the insurer waits for', () => {
    const file = (over: Partial<DamageFile>) =>
      ({ closedOn: null, reportedOn: null, reportBy: null, answerBy: null, ...over }) as DamageFile;
    const days = { reportBy: '2026-12-28', answerBy: '2027-01-05' };
    expect(insurerDay(file(days))).toEqual({ kind: 'report', day: '2026-12-28' });
    expect(insurerDay(file({ ...days, reportedOn: TODAY }))).toEqual({
      kind: 'answer',
      day: '2027-01-05',
    });
    expect(insurerDay(file({ ...days, closedOn: TODAY }))).toBeNull();
    expect(insurerDay(file({}))).toBeNull();
  });

  it('never adds litres and kilograms together', () => {
    const load = (packages: number, amountThousandths: number, unit: 'l' | 'kg') =>
      ({ packages, amountThousandths, unit }) as VehicleLoad;
    expect(loadTotals([load(6, 750, 'l'), load(1, 11_000, 'kg'), load(1, 500, 'l')])).toEqual([
      { unit: 'l', thousandths: 5000 },
      { unit: 'kg', thousandths: 11_000 },
    ]);
    expect(loadTotals([])).toEqual([]);
  });

  it('reads amounts with a comma or a point', () => {
    expect(['0,75', '5', '0.005', '0', '1,2345', 'x'].map(parseThousandths)).toEqual([
      750,
      5000,
      5,
      null,
      null,
      null,
    ]);
    expect(['0', '1 250,5', '€ 3.20', '1,234', '-1'].map(parseCents)).toEqual([
      0,
      125_050,
      320,
      null,
      null,
    ]);
  });
});
