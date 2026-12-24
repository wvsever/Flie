/**
 * Maintenance contracts and their renewal (BC76, ADR 0132) as the page shows them, after art.
 * VI.91 of the Economic Law Code. Advice worked out in the browser; nothing is sent or renewed by
 * itself. Pure functions.
 */
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import { shiftDays } from '../shared/today';
import { addMonths } from './maintenance-rules';

export interface ContractFields {
  readonly worksiteId: string;
  readonly label: string;
  readonly reference: string | null;
  readonly customer: string | null;
  readonly customerKind: 'consumer' | 'business' | null;
  readonly startsOn: string;
  readonly endsOn: string | null;
  readonly renewalMonths: number | null;
  readonly objectBy: string | null;
  readonly noticeMonths: number | null;
  readonly remindedOn: string | null;
  readonly endedOn: string | null;
  /** Months one invoice covers, and the price of that period without VAT; both or neither. */
  readonly billingMonths: number | null;
  readonly priceCents: number | null;
  /** Months between two visits the contract promises; null when it names none. */
  readonly visitMonths: number | null;
}
export interface PeriodInvoice {
  readonly invoiceId: string;
  /** Null while it is a draft. */
  readonly number: string | null;
  readonly from: string;
  readonly to: string;
}
/** A shift in the plan that was planned from the contract (ADR 0181). */
export interface ContractVisit {
  readonly shiftId: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly workerId: string;
  readonly workerName: string;
}
export interface MaintenanceContract extends ContractFields {
  readonly id: string;
  readonly version: number;
  readonly siteLabel: string;
  readonly siteAddress: string | null;
  /** Without those credited in full. */
  readonly invoices: readonly PeriodInvoice[];
  /** The latest ones, earliest first. */
  readonly visits: readonly ContractVisit[];
}

/** Art. VI.91, § 1/1 applies from this day (act of 20 April 2026). */
export const REMINDER_LAW_FROM = '2027-05-01';
/** Art. VI.91, § 2: after a tacit renewal a consumer's notice is two months at most. */
export const LONGEST_NOTICE = 2;

export type ReminderAdvice =
  /** No tacit renewal, a business customer, or a contract of a month or less. */
  | { readonly kind: 'none' }
  /** The kind of customer or the last day to object is not recorded. */
  | { readonly kind: 'unknown' }
  | {
      readonly kind: 'duty' | 'unclear' | 'not-yet';
      /** The last day the reminder may arrive. */
      readonly by: string;
      /** That day is a Saturday, Sunday or public holiday. */
      readonly dayOff: boolean;
      readonly remindedOn: string | null;
    };

export function isDayOff(date: string): boolean {
  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
  return (
    weekday === 0 ||
    weekday === 6 ||
    belgianPublicHolidays(Number(date.slice(0, 4))).some((holiday) => holiday.date === date)
  );
}

/**
 * The reminder a consumer gets fifteen days before the last day to object, at the latest. The act
 * holds no transitional rule: when only the last day to object falls after its start, Flie says it
 * is unclear.
 */
export function reminderAdvice(contract: ContractFields): ReminderAdvice {
  const { renewalMonths, customerKind, startsOn, endsOn, objectBy, endedOn } = contract;
  if (renewalMonths === null || customerKind === 'business' || endedOn !== null)
    return { kind: 'none' };
  // The first day of a second month: a contract of one month ends the day before.
  if (endsOn !== null && endsOn < addMonths(startsOn, 1)) return { kind: 'none' };
  if (customerKind === null || objectBy === null) return { kind: 'unknown' };
  const by = shiftDays(objectBy, -15);
  return {
    kind: by >= REMINDER_LAW_FROM ? 'duty' : objectBy >= REMINDER_LAW_FROM ? 'unclear' : 'not-yet',
    by,
    dayOff: isDayOff(by),
    remindedOn: contract.remindedOn,
  };
}

