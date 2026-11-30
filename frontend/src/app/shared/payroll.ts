/**
 * The payroll file and its reconciliation, built on the phone or laptop from the approved figures
 * the server sends (ticket E2, second slice; ADR 0021). Pure functions: nothing here talks to the
 * server, so the same week and mapping always give the same file.
 */
import { ABSENCE_CATEGORIES, type AbsenceCategory } from './absences';

export const PAYROLL_KINDS = ['worked', ...ABSENCE_CATEGORIES] as const;
export type PayrollKind = (typeof PAYROLL_KINDS)[number];
export type PayrollCodes = Readonly<Record<PayrollKind, string | null>>;

export interface PayrollMapping {
  readonly version: number;
  readonly effectiveFrom: string;
  readonly formatName: string;
  readonly codes: PayrollCodes;
  readonly createdAt: string;
}

export interface PayrollAbsenceDay {
  readonly requestId: string;
  readonly date: string;
  readonly category: AbsenceCategory;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly minutes: number;
}

export interface PayrollWorker {
  readonly workerId: string;
  readonly workerName: string;
  readonly timesheet: 'approved' | 'not-approved' | 'no-time';
  readonly revision: string | null;
  readonly approvedAt: string | null;
  readonly dailyMs: readonly number[] | null;
  readonly totalMs: number | null;
  readonly absences: readonly PayrollAbsenceDay[];
}

export interface PayrollWeek {
  readonly week: string;
  readonly timeZone: string;
  readonly mapping: PayrollMapping | null;
  readonly workers: readonly PayrollWorker[];
}

/** One line of the payroll file: one worker, one day, one kind of hours. */
export interface PayrollLine {
  readonly workerId: string;
  readonly workerName: string;
  readonly date: string;
  readonly kind: PayrollKind;
  readonly code: string;
  readonly minutes: number;
  /** True for an absence that covers the whole day (00:00 to 24:00). */
  readonly wholeDay: boolean;
}

export interface PayrollTotal {
  readonly workerId: string;
  readonly kind: PayrollKind;
  readonly minutes: number;
}

/** A kind used this week without a code in the mapping: its minutes cannot be exported. */
export interface MissingKind {
  readonly kind: PayrollKind;
  readonly minutes: number;
  readonly workers: number;
}

export interface PayrollFile {
  readonly lines: readonly PayrollLine[];
  readonly missing: readonly MissingKind[];
  /** Workers with time this week that is not approved; none of their lines are in the file. */
  readonly heldBack: readonly PayrollWorker[];
}

const DAY_MS = 60_000;

/**
 * Whole minutes per day that add up to the week's approved total rounded to the minute.
 * Each day keeps its whole minutes; the minutes left over go to the days with the largest
 * remaining seconds, the earlier day first on a tie. When the days do not add up to the total
 * (they always do in an approval snapshot), each day is rounded on its own and the
 * reconciliation shows the difference instead of hiding it.
 */
export function allocateMinutes(dailyMs: readonly number[], totalMs: number): number[] {
  const exact = dailyMs.map((ms) => Math.max(0, ms) / DAY_MS);
  const whole = exact.map(Math.floor);
  const target = Math.round(totalMs / DAY_MS);
  const left = target - whole.reduce((sum, minutes) => sum + minutes, 0);
  const order = exact
    .map((value, index) => ({ index, rest: value - (whole[index] ?? 0) }))
    .filter((day) => day.rest > 0)
    .sort((a, b) => b.rest - a.rest || a.index - b.index);
  if (left < 0 || left > order.length) return exact.map(Math.round);
  for (const day of order.slice(0, left)) whole[day.index] = (whole[day.index] ?? 0) + 1;
  return whole;
}

/** Adds days to a YYYY-MM-DD date. */
function plusDays(date: string, days: number): string {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1, (day ?? 1) + days))
    .toISOString()
    .slice(0, 10);
}

const exportable = (week: PayrollWeek): PayrollWorker[] =>
  week.workers.filter((worker) => worker.timesheet !== 'not-approved');

/** Every kind's minutes per worker and day, before any code is applied. */
function minutesByDay(week: PayrollWeek): {
  worker: PayrollWorker;
  date: string;
  kind: PayrollKind;
  minutes: number;
  wholeDay: boolean;
}[] {
  const entries: {
    worker: PayrollWorker;
    date: string;
    kind: PayrollKind;
    minutes: number;
    wholeDay: boolean;
  }[] = [];
  for (const worker of exportable(week)) {
    if (worker.dailyMs !== null && worker.totalMs !== null) {
      allocateMinutes(worker.dailyMs, worker.totalMs).forEach((minutes, day) => {
        if (minutes > 0)
          entries.push({
            worker,
            date: plusDays(week.week, day),
            kind: 'worked',
            minutes,
            wholeDay: false,
          });
      });
    }
    // Two part-day requests of the same kind on one day become one line.
    const absence = new Map<
      string,
      { date: string; kind: AbsenceCategory; minutes: number; wholeDay: boolean }
    >();
    for (const day of worker.absences) {
      const key = `${day.date}|${day.category}`;
      const whole = day.startsAt === '00:00' && day.endsAt === '24:00';
      const seen = absence.get(key);
      absence.set(key, {
        date: day.date,
        kind: day.category,
        minutes: (seen?.minutes ?? 0) + day.minutes,
        wholeDay: seen === undefined ? whole : seen.wholeDay && whole,
      });
    }
    for (const entry of [...absence.values()].sort(
      (a, b) =>
        a.date.localeCompare(b.date) ||
        PAYROLL_KINDS.indexOf(a.kind) - PAYROLL_KINDS.indexOf(b.kind),
    ))
      entries.push({ worker, ...entry });
  }
  return entries;
}

