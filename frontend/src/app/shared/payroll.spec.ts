import reference from '../testing/payroll-reference.csv' with { loader: 'text' };
import { REFERENCE_MAPPING, REFERENCE_WEEK } from '../testing/payroll-week';
import {
  allocateMinutes,
  buildPayrollFile,
  customPeriod,
  expectedTotals,
  halfMonthPeriods,
  PAYMENT_GAP_DAYS,
  periodLength,
  hoursAndMinutes,
  monthPayrollFile,
  payrollCsv,
  periodPayrollFile,
  reconcile,
  weeksOfMonth,
  weeksOfPeriod,
  type PayrollKind,
  type PayrollWeek,
} from './payroll';

/** A worker of the reference week, by position. */
function workerAt(index: number): PayrollWeek['workers'][number] {
  const worker = REFERENCE_WEEK.workers[index];
  if (worker === undefined) throw new Error(`no worker ${String(index)}`);
  return worker;
}

/** The synthetic reference file: worker_id, kind, code, minutes. */
function referenceRows(): { workerId: string; kind: PayrollKind; code: string; minutes: number }[] {
  const [header, ...rows] = reference.trim().split(/\r?\n/);
  expect(header).toBe('worker_id,kind,code,minutes');
  return rows.map((row) => {
    const [workerId = '', kind = '', code = '', minutes = ''] = row.split(',');
    return { workerId, kind: kind as PayrollKind, code, minutes: Number(minutes) };
  });
}

describe('the payroll file of the reference crew week', () => {
  it('reconciles exactly to the synthetic reference file, code by code', () => {
    const file = buildPayrollFile(REFERENCE_WEEK);
    expect(file.missing).toEqual([]);
    const result = reconcile(file.lines, referenceRows());
    expect(result.matches).toBe(true);
    expect(result.rows).toHaveLength(6);
    // The expected totals from the approved figures are the reference file's too.
    expect(reconcile(file.lines, expectedTotals(REFERENCE_WEEK)).matches).toBe(true);
    expect(expectedTotals(REFERENCE_WEEK).map((t) => [t.workerId, t.kind, t.minutes])).toEqual(
      referenceRows().map((r) => [r.workerId, r.kind, r.minutes]),
    );
    for (const row of referenceRows()) {
      const codes = new Set(
        file.lines
          .filter((l) => l.workerId === row.workerId && l.kind === row.kind)
          .map((l) => l.code),
      );
      expect([...codes]).toEqual([row.code]);
    }
  });

  it('writes one line per worker, day and kind, and holds back a week not approved', () => {
    const file = buildPayrollFile(REFERENCE_WEEK);
    expect(file.heldBack.map((w) => w.workerName)).toEqual(['Dee Example']);
    expect(file.lines.some((line) => line.workerName === 'Dee Example')).toBe(false);
    const ana = file.lines.filter((line) => line.workerName === 'Ana Example');
    expect(ana.map((l) => [l.date, l.kind, l.minutes, l.wholeDay])).toEqual([
      ['2026-06-01', 'worked', 480, false],
      ['2026-06-02', 'worked', 480, false],
      ['2026-06-03', 'worked', 480, false],
      ['2026-06-05', 'worked', 260, false],
      ['2026-06-04', 'holiday', 1440, true],
    ]);
    const cas = file.lines.filter((line) => line.workerName === 'Cas Example');
    expect(cas.map((l) => [l.date, l.code, l.minutes, l.wholeDay])).toEqual([
      ['2026-06-01', 'EX-300', 1440, true],
      ['2026-06-02', 'EX-400', 240, false],
    ]);
  });

  it('writes the mapping version on every line, in exact hours and minutes, safe for spreadsheets', () => {
    const week: PayrollWeek = {
      ...REFERENCE_WEEK,
      workers: [{ ...workerAt(1), workerName: '=HYPERLINK("x")' }],
    };
    const csv = payrollCsv(week.week, REFERENCE_MAPPING, buildPayrollFile(week).lines);
    const lines = csv.trimEnd().split('\r\n');
    expect(lines[0]).toBe(
      '"week_start","worker_id","worker_name","date","kind","code","minutes","hours","whole_day","mapping_version","format_name","day_off","wage_category","crew_leader","minutes_over_8h_day","minutes_over_9h_day","minutes_over_40h_week","day_type","minutes_20h_22h","minutes_22h_06h","supplements","travel"',
    );
    expect(lines[1]).toBe(
      `"2026-06-01","00000000-0000-4000-8000-00000000000b","'=HYPERLINK(""x"")","2026-06-01","worked","EX-100","456","7:36","no","3","Example payroll CSV","","","","0","0","0","","","","",""`,
    );
    expect(lines).toHaveLength(1 + 5 + 1);
    expect(csv.endsWith('\r\n')).toBe(true);
  });

  it('writes the wage category that counts on each day last, and names who has none (BC35)', () => {
    const week: PayrollWeek = {
      ...REFERENCE_WEEK,
      agencyWorkers: 'mark',
      workers: [
        {
          ...workerAt(0),
          pc124BlueCollar: true,
          wageCategories: [
            { category: 'II', crewLeader: false, startsOn: '2026-06-02' },
            { category: 'II-A', crewLeader: true, startsOn: '2026-06-04' },
            { category: null, crewLeader: false, startsOn: '2026-06-05' },
          ],
        },
        // Not marked as PC 124 blue-collar: no category is asked for.
        workerAt(1),
      ],
    };
    const file = buildPayrollFile(week);
    expect(file.withoutWageCategory).toEqual(['Ana Example']);
    const rows = payrollCsv(week.week, REFERENCE_MAPPING, file.lines, 'mark').split('\r\n');
    expect(rows[0]).toMatch(
      /"day_off","agency","wage_category","crew_leader","minutes_over_8h_day","minutes_over_9h_day","minutes_over_40h_week","day_type","minutes_20h_22h","minutes_22h_06h","supplements","travel"$/,
    );
    const last = (date: string) =>
      rows
        .find((row) => row.includes(`"Ana Example","${date}"`))
        ?.split(',')
        .slice(-10, -8);
    expect(last('2026-06-01')).toEqual(['""', '""']);
    expect(last('2026-06-02')).toEqual(['"II"', '"no"']);
    expect(last('2026-06-04')).toEqual(['"II-A"', '"yes"']);
    expect(last('2026-06-05')).toEqual(['""', '""']);
    expect(reconcile(file.lines, expectedTotals(week)).matches).toBe(true);
  });
});

