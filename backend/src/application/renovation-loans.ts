/**
 * The renovation loan a private customer applies for, on a quotation (BC83, ADR 0148). For
 * administrators, while the company choice `renovationLoans` is on. The lender and the days are
 * stored encrypted (ADR 0153) and nothing is kept readable when the installation has no key.
 * Removing always works: also while the choice is off, and without the key. The browser compares
 * the days with what happened to the quotation; nothing is blocked.
 */
import { localDateIn, type LocalDate } from '../domain/dates';
import type { Quotation } from '../domain/quotations';
import { UUID } from '../domain/record-fields';
import { readRenovationLoan, type RenovationLoanFields } from '../domain/renovation-loans';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { NO_RECORD_KEY, openRecord, type RecordSealer } from './sealed-records';
import { today, type SiteDeps } from './sites';

/** Binds the sealed text to its table and column. */
export const RENOVATION_LOAN_SCOPE = 'renovation_loans.sealed';

export interface RenovationLoan extends RenovationLoanFields {
  readonly version: number;
}
export interface SealedLoan {
  readonly sealed: string;
  readonly version: number;
}

/** What happened to the quotation and its project, as other pages recorded it. */
export interface LoanFacts {
  /** The days a version was sent to the customer, oldest first. */
  readonly sentOn: readonly LocalDate[];
  readonly acceptedOn: LocalDate | null;
  /** The contract's day in the contract checks. */
  readonly signedOn: LocalDate | null;
  /** The project's first issued invoice. */
  readonly invoicedOn: LocalDate | null;
  /** The first shift planned at the project's sites. */
  readonly plannedOn: LocalDate | null;
}
export interface StoredLoanFacts extends Omit<LoanFacts, 'sentOn' | 'acceptedOn'> {
  readonly sentAt: readonly string[];
  readonly acceptedAt: string | null;
}

export interface RenovationLoanStore {
  get(quotationId: string): Promise<SealedLoan | null>;
  facts(quotationId: string): Promise<StoredLoanFacts>;
  /** Writes version `value.version`; false when the stored one is not the version before it. */
  save(quotationId: string, value: SealedLoan, actorId: string, at: string): Promise<boolean>;
  remove(quotationId: string, actorId: string, at: string): Promise<boolean>;
}

export interface RenovationLoanDeps extends SiteDeps {
  readonly loans: RenovationLoanStore;
  readonly quotations: { getQuotation(id: string): Promise<Quotation | null> };
  readonly choices: CompanyChoicesStore;
  readonly sealer: RecordSealer | null;
}

export interface RenovationLoanPage {
  readonly enabled: boolean;
  /** Whether something is stored; also told while the choice is off, so it can be removed. */
  readonly recorded: boolean;
  readonly loan?: RenovationLoan | null;
  readonly facts?: LoanFacts;
}

const known = async (deps: RenovationLoanDeps, quotationId: string): Promise<boolean> =>
  UUID.test(quotationId) && (await deps.quotations.getQuotation(quotationId)) !== null;

const opened = async (
  sealer: RecordSealer,
  quotationId: string,
  stored: SealedLoan,
): Promise<RenovationLoan> => {
  // A record from before the deposit's day was asked has none.
  const { depositOn = null, ...fields } = await openRecord<
    Omit<RenovationLoanFields, 'depositOn'> & Partial<RenovationLoanFields>
  >(sealer, RENOVATION_LOAN_SCOPE, quotationId, stored.sealed);
  return { ...fields, depositOn, version: stored.version };
};

export async function getRenovationLoan(
  deps: RenovationLoanDeps,
  actor: Actor | null,
  quotationId: string,
): Promise<Result<RenovationLoanPage>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await known(deps, quotationId))) return fail({ kind: 'not-found' });
  const [stored, choices] = await Promise.all([
    deps.loans.get(quotationId),
    currentChoices(deps.choices),
  ]);
  const recorded = stored !== null;
  if (!choices.renovationLoans) return ok({ enabled: false, recorded });
  if (deps.sealer === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  const [loan, facts, timeZone] = await Promise.all([
    stored === null ? null : opened(deps.sealer, quotationId, stored),
    deps.loans.facts(quotationId),
    deps.companyTimeZone(),
  ]);
  const { sentAt, acceptedAt, ...days } = facts;
  const dayOf = (at: string): LocalDate => localDateIn(new Date(at), timeZone);
  return ok({
    enabled: true,
    recorded,
    loan,
    facts: {
      ...days,
      sentOn: sentAt.map(dayOf),
      acceptedOn: acceptedAt === null ? null : dayOf(acceptedAt),
    },
  });
}

/** Saves the mark against the version read; version 0 records it for the first time. */
export async function saveRenovationLoan(
  deps: RenovationLoanDeps,
  actor: Actor | null,
  quotationId: string,
  raw: unknown,
): Promise<Result<{ readonly loan: RenovationLoan }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await known(deps, quotationId))) return fail({ kind: 'not-found' });
  if (!(await currentChoices(deps.choices)).renovationLoans)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  if (deps.sealer === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readRenovationLoan(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const stored = await deps.loans.get(quotationId);
  if (stored !== null) {
    const current = await opened(deps.sealer, quotationId, stored);
    // The same request again changes nothing.
    if (
      JSON.stringify({ ...read.fields, version: 0 }) === JSON.stringify({ ...current, version: 0 })
    )
      return ok({ loan: current });
  }
  const sealed = await deps.sealer.seal(RENOVATION_LOAN_SCOPE, quotationId, read.fields);
  const next = version + 1;
  return (await deps.loans.save(
    quotationId,
    { sealed, version: next },
    allowed.value.userId,
    new Date(deps.clock.now()).toISOString(),
  ))
    ? ok({ loan: { ...read.fields, version: next } })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Works without the key and while the choice is off. */
export async function removeRenovationLoan(
  deps: RenovationLoanDeps,
  actor: Actor | null,
  quotationId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(quotationId) && (await deps.loans.remove(quotationId, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