/**
 * The payroll lines of a week under its mapping. A kind used this week without a code is listed
 * as missing and its minutes stay out of the lines, so the reconciliation shows them as a
 * difference: they are never silently dropped.
 */
export function buildPayrollFile(week: PayrollWeek): PayrollFile {
  const lines: PayrollLine[] = [];
  const missing = new Map<PayrollKind, { minutes: number; workers: Set<string> }>();
  for (const entry of minutesByDay(week)) {
    const code = week.mapping?.codes[entry.kind] ?? null;
    if (code === null) {
      const seen = missing.get(entry.kind) ?? { minutes: 0, workers: new Set<string>() };
      seen.minutes += entry.minutes;
      seen.workers.add(entry.worker.workerId);
      missing.set(entry.kind, seen);
      continue;
    }
    lines.push({
      workerId: entry.worker.workerId,
      workerName: entry.worker.workerName,
      date: entry.date,
      kind: entry.kind,
      code,
      minutes: entry.minutes,
      wholeDay: entry.wholeDay,
    });
  }
  return {
    lines,
    missing: PAYROLL_KINDS.flatMap((kind) => {
      const seen = missing.get(kind);
      return seen === undefined
        ? []
        : [{ kind, minutes: seen.minutes, workers: seen.workers.size }];
    }),
    heldBack: week.workers.filter((worker) => worker.timesheet === 'not-approved'),
  };
}

/**
 * What the file must add up to, from the approved figures and not from the lines: each approved
 * week's total rounded to the minute (the T3 export's total) and each approved absence's minutes.
 */
export function expectedTotals(week: PayrollWeek): PayrollTotal[] {
  const totals: PayrollTotal[] = [];
  for (const worker of exportable(week)) {
    const worked = Math.round((worker.totalMs ?? 0) / DAY_MS);
    if (worked > 0) totals.push({ workerId: worker.workerId, kind: 'worked', minutes: worked });
    for (const kind of ABSENCE_CATEGORIES) {
      const minutes = worker.absences
        .filter((day) => day.category === kind)
        .reduce((sum, day) => sum + day.minutes, 0);
      if (minutes > 0) totals.push({ workerId: worker.workerId, kind, minutes });
    }
  }
  return totals;
}

export interface ReconciliationRow {
  readonly workerId: string;
  readonly kind: PayrollKind;
  readonly expected: number;
  readonly exported: number;
  /** Exported minus expected, in minutes. */
  readonly difference: number;
}

export interface Reconciliation {
  readonly rows: readonly ReconciliationRow[];
  readonly matches: boolean;
}

/** Compares the file's totals per worker and kind with the expected ones, to the minute. */
export function reconcile(
  lines: readonly Pick<PayrollLine, 'workerId' | 'kind' | 'minutes'>[],
  expected: readonly PayrollTotal[],
): Reconciliation {
  const key = (workerId: string, kind: PayrollKind): string => `${workerId}|${kind}`;
  interface Sum {
    workerId: string;
    kind: PayrollKind;
    expected: number;
    exported: number;
  }
  const rows = new Map<string, Sum>();
  const row = (workerId: string, kind: PayrollKind): Sum => {
    const found = rows.get(key(workerId, kind)) ?? { workerId, kind, expected: 0, exported: 0 };
    rows.set(key(workerId, kind), found);
    return found;
  };
  for (const total of expected) row(total.workerId, total.kind).expected += total.minutes;
  for (const line of lines) row(line.workerId, line.kind).exported += line.minutes;
  const result = [...rows.values()]
    .map((r) => ({ ...r, difference: r.exported - r.expected }))
    .sort(
      (a, b) =>
        a.workerId.localeCompare(b.workerId) ||
        PAYROLL_KINDS.indexOf(a.kind) - PAYROLL_KINDS.indexOf(b.kind),
    );
  return { rows: result, matches: result.every((r) => r.difference === 0) };
}

/** Minutes as hours and minutes, `7:05`: exact, with no decimal rounding. */
export function hoursAndMinutes(minutes: number): string {
  const sign = minutes < 0 ? '-' : '';
  const value = Math.abs(minutes);
  return `${sign}${String(Math.floor(value / 60))}:${String(value % 60).padStart(2, '0')}`;
}

const FORMULA_START = /^[=+\-@\t\r]/;

/** One CSV field, quoted, with spreadsheet formulas neutralised as in the T3 export (ADR 0008). */
function csvField(value: string | number): string {
  const text = String(value);
  const safe = typeof value === 'string' && FORMULA_START.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export const PAYROLL_CSV_HEADER = [
  'week_start',
  'worker_id',
  'worker_name',
  'date',
  'kind',
  'code',
  'minutes',
  'hours',
  'whole_day',
  'mapping_version',
  'format_name',
] as const;

/** The payroll file as CSV, with the mapping version on every line so it can be built again. */
export function payrollCsv(
  week: string,
  mapping: PayrollMapping,
  lines: readonly PayrollLine[],
): string {
  const rows = [PAYROLL_CSV_HEADER.map(csvField).join(',')];
  for (const line of lines)
    rows.push(
      [
        week,
        line.workerId,
        line.workerName,
        line.date,
        line.kind,
        line.code,
        line.minutes,
        hoursAndMinutes(line.minutes),
        line.wholeDay ? 'yes' : 'no',
        mapping.version,
        mapping.formatName,
      ]
        .map(csvField)
        .join(','),
    );
  return `${rows.join('\r\n')}\r\n`;
}