describe('facts about the worked minutes (ADR 0023, amendment of 24 December 2026)', () => {
  const hours = (...days: number[]): PayrollWeek => ({
    ...REFERENCE_WEEK,
    daysOff: [
      {
        id: 'd1',
        kind: 'public-holiday',
        name: 'Holiday (demo)',
        startsOn: '2026-06-07',
        endsOn: '2026-06-07',
      },
    ],
    workers: [
      {
        ...workerAt(0),
        absences: [],
        dailyMs: days.map((h) => h * 3_600_000),
        totalMs: days.reduce((sum, h) => sum + h, 0) * 3_600_000,
      },
    ],
  });
  const facts = (week: PayrollWeek) => buildPayrollFile(week).lines.map((line) => line.time);

  it('counts minutes past 8 and 9 hours a day, and past 40 hours from the day the week passes them', () => {
    expect(facts(hours(8, 9, 10, 8, 6, 0, 0))).toEqual([
      { over8: 0, over9: 0, over40: 0, day: [], night: null },
      { over8: 60, over9: 0, over40: 0, day: [], night: null },
      { over8: 120, over9: 60, over40: 0, day: [], night: null },
      { over8: 0, over9: 0, over40: 0, day: [], night: null },
      { over8: 0, over9: 0, over40: 60, day: [], night: null },
    ]);
  });

  it('gives night minutes in two bands, and leaves them empty for a week approved without them', () => {
    const week = hours(8, 8, 0, 0, 0, 0, 0);
    const night = {
      ...week,
      workers: week.workers.map((worker) => ({
        ...worker,
        night: {
          from20Ms: [0, 90 * 60_000, 0, 0, 0, 0, 0],
          from22Ms: [0, 7 * 3_600_000, 0, 0, 0, 0, 0],
        },
      })),
    };
    // Together never more than the eight hours of the line.
    expect(facts(night).map((fact) => fact?.night)).toEqual([
      { from20: 0, from22: 0 },
      { from20: 60, from22: 420 },
    ]);
    const last = (w: PayrollWeek) =>
      payrollCsv(w.week, null, buildPayrollFile(w).lines).trimEnd().split('\r\n').at(-1);
    expect(last(night)?.endsWith('"","60","420","",""')).toBe(true);
    expect(last(week)?.endsWith('"","","","",""')).toBe(true);
  });

  it('names a Saturday, a Sunday and a public holiday, and counts a day wholly past 40 hours once', () => {
    const week = hours(8, 8, 8, 8, 8, 4, 2);
    expect(facts(week).slice(-2)).toEqual([
      { over8: 0, over9: 0, over40: 240, day: ['saturday'], night: null },
      { over8: 0, over9: 0, over40: 120, day: ['sunday', 'public-holiday'], night: null },
    ]);
    const rows = payrollCsv(week.week, null, buildPayrollFile(week).lines).trimEnd().split('\r\n');
    expect(rows.at(-1)?.endsWith('"0","0","120","sunday public-holiday","","","",""')).toBe(true);
  });

  it('leaves the columns empty on a line of leave', () => {
    const file = buildPayrollFile(REFERENCE_WEEK);
    const leave = file.lines.filter((line) => line.kind !== 'worked');
    expect(leave.length).toBeGreaterThan(0);
    expect(leave.every((line) => line.time === null)).toBe(true);
    const rows = payrollCsv(REFERENCE_WEEK.week, REFERENCE_MAPPING, leave).split('\r\n');
    expect(rows[1]?.endsWith('"","","","","","","",""')).toBe(true);
  });
});

