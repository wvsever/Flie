/**
 * Counterparty withholding-obligation checks, recorded by hand (BC3, ADR 0041): which company
 * was checked, when, by whom, what the official service reported and the evidence it gave.
 * Flie calls no service, computes no amount and never says a payment is cleared: the outcome is
 * stored as the person read it, and no rule reads it. Pure functions, no I/O.
 */
import { readCompanyNumber } from './chain';

/**
 * What the official service reported, as the person read it: an obligation to withhold, no
 * obligation, or no answer (the service was unavailable or gave none).
 */
export const CHECK_OUTCOMES = ['obligation', 'no-obligation', 'unavailable'] as const;
export type CheckOutcome = (typeof CHECK_OUTCOMES)[number];

/**
 * A check counts as stale after this many days until the company sets its own period. The law
 * looks at the counterparty's debts on the day of each payment (art. 30bis §§ 4–5 of the Act of
 * 27 June 1969, art. 55 of the Recovery Code), so the default is one day: check on the day you pay.
 */
export const DEFAULT_STALE_AFTER_DAYS = 1;
export const STALE_AFTER_DAYS_RANGE = [1, 365] as const;
/** Clocks differ a little between a phone and the server; a check up to this far ahead is now. */
export const CLOCK_SKEW_MS = 5 * 60_000;
/** The earliest check a person can record: the withholding regime long predates it. */
export const EARLIEST_CHECK = '2000-01-01T00:00:00.000Z';

export interface WithholdingCheck {
  readonly id: string;
  /** A Belgian company number, 10 digits. */
  readonly companyNumber: string;
  /** The counterparty's name as the person typed it; null when not given. */
  readonly counterpartyName: string | null;
  /** When the person consulted the official service, as an ISO instant. */
  readonly checkedAt: string;
  readonly outcome: CheckOutcome;
  /** The official evidence: the reference or text the service gave, as copied; null when none. */
  readonly evidenceReference: string | null;
  /**
   * The project the check is for, a contract the company has or is considering with the
   * counterparty; null when not named. From 1 January 2027 it justifies the consultation
   * (Act of 27 June 1969, art. 12 § 4); Flie advises naming it and never requires it.
   */
  readonly projectId: string | null;
  /** The member who recorded the check and vouches for it; set by the server. */
  readonly checkedBy: string;
  readonly checkedByName: string;
  /** When Flie stored the record; set by the server, so a late entry shows as late. */
  readonly recordedAt: string;
}

export type CheckFields = Pick<
  WithholdingCheck,
  'companyNumber' | 'counterpartyName' | 'checkedAt' | 'outcome' | 'evidenceReference' | 'projectId'
>;
export type CheckProblem = { readonly field: string; readonly reason: string };

/** A project's identifier as Flie stores them: no spaces, at most 64 characters. */
const PROJECT_ID = /^[A-Za-z0-9_-]{1,64}$/;

/** One line of text: trimmed, inner whitespace collapsed; undefined when not a string or too long. */
const line = (raw: unknown, max: number): string | null | undefined => {
  if (raw === undefined || raw === null || raw === '') return null;
  if (typeof raw !== 'string') return undefined;
  const value = raw.trim().replace(/\s+/g, ' ');
  return value === '' ? null : value.length <= max ? value : undefined;
};

