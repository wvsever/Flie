/**
 * An invented week to try a payroll mapping with before real hours are sent (BC35, ADR 0023
 * amendment): every kind of line once, three people who do not exist, and what the file must add
 * up to, written down here and not worked out by the builder. Pure functions.
 */
import {
  buildPayrollFile,
  payrollCsv,
  PAYROLL_KINDS,
  reconcile,
  type AgencyPayrollChoice,
  type PayrollAbsenceDay,
  type PayrollKind,
  type PayrollLine,
  type PayrollMapping,
  type PayrollTotal,
  type PayrollWeek,
  type PayrollWorker,
} from './payroll';
import type { AbsenceCategory } from './absences';
import { shiftDays } from './today';

const ID = '00000000-0000-4000-8000-0000000000';
const [ONE, TWO, THREE] = [`${ID}a1`, `${ID}a2`, `${ID}a3`];

/** The minutes each person's lines must add up to, per kind. */
export const EXAMPLE_TOTALS: readonly PayrollTotal[] = [
  // 8:00, 8:00, 9:15, 7:17 and 4:00: 36.53 in decimal hours, so rounding shows.
  { workerId: ONE, kind: 'worked', minutes: 2_192 },
  { workerId: ONE, kind: 'weather-stop', minutes: 240 },
  { workerId: TWO, kind: 'holiday', minutes: 1_440 },
  { workerId: TWO, kind: 'public-holiday', minutes: 1_440 },
  { workerId: TWO, kind: 'rest-day', minutes: 1_440 },
  { workerId: TWO, kind: 'compensatory-rest', minutes: 240 },
  { workerId: TWO, kind: 'construction-catch-up-rest', minutes: 1_440 },
  { workerId: THREE, kind: 'unpaid-leave', minutes: 1_440 },
  { workerId: THREE, kind: 'family-event', minutes: 240 },
  { workerId: THREE, kind: 'training', minutes: 240 },
  { workerId: THREE, kind: 'other-leave', minutes: 1_440 },
];

/** The invented week, in the first week the mapping counts for. */
export function exampleWeek(
  mapping: PayrollMapping,
  agencyWorkers: AgencyPayrollChoice,
): PayrollWeek {
  const monday = mapping.effectiveFrom;
  const day = (index: number): string => shiftDays(monday, index);
  const leave = (
    index: number,
    category: AbsenceCategory,
    hours: readonly [string, string] | null,
    constructionCatchUp = false,
  ): PayrollAbsenceDay => ({
    requestId: `${ID}b${String(index)}`,
    date: day(index),
    category,
    constructionCatchUp,
    startsAt: hours?.[0] ?? '00:00',
    endsAt: hours?.[1] ?? '24:00',
    minutes: hours === null ? 1_440 : 240,
  });
  const person = (workerId: string, workerName: string): PayrollWorker => ({
    workerId,
    workerName,
    timesheet: 'no-time',
    revision: null,
    approvedAt: null,
    dailyMs: null,
    totalMs: null,
    absences: [],
    engagements: [],
    pc124BlueCollar: true,
    wageCategories: [{ category: 'II', crewLeader: false, startsOn: monday }],
  });
  const worked = [480, 480, 555, 437, 240, 0, 0].map((minutes) => minutes * 60_000);
  const friday = day(4);
  return {
    week: monday,
    timeZone: 'UTC',
    mapping,
    agencyWorkers,
    workers: [
      {
        ...person(ONE, 'EXAMPLE One'),
        timesheet: 'approved',
        revision: '0.0.0',
        approvedAt: `${day(7)}T08:00:00.000Z`,
        dailyMs: worked,
        totalMs: worked.reduce((sum, ms) => sum + ms, 0),
        supplements: [{ date: monday, supplement: 'trenches', caseNo: 0, minutes: 90 }],
        travel: [{ date: monday, role: 'driver-staff', kilometres: 42.5 }],
      },
      {
        ...person(TWO, 'EXAMPLE Two'),
        absences: [
          leave(0, 'holiday', null),
          leave(1, 'holiday', null),
          leave(2, 'holiday', null),
          leave(3, 'compensatory-rest', ['08:00', '12:00']),
          leave(4, 'compensatory-rest', null, true),
        ],
      },
      {
        ...person(THREE, 'EXAMPLE Three'),
        absences: [
          leave(0, 'unpaid-leave', null),
          leave(1, 'family-event', ['08:00', '12:00']),
          leave(2, 'training', ['13:00', '17:00']),
          leave(3, 'other-leave', null),
        ],
      },
    ],
    daysOff: [
      { id: 'd1', kind: 'public-holiday', name: 'Example', startsOn: day(1), endsOn: day(1) },
      { id: 'd2', kind: 'rest-day', name: 'Example', startsOn: day(2), endsOn: day(2) },
    ],
    weatherStops: [
      {
        id: `${ID}c1`,
        worksiteId: `${ID}c2`,
        siteLabel: 'EXAMPLE',
        date: friday,
        weather: 'rain',
        stoppedAt: `${friday}T12:00:00.000Z`,
        resumedAt: null,
        keptAvailable: false,
        withdrawn: false,
        version: 1,
        recordedByName: '',
        recordedAt: `${friday}T12:00:00.000Z`,
        workers: [
          {
            workerId: ONE,
            workerName: 'EXAMPLE One',
            employerName: null,
            otherStaff: false,
            planned: [{ startsAt: '08:00', endsAt: '16:00' }],
            recorded: [
              {
                startedAt: `${friday}T08:00:00.000Z`,
                endedAt: `${friday}T12:00:00.000Z`,
                here: true,
              },
            ],
          },
        ],
      },
    ],
    weatherListActivity: 'yes',
  };
}