describe('recorded supplements and travel in the file (BC35, ADRs 0077 and 0118)', () => {
  const friday = '2026-06-05';
  const week: PayrollWeek = {
    ...REFERENCE_WEEK,
    workers: [
      {
        // Works Monday to Wednesday and Friday; Thursday is a holiday.
        ...workerAt(0),
        supplements: [
          { date: '2026-06-01', supplement: 'trenches', caseNo: 0, minutes: 90 },
          { date: '2026-06-01', supplement: 'night', caseNo: 0, minutes: 60 },
          { date: '2026-06-04', supplement: 'trenches', caseNo: 0, minutes: 30 },
        ],
        travel: [
          { date: friday, role: 'driver-staff', kilometres: 42.5 },
          { date: friday, role: 'passenger', kilometres: 10 },
          { date: '2026-06-06', role: 'own', kilometres: 12 },
        ],
      },
    ],
  };
  const rowOf = (csv: string, date: string, kind: string) =>
    csv.split('\r\n').find((row) => row.includes(`"Ana Example","${date}","${kind}"`));

  it('writes them on the line of worked hours of their day, and nowhere else', () => {
    const file = buildPayrollFile(week);
    const csv = payrollCsv(week.week, REFERENCE_MAPPING, file.lines);
    expect(rowOf(csv, '2026-06-01', 'worked')).toMatch(
      /,"trenches art\. 2 10% 1:30; night art\. 7 \d+% 1:00",""$/,
    );
    expect(rowOf(csv, friday, 'worked')).toMatch(/,"","driver-staff 42\.5 km; passenger 10 km"$/);
    expect(rowOf(csv, '2026-06-02', 'worked')).toMatch(/,"",""$/);
    expect(rowOf(csv, '2026-06-04', 'holiday')).toMatch(/,"",""$/);
    // They add no hours of their own.
    expect(reconcile(file.lines, expectedTotals(week)).matches).toBe(true);
  });

  it('names a day without worked hours, also in the file of a period that holds the day', () => {
    const days = [
      { workerName: 'Ana Example', date: '2026-06-04' },
      { workerName: 'Ana Example', date: '2026-06-06' },
    ];
    expect(buildPayrollFile(week).factsLeftOut).toEqual(days);
    const period = (from: string, to: string) => periodPayrollFile({ from, to }, [week]);
    expect(period('2026-06-01', friday).factsLeftOut).toEqual(days.slice(0, 1));
    expect(period('2026-06-01', '2026-06-03').factsLeftOut).toEqual([]);
  });

  it('says nothing about a week that waits for approval, or a day an agency pays', () => {
    const [worker] = week.workers;
    if (worker === undefined) throw new Error('no worker');
    const waiting: PayrollWeek = {
      ...week,
      workers: [{ ...worker, timesheet: 'not-approved', dailyMs: null, totalMs: null }],
    };
    expect(buildPayrollFile(waiting).factsLeftOut).toEqual([]);
    const agency: PayrollWeek = {
      ...week,
      agencyWorkers: 'leave-out',
      workers: [
        {
          ...worker,
          engagements: [
            {
              employerId: 'agency',
              employerName: 'Example Interim',
              temporaryAgency: true,
              startsOn: '2026-01-01',
              endsOn: null,
            },
          ],
        },
      ],
    };
    expect(buildPayrollFile(agency).factsLeftOut).toEqual([]);
  });
});

describe('rounding to the minute', () => {
  it('gives each day whole minutes that add up to the approved total', () => {
    const ana = workerAt(0);
    const days = allocateMinutes(ana.dailyMs ?? [], ana.totalMs ?? 0);
    expect(days).toEqual([480, 480, 480, 0, 260, 0, 0]);
    expect(days.reduce((a, b) => a + b, 0)).toBe(1700);
    // Rounding each day on its own would export a minute more than was approved.
    expect((ana.dailyMs ?? []).reduce((sum, ms) => sum + Math.round(ms / 60_000), 0)).toBe(1701);
  });

  it('gives a leftover minute to the earlier day on a tie, and shows a mismatch rather than hide it', () => {
    expect(allocateMinutes([30_000, 30_000, 0, 0, 0, 0, 0], 60_000)).toEqual([1, 0, 0, 0, 0, 0, 0]);
    // Days that do not add up to the total are rounded alone; the reconciliation then differs.
    expect(allocateMinutes([60_000, 0, 0, 0, 0, 0, 0], 600_000)).toEqual([1, 0, 0, 0, 0, 0, 0]);
    expect(hoursAndMinutes(1700)).toBe('28:20');
    expect(hoursAndMinutes(5)).toBe('0:05');
    expect(hoursAndMinutes(-90)).toBe('-1:30');
  });
});

