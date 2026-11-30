import reference from '../testing/payroll-reference.csv' with { loader: 'text' };
import { REFERENCE_MAPPING, REFERENCE_WEEK } from '../testing/payroll-week';
import {
  allocateMinutes,
  buildPayrollFile,
  expectedTotals,
  hoursAndMinutes,
  payrollCsv,
  reconcile,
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
      '"week_start","worker_id","worker_name","date","kind","code","minutes","hours","whole_day","mapping_version","format_name"',
    );
    expect(lines[1]).toBe(
      `"2026-06-01","00000000-0000-4000-8000-00000000000b","'=HYPERLINK(""x"")","2026-06-01","worked","EX-100","456","7:36","no","3","Example payroll CSV"`,
    );
    expect(lines).toHaveLength(1 + 5 + 1);
    expect(csv.endsWith('\r\n')).toBe(true);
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
  it('lists a used kind without a code as missing and never drops its minutes silently', () => {
    const week: PayrollWeek = {
      ...REFERENCE_WEEK,
      mapping: { ...REFERENCE_MAPPING, codes: { ...REFERENCE_MAPPING.codes, training: null } },
    };
    const file = buildPayrollFile(week);
    expect(file.missing).toEqual([{ kind: 'training', minutes: 240, workers: 1 }]);
    const result = reconcile(file.lines, referenceRows());
    expect(result.matches).toBe(false);
    expect(result.rows.filter((row) => row.difference !== 0)).toEqual([
      {
        workerId: '00000000-0000-4000-8000-00000000000b',
        kind: 'training',
        expected: 240,
        exported: 0,
        difference: -240,
      },
    ]);
  });

  it('lists every used kind as missing when no mapping is in force', () => {
    const file = buildPayrollFile({ ...REFERENCE_WEEK, mapping: null });
    expect(file.lines).toEqual([]);
    expect(file.missing.map((m) => [m.kind, m.minutes, m.workers])).toEqual([
      ['worked', 1700 + 2280, 2],
      ['holiday', 1440, 1],
      ['compensatory-rest', 1440, 1],
      ['family-event', 240, 1],
      ['training', 240, 1],
    ]);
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