/** What payroll must read for one code; kinds without a code each have their own row. */
export interface ExampleRow {
  readonly key: string;
  /** Null: the mapping has no code for the kind. */
  readonly code: string | null;
  readonly kinds: readonly PayrollKind[];
  readonly minutes: number;
}

export interface ExampleCheck {
  readonly lines: readonly PayrollLine[];
  /** The file adds up to the totals written down above. */
  readonly matches: boolean;
  readonly rows: readonly ExampleRow[];
  readonly csv: string;
}

export function checkExample(
  mapping: PayrollMapping,
  agencyWorkers: AgencyPayrollChoice,
): ExampleCheck {
  const week = exampleWeek(mapping, agencyWorkers);
  const { lines } = buildPayrollFile(week);
  const rows = new Map<string, ExampleRow>();
  for (const kind of PAYROLL_KINDS) {
    const minutes = EXAMPLE_TOTALS.filter((total) => total.kind === kind).reduce(
      (sum, total) => sum + total.minutes,
      0,
    );
    const code = mapping.codes[kind];
    const key = code === null ? `kind ${kind}` : `code ${code}`;
    const seen = rows.get(key);
    rows.set(key, {
      key,
      code,
      kinds: [...(seen?.kinds ?? []), kind],
      minutes: (seen?.minutes ?? 0) + minutes,
    });
  }
  return {
    lines,
    matches: reconcile(lines, EXAMPLE_TOTALS).matches,
    rows: [...rows.values()],
    csv: payrollCsv(week.week, mapping, lines, agencyWorkers),
  };
}

/**
 * Compares what somebody typed from the payroll program with the expected minutes: `36:32` to the
 * minute, or decimal hours (`36,53`) to the hundredth, as payroll programs print them. Null while
 * the text is no number of hours.
 */
export function sameHours(typed: string, minutes: number): boolean | null {
  const text = typed.trim();
  const clock = /^(\d{1,4}):([0-5]\d)$/.exec(text);
  if (clock !== null) return Number(clock[1]) * 60 + Number(clock[2]) === minutes;
  if (!/^\d{1,4}([.,]\d{1,2})?$/.test(text)) return null;
  return Math.round(Number(text.replace(',', '.')) * 100) === Math.round((minutes * 100) / 60);
}