describe('a mismatch', () => {
  it('keeps a used kind without a code in the file with an empty code, and lists it once', () => {
    const week: PayrollWeek = {
      ...REFERENCE_WEEK,
      mapping: { ...REFERENCE_MAPPING, codes: { ...REFERENCE_MAPPING.codes, training: null } },
    };
    const file = buildPayrollFile(week);
    expect(file.missing).toEqual([{ kind: 'training', minutes: 240, workers: 1 }]);
    const training = file.lines.filter((line) => line.kind === 'training');
    expect(training.map((line) => [line.code, line.minutes])).toEqual([['', 240]]);
    // Nothing is dropped: the file still adds up to the approved figures.
    expect(reconcile(file.lines, referenceRows()).matches).toBe(true);
    expect(payrollCsv(week.week, week.mapping, file.lines)).toContain('"training","","240"');
  });

  it('gives compensatory rest approved as construction catch-up rest its own kind (ADR 0024)', () => {
    const week: PayrollWeek = {
      ...REFERENCE_WEEK,
      mapping: {
        ...REFERENCE_MAPPING,
        codes: { ...REFERENCE_MAPPING.codes, 'construction-catch-up-rest': 'EX-310' },
      },
      workers: REFERENCE_WEEK.workers.map((worker) => ({
        ...worker,
        absences: worker.absences.map((day) =>
          day.category === 'compensatory-rest' ? { ...day, constructionCatchUp: true } : day,
        ),
      })),
    };
    const file = buildPayrollFile(week);
    expect(file.lines.some((line) => line.kind === 'compensatory-rest')).toBe(false);
    const rest = file.lines.filter((line) => line.kind === 'construction-catch-up-rest');
    expect(rest.map((line) => [line.code, line.minutes])).toEqual([['EX-310', 1440]]);
    expect(file.missing).toEqual([]);
  });

  it('keeps every line with an empty code when no mapping is in force', () => {
    const file = buildPayrollFile({ ...REFERENCE_WEEK, mapping: null });
    expect(file.lines.every((line) => line.code === '')).toBe(true);
    expect(file.missing.map((m) => [m.kind, m.minutes, m.workers])).toEqual([
      ['worked', 1700 + 2280, 2],
      ['holiday', 1440, 1],
      ['compensatory-rest', 1440, 1],
      ['family-event', 240, 1],
      ['training', 240, 1],
    ]);
    expect(reconcile(file.lines, referenceRows()).matches).toBe(true);
    const csv = payrollCsv(REFERENCE_WEEK.week, null, file.lines);
    // The version and format columns are empty, like the codes.
    expect(csv.split('\r\n')[1]).toMatch(/,"no","","","","","","0","0","0","","","","",""$/);
  });

  it('detects a line added, changed or lost against the reference file', () => {
    const { lines } = buildPayrollFile(REFERENCE_WEEK);
    const [first, ...rest] = lines;
    if (first === undefined) throw new Error('expected lines');
    expect(reconcile([...lines, first], referenceRows()).matches).toBe(false);
    expect(reconcile(rest, referenceRows()).matches).toBe(false);
    const changed = reconcile([{ ...first, minutes: first.minutes + 1 }, ...rest], referenceRows());
    expect(changed.rows.find((row) => row.difference !== 0)).toMatchObject({
      kind: 'worked',
      difference: 1,
    });
  });
});

