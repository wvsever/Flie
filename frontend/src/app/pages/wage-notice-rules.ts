/**
 * What follows from an inspector's notice about unpaid wages (BC46, ADR 0098), worked out in the
 * browser: Wage Protection Act of 12 April 1965, art. 35/3, § 4. Joint liability starts after 14
 * working days and lasts at most one year. That is for a company further down the chain; for one
 * hired directly in construction only arts. 35/6/1 to 35/6/4 count, and the page says so. No text read says whether Saturday is a working day
 * here, so both days are given, the earliest first. Advice only.
 */
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import { shiftDays } from '../shared/today';
import { addMonths } from './public-contract-rules';
import { counterpartyNamed } from './withholding-check-rules';

export interface WageNotice {
  readonly id: string;
  readonly companyName: string;
  readonly companyNumber: string | null;
  readonly receivedOn: string;
  readonly liabilityFrom: string | null;
  readonly liabilityUntil: string | null;
  readonly reference: string | null;
  readonly postedOn: string | null;
  readonly version: number;
}

export interface ChainCompany {
  readonly name: string;
  readonly companyNumber: string | null;
  readonly projectId: string;
  readonly projectLabel: string;
  readonly direct: boolean;
}

export interface NoticeEmployer {
  readonly id: string;
  readonly name: string;
  readonly companyNumber: string | null;
}

export interface WageNoticeAnswer {
  readonly notices: readonly WageNotice[];
  readonly companies: readonly ChainCompany[];
  readonly employers: readonly NoticeEmployer[];
}

const WORKING_DAYS = 14;

/**
 * The first day after 14 working days, the day of the notice not counted. Sundays and the ten
 * public holidays never count; a company's own days off do, which gives the earlier day.
 */
function startAfter(notice: string, saturdays: boolean): string {
  const year = Number(notice.slice(0, 4));
  const holidays = new Set(
    [year, year + 1].flatMap((one) => belgianPublicHolidays(one).map(({ date }) => date)),
  );
  let day = notice;
  for (let found = 0; found < WORKING_DAYS;) {
    day = shiftDays(day, 1);
    const weekday = new Date(`${day}T00:00:00Z`).getUTCDay();
    if (weekday !== 0 && (saturdays || weekday !== 6) && !holidays.has(day)) found++;
  }
  return shiftDays(day, 1);
}

export interface LiabilityPeriod {
  /** Counting Saturday as a working day. */
  readonly earliest: string;
  /** Not counting Saturday. */
  readonly latest: string;
  /** The last day of one year from the later start. */
  readonly longestUntil: string;
}

export function liabilityPeriod(receivedOn: string): LiabilityPeriod {
  const latest = startAfter(receivedOn, false);
  return {
    earliest: startAfter(receivedOn, true),
    latest,
    longestUntil: shiftDays(addMonths(latest, 12), -1),
  };
}

/** The same company: by number when both have one, else by name without case, accents or spacing. */
function isNamedIn(
  notice: Pick<WageNotice, 'companyName' | 'companyNumber'>,
  company: { readonly name: string; readonly companyNumber: string | null },
): boolean {
  return notice.companyNumber !== null && company.companyNumber !== null
    ? notice.companyNumber === company.companyNumber
    : counterpartyNamed(notice.companyName, [company]) !== null;
}

/** The places in active projects' chains where the company of the notice is recorded. */
export const placesOf = (
  notice: Pick<WageNotice, 'companyName' | 'companyNumber'>,
  companies: readonly ChainCompany[],
): ChainCompany[] => companies.filter((company) => isNamedIn(notice, company));

/** The employer whose workers' time Flie holds; null when none or several fit. */
export function employerOf(
  notice: Pick<WageNotice, 'companyName' | 'companyNumber'>,
  employers: readonly NoticeEmployer[],
): NoticeEmployer | null {
  const found = employers.filter((employer) => isNamedIn(notice, employer));
  return found.length === 1 ? (found[0] ?? null) : null;
}

/** The months to ask hours for: from the month before the notice to this one, latest first. */
export function hourMonths(receivedOn: string, today: string): string[] {
  const months: string[] = [];
  const first = addMonths(`${receivedOn.slice(0, 7)}-01`, -1);
  for (let day = `${today.slice(0, 7)}-01`; day >= first && months.length < 15;) {
    months.push(day.slice(0, 7));
    day = addMonths(day, -1);
  }
  return months;
}
