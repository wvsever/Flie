/**
 * Payments to counterparties, recorded by hand (BC3, ADR 0053 amendment). Administrators only: a
 * payment to a sole trader is income data about a person. Entries are never changed; a correction
 * is the payment's next revision. The server chooses the withholding check each entry relies on,
 * so the evidence does not depend on what a browser had loaded. Deleting covers every payment to
 * one company at once, for a person's erasure request.
 */
import { readCompanyNumber } from '../domain/chain';
import { WITHHOLDING_YEARS_MAX, WITHHOLDING_YEARS_MIN } from '../domain/company-choices';
import {
  readPayment,
  samePayment,
  type PaymentCheck,
  type PaymentEntry,
} from '../domain/counterparty-payments';
import { localDateIn, startOfLocalDay, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { addDays } from '../domain/timesheets';
import { checkCutoffDay } from '../domain/withholding-checks';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';

/** At most this many entries of one company are returned, newest payment day first. */
export const PAYMENT_ENTRIES_LIMIT = 2000;

/** A company with payments: enough to choose it, also when nothing else in Flie names it. */
export interface PaidCompany {
  readonly companyNumber: string;
  /** From a project's chain, an employer or a withholding check; null when none names it now. */
  readonly name: string | null;
  readonly payments: number;
}

export type NewPaymentEntry = Omit<PaymentEntry, 'recordedByName'>;

export interface CounterpartyPaymentStore {
  companies(): Promise<PaidCompany[]>;
  /** Every entry of one company, by payment day then payment then revision, newest first. */
  entries(companyNumber: string, limit: number): Promise<PaymentEntry[]>;
  get(id: string): Promise<PaymentEntry | null>;
  /** The latest entry of a payment. */
  latest(paymentId: string): Promise<PaymentEntry | null>;
  /** The company's latest withholding check consulted before this instant. */
  checkBefore(companyNumber: string, beforeIso: string): Promise<PaymentCheck | null>;
  /**
   * Writes the entry and its audit event together. 'conflict' when the id exists, or when another
   * correction of the same payment came first or the payment is gone.
   */
  create(entry: NewPaymentEntry): Promise<'created' | 'conflict'>;
  /** Deletes every entry of one company with its audit events; audits the counts only. */
  deleteCompany(
    companyNumber: string,
    actorId: string,
    now: string,
  ): Promise<{ readonly payments: number; readonly entries: number }>;
  /** For each day, how many payments the nightly run would delete with it as the cutoff. */
  countPastPeriod(cutoffs: readonly LocalDate[]): Promise<number[]>;
}

export interface CounterpartyPaymentDeps {
  readonly payments: CounterpartyPaymentStore;
  readonly clock: { now(): string };
  readonly companyTimeZone: () => Promise<string>;
  readonly years: { counterpartyPaymentYears(): Promise<number> };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

export interface PaymentListing {
  readonly companies: readonly PaidCompany[];
  /** The asked company's entries; empty without one. */
  readonly entries: readonly PaymentEntry[];
  /** Whether older entries were left out. */
  readonly truncated: boolean;
  /** How many years the company keeps payments. */
  readonly years: number;
}

/** The companies with payments and, with `companyNumber`, that company's entries. */
export async function listCounterpartyPayments(
  deps: CounterpartyPaymentDeps,
  actor: Actor | null,
  companyNumber: string | null,
): Promise<Result<PaymentListing>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const number = companyNumber === null ? null : readCompanyNumber(companyNumber);
  if (companyNumber !== null && number === null)
    return fail({ kind: 'invalid', field: 'companyNumber', reason: 'company-number' });
  const [companies, entries, years] = await Promise.all([
    deps.payments.companies(),
    number === null ? [] : deps.payments.entries(number, PAYMENT_ENTRIES_LIMIT + 1),
    deps.years.counterpartyPaymentYears(),
  ]);
  return ok({
    companies,
    entries: entries.slice(0, PAYMENT_ENTRIES_LIMIT),
    truncated: entries.length > PAYMENT_ENTRIES_LIMIT,
    years,
  });
}

/** Records a payment, or corrects one. The same request again answers with the stored entry. */
export async function recordCounterpartyPayment(
  deps: CounterpartyPaymentDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly entry: PaymentEntry; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const now = deps.clock.now();
  const timeZone = await deps.companyTimeZone();
  const read = readPayment(body, localDateIn(new Date(now), timeZone));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const { corrects, ...fields } = read.fields;

  const existing = await deps.payments.get(id);
  if (existing !== null)
    return existing.recordedBy === allowed.value.userId && samePayment(existing, read.fields)
      ? ok({ entry: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  if (corrects !== null) {
    const latest = await deps.payments.latest(corrects.paymentId);
    if (latest === null) return fail({ kind: 'not-found' });
    // A payment stays with its company: a wrong company is corrected to 0 and recorded again.
    if (latest.companyNumber !== fields.companyNumber)
      return fail({ kind: 'invalid', field: 'companyNumber', reason: 'other-company' });
    if (latest.revision !== corrects.revision)
      return fail({ kind: 'conflict', reason: 'stale-version' });
  }

  const entry: NewPaymentEntry = {
    id,
    paymentId: corrects?.paymentId ?? id,
    revision: (corrects?.revision ?? 0) + 1,
    ...fields,
    check: await deps.payments.checkBefore(
      fields.companyNumber,
      startOfLocalDay(addDays(fields.paidOn, 1), timeZone),
    ),
    recordedBy: allowed.value.userId,
    recordedAt: now,
  };
  if ((await deps.payments.create(entry)) === 'conflict')
    return fail({
      kind: 'conflict',
      reason: corrects === null ? 'mutation-reused' : 'stale-version',
    });
  const stored = await deps.payments.get(id);
  return stored === null ? fail({ kind: 'not-found' }) : ok({ entry: stored, replayed: false });
}

/**
 * Deletes every payment to one company before its period ends, for a person's erasure request.
 * Safe to repeat: with nothing left it deletes nothing and records nothing.
 */
export async function deleteCompanyPayments(
  deps: CounterpartyPaymentDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly payments: number; readonly entries: number }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const companyNumber = asBody(raw)['companyNumber'];
  const number = typeof companyNumber === 'string' ? readCompanyNumber(companyNumber) : null;
  if (number === null)
    return fail({ kind: 'invalid', field: 'companyNumber', reason: 'company-number' });
  return ok(await deps.payments.deleteCompany(number, allowed.value.userId, deps.clock.now()));
}

/** How many payments the next nightly run would delete with each number of years, 1 to 30. */
export async function previewPaymentRetention(
  deps: CounterpartyPaymentDeps,
  actor: Actor | null,
): Promise<
  Result<{ readonly today: string; readonly years: number; readonly deletable: readonly number[] }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [timeZone, years] = await Promise.all([
    deps.companyTimeZone(),
    deps.years.counterpartyPaymentYears(),
  ]);
  const today = localDateIn(new Date(deps.clock.now()), timeZone);
  const cutoffs: string[] = [];
  for (let n = WITHHOLDING_YEARS_MIN; n <= WITHHOLDING_YEARS_MAX; n += 1)
    cutoffs.push(checkCutoffDay(today, n));
  return ok({ today, years, deletable: await deps.payments.countPastPeriod(cutoffs) });
}