/** The contract after one tacit renewal: later days, and no reminder sent yet. */
export function renewed(contract: ContractFields): ContractFields | null {
  const { renewalMonths, endsOn, objectBy } = contract;
  if (renewalMonths === null || endsOn === null) return null;
  // The day after the end moves by whole months, so a month's last day stays a last day.
  const move = (date: string): string =>
    shiftDays(addMonths(shiftDays(date, 1), renewalMonths), -1);
  return {
    ...contract,
    endsOn: move(endsOn),
    objectBy: objectBy === null ? null : move(objectBy),
    remindedOn: null,
  };
}

/** The next day that matters: the reminder not yet sent, the last day to object, or the end. */
export function nextDay(
  contract: ContractFields,
  today: string,
): { readonly kind: 'remind' | 'object' | 'ends' | 'renewed'; readonly on: string } | null {
  if (contract.endedOn !== null || contract.endsOn === null) return null;
  const { endsOn, objectBy, renewalMonths, remindedOn } = contract;
  if (endsOn < today) return { kind: renewalMonths === null ? 'ends' : 'renewed', on: endsOn };
  const advice = reminderAdvice(contract);
  if ('by' in advice && remindedOn === null && objectBy !== null && objectBy >= today)
    return { kind: 'remind', on: advice.by };
  if (renewalMonths !== null && objectBy !== null && objectBy >= today)
    return { kind: 'object', on: objectBy };
  return { kind: 'ends', on: endsOn };
}

export type VisitAdvice =
  | { readonly kind: 'planned' | 'due'; readonly on: string }
  /** No visit was planned from here, and the first interval of the contract is over. */
  | { readonly kind: 'unknown' };

/**
 * The next visit a contract promises (ADR 0181): the first one planned from today on, else the
 * interval after the last one planned, or after the start in the first interval. Flie knows what
 * was planned, not whether the visit took place. Null without an interval, or once no visit falls
 * within the contract any more.
 */
export function visitAdvice(contract: MaintenanceContract, today: string): VisitAdvice | null {
  const { visitMonths, startsOn, endsOn, endedOn, renewalMonths, visits } = contract;
  if (visitMonths === null || endedOn !== null) return null;
  const next = visits.find((visit) => visit.date >= today);
  if (next !== undefined) return { kind: 'planned', on: next.date };
  const last = visits.at(-1);
  const on = addMonths(last?.date ?? startsOn, visitMonths);
  if (renewalMonths === null && endsOn !== null && (on > endsOn || today > endsOn)) return null;
  return last === undefined && on < today ? { kind: 'unknown' } : { kind: 'due', on };
}

export interface BillingPeriod {
  readonly from: string;
  readonly to: string;
  /** The contract stops before the period is over. */
  readonly short: boolean;
  /** The draft or invoice that covers a day of it. */
  readonly invoice: PeriodInvoice | null;
}
/** Periods before the running one that the page shows. */
const EARLIER_PERIODS = 11;

/**
 * The periods a contract is invoiced by (ADR 0173), counted from its start: the last ones, the
 * running one and the next. A contract that renews by itself has periods after its end too.
 */
export function billingPeriods(contract: MaintenanceContract, today: string): BillingPeriod[] {
  const { startsOn, billingMonths, renewalMonths, endsOn, endedOn, invoices } = contract;
  if (billingMonths === null) return [];
  const last = endedOn ?? (renewalMonths === null ? endsOn : null);
  const periods: BillingPeriod[] = [];
  // The loop ends one period after the running one; each counts from the start, so a month's last
  // day stays a last day.
  for (let count = 0; ; count += 1) {
    const from = addMonths(startsOn, count * billingMonths);
    if (last !== null && from > last) break;
    const end = shiftDays(addMonths(startsOn, (count + 1) * billingMonths), -1);
    const to = last !== null && last < end ? last : end;
    periods.push({
      from,
      to,
      short: to < end,
      invoice: invoices.find((one) => one.from <= to && one.to >= from) ?? null,
    });
    if (from > today) break;
  }
  return periods.slice(-(EARLIER_PERIODS + 2));
}