describe('agency workers in the payroll file (ADR 0038, amendment of 3 December 2026)', () => {
  const OWN = {
    employerId: '00000000-0000-4000-8000-0000000000e1',
    employerName: 'Example Builders',
    temporaryAgency: false,
  };
  const AGENCY = {
    employerId: '00000000-0000-4000-8000-0000000000e2',
    employerName: 'Example Interim',
    temporaryAgency: true,
  };
  const hours = (n: number): number => n * 3_600_000;
  const eightHourWeek = [hours(8), hours(8), hours(8), hours(8), hours(8), 0, 0];
  type Worker = PayrollWeek['workers'][number];

  /** One approved worker with 40 hours, Monday to Friday, and the given engagements. */
  function worker(id: string, engagements: Worker['engagements'], extra: Partial<Worker> = {}) {
    return {
      workerId: `00000000-0000-4000-8000-00000000010${id}`,
      workerName: `Worker ${id}`,
      timesheet: 'approved',
      revision: '1.1.0',
      approvedAt: '2026-06-08T07:00:00.000Z',
      dailyMs: eightHourWeek,
      totalMs: hours(40),
      absences: [],
      engagements,
      ...extra,
    } satisfies Worker;
  }

  // 1: own company all week; 2: agency all week; 3: agency Monday to Wednesday, then the own
  // company, with a holiday on Friday; 4: an agency engagement that ended the Sunday before.
  const own = worker('1', [{ ...OWN, startsOn: '2025-01-06', endsOn: null }]);
  const agencyOnly = worker('2', [{ ...AGENCY, startsOn: '2026-05-04', endsOn: null }]);
  const mixed = worker(
    '3',
    [
      { ...AGENCY, startsOn: '2026-04-06', endsOn: '2026-06-03' },
      { ...OWN, startsOn: '2026-06-04', endsOn: null },
    ],
    {
      absences: [
        {
          requestId: '00000000-0000-4000-8000-0000000001a1',
          date: '2026-06-05',
          category: 'holiday',
          startsAt: '00:00',
          endsAt: '24:00',
          minutes: 1440,
        },
      ],
    },
  );
  // The server sends only engagements overlapping the week, so the ended one is not there.
  const ended = worker('4', [{ ...OWN, startsOn: '2026-06-01', endsOn: null }]);

  const week = (
    agencyWorkers: PayrollWeek['agencyWorkers'],
    workers: readonly Worker[] = [own, agencyOnly, mixed, ended],
  ): PayrollWeek => ({ ...REFERENCE_WEEK, agencyWorkers, workers });

  const minutesOf = (lines: readonly { workerId: string; minutes: number }[], id: string) =>
    lines.filter((line) => line.workerId === id).reduce((sum, line) => sum + line.minutes, 0);

  it('leaves out an agency-only week and the agency days of a mixed week, and still reconciles', () => {
    const data = week('leave-out');
    const file = buildPayrollFile(data);
    expect(minutesOf(file.lines, own.workerId)).toBe(2400);
    expect(minutesOf(file.lines, agencyOnly.workerId)).toBe(0);
    // Thursday and Friday worked, and Friday's holiday, under the own company.
    expect(minutesOf(file.lines, mixed.workerId)).toBe(960 + 1440);
    expect(
      file.lines.filter((line) => line.workerId === mixed.workerId).map((line) => line.date),
    ).toEqual(['2026-06-04', '2026-06-05', '2026-06-05']);
    expect(minutesOf(file.lines, ended.workerId)).toBe(2400);
    expect(file.lines.every((line) => line.agency === null)).toBe(true);

    expect(file.agency.map((row) => [row.worker.workerName, row.partly, row.minutes])).toEqual([
      ['Worker 2', false, 2400],
      ['Worker 3', true, 1440],
    ]);
    expect(file.agency[1]?.days).toEqual(['2026-06-01', '2026-06-02', '2026-06-03']);
    expect(file.agency[1]?.agencies).toEqual(['Example Interim']);

    const result = reconcile(file.lines, expectedTotals(data));
    expect(result.matches).toBe(true);
    expect(result.rows.some((row) => row.workerId === agencyOnly.workerId)).toBe(false);
    // The worked minutes in the file and the agency's days together make the approved total.
    for (const person of [agencyOnly, mixed]) {
      const inFile = minutesOf(
        file.lines.filter((line) => line.kind === 'worked'),
        person.workerId,
      );
      const paid = file.agency.find((row) => row.worker.workerId === person.workerId);
      expect(inFile + (paid?.minutes ?? 0)).toBe(Math.round((person.totalMs ?? 0) / 60_000));
    }
  });

  it('marks agency days with the agency in an extra column, lists them, and reconciles the whole week', () => {
    const data = week('mark');
    const file = buildPayrollFile(data);
    expect(minutesOf(file.lines, agencyOnly.workerId)).toBe(2400);
    expect(minutesOf(file.lines, mixed.workerId)).toBe(2400 + 1440);
    const marked = file.lines.filter((line) => line.agency !== null);
    expect(new Set(marked.map((line) => line.workerId))).toEqual(
      new Set([agencyOnly.workerId, mixed.workerId]),
    );
    expect(marked.filter((line) => line.workerId === mixed.workerId)).toHaveLength(3);
    expect(file.agency.map((row) => row.worker.workerName)).toEqual(['Worker 2', 'Worker 3']);
    expect(reconcile(file.lines, expectedTotals(data)).matches).toBe(true);

    const csv = payrollCsv(data.week, REFERENCE_MAPPING, file.lines, 'mark').split('\r\n');
    expect(
      csv[0]?.endsWith(
        ',"agency","wage_category","crew_leader","minutes_over_8h_day","minutes_over_9h_day","minutes_over_40h_week","day_type","minutes_20h_22h","minutes_22h_06h","supplements","travel"',
      ),
    ).toBe(true);
    expect(
      csv
        .find((row) => row.includes('"Worker 2"'))
        ?.split(',')
        .slice(-11, -8),
    ).toEqual(['"Example Interim"', '""', '""']);
    expect(
      csv
        .find((row) => row.includes('"Worker 1"'))
        ?.split(',')
        .slice(-11, -8),
    ).toEqual(['""', '""', '""']);
  });

  it('includes agency days like any other under include, as before the choice existed', () => {
    const data = week('include');
    const file = buildPayrollFile(data);
    expect(minutesOf(file.lines, agencyOnly.workerId)).toBe(2400);
    expect(file.agency).toEqual([]);
    expect(file.lines.every((line) => line.agency === null)).toBe(true);
    expect(reconcile(file.lines, expectedTotals(data)).matches).toBe(true);
    expect(payrollCsv(data.week, REFERENCE_MAPPING, file.lines, 'include')).toBe(
      payrollCsv(data.week, REFERENCE_MAPPING, file.lines),
    );
    expect(payrollCsv(data.week, REFERENCE_MAPPING, file.lines).split('\r\n')[0]).not.toContain(
      'agency',
    );
  });

  it('holds back a week not approved unless only an agency pays it and the company leaves it out', () => {
    const waiting = { timesheet: 'not-approved', dailyMs: null, totalMs: null } as const;
    const workers = [
      { ...agencyOnly, ...waiting },
      { ...mixed, ...waiting },
    ];
    const left = buildPayrollFile(week('leave-out', workers));
    expect(left.heldBack.map((w) => w.workerName)).toEqual(['Worker 3']);
    expect(left.agency.map((row) => row.minutes)).toEqual([null, null]);
    expect(buildPayrollFile(week('mark', workers)).heldBack).toHaveLength(2);
    expect(buildPayrollFile(week('include', workers)).heldBack).toHaveLength(2);
  });

  it('keeps the reference week unchanged under every choice when nobody works for an agency', () => {
    for (const choice of ['leave-out', 'mark', 'include'] as const) {
      const data = { ...REFERENCE_WEEK, agencyWorkers: choice };
      const file = buildPayrollFile(data);
      expect(file.lines).toEqual(buildPayrollFile(REFERENCE_WEEK).lines);
      expect(file.agency).toEqual([]);
      expect(reconcile(file.lines, expectedTotals(data)).matches).toBe(true);
    }
  });
});

