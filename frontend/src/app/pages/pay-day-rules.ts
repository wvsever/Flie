/**
 * The days on which the company itself pays or declares (BC105, ADR 0231). `pay-days.ts` on the
 * server holds the legal basis and checks the same days; a test compares the two. Flie moves no
 * day for a weekend and works out no amount.
 */
import { shiftDays } from '../shared/today';
import { dayMark, type DayMark } from './premise-rules';

export const PAY_LINES = ['advance', 'balance', 'stamps', 'vat-month', 'vat-quarter'] as const;
export type PayLine = (typeof PAY_LINES)[number];
export type PayKind = PayLine | 'plan' | 'other';
interface Stored {
  readonly id: string;
  readonly version: number;
}
/** A line the company switched on, from its first day. */
export interface PayLineOn extends Stored {
  readonly line: PayLine;
  readonly firstOn: string;
}
export interface PayDay extends Stored {
  readonly kind: PayKind;
  readonly dueOn: string;
  readonly amountCents: number | null;
  readonly outcome: 'done' | 'not-needed' | null;
  readonly doneOn: string | null;
  readonly note: string | null;
}
/** Days ahead that a pay day asks for a look, and that the page shows. */
export const PAY_DAYS_AHEAD = 7;
export const PAY_DAYS_SHOWN = 100;

const two = (value: number): string => String(value).padStart(2, '0');
/** The day in a month, or its last day when the month is shorter; months may run past December. */
function dayIn(year: number, month: number, day: number): string {
  const last = new Date(Date.UTC(year, month, 0));
  return `${last.toISOString().slice(0, 7)}-${two(Math.min(day, last.getUTCDate()))}`;
}
/** The day of a line in a month, or null when it has none there. */
export function lineDay(line: PayLine, year: number, month: number): string | null {
  if (line === 'advance') return dayIn(year, month, 5);
  if (line === 'vat-month') return dayIn(year, month, 20);
  if (month % 3 !== 1) return null;
  return dayIn(year, month, line === 'vat-quarter' ? 25 : 31);
}
/** The days of a line from one day to another, both counted. */
export function lineDays(line: PayLine, from: string, to: string): string[] {
  const days: string[] = [];
  let [year = 0, month = 1] = from.split('-').map(Number);
  while (`${String(year)}-${two(month)}` <= to.slice(0, 7)) {
    const day = lineDay(line, year, month);
    if (day !== null && day >= from && day <= to) days.push(day);
    month = month === 12 ? 1 : month + 1;
    if (month === 1) year += 1;
  }
  return days;
}

export interface OpenDay {
  readonly kind: PayKind;
  readonly dueOn: string;
  /** What was typed for it; null while only the line gives the day. */
  readonly record: PayDay | null;
  readonly mark: DayMark;
}
/** What is not ticked yet, earliest first: the days of each line that is on, and typed days. */
export function openDays(
  lines: readonly PayLineOn[],
  records: readonly PayDay[],
  today: string,
): OpenDay[] {
  const until = shiftDays(today, PAY_DAYS_SHOWN);
  const open = (kind: PayKind, dueOn: string, record: PayDay | null): OpenDay => ({
    kind,
    dueOn,
    record,
    mark: dayMark(dueOn, today, PAY_DAYS_AHEAD),
  });
  return [
    ...lines.flatMap(({ line, firstOn }) =>
      lineDays(line, firstOn, until).flatMap((day) => {
        const record = records.find(({ kind, dueOn }) => kind === line && dueOn === day) ?? null;
        return record !== null && record.outcome !== null ? [] : [open(line, day, record)];
      }),
    ),
    ...records
      .filter(({ kind, outcome }) => (kind === 'plan' || kind === 'other') && outcome === null)
      .map((record) => open(record.kind, record.dueOn, record)),
  ].sort((a, b) => a.dueOn.localeCompare(b.dueOn));
}

/** Monthly days from the first one; a shorter month takes its last day. */
export function monthlyDays(first: string, count: number): string[] {
  const [year = 0, month = 1, day = 1] = first.split('-').map(Number);
  return Array.from({ length: count }, (_, index) => dayIn(year, month + index, day));
}

export interface WithheldLine {
  readonly number: string;
  readonly customer: string;
  readonly happenedOn: string;
  readonly cents: number;
}
/** The part of `GET /customer-payments` that is read here (BC66). */
interface PaidInvoices {
  readonly invoices: readonly {
    readonly number: string;
    readonly billToName: string;
    readonly entries: readonly {
      readonly kind: string;
      readonly happenedOn: string;
      readonly amountCents: number | null;
    }[];
  }[];
}
/** What customers kept back on issued invoices (art. 30bis, § 4), oldest first. */
export const withheldLines = ({ invoices }: PaidInvoices): WithheldLine[] =>
  invoices
    .flatMap(({ number, billToName, entries }) =>
      entries
        .filter(({ kind }) => kind === 'withheld')
        .map(({ happenedOn, amountCents }) => ({
          number,
          customer: billToName,
          happenedOn,
          cents: amountCents ?? 0,
        })),
    )
    .sort((a, b) => a.happenedOn.localeCompare(b.happenedOn));