/** An ISO 8601 instant with a zone ("Z" or an offset), as stored: always UTC with milliseconds. */
export function readInstant(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const match =
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(:(\d{2})(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/.exec(raw);
  if (match === null) return null;
  const [year, month, day, hour, minute] = [1, 2, 3, 4, 5].map((i) => Number(match[i]));
  const second = Number(match[7] ?? 0);
  // Date.parse rolls 30 February over to March; a calendar day must exist as written.
  const calendar = new Date(Date.UTC(year ?? 0, (month ?? 1) - 1, day ?? 0));
  if (
    calendar.getUTCMonth() !== (month ?? 0) - 1 ||
    calendar.getUTCDate() !== day ||
    (hour ?? 24) > 23 ||
    (minute ?? 60) > 59 ||
    second > 59
  )
    return null;
  const time = Date.parse(raw);
  return Number.isNaN(time) ? null : new Date(time).toISOString();
}

/**
 * Reads a check as the browser sent it. `now` is the server's clock: a check cannot have been
 * made in the future. Evidence is optional: no duty asks Flie to hold it, and the person who
 * recorded the check vouches for what they read (D-935cac80-74d5-4432-a859-66e6421db681).
 */
export function readCheck(
  body: Readonly<Record<string, unknown>>,
  now: string,
): { readonly ok: true; readonly fields: CheckFields } | ({ readonly ok: false } & CheckProblem) {
  const bad = (field: string, reason: string): { ok: false } & CheckProblem => ({
    ok: false,
    field,
    reason,
  });
  const rawNumber = body['companyNumber'];
  if (typeof rawNumber !== 'string' || rawNumber.trim() === '')
    return bad('companyNumber', 'required');
  const companyNumber = readCompanyNumber(rawNumber);
  if (companyNumber === null) return bad('companyNumber', 'company-number');

  const counterpartyName = line(body['counterpartyName'], 120);
  if (counterpartyName === undefined) return bad('counterpartyName', 'length');

  if (body['checkedAt'] === undefined || body['checkedAt'] === null)
    return bad('checkedAt', 'required');
  const checkedAt = readInstant(body['checkedAt']);
  if (checkedAt === null) return bad('checkedAt', 'instant');
  if (Date.parse(checkedAt) > Date.parse(now) + CLOCK_SKEW_MS) return bad('checkedAt', 'future');
  if (checkedAt < EARLIEST_CHECK) return bad('checkedAt', 'range');

  const outcome = body['outcome'];
  if (typeof outcome !== 'string' || !(CHECK_OUTCOMES as readonly string[]).includes(outcome))
    return bad('outcome', 'unknown-outcome');

  const evidenceReference = line(body['evidenceReference'], 200);
  if (evidenceReference === undefined) return bad('evidenceReference', 'length');

  // The project is optional: whether it exists is the application's check, against the store.
  const rawProject = body['projectId'];
  let projectId: string | null = null;
  if (rawProject !== undefined && rawProject !== null && rawProject !== '') {
    if (typeof rawProject !== 'string' || !PROJECT_ID.test(rawProject))
      return bad('projectId', 'format');
    projectId = rawProject;
  }

  return {
    ok: true,
    fields: {
      companyNumber,
      counterpartyName,
      checkedAt,
      outcome: outcome as CheckOutcome,
      evidenceReference,
      projectId,
    },
  };
}

/** The stale period in days, or null when it is not a whole number in range. */
export function readStaleAfterDays(raw: unknown): number | null {
  const [min, max] = STALE_AFTER_DAYS_RANGE;
  return typeof raw === 'number' && Number.isInteger(raw) && raw >= min && raw <= max ? raw : null;
}

/** Whether two requests with the same id describe the same check, so the second is a replay. */
export function sameCheck(stored: CheckFields, fields: CheckFields): boolean {
  return (
    stored.companyNumber === fields.companyNumber &&
    stored.checkedAt === fields.checkedAt &&
    stored.outcome === fields.outcome &&
    stored.evidenceReference === fields.evidenceReference &&
    stored.counterpartyName === fields.counterpartyName &&
    stored.projectId === fields.projectId
  );
}

/*
 * Retention of checks (ADR 0045 follow-up, 6 December 2026). The company keeps checks the number
 * of whole years it chose on Company choices (1 to 30, 7 by default). The years are counted to
 * the end of a year, as ADR 0012 counts seven-year documents and receipts: a check consulted on
 * any day of 2026 is kept until 31 December of 2026 + years, and the nightly run deletes it from
 * 1 January after. The consultation day is the company's day of `checkedAt`.
 */

const padYear = (year: number): string => String(year).padStart(4, '0');

/** The last day a check consulted on `checkedOn` is kept: 31 December, `years` years later. */
export function checkKeptUntil(checkedOn: string, years: number): string {
  return `${padYear(Number(checkedOn.slice(0, 4)) + years)}-12-31`;
}

/**
 * Checks consulted before this company day are past their period on `today`. With seven years, on
 * any day of 2034 that is 1 January 2027: a check of 2026 goes on 1 January 2034.
 */
export function checkCutoffDay(today: string, years: number): string {
  return `${padYear(Number(today.slice(0, 4)) - years)}-01-01`;
}

/** Whether a check consulted on `checkedOn` is past its period on `today`. */
export function checkPastPeriod(checkedOn: string, today: string, years: number): boolean {
  return checkKeptUntil(checkedOn, years) < today;
}