describe('the payroll file of a whole month', () => {
  it('lists the Mondays of the weeks that overlap the month', () => {
    expect(weeksOfMonth('2026-06')).toEqual([
      '2026-06-01',
      '2026-06-08',
      '2026-06-15',
      '2026-06-22',
      '2026-06-29',
    ]);
    // February 2027 starts on a Monday and ends on a Sunday.
    expect(weeksOfMonth('2027-02')).toEqual([
      '2027-02-01',
      '2027-02-08',
      '2027-02-15',
      '2027-02-22',
    ]);
    expect(weeksOfMonth('2026-11')[0]).toBe('2026-10-26');
  });

  it('joins the weekly files under one header, each line with its week and mapping', () => {
    const empty: PayrollWeek = { ...REFERENCE_WEEK, week: '2026-06-08', workers: [] };
    const month = monthPayrollFile('2026-06', [REFERENCE_WEEK, empty]);
    const weekly = payrollCsv(
      REFERENCE_WEEK.week,
      REFERENCE_MAPPING,
      buildPayrollFile(REFERENCE_WEEK).lines,
    );
    expect(month.notReady).toEqual([]);
    expect(month.withoutCode).toEqual([]);
    expect(month.csv).toBe(weekly);
    expect(month.lines).toBe(weekly.trimEnd().split('\r\n').length - 1);
  });

  it('keeps only the days of the month, and a week without a mapping with empty codes', () => {
    expect(monthPayrollFile('2026-05', [REFERENCE_WEEK])).toEqual({
      csv: null,
      notReady: [],
      withoutCode: [],
      lines: 0,
      restDaysKept: [],
      factsLeftOut: [],
    });
    const unmapped: PayrollWeek = { ...REFERENCE_WEEK, mapping: null };
    const month = monthPayrollFile('2026-06', [unmapped]);
    expect(month.notReady).toEqual([]);
    expect(month.withoutCode).toEqual([REFERENCE_WEEK.week]);
    expect(month.csv).toBe(payrollCsv(REFERENCE_WEEK.week, null, buildPayrollFile(unmapped).lines));
  });
});

/** The reference week moved by whole weeks, its absences with it. */
function referenceWeekAt(monday: string): PayrollWeek {
  const days = Math.round((Date.parse(monday) - Date.parse(REFERENCE_WEEK.week)) / 86_400_000);
  const shift = (date: string): string =>
    new Date(Date.parse(date) + days * 86_400_000).toISOString().slice(0, 10);
  return {
    ...REFERENCE_WEEK,
    week: monday,
    workers: REFERENCE_WEEK.workers.map((worker) => ({
      ...worker,
      absences: worker.absences.map((day) => ({ ...day, date: shift(day.date) })),
    })),
  };
}

const emptyWeek = (monday: string): PayrollWeek => ({
  ...REFERENCE_WEEK,
  week: monday,
  workers: [],
});

/** The lines of a payroll CSV as worker, date, kind and minutes. */
function csvLines(
  csv: string | null,
): { workerId: string; date: string; kind: PayrollKind; minutes: number }[] {
  if (csv === null) return [];
  return csv
    .trimEnd()
    .split('\r\n')
    .slice(1)
    .map((row) => {
      const fields = row.slice(1, -1).split('","');
      return {
        workerId: fields[1] ?? '',
        date: fields[3] ?? '',
        kind: (fields[4] ?? '') as PayrollKind,
        minutes: Number(fields[6]),
      };
    });
}

describe('the payroll file of a pay period (ADR 0023, amendment of 5 December 2026)', () => {
  it('cuts every month into the 1st to the 15th and the 16th to its last day', () => {
    const cases: [string, string, number][] = [
      ['2027-02', '2027-02-28', 13],
      ['2028-02', '2028-02-29', 14],
      ['2026-06', '2026-06-30', 15],
      ['2026-12', '2026-12-31', 16],
    ];
    for (const [month, last, second] of cases) {
      const [first, rest] = halfMonthPeriods(month);
      expect(first).toEqual({ from: `${month}-01`, to: `${month}-15` });
      expect(rest).toEqual({ from: `${month}-16`, to: last });
      expect(periodLength(first)).toBe(15);
      expect(periodLength(rest)).toBe(second);
      // Sixteen days is the gap between payments, which every half month stays within.
      expect(periodLength(rest)).toBeLessThanOrEqual(PAYMENT_GAP_DAYS);
    }
  });

  it('takes any company-set first and last day, longer than 16 days too, and refuses only impossible dates', () => {
    expect(customPeriod('2026-12-24', '2027-01-08')).toEqual({
      from: '2026-12-24',
      to: '2027-01-08',
    });
    expect(customPeriod('2026-06-15', '2026-06-15')).toEqual({
      from: '2026-06-15',
      to: '2026-06-15',
    });
    const long = customPeriod('2026-06-01', '2026-07-31');
    expect(long).toEqual({ from: '2026-06-01', to: '2026-07-31' });
    expect(long === null ? 0 : periodLength(long)).toBe(61);
    expect(customPeriod('2028-02-20', '2028-02-29')).not.toBeNull();
    expect(customPeriod('2026-06-15', '2026-06-14')).toBeNull();
    expect(customPeriod('2026-02-30', '2026-03-05')).toBeNull();
    expect(customPeriod('', '2026-06-15')).toBeNull();
  });

  it('reads every week that overlaps the period', () => {
    const [first, second] = halfMonthPeriods('2026-06');
    expect(weeksOfPeriod(first)).toEqual(['2026-06-01', '2026-06-08', '2026-06-15']);
    expect(weeksOfPeriod(second)).toEqual(['2026-06-15', '2026-06-22', '2026-06-29']);
    expect(weeksOfPeriod({ from: '2026-11-30', to: '2026-12-06' })).toEqual(['2026-11-30']);
  });

  it('splits a week that crosses the 15th: each period has only its own days', () => {
    const week = referenceWeekAt('2026-06-15');
    const [first, second] = halfMonthPeriods('2026-06');
    const before = csvLines(periodPayrollFile(first, [week]).csv);
    const after = csvLines(periodPayrollFile(second, [week]).csv);
    expect(before.every((line) => line.date === '2026-06-15')).toBe(true);
    expect(before.map((line) => [line.kind, line.minutes])).toEqual([
      ['worked', 480],
      ['worked', 456],
      ['compensatory-rest', 1440],
    ]);
    expect(after.every((line) => line.date >= '2026-06-16' && line.date <= '2026-06-21')).toBe(
      true,
    );
    // Together the two periods are the week's file, to the line and to the minute.
    expect(reconcile([...before, ...after], expectedTotals(week)).matches).toBe(true);
    expect(before.length + after.length).toBe(buildPayrollFile(week).lines.length);
  });

  it('cuts a week that runs into the next month at the month edge, and the next period takes the rest', () => {
    const week = referenceWeekAt('2026-06-29');
    const [, june] = halfMonthPeriods('2026-06');
    const [july] = halfMonthPeriods('2026-07');
    const end = csvLines(periodPayrollFile(june, [week]).csv);
    const start = csvLines(periodPayrollFile(july, [week]).csv);
    expect(end.length).toBeGreaterThan(0);
    expect(end.every((line) => line.date === '2026-06-29' || line.date === '2026-06-30')).toBe(
      true,
    );
    expect(start.every((line) => line.date.startsWith('2026-07-'))).toBe(true);
    expect(reconcile([...end, ...start], expectedTotals(week)).matches).toBe(true);
  });

  it('adds up, over both halves of a month, to the approved minutes of its weeks', () => {
    const weeks = [
      REFERENCE_WEEK,
      emptyWeek('2026-06-08'),
      referenceWeekAt('2026-06-15'),
      referenceWeekAt('2026-06-22'),
      emptyWeek('2026-06-29'),
    ];
    const lines = halfMonthPeriods('2026-06').flatMap((period) =>
      csvLines(
        periodPayrollFile(
          period,
          weeks.filter((week) => weeksOfPeriod(period).includes(week.week)),
        ).csv,
      ),
    );
    const result = reconcile(lines, weeks.flatMap(expectedTotals));
    expect(result.matches).toBe(true);
    const ana = result.rows.find(
      (row) => row.kind === 'worked' && row.workerId === workerAt(0).workerId,
    );
    expect(ana?.exported).toBe(1700 * 3);
    // The month's file holds the same lines as its two halves.
    expect(csvLines(monthPayrollFile('2026-06', weeks).csv)).toHaveLength(lines.length);
    // A company-set period longer than 16 days still builds: June as one period is the month file.
    expect(periodPayrollFile({ from: '2026-06-01', to: '2026-06-30' }, weeks).csv).toBe(
      monthPayrollFile('2026-06', weeks).csv,
    );
  });

  it('lists a week whose totals differ and one without a code, and never drops their lines silently', () => {
    const differs: PayrollWeek = {
      ...referenceWeekAt('2026-06-15'),
      workers: [{ ...workerAt(0), totalMs: (workerAt(0).totalMs ?? 0) - 600_000, absences: [] }],
    };
    const [first, second] = halfMonthPeriods('2026-06');
    expect(periodPayrollFile(second, [differs, emptyWeek('2026-06-22')])).toEqual({
      csv: null,
      notReady: ['2026-06-15'],
      withoutCode: [],
      lines: 0,
      restDaysKept: [],
      factsLeftOut: [],
    });
    const unmapped: PayrollWeek = { ...referenceWeekAt('2026-06-08'), mapping: null };
    const file = periodPayrollFile(first, [REFERENCE_WEEK, unmapped]);
    expect(file.notReady).toEqual([]);
    expect(file.withoutCode).toEqual(['2026-06-08']);
    expect(file.lines).toBe(
      buildPayrollFile(REFERENCE_WEEK).lines.length + buildPayrollFile(unmapped).lines.length,
    );
    expect(file.csv).toContain('"2026-06-08","00000000-0000-4000-8000-00000000000a"');
  });
});

describe('days that are not holiday days (ADR 0024, amendment of 5 December 2026)', () => {
  // Ana Example has a whole day of approved holiday on Thursday 4 June 2026.
  const ana = workerAt(0);
  const dayOff = (kind: 'public-holiday' | 'rest-day' | 'building-holiday', name: string) => ({
    id: `00000000-0000-4000-8000-0000000000${kind === 'public-holiday' ? 'e1' : 'e2'}`,
    kind,
    name,
    startsOn: '2026-06-04',
    endsOn: '2026-06-04',
  });
  const weekWith = (
    daysOff: PayrollWeek['daysOff'],
    pc124BlueCollar = false,
    mapping = REFERENCE_MAPPING,
  ): PayrollWeek => ({
    ...REFERENCE_WEEK,
    mapping,
    workers: [{ ...ana, pc124BlueCollar }],
    daysOff,
  });
  const leaveLine = (week: PayrollWeek) =>
    buildPayrollFile(week).lines.find((line) => line.date === '2026-06-04');

  it('exports a public holiday inside a holiday as a public-holiday line with the same minutes', () => {
    const week = weekWith([dayOff('public-holiday', 'Example Day')]);
    const file = buildPayrollFile(week);
    expect(leaveLine(week)).toMatchObject({
      kind: 'public-holiday',
      code: '',
      minutes: 1440,
      wholeDay: true,
      dayOff: { kind: 'public-holiday', name: 'Example Day' },
    });
    // The minutes move from holiday to the new kind, so the file still reconciles to the minute.
    expect(reconcile(file.lines, expectedTotals(week)).matches).toBe(true);
    expect(expectedTotals(week).filter((total) => total.kind !== 'worked')).toEqual([
      { workerId: ana.workerId, kind: 'public-holiday', minutes: 1440 },
    ]);
    // A kind without a code keeps its line with an empty code and never holds the file back.
    expect(file.missing).toEqual([{ kind: 'public-holiday', minutes: 1440, workers: 1 }]);
    const csv = payrollCsv(week.week, REFERENCE_MAPPING, file.lines);
    expect(csv).toContain(
      '"public-holiday","","1440","24:00","yes","3","Example payroll CSV","public-holiday: Example Day"',
    );
    expect(file.restDaysKept).toEqual([]);
  });

  it('gives a rest day a rest-day line only for a worker marked as PC 124 blue-collar, and names it otherwise', () => {
    const coded = {
      ...REFERENCE_MAPPING,
      codes: { ...REFERENCE_MAPPING.codes, 'rest-day': 'EX-700' },
    };
    const marked = weekWith([dayOff('rest-day', 'Example rest day')], true, coded);
    expect(leaveLine(marked)).toMatchObject({ kind: 'rest-day', code: 'EX-700', minutes: 1440 });
    expect(buildPayrollFile(marked).restDaysKept).toEqual([]);
    expect(reconcile(buildPayrollFile(marked).lines, expectedTotals(marked)).matches).toBe(true);

    const notMarked = weekWith([dayOff('rest-day', 'Example rest day')], false, coded);
    expect(leaveLine(notMarked)).toMatchObject({
      kind: 'holiday',
      code: 'EX-200',
      dayOff: { kind: 'rest-day', name: 'Example rest day' },
    });
    expect(buildPayrollFile(notMarked).restDaysKept).toEqual([
      { workerName: 'Ana Example', date: '2026-06-04', name: 'Example rest day' },
    ]);
    expect(reconcile(buildPayrollFile(notMarked).lines, expectedTotals(notMarked)).matches).toBe(
      true,
    );
  });

  it('keeps a building-holiday day a holiday line, puts a public holiday before a rest day, and leaves other kinds as they are', () => {
    expect(leaveLine(weekWith([dayOff('building-holiday', 'Example closure')]))).toMatchObject({
      kind: 'holiday',
      dayOff: null,
    });
    expect(
      leaveLine(
        weekWith(
          [dayOff('rest-day', 'Example rest day'), dayOff('public-holiday', 'Example Day')],
          true,
        ),
      ),
    ).toMatchObject({ kind: 'public-holiday' });
    // A training afternoon on a public holiday is not holiday: its kind does not change.
    const week: PayrollWeek = {
      ...REFERENCE_WEEK,
      workers: [workerAt(1)],
      daysOff: [
        {
          ...dayOff('public-holiday', 'Example Day'),
          startsOn: '2026-06-05',
          endsOn: '2026-06-05',
        },
      ],
    };
    expect(buildPayrollFile(week).lines.find((line) => line.kind === 'training')).toMatchObject({
      date: '2026-06-05',
      dayOff: null,
    });
    // An answer from before the calendar was sent reads as no days off.
    expect(leaveLine({ ...REFERENCE_WEEK, workers: [ana] })).toMatchObject({ kind: 'holiday' });
  });

  it('names the kept rest days of a period only when they fall inside it', () => {
    const week = weekWith([dayOff('rest-day', 'Example rest day')]);
    expect(
      periodPayrollFile({ from: '2026-06-01', to: '2026-06-03' }, [week]).restDaysKept,
    ).toEqual([]);
    expect(
      periodPayrollFile({ from: '2026-06-04', to: '2026-06-07' }, [week]).restDaysKept,
    ).toEqual([{ workerName: 'Ana Example', date: '2026-06-04', name: 'Example rest day' }]);
  });
});
